#!/usr/bin/env python3
"""Build AnF Spanish dictionary data, v4.

Sources (precedence: curated core > Wiktionary > FreeDict):
  - FreeDict spa-eng TEI (GPL-2+) — fallback where Wiktionary has no entry.
  - Kaikki.org Spanish Wiktionary dump (CC BY-SA 4.0, Wiktionary contributors;
    machine-readable extract by Wiktextract) — parsed by parse-kaikki.py into
    data/kaikki-lemmas.jsonl (headword, part of speech, English glosses) and
    data/kaikki-forms.json (inflected form -> lemma).
  - Curated core list (original, written for this app) — overrides all.
  - Example sentences: original curated examples first, then Tatoeba
    Spanish-English pairs (CC BY 2.0 FR) via data/tatoeba-by-token.json.

Outputs:
  - app/data/dictionary.json          — FULL dictionary (multi-file app).
  - app/data/dict-*.json              — same dictionary split into shards
    (meta, entries x3, reverse x2, examples, inflected x2), each under
    ~4 MB so it can be pushed through the GitHub API; the app loads these.
  - app/data/dictionary-subset.json   — frequency-ranked subset (~12,000
    headwords) for the single-file build, so anf-spanish.html stays small
    enough to load fast on a phone.

The inflected-forms index ("inflected") stores ONLY irregular verb forms
that cannot be derived by the app's regular conjugation rules — regular
forms are lemmatized in the app at lookup time (see app.js lemmatizeForm),
so the data stays small.
"""
import json
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"
OUT_DIR = ROOT / "app" / "data"
OUT_DIR.mkdir(parents=True, exist_ok=True)

SUBSET_SIZE = 12000
MAX_GLOSSES = 3
MAX_EXAMPLES_FULL = 2
MAX_EXAMPLES_SUBSET = 1
MAX_REVERSE_PER_KEY = 10

STOPWORDS = {
    "the", "a", "an", "to", "of", "for", "in", "on", "by", "with", "from",
    "or", "and", "at", "is", "are", "be", "been", "one", "two", "someone",
    "something", "used", "using", "often", "very", "also", "that", "this",
    "these", "those", "which", "who", "whom", "whose", "when", "where",
    "why", "how", "not", "no", "do", "does", "did", "have", "has", "had",
    "will", "would", "can", "could", "may", "might", "must", "shall",
    "should", "its", "it", "he", "she", "they", "we", "you", "i", "me",
    "him", "her", "us", "them", "his", "their", "our", "your", "my", "as",
    "if", "but", "than", "then", "so", "such", "into", "over", "under",
    "between", "through", "after", "before", "about", "against", "without",
    "within", "upon", "per", "via", "etc", "eg", "ie", "somebody",
    "anything", "nothing", "everything", "person", "thing", "people",
    "usually", "especially", "particularly", "mainly", "mostly",
}
# Wiktionary glosses that carry no translation value for a learner. Checked
# per SENSE (a gloss string may pack several "; "-separated senses); an
# entry survives if any sense remains.
# Name words are junk for proper-name entries, but they are real meanings
# for VERBS: apellidar ("to call by one's surname") and cognominar were
# dropped entirely because every gloss mentioned "surname". Verb entries
# therefore keep name-word senses; alternative/obsolete/misspelled-form
# senses stay junk for every part of speech (665 such verb forms).
JUNK_NAME = re.compile(r"\b(surname|given name|patronymic|matronymic)\b", re.I)
JUNK_FORM = re.compile(
    r"^(abbreviation|initialism|acronym|alternative (form|spelling)|"
    r"misspelling|obsolete (form|spelling)) of\b",
    re.I,
)
# Leftover name-entry descriptions that survive a per-sense split but are
# still not translations (e.g. "diminutive form Nachito"). Only dropped
# when they share a gloss string with a name-word sense ("a diminutive of
# the male given name Ignacio; diminutive form Nachito") — on their own,
# "clipping of bicicleta" is a real colloquial word (bici, peli, refri)
# and must survive.
JUNK_NAME_FORM = re.compile(
    r"\b(diminutive|variant|clipping|short|pet) form\b|^clipping of\b", re.I)
ACRONYM_RE = re.compile(r"[A-Z]{2,}")

# Regular conjugation endings, accent-stripped (mirror of app.js ENDINGS,
# compared on normed strings the same way the app looks them up).
ENDINGS = {
    "ar": {
        "present": ["o", "as", "a", "amos", "ais", "an"],
        "preterite": ["e", "aste", "o", "amos", "asteis", "aron"],
        "imperfect": ["aba", "abas", "aba", "abamos", "abais", "aban"],
        "subjunctive": ["e", "es", "e", "emos", "eis", "en"],
        "imperative": ["a", "e", "emos", "ad", "en"],
        "gerund": "ando", "participle": "ado",
    },
    "er": {
        "present": ["o", "es", "e", "emos", "eis", "en"],
        "preterite": ["i", "iste", "io", "imos", "isteis", "ieron"],
        "imperfect": ["ia", "ias", "ia", "iamos", "iais", "ian"],
        "subjunctive": ["a", "as", "a", "amos", "ais", "an"],
        "imperative": ["e", "a", "amos", "ed", "an"],
        "gerund": "iendo", "participle": "ido",
    },
    "ir": {
        "present": ["o", "es", "e", "imos", "is", "en"],
        "preterite": ["i", "iste", "io", "imos", "isteis", "ieron"],
        "imperfect": ["ia", "ias", "ia", "iamos", "iais", "ian"],
        "subjunctive": ["a", "as", "a", "amos", "ais", "an"],
        "imperative": ["e", "a", "amos", "id", "an"],
        "gerund": "iendo", "participle": "ido",
    },
}
TENSES = ["present", "preterite", "imperfect", "subjunctive", "imperative"]


def split_senses(gloss):
    """Split one Wiktionary gloss string into individual senses.

    Wiktextract packs several senses into a single gloss string separated
    by "; " (e.g. anhelar: "to pant; to long for; to yearn; ..."), so
    capping the number of gloss *strings* did not cap the number of senses
    a learner sees. Split on "; ", drop empties and exact duplicates,
    keep Wiktionary's order (senses are listed most common first)."""
    out = []
    seen = set()
    for part in (gloss or "").split("; "):
        s = part.strip()
        if s and s not in seen:
            seen.add(s)
            out.append(s)
    return out


def trim_gloss(gloss, limit=MAX_GLOSSES):
    """Flatten a "; "-joined gloss to at most `limit` senses."""
    return "; ".join(split_senses(gloss)[:limit])


def clean_glosses(glosses, pos):
    """Drop junk senses from Wiktionary gloss strings, keeping real ones.

    Splits each gloss string into "; "-separated senses first, so a packed
    gloss like "alternative form of albacora; swordfish" keeps "swordfish"
    instead of being dropped wholesale. Name-word senses are dropped for
    non-verbs but kept for verbs (see JUNK_NAME note above)."""
    is_verb = "verb" in (pos or "")
    kept = []
    for g in glosses or []:
        senses = split_senses(g)
        # Name-entry context: if this gloss string describes a personal
        # name, its diminutive/variant/clipping descriptions are junk too.
        name_context = any(JUNK_NAME.search(s) for s in senses)
        for s in senses:
            if JUNK_FORM.search(s):
                continue
            if JUNK_NAME.search(s) and not is_verb:
                continue
            if name_context and JUNK_NAME_FORM.search(s):
                continue
            kept.append(s)
    return kept


def norm(s):
    # Protect ñ (U+00F1): NFD decomposes it to n + combining tilde, and the
    # Mn-strip below would turn it into plain n — "uña" would overwrite
    # "una" and "año" would merge into "ano". \uE000 is a private-use
    # character (category Co), so it survives the strip; restore it after.
    s = (s or "").lower().strip().replace("\u00f1", "\ue000")
    s = unicodedata.normalize("NFD", s)
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    s = s.replace("\ue000", "\u00f1")
    return re.sub(r"\s+", " ", s)


def strip_accents(s):
    # Accent-stripped norm, matching build-tatoeba.py's token keys: Tatoeba
    # tokens were indexed with accents (and ñ) stripped, but lookups used
    # norm(), which preserves ñ — so every ñ-word (año, señor, español,
    # ...) silently missed its sentences. Try the stripped key as well.
    s = unicodedata.normalize("NFD", (s or "").lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn")


def regular_forms(verb_norm):
    """All forms the app's regular conjugator can generate for a verb
    (normed strings), used to filter the inflected index down to irregulars."""
    out = set()
    if len(verb_norm) <= 2:
        return out
    ending = verb_norm[-2:]
    if ending not in ENDINGS:
        return out
    stem = verb_norm[:-2]
    e = ENDINGS[ending]
    for t in TENSES:
        for suf in e[t]:
            out.add(stem + suf)
    for suf in ["e", "as", "a", "emos", "eis", "an"]:
        out.add(verb_norm + suf)  # future
    for suf in ["ia", "ias", "ia", "iamos", "iais", "ian"]:
        out.add(verb_norm + suf)  # conditional
    out.add(stem + e["gerund"])
    for suf in (e["participle"], e["participle"] + "a", e["participle"] + "os",
                e["participle"] + "as"):
        out.add(stem + suf)
    return out


def parse_tei(path):
    text = path.read_text(encoding="utf-8")
    pairs = re.findall(r"<orth>([^<]+)</orth>.*?<quote>([^<]+)</quote>", text, re.S)
    return [(es.strip(), en.strip()) for es, en in pairs]


def main():
    # ---- frequency ranking (wordfreq, OpenSubtitles-based Spanish list) ----
    print("loading frequency list...", flush=True)
    from wordfreq import iter_wordlist
    freq_rank = {}
    for i, w in enumerate(iter_wordlist("es", wordlist="large")):
        # Keep the FIRST (best) rank per normed word: the list contains
        # capitalized variants (e.g. "Casa" as a surname) far down the list,
        # and letting them overwrite the common word's rank buried words
        # like "casa" at rank 271775 instead of 138.
        k = norm(w)
        if k not in freq_rank:
            freq_rank[k] = i
    print(f"frequency list: {len(freq_rank)} words", flush=True)

    # ---- entries: FreeDict base, Wiktionary override, curated override ----
    entries = {}  # norm -> {es, en, pos, src}
    freedict = parse_tei(DATA / "spa-eng.tei")
    for es, en in freedict:
        key = norm(es)
        if key and key not in entries:
            entries[key] = {"es": es, "en": en, "pos": "", "src": "freedict"}
    print(f"freedict: {len(freedict)} pairs -> {len(entries)} entries", flush=True)

    n_wikt = n_wikt_new = 0
    with open(DATA / "kaikki-lemmas.jsonl", encoding="utf-8") as f:
        for line in f:
            obj = json.loads(line)
            word, pos = obj["w"], obj.get("pos", "")
            glosses = clean_glosses(obj.get("g", []), pos)
            if not glosses:
                continue
            if ACRONYM_RE.search(word):
                continue
            key = norm(word)
            if not key:
                continue
            gloss = trim_gloss("; ".join(glosses))
            if key in entries:
                e = entries[key]
                if e["src"] == "freedict":
                    e.update({"es": word, "en": gloss, "pos": pos, "src": "wiktionary"})
                    n_wikt += 1
                else:
                    # Same headword, another part of speech: merge senses,
                    # keeping the most common first and at most MAX_GLOSSES.
                    merged = split_senses(e["en"] + "; " + gloss)
                    e["en"] = "; ".join(merged[:MAX_GLOSSES])
                    if pos and pos not in e["pos"]:
                        e["pos"] = (e["pos"] + ", " + pos) if e["pos"] else pos
            else:
                entries[key] = {"es": word, "en": gloss, "pos": pos, "src": "wiktionary"}
                n_wikt_new += 1
    print(f"wiktionary: overrode {n_wikt}, added {n_wikt_new} new", flush=True)

    curated = json.loads((DATA / "curated-core.json").read_text(encoding="utf-8"))["pairs"]
    for es, en in curated:
        key = norm(es)
        old = entries.get(key)
        # Curated wins on the gloss, but keep the part of speech from
        # Wiktionary/FreeDict — the inflected-forms filter needs it to know
        # which curated words are verbs (ser, tener, comer, ...).
        entries[key] = {"es": es, "en": en,
                        "pos": old["pos"] if old else "", "src": "curated"}
    print(f"curated overrides: {len(curated)}", flush=True)

    entry_list = sorted(entries.values(), key=lambda e: norm(e["es"]))
    rank_of = {norm(e["es"]): freq_rank.get(norm(e["es"]), 10**9) for e in entry_list}
    print(f"total entries: {len(entry_list)}", flush=True)

    # ---- inflected-forms index: irregular verb forms only ----
    print("building inflected index...", flush=True)
    kaikki_forms = json.loads((DATA / "kaikki-forms.json").read_text(encoding="utf-8"))
    # lemma (norm) -> [forms] for example-sentence attachment
    forms_by_lemma = {}
    for form, lemma in kaikki_forms.items():
        forms_by_lemma.setdefault(norm(lemma), set()).add(form)
    inflected = {}
    reg_cache = {}
    curated_keys = {norm(es) for es, _ in curated}
    for form, lemma in kaikki_forms.items():
        lk = norm(lemma)
        e = entries.get(lk)
        if not e:
            continue
        # Verb check: Wiktionary part of speech, or a curated word shaped
        # like an infinitive (covers curated verbs whose pos was empty).
        is_verb = ("verb" in (e.get("pos") or "")
                   or (lk in curated_keys and lk[-2:] in ("ar", "er", "ir")))
        if not is_verb:
            continue
        fk = norm(form)
        if not fk or fk == lk:
            continue
        if lk not in reg_cache:
            reg_cache[lk] = regular_forms(lk)
        if fk in reg_cache[lk]:
            continue  # derivable by the app's regular rules
        # Collision: keep the higher-frequency lemma.
        if fk in inflected and inflected[fk] != e["es"]:
            prev = rank_of.get(norm(inflected[fk]), 10**9)
            if rank_of.get(lk, 10**9) >= prev:
                continue
        inflected[fk] = e["es"]
    # The 16 irregulars from the app (present + gerund + participle) — ensure
    # they are covered even if Wiktionary's tables missed a form.
    v3 = (ROOT / "app" / "data" / "v3-content.js").read_text(encoding="utf-8")
    for m in re.finditer(r"(\w+): \{ present: \[([^\]]+)\], gerund: '([^']+)', participle: '([^']+)'", v3):
        verb, present, gerund, participle = m.group(1), m.group(2), m.group(3), m.group(4)
        for f in re.findall(r"'([^']+)'", present) + [gerund, participle]:
            fk = norm(f)
            if fk and fk != norm(verb):
                inflected.setdefault(fk, verb)
    # Regroup by lemma as comma-joined strings — far smaller than one JSON
    # object entry per form. The app expands this back to a form->lemma map
    # at load time.
    grouped = {}
    for form, lemma in inflected.items():
        grouped.setdefault(lemma, []).append(form)
    inflected = {lemma: ",".join(sorted(forms)) for lemma, forms in grouped.items()}
    n_inflected_forms = sum(len(v.split(",")) for v in inflected.values())
    print(f"inflected (irregular verb forms): {n_inflected_forms} forms, {len(inflected)} lemmas", flush=True)

    # ---- reverse index: English -> Spanish (most frequent Spanish first) ----
    print("building reverse index...", flush=True)
    reverse = {}
    by_freq = sorted(entry_list, key=lambda e: rank_of[norm(e["es"])])
    for e in by_freq:
        gloss = e["en"]
        parts = [gloss]
        for sep in ("; ", ", ", " / "):
            if sep in gloss:
                parts = [p.strip() for p in gloss.split(sep)]
                break
        keys = set()
        for p in parts:
            p = p.strip()
            if not p:
                continue
            keys.add(p.lower())
            keys.add(re.sub(r"\s*\([^)]*\)", "", p).strip().lower())
            for w in re.findall(r"[a-z]+", p.lower()):
                if len(w) >= 3 and w not in STOPWORDS:
                    keys.add(w)
        for k in keys:
            if not k:
                continue
            lst = reverse.setdefault(k, [])
            if len(lst) < MAX_REVERSE_PER_KEY and e["es"] not in lst:
                lst.append(e["es"])
    print(f"reverse keys: {len(reverse)}", flush=True)

    # ---- example sentences: curated originals first, then Tatoeba ----
    print("attaching example sentences...", flush=True)
    tatoeba = json.loads((DATA / "tatoeba-by-token.json").read_text(encoding="utf-8"))
    orig_examples = json.loads((DATA / "example-sentences.json").read_text(encoding="utf-8"))["examples"]
    examples = {}
    for es, pair in orig_examples.items():
        key = norm(es)
        if key in entries:
            examples[key] = [[pair[0], pair[1], "curated"]]
    n_tatoeba_words = 0
    for e in entry_list:
        key = norm(e["es"])
        have = examples.get(key, [])
        if len(have) >= MAX_EXAMPLES_FULL:
            continue
        tokens = [key]
        for f in sorted(forms_by_lemma.get(key, set())):
            fk = norm(f)
            if fk and fk != key:
                tokens.append(fk)
        seen_es = {p[0] for p in have}
        cands = []
        for t in tokens:
            # Tatoeba keys are accent-stripped (see strip_accents); try the
            # normed token first, then the stripped one, deduping by text.
            for pair in tatoeba.get(t, []) + tatoeba.get(strip_accents(t), []):
                if pair[0] not in seen_es:
                    cands.append([pair[0], pair[1], "tatoeba"])
                    seen_es.add(pair[0])
                if len(cands) >= MAX_EXAMPLES_FULL:
                    break
            if len(cands) >= MAX_EXAMPLES_FULL:
                break
        if cands:
            examples[key] = have + cands[:MAX_EXAMPLES_FULL - len(have)]
            n_tatoeba_words += 1
    n_with_examples = len(examples)
    print(f"words with examples: {n_with_examples} (Tatoeba added for {n_tatoeba_words})", flush=True)

    # ---- wordlists by frequency ----
    curated_keys = {norm(es) for es, _ in curated}
    beginner = [e["es"] for e in entry_list if norm(e["es"]) in curated_keys]
    rest = [e for e in entry_list if norm(e["es"]) not in curated_keys]
    rest.sort(key=lambda e: rank_of[norm(e["es"])])
    intermediate = [e["es"] for e in rest[:600]]
    advanced = [e["es"] for e in rest[600:1200]]
    wordlists = {"beginner": beginner, "intermediate": intermediate, "advanced": advanced}

    meta = {
        "sources": [
            "Wiktionary (Spanish), via Kaikki.org machine-readable extracts (Wiktextract) — English glosses and parts of speech, CC BY-SA 4.0, https://kaikki.org/dictionary/Spanish/ — attribution: Wiktionary contributors.",
            "Tatoeba Spanish-English sentence pairs — example sentences, CC BY 2.0 FR, https://tatoeba.org/en/downloads",
            "FreeDict Spanish-English (spa-eng), edition 0.3.1, GPL-2+ — https://freedict.org/ (fallback where Wiktionary has no entry).",
            "Curated core list (original, written for this app) — overrides other sources where they overlap.",
            "Example sentences (original, written for this app) — one per curated word, shown first.",
        ],
        "license_note": "Wiktionary-derived glosses are CC BY-SA 4.0; Tatoeba sentences are CC BY 2.0 FR; FreeDict data is GPL-2+. This app's own code, curated list and original example sentences are original work. See the About section in the app.",
        "entry_count": len(entry_list),
        "curated_count": len(curated),
        "example_words": n_with_examples,
        "inflected_forms": n_inflected_forms,
        "reverse_keys": len(reverse),
        "version": 4,
    }

    full = {
        "meta": meta,
        "entries": entry_list,
        "reverse": reverse,
        "examples": examples,
        "inflected": inflected,
        "wordlists": wordlists,
    }
    out_full = OUT_DIR / "dictionary.json"
    out_full.write_text(json.dumps(full, ensure_ascii=False, separators=(",", ":")),
                        encoding="utf-8")
    print(f"FULL dictionary.json: {out_full.stat().st_size/1024:.0f} KB", flush=True)
    write_shards(full)

    # ---- single-file subset: top N by frequency + must-include words ----
    print("building subset...", flush=True)
    must = set(curated_keys)
    # Drill verbs + the 16 irregulars (from app code).
    app_js = (ROOT / "app" / "app.js").read_text(encoding="utf-8")
    for v in re.findall(r"\{ v: '([^']+)'", app_js):
        must.add(norm(v))
    v3 = (ROOT / "app" / "data" / "v3-content.js").read_text(encoding="utf-8")
    for m in re.finditer(r"es: '([^']+)'", v3):
        for t in re.findall(r"[a-záéíóúñü]+", m.group(1).lower()):
            if norm(t) in entries:
                must.add(norm(t))
    ranked = sorted(entry_list, key=lambda e: rank_of[norm(e["es"])])
    subset_keys = set()
    for e in ranked:
        if len(subset_keys) >= SUBSET_SIZE:
            break
        subset_keys.add(norm(e["es"]))
    subset_keys |= {k for k in must if k in entries}
    sub_entries = [e for e in entry_list if norm(e["es"]) in subset_keys]
    sub_reverse = {}
    for k, v in reverse.items():
        kept = [w for w in v if norm(w) in subset_keys]
        if kept:
            sub_reverse[k] = kept
    sub_examples = {k: v[:MAX_EXAMPLES_SUBSET] for k, v in examples.items()
                    if k in subset_keys}
    sub_inflected = {k: v for k, v in inflected.items()
                     if norm(k) in subset_keys}
    sub_wordlists = {
        "beginner": [w for w in beginner if norm(w) in subset_keys],
        "intermediate": [w for w in intermediate if norm(w) in subset_keys],
        "advanced": [w for w in advanced if norm(w) in subset_keys],
    }
    sub_meta = dict(meta)
    sub_meta["subset_note"] = (
        f"Single-file subset: the {len(sub_entries)} most frequent Spanish "
        "headwords by OpenSubtitles frequency (wordfreq), plus the full "
        "curated core list, all drill verbs, and every word used in the "
        "app's stories. The full dictionary lives in dictionary.json."
    )
    sub_meta["entry_count"] = len(sub_entries)
    sub = {
        "meta": sub_meta,
        "entries": sub_entries,
        "reverse": sub_reverse,
        "examples": sub_examples,
        "inflected": sub_inflected,
        "wordlists": sub_wordlists,
    }
    out_sub = OUT_DIR / "dictionary-subset.json"
    out_sub.write_text(json.dumps(sub, ensure_ascii=False, separators=(",", ":")),
                       encoding="utf-8")
    print(f"SUBSET dictionary-subset.json: {len(sub_entries)} entries, "
          f"{out_sub.stat().st_size/1024:.0f} KB", flush=True)
    print(f"subset examples: {len(sub_examples)} words, "
          f"subset inflected: {sum(len(v.split(',')) for v in sub_inflected.values())} forms, subset reverse: {len(sub_reverse)}")


def _split_list(items, n):
    """Split a list into n near-equal chunks by count."""
    k, m = divmod(len(items), n)
    return [items[i * k + min(i, m):(i + 1) * k + min(i + 1, m)] for i in range(n)]


def _split_dict(d, n):
    """Split a dict into n near-equal chunks by sorted key."""
    keys = sorted(d)
    k, m = divmod(len(keys), n)
    out = []
    for i in range(n):
        part = keys[i * k + min(i, m):(i + 1) * k + min(i + 1, m)]
        out.append({key: d[key] for key in part})
    return out


def write_shards(full):
    """Write the full dictionary as shards (app/data/dict-*.json).

    The combined dictionary.json is ~27 MB, too large to push through the
    GitHub API in a single request, so the multi-file app loads these shards
    instead (see app.js loadDictionaryShards). Each shard stays under ~4 MB.
    The combined file is still written, for local use.
    """
    def dump(name, obj):
        path = OUT_DIR / name
        path.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")),
                        encoding="utf-8")
        print(f"SHARD {name}: {path.stat().st_size / 1024:.0f} KB", flush=True)

    dump("dict-meta.json", {"meta": full["meta"], "wordlists": full["wordlists"]})
    for i, part in enumerate(_split_list(full["entries"], 3), 1):
        dump(f"dict-entries-{i}.json", {"entries": part})
    for i, part in enumerate(_split_dict(full["reverse"], 2), 1):
        dump(f"dict-reverse-{i}.json", {"reverse": part})
    dump("dict-examples.json", {"examples": full["examples"]})
    for i, part in enumerate(_split_dict(full["inflected"], 2), 1):
        dump(f"dict-inflected-{i}.json", {"inflected": part})


if __name__ == "__main__":
    main()

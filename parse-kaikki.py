#!/usr/bin/env python3
"""Stream-parse the Kaikki.org Spanish Wiktionary dump (JSONL, one entry per line)
from stdin. Writes two compact outputs:

  data/kaikki-lemmas.jsonl — one JSON object per lemma:
      {"w": headword, "pos": part of speech, "g": [English glosses, max 4]}
  data/kaikki-forms.json — inflected form -> lemma, from Wiktionary
      "form_of" senses and "forms" arrays (plurals, gender variants,
      conjugated verb forms).

Entries that are themselves inflected forms (their senses carry "form_of")
are NOT kept as lemmas; they only feed the forms map.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT_LEMMAS = ROOT / "data" / "kaikki-lemmas.jsonl"
OUT_FORMS = ROOT / "data" / "kaikki-forms.json"

WORD_RE = re.compile(r"^[a-záéíóúñü]+(?:[ -][a-záéíóúñü]+)*$", re.I)
SKIP_POS = {"prefix", "suffix", "infix", "interfix", "character", "symbol", "punct"}
SINGLE_OK = {"a", "y", "o", "e", "u"}


def clean_gloss(g):
    g = " ".join(g.split())
    return g


def main():
    lemmas_out = OUT_LEMMAS.open("w", encoding="utf-8")
    forms = {}
    n_lines = n_lemma = n_form_entries = n_skipped = 0
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        n_lines += 1
        try:
            obj = json.loads(line)
        except json.JSONDecodeError:
            n_skipped += 1
            continue
        word = (obj.get("word") or "").strip()
        pos = obj.get("pos") or ""
        if not word or pos in SKIP_POS:
            n_skipped += 1
            continue
        if len(word) > 45 or not WORD_RE.match(word):
            n_skipped += 1
            continue
        if len(word) == 1 and word.lower() not in SINGLE_OK:
            n_skipped += 1
            continue
        senses = obj.get("senses") or []
        form_of = set()
        glosses = []
        for s in senses:
            for f in s.get("form_of") or []:
                w = (f.get("word") or "").strip()
                if w:
                    form_of.add(w)
            for g in s.get("glosses") or []:
                g = clean_gloss(g)
                if g and len(g) <= 90 and g not in glosses:
                    glosses.append(g)
        if form_of:
            # Inflected-form entry: feed the forms map only.
            for lemma in form_of:
                if lemma != word and WORD_RE.match(lemma) and len(lemma) <= 45:
                    forms.setdefault(word.lower(), lemma)
            n_form_entries += 1
            continue
        if not glosses:
            n_skipped += 1
            continue
        # Record "forms" array (plurals, feminine forms, conjugations) for the
        # inflected-forms index.
        for f in obj.get("forms") or []:
            form = (f.get("form") or "").strip()
            if form and form.lower() != word.lower() and WORD_RE.match(form) and len(form) <= 45:
                forms.setdefault(form.lower(), word)
        lemmas_out.write(json.dumps(
            {"w": word, "pos": pos, "g": glosses[:4]},
            ensure_ascii=False, separators=(",", ":")) + "\n")
        n_lemma += 1
        if n_lines % 100000 == 0:
            print(f"... {n_lines} lines, {n_lemma} lemmas, {len(forms)} forms", flush=True)
    lemmas_out.close()
    OUT_FORMS.write_text(json.dumps(forms, ensure_ascii=False, separators=(",", ":")),
                         encoding="utf-8")
    print(f"lines: {n_lines}, lemmas: {n_lemma}, form-entries: {n_form_entries}, "
          f"skipped: {n_skipped}, forms map: {len(forms)}")


if __name__ == "__main__":
    main()

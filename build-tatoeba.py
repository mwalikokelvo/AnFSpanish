#!/usr/bin/env python3
"""Build a token -> example-sentence-pairs index from Tatoeba data.

Inputs (in /tmp, downloaded from https://tatoeba.org/en/downloads):
  spa_sentences.tsv  (id, lang, text)   eng_sentences.tsv
  links.tar.bz2      (links.csv: sentence_id, translation_id)

Output: data/tatoeba-by-token.json
  {normalized_token: [[spanish_sentence, english_sentence], ...up to 3...]}
Sentences are taken shortest-first, so the pairs kept per token are the
shortest, most learner-friendly ones. Only sentences with an English
translation are kept. License: Tatoeba sentences are CC BY 2.0 FR
(verified on the downloads page, Dec 2026).
"""
import bz2
import json
import re
import subprocess
import tarfile
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent
TMP = Path("/tmp")
OUT = ROOT / "data" / "tatoeba-by-token.json"
MAX_PER_TOKEN = 3
TOKEN_RE = re.compile(r"[a-záéíóúñü]+", re.I)


def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return s


def load_sentences(path):
    out = {}
    with open(path, encoding="utf-8") as f:
        for line in f:
            parts = line.rstrip("\n").split("\t")
            if len(parts) >= 3:
                try:
                    out[int(parts[0])] = parts[2]
                except ValueError:
                    pass
    return out


def main():
    print("loading sentences...", flush=True)
    spa = load_sentences(TMP / "spa_sentences.tsv")
    eng = load_sentences(TMP / "eng_sentences.tsv")
    print(f"spa: {len(spa)}, eng: {len(eng)}", flush=True)

    # spa_id -> english text (first translation found; links stream in file
    # order, so keep the first and skip the rest).
    print("streaming links...", flush=True)
    spa_to_eng = {}
    tar = tarfile.open(TMP / "links.tar.bz2", "r:bz2")
    member = tar.getmembers()[0]
    f = tar.extractfile(member)
    n_links = 0
    for raw in f:
        line = raw.decode("utf-8", "replace").rstrip("\n")
        if not line:
            continue
        a, _, b = line.partition("\t")
        try:
            a, b = int(a), int(b)
        except ValueError:
            continue
        n_links += 1
        if a in spa and b in eng and a not in spa_to_eng:
            spa_to_eng[a] = eng[b]
        elif b in spa and a in eng and b not in spa_to_eng:
            spa_to_eng[b] = eng[a]
    print(f"links scanned: {n_links}, spa sentences with English: {len(spa_to_eng)}", flush=True)

    # Index pairs by normalized token; shortest sentences first.
    print("indexing by token...", flush=True)
    pairs = sorted(
        ((spa[i], e) for i, e in spa_to_eng.items()),
        key=lambda p: len(p[0]),
    )
    by_token = {}
    for es, en in pairs:
        if not (12 <= len(es) <= 130 and len(en) <= 140):
            continue
        if re.search(r"[0-9]{4}|https?://|www\.|@", es):
            continue
        toks = {norm(t) for t in TOKEN_RE.findall(es)}
        for t in toks:
            if len(t) < 2:
                continue
            lst = by_token.setdefault(t, [])
            if len(lst) < MAX_PER_TOKEN and [es, en] not in lst:
                lst.append([es, en])
    print(f"tokens with examples: {len(by_token)}", flush=True)
    OUT.write_text(json.dumps(by_token, ensure_ascii=False, separators=(",", ":")),
                   encoding="utf-8")
    print(f"wrote {OUT} ({OUT.stat().st_size/1024:.0f} KB)")


if __name__ == "__main__":
    main()

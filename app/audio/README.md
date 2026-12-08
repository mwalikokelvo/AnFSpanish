# AnF Spanish — Audio

Real neural text-to-speech clips for the v5 app, generated offline Dec 7, 2026.

## Engine & voice

- **Engine:** Piper 1.9.0 (free, offline, no key) with espeak-ng 1.51 for phonemization
- **Voice:** `es_ES-davefx-medium` — Spanish (Spain), 1 speaker, medium quality, 22,050 Hz
  - Download: https://huggingface.co/rhasspy/piper-voices (es/es_ES/davefx/medium)
- **Format:** MP3, libmp3lame, 96 kbps, mono, 22.05 kHz

## License

The davefx voice dataset is **CC0** (public domain) — see its model card
(`es/es_ES/davefx/medium/MODEL_CARD` in rhasspy/piper-voices). The voice model
is finetuned from the rdh base model (also CC0). Piper itself is MIT-licensed.
No attribution is required, but the voice is credited here anyway.

## Contents

| Group | Clips | Duration |
|---|---|---|
| Stories (`stories/`) — 6 micro-stories, sentence by sentence | 68 | 3.53 min |
| Words (`words/*-word.mp3`) — 248 curated words | 248 | 2.29 min |
| Example sentences (`words/*-sentence.mp3`) | 248 | 6.88 min |
| **Total** | **564** | **12.70 min** |

Total size: **9.77 MB** (564 files).

## Sources

- Stories: `app/data/v3-content.js` (`ANF_V3.STORIES`: market, phone,
  restaurant, apartment, train, grandmother). Sentences were split with a
  quote-aware splitter (a `.`/`!`/`?` only ends a sentence when it is outside
  `« … »` quotes), and the split was verified by rejoining to the original text.
- Words: `data/curated-core.json` (`pairs`, 248 words) and
  `data/example-sentences.json` (every word has an example sentence — none skipped).
- Slugs: word lowercased, accents stripped, spaces → `-`
  (e.g. `buenos días` → `buenos-dias`, `adiós` → `adios`).

## Files

- `manifest.json` — the index the app reads (also mirrored as
  `app/data/audio-manifest.js` as `var ANF_AUDIO_MANIFEST = …;`)
- `stories/<story>-NN.mp3` — story sentences, numbered in story order
- `words/<slug>-word.mp3` — the word itself
- `words/<slug>-sentence.mp3` — its example sentence

## Regenerating

The voice model is not shipped in this folder (63 MB). To regenerate, download
`es_ES-davefx-medium.onnx` + `.onnx.json` from rhasspy/piper-voices
(es/es_ES/davefx/medium), install `piper-tts` + `espeak-ng`, and rerun the
generation script (kept with the build notes, not in this folder).

## Mexico voice (`mx/`)

A second voice set lives in `mx/`, same engine and format, voice
`es_MX-ald-medium` (Spanish, Mexico; dataset Unlicense, base CC0 — see
`mx/README.md` for the full story):

- Core: the same 248 words + 248 sentences + 68 story sentences (564 clips).
- Extension: top 2,000 subset words by frequency beyond the curated 248,
  + example sentences where they exist (3,971 clips).
- Manifests: `mx/manifest.json` (+ `app/data/audio-manifest-mx.js`) and
  `mx/manifest-ext.json` (+ `app/data/audio-manifest-mx-ext.js`).
- Regenerate with `../../gen-mx-audio.py`; verify with
  `../../verify-mx-audio.py`. The Spain clips in this folder are never
  touched by that script.

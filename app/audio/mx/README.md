# AnF Spanish — Audio (Mexico voice)

Real neural text-to-speech clips in Mexican Spanish, generated offline
Dec 7, 2026.

## Engine & voice

- **Engine:** Piper 1.9.0 (free, offline, no key) with espeak-ng 1.51 for
  phonemization (espeak voice `es-419`, Latin American Spanish)
- **Voice:** `es_MX-ald-medium` — Spanish (Mexico), 1 speaker, medium
  quality, 22,050 Hz
  - Download: https://huggingface.co/rhasspy/piper-voices
    (es/es_MX/ald/medium)
  - Model file kept at `spanish-dict-clone/voices/es_MX-ald-medium.onnx`
    (63 MB, not shipped in this folder)
- **Format:** MP3, libmp3lame, 96 kbps, mono, 22.05 kHz (same as Spain set)

## License

The ald dataset is released under the **Unlicense** (public domain) — see
its model card (`es/es_MX/ald/medium/MODEL_CARD` in rhasspy/piper-voices).
The voice is finetuned from the rdh base model (CC0). Piper itself is
MIT-licensed. No attribution is required; the voice is credited here anyway.

The other Mexican Piper voice is `es_MX-claude-high` (dataset Apache-2.0);
ald-medium was chosen to match the Spain set's medium-quality tier and its
public-domain dataset.

## Contents

| Group | Clips |
|---|---|
| Core (`manifest.json`) — the same 248 curated words, their 248 example sentences, and the 68 story sentences as the Spain set | 564 |
| Extension (`manifest-ext.json`) — top 2,000 subset words by OpenSubtitles frequency (wordfreq) beyond the curated 248, + their example sentence where one exists (1,971 of 2,000) | 3,971 |
| **Total** | **4,535** |

The extension's "top 2,000" are the 2,000 most frequent *unique headwords*:
wordfreq's list contains accent variants of the same headword (de/dé,
el/él, si/sí, mas/más, este/éste/esté), which were deduped to the first
(most frequent) occurrence — they are pronounced identically. 29 of the
2,000 have no example sentence in the subset data (mostly function words
and proper names), so they have a word clip only.

## Files

- `manifest.json` — index for the core set (same shape as the Spain
  manifest: `words` keyed by word, `stories` by story; also mirrored as
  `app/data/audio-manifest-mx.js` as `var ANF_AUDIO_MANIFEST_MX = …;`)
- `manifest-ext.json` — index for the extension set (`words` only, keyed by
  word; `sentenceFile`/`sentenceText` are null where no example exists;
  mirrored as `app/data/audio-manifest-mx-ext.js` as
  `var ANF_AUDIO_MANIFEST_MX_EXT = …;`)
- `stories/<story>-NN.mp3` — story sentences, same filenames as Spain set
- `words/<slug>-word.mp3` — the word itself
- `words/<slug>-sentence.mp3` — its example sentence

Slug rule (same as v5): lowercase, accents stripped (ñ → n), spaces → `-`.
Collisions get a `-2`, `-3`… suffix in frequency order (e.g. the extension's
`una` is `una-2-word.mp3` because the core's `uña` already owns
`una-word.mp3`). The manifest is the source of truth for filenames.

## Regenerating

`../../gen-mx-audio.py` (repo root) regenerates everything; it is
resume-safe (skips mp3s with a real ffprobe duration). Verify with
`../../verify-mx-audio.py` (ffprobes every clip, checks manifests match
disk exactly). The Spain clips in `../words/` and `../stories/` are never
touched.

## Not yet covered

- New stories written after Dec 7, 2026 (content specialist's pass) have no
  Mexico clips yet — a later pass once those stories land.
- Full 12,000-word subset coverage was measured and judged impractical (see
  parent README): ~22,000 clips, ~355 MB, ~4 hours of synthesis.

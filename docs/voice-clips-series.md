# Recorded clips for the measured series + graded A1 (Dec 17, 2026)

The front-door reading paths were written after the Dec 7, 2026 clip
passes, so Listen there always fell back to the browser's device voice.
This pass reruns the repo's own offline Piper tooling over them. No live
engine, no model shipped, no download added, no `app.js` change: the
existing exact-text manifest lookup finds the new entries.

## What now has a recorded voice

| Unit | Sentences | New clips per voice |
|---|---|---|
| Measured series Level 0, *La maleta de los sombreros*, chapters 1–8 | 369 | 360 distinct texts |
| Graded stories, A1, all 6 stories | 60 | 59 (one sentence already had a word-example clip, reused) |
| **Total** | **429** | **419 Spain + 419 Mexico** |

10 sentence occurrences per voice reuse an existing or earlier clip of the
identical text instead of shipping a duplicate recording. Manifest story
ids are the readers' own pseudo-ids (`graded-series-valdeluz-1-c1` …
`graded-<story>-A1`) and entries are the authored sentence strings in
authored order, read straight from `series-valdeluz.js` /
`graded-stories.js` — never re-split from joined text, so exact-text
lookup cannot drift. Chapter questions have no Listen button and were not
recorded.

## Engine, voices, licence — same as the existing 11,371 clips

- Piper 1.9.0 offline, MP3 libmp3lame 96 kbps mono 22.05 kHz.
- `es_MX-ald-medium` (default voice; dataset Unlicense, base CC0) and
  `es_ES-davefx-medium` (dataset CC0); Piper itself MIT. Full credits in
  `app/audio/README.md` and `app/audio/mx/README.md`.
- The model files are SHA-256 pinned in `gen-series-graded-audio.py` to
  the exact files that generated the earlier clips; a different file under
  the same name is refused rather than quietly changing the voice. Models
  (~63 MB each) stay out of the repo and out of every build.

## Measured cost

- Spain: 419 clips, 12,306,668 bytes (11.7 MiB), 16.4 min, avg 29.4 KB.
- Mexico: 419 clips, 14,138,907 bytes (13.5 MiB), 19.0 min, avg 33.7 KB.
- Repo audio: 11,371 → 12,209 clips. Native builds bundle audio, so the
  ~342 MB APK grows by roughly the full 26.4 MB (MP3 does not deflate) to
  ~368 MB until the Opus phase in `docs/APK-SIZE.md` is approved by ear —
  at the measured 0.254 ratio this pass would be ~6.7 MB there. Web pays
  ~45 KB more precached manifest per voice; clips are fetched per sentence
  and still never service-worker cached. `audio-packs-manifest.json`
  updated with the new pack sizes/hashes.

## Verified / not verified

Verified: every clip ffprobe/ffmpeg-checked — duration 0.84–8.39 s, none
silent (mean volume −19.7 to −12.6 dB), chars/second in a plausible
speech band with no truncation outliers; `verify-series-graded-audio.js`
proves 429/429 exact-text coverage in both voices, manifest order equals
authored order, JSON/JS mirrors agree, no missing or implausibly small
files; older manifest words/stories byte-identical.

UNVERIFIED: real-device playback and the user's ears (dialogue dashes,
« » quotes and inverted marks are in the text Piper read), native bundle
size after a real build, web clip latency.

## Still device voice, honestly labelled (later passes, estimated)

Estimates calibrated on existing story clips (741 bytes/char Spain,
872 Mexico), both voices:

| Remainder | Sentences | Est. size |
|---|---|---|
| Graded A2 | 60 | ~5.6 MB |
| Graded B1 | 60 | ~9.8 MB |
| Graded novel A1 / A2 / B1 | 100 each | ~5.2 / 10.6 / 16.4 MB |
| Frames, circles, retell, micro-lessons, dictionary long tail | not counted here | count before promising |

Imported books stay on-device voice only, always. A device voice is never
labelled recorded; the user's own voice slot still does not exist until a
real recording does.

Regenerate: `python3 gen-series-graded-audio.py` (resume-safe), then
`node verify-series-graded-audio.js .` and `python3 scripts/audio-packs.py`.
Bump the service-worker `CACHE` whenever manifests change, or the web app
keeps the stale precached index.

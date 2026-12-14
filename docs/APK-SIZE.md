# APK size: the better way (measured Dec 12, 2026)

Dilemma: 342 MB APK, full offline valued, private sideload, no stores, no
spending. Measured on this repo, not estimated from brochures.

## Where the bytes are (proven)

- Audio: 11,371 MP3 files, 320.7 MiB, ~96 kbps (sampled `ffprobe`).
  - `app/audio/mx/stories` 132.7 MiB (3,204 files), `app/audio/stories` (Spain) 112.8 MiB (3,204)
  - `app/audio/mx/words` 68.4 MiB (4,467), `app/audio/words` (Spain) 6.8 MiB (496)
- Dictionary JSON: 29.7 MiB raw, 7.3 MiB gzip-9. The APK zip already
  deflates it, so dictionary compression buys ~nothing in the APK; sharding
  only helps memory/lazy-load, not install size.
- Rest of APK (code, native lib, assets): roughly 14 MB by subtraction.

## Opus re-encode prototype (proven on a 24-file random sample)

Speech does not need 96 kbps MP3. Mono Opus at 24 kHz sample rate:

| Encode | Sample ratio | Projected all-audio | Projected APK* |
|---|---|---|---|
| MP3 today (~96k) | 1.000 | 320.7 MiB | 342 MB |
| Opus 32k | 0.336 | 107.7 MiB | ~129 MB |
| Opus 24k | 0.254 | 81.4 MiB | ~103 MB |
| Opus 16k | 0.174 | 55.8 MiB | ~77 MB |

*Audio + ~7 MB dictionary (deflated) + ~14 MB rest. Estimated until a real
build is measured. Quality at 24k Opus for clean speech is normally
transparent; 16k is intelligible with slight artefacts. The user's ears on their
phone are the gate — A/B samples before committing.

## Recommendation: two phases, no dilemma

Phase 1 (do first, zero UX change): re-encode all bundled audio to Opus
24k mono, keep everything bundled. ~103 MB APK, still full offline, both
dialects, no downloader, no account, no new failure modes. WebView2/Chromium
and modern Android WebView play Opus-in-Ogg; verify on the user's phone and
the Windows/Linux builds before release (UNVERIFIED until then).

Phase 2 (only if <50 MB install is wanted): packs on top of Opus.
- Core install: app + dictionary + word audio both dialects (Opus ~19 MiB)
  ≈ 40 MB. Works offline for dictionary/drills immediately.
- Story packs: Mexico ~33.7 MiB, Spain ~28.6 MiB (Opus 24k projections),
  downloaded once from the GitHub release, then offline forever.
- Downloader rules: no account, resumable (HTTP Range), SHA-256 per pack
  from `scripts/audio-packs.py` manifest, size shown before download,
  delete-pack button, TTS fallback while a pack is missing, storage honesty
  in About (installed + packs + free space).
- Per-story packs are possible later (each story ~1-2 MiB Opus) but start
  per-dialect: two packs, simple mental model.
- Delta updates: pack manifest is versioned; only changed packs re-download.
  Split APKs / Play asset delivery do not apply (sideload, no store).

## 16 KB page size

Separate from size: native lib LOAD align is 4 KB, not 16 KB ready (proven
in PR #54 audit). Fix is NDK r28 or linker flags + CI alignment assert,
size-neutral, but it touches workflow/CI files — user go-ahead needed
separately. Do not bundle that decision into the audio choice.

## Tooling

`python3 scripts/audio-packs.py` prints pack sizes and writes
`audio-packs-manifest.json` (per-pack file count, bytes, SHA-256 of the
sorted file list + per-file hashes with `--hashes`). Use it to build and
verify packs; never hand-edit the manifest.

# Changelog

All notable changes to AnF Spanish. The web app has no version numbers;
versions here are for the native app releases on GitHub. Release notes are
generated from the matching section below by `scripts/release-notes.py`,
so keep one `## [x.y.z]` section per release.

## [Unreleased]

- **Android home-screen widget** (not released; device UNVERIFIED): streak,
  words due and today, from a small snapshot the app writes into its own
  private storage — counts, dates and due times only, no word lists or book
  text, no permission, nothing leaves the phone. Android refreshes widgets
  at most every ~30 minutes and may delay further, so the widget recounts
  due words when it renders, never shows yesterday's steps as today's or a
  dead streak as alive, and always says when it was last updated. Tap opens
  the app. See `docs/home-screen-widget.md`.

## [1.0.0] — 2026-12-11

First native release. The same app as the website, packaged with Tauri v2
for Windows, Linux and Android and published on GitHub Releases — private
sideload distribution, no app stores, no spending.

### Added

- **Native shell (`src-tauri/`):** the existing `app/` web app embedded in
  a Tauri v2 wrapper ("AnF Spanish", `com.alwaysnforever.anfspanish`).
  Everything is bundled — dictionary data, lessons, stories and all
  ~11,400 audio clips (~372 MB) — so a fresh install works fully offline
  with no first-run download. Progress persists in the webview's per-app
  local storage, as in the browser.
- **External links open in the system browser** in the native app (Ko-fi
  tip jar, GitHub feedback), via the opener plugin allowlisted to
  `ko-fi.com` and this repo's GitHub pages. Web behaviour is unchanged.
- **Release workflow (`.github/workflows/release.yml`):** manual dispatch
  with a version input; builds the Windows NSIS installer + portable zip,
  the Linux AppImage and the Android APK (aarch64), refuses to publish
  unless every artifact is present (matrix check), and publishes
  `v<version>` with `SHA256SUMS` and these notes. The APK is signed from
  the `ANDROID_KEYSTORE_*` repo secrets when set, otherwise debug-signed
  and flagged in the notes.
- **Native CI (`.github/workflows/native.yml`):** Linux build with the
  full frontend embedded; Windows and Android compile checks against a
  stub frontend (embedding is proven on Linux). The Android project is
  generated in CI (`tauri android init`) and patched by
  `scripts/patch-android.py` (release signing from secrets, microphone
  permission for Speak/Shadow); it is not committed.
- App icons generated from the existing `app/icons/icon-512.png`.

### Notes

- **iOS:** web-first for now (anf-spanish.vercel.app, add to Home Screen);
  an AltStore sideload build is a later phase. No Apple Developer account,
  no spending.
- **Local AI** (Ollama/Whisper) is a later phase and does not block this
  release; the web build stays AI-free.
- Trade-off of bundling everything: each download is ~350–400 MB and every
  content update means a new full download. The alternative — a small
  shell plus a downloadable content pack — adds a first-run download that
  can fail and leave a fresh install not fully working, so it is deferred
  until download size actually hurts (see COORDINATION.md).

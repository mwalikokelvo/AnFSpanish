# Voices, honestly — what Listen actually plays

Audit from a real-use screen recording (Dec 17, 2026) plus the code.

## There is no live Piper engine in the app

The Dec 7, 2026 voices are **pre-generated MP3 clips**, not a model:
Piper 1.9.0 ran offline once (`es_MX-ald-medium` Mexico, default;
`es_ES-davefx-medium` Spain), the ~63 MB models were never shipped,
and there is no WASM/ONNX in the repo (see `app/audio/README.md`).
11,371 clips exist. A clip plays only when the requested text matches
a manifest entry **exactly**; everything else is the browser's own
`speechSynthesis` device voice. Web and native run the same code —
native bundles the clips, web fetches them (audio is never cached by
the service worker).

## Heard vs promised in the recording

| Path | What played | Why |
|---|---|---|
| Reader key sentence (library story) | Recorded Piper clip | Exact manifest sentence |
| Reader listen-all (library story) | Recorded clips, sentence by sentence | Exact sentences, with highlight |
| Today "Listen" (whole story) | Device voice, one long utterance | Full story text is in no manifest; silent fallback, no stop |
| Word of the day (rare headword) | Device voice | Word outside the clip set |
| Read-aloud line | Device voice | Authored daily line, no clip |
| Graded / series / novel / frames / circles | Device voice | Written after the clip passes; no clips yet |
| Dictionary common words/sentences | Recorded when covered (248 curated + top-2,000 Mexico ext), else device | Exact match |
| Imported books | On-device voice only, refused otherwise | Privacy: text never leaves the device |

"Playing…" lingered because it was a label, not a control: no stop,
a whole story as one device utterance (browsers also drop `onend` on
long utterances), and no word about which voice was speaking. It was
not a model download — there is no model.

## Fixed now (no download added)

- Every Listen button becomes **Stop · recorded voice** /
  **Stop · device voice** / **Stop · on-device voice** while playing.
  A clip that fails and falls back changes the label — no silent
  substitution, ever. Tapping it stops audio, synthesis and any
  listen-all sequence; only one thing plays at a time.
- Utterance watchdog: the button recovers even if `onend` never fires.
- Today listens sentence by sentence (clips where they exist), never
  one whole-story utterance.
- Device voice picked deliberately: exact locale (es-MX/es-ES),
  natural voices preferred, novelty voices refused; local-only stays
  local-only for imported books.
- Clip lookup indexed once instead of scanning every manifest per line.

## Gated, with numbers (not shipped here)

- **Clips for graded/series/novel text** — the real fix for the front
  door: rerun the existing offline Piper pass over the new sentences.
  Cost is repo/download size per sentence (~30–60 KB MP3 each at
  96 kbps), zero runtime model. Needs a generation lane, not a UX PR.
- **Live Piper WASM** — ~63 MB model per voice plus runtime, on-tap
  SHA-pinned download only, never bundled silently. Only worth it if
  arbitrary text (dictionary long tail, user sentences) must sound
  like the recorded voice; clips cover the reading paths cheaper.

## The user's own voice slot (design only — nothing faked)

The user wants their own deep voice in the voice pack; a reading
script exists, **no recording exists yet**, so no slot ships. Design,
shared with AnFBooks: original samples recorded by the user stay the
source of truth; any clone is built on-device from those samples,
labelled "your voice" only when it really is, with the device/recorded
voice named honestly on every fallback. No placeholder voice is ever
shipped as the user's, and samples never enter this repo or a cloud
TTS without the user's explicit word.

UNVERIFIED: phone/native audio, real device-voice quality per browser,
clip coverage after any future generation pass.

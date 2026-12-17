# Graded stories — harvest and gated queue (Dec 15, 2026)

Study inputs: a TwinText screen recording and a bilingual graded-novel
format example, both supplied by the user. Ideas and format only — no
copied text, art, code or look. All story text in this app is original.

## Built in the graded-stories slice (AnFSpanish)

- Cover-led graded library: same original plot at A1 / A2 / B1,
  sentence-per-line reader, tap-word deconstruction, per-line English
  reveal, comprehension questions with checked answers, chapter
  glossary feeding Review, listen via the existing audio/TTS route,
  continue-reading progress (% + last level) saved on device.
- Spanish first, translation as a check after reading/questions —
  the graded-novel loop, without any published text.
- Direction (Spanish → English) labelled on the library and reader.
- Rejected: PRO locks, paywalls, empty 0-everywhere first run — the
  library opens full and free.

## Built in the home-loop slice (AnFSpanish)

- Home loop surface: Explore opens with continue-reading (story,
  level, % + progress bar), next-story suggestion, today's streak /
  retrieval / deck words / points, and the three card queues.
- Cards split with live counts from the on-device deck: Ready to
  learn (new, reps 0) vs Ready to practice (due, already practised)
  vs Games from your words (own-deck multiple-choice game). Each
  tile routes into the existing Review flow. A fresh profile is
  welcomed with a suggested story but never has cards written for
  it (the original starter auto-seed blocked the empty-deck
  vocabulary restore and was removed; installs start empty,
  existing decks — including starters an older build wrote — are
  never removed).
- Analytics in More: total cards, day streak, active days, and a
  Monday-first month calendar from an on-device activity log
  (visits, reading, reviews, cards), backfilled once only from
  dated evidence the app already kept.
- Allocation: AnFSpanish owns this loop; the cards-split +
  analytics-calendar pattern (queue tiles with live counts,
  activity log, calendar) is reusable in AnFBooks as a shared
  core later — ship each app only its slice.

## Built in the per-story offline slice (AnFSpanish)

- Each graded story card and the reader show offline state checked
  live against Cache Storage — every file the reader needs to boot
  (shell + data/graded-stories.js with all levels, questions and
  glossary) must actually be stored on the device before "Offline
  ready ✓" appears. No stored flag, no faked download.
- Architecture truth, stated in the library: all graded stories
  travel in one small on-device file, so they become ready together;
  "Make available offline" downloads exactly the reader core into a
  dedicated cache the service worker now preserves across shell
  updates, then re-checks before claiming ready. A failed download
  says so and leaves the button to retry.
- Scope, stated in the library: reading, questions and glossary
  work offline; recorded audio and full dictionary lookups still
  need a connection. Ready also requires an active service worker
  (cached files alone open nothing offline) and the cached stories
  file must really contain the stories, not a portal page.
- Native shell reads "On this device ✓" (bundled); single-file build
  reads "In this file ✓"; a browser without Cache Storage says the
  state can't be checked instead of guessing.
- Allocation: AnFSpanish owns this; the checked-state pattern
  (verify against real storage, dedicated preserved cache) is
  reusable in AnFBooks later — ship each app only its slice.

## Built in the ten-chapter graded novel slice (AnFSpanish)

- One original continuous novel, *El cuaderno de la abuela Rosa*:
  10 chapters, each chapter the same plot at A1 / A2 / B1 with
  measured rising sentence length, Spanish first, sentence-per-line,
  tap-word deconstruction + Save to Review, listen, 4 comprehension
  questions, 8-word glossary, full English only after attempting.
  Original text only — no published novel text or look.
- Novel is data + chapter grouping over the graded reader, not a
  second reader: chapters travel in the same
  `data/graded-stories.js` file, so the checked offline state from
  the offline slice covers the novel truthfully.
- Continue-reading across chapters: novel progress % on the cover
  card, per-chapter progress, prev/next chapter in the reader,
  level switching keeps the reader's sentence place, and the Home
  loop continue/suggestion pool includes novel chapters.
- Allocation: AnFSpanish owns the graded novel; the
  chapter/progress core (chapter list, overall %, next-chapter,
  place-keeping) is reusable in AnFBooks later — ship each app
  only its slice.

## Built in the personal book import slice (AnFSpanish)

- Import the user's own book file from the device in Stories:
  TXT (UTF-8, Windows-1252 fallback), EPUB and PDF (text layer), up
  to 20 MB / 2,000 pages, parsed
  on-device into chapters/sentences and stored only in IndexedDB on
  the device. Library card with continue-reading %, delete from
  device, offline reading after import. Reader reuses the graded
  reader: Spanish-first sentence-per-line, tap-word dictionary
  deconstruction + Save to Review, listen via the existing route,
  chapter list + prev/next.
- English help stays on-device: a bilingual PDF's own English is
  paired on-device (stopword/diacritic classification, alternating
  pattern) and shown labelled "From your book"; otherwise the
  offline dictionary gloss, labelled word-by-word (unknown words
  marked, honest unavailable state). English-only lines are muted
  and labelled English, never glossed or read aloud as Spanish.
  Imported text is never sent to online translation or cloud
  explain — cloud explain is disabled for imported books, and
  listen uses local voices only.
- Safety: EPUB guards mirror the AnFBooks document core (mimetype
  check, per-entry caps enforced while unpacking, ".." rejection)
  plus entry-count / total-uncompressed / compression-ratio caps;
  XHTML is reduced to plain text (script/style removed whole, tags
  and event handlers dropped) and rendered only via textContent.
  Malformed, encrypted, oversize and unsupported files get honest
  in-app errors. No imported text ever leaves the device, enters
  the repo, or is analysed; test fixtures are a synthetic original
  sample book only.
- Allocation: `app/book-import.js` is the shared import/parse +
  storage core designed for AnFBooks reuse (same guards, same
  chapter/sentence shape); AnFSpanish ships its reader slice only.
  AnFBooks already imports EPUB/PDF in its own stack — reuse its
  guard patterns (done), do not fork its parsers blindly.
- PDF slice (built after TXT/EPUB, same release): vendored Mozilla
  pdf.js 6.5.438, Apache-2.0, minified main + worker only
  (`app/vendor/pdfjs-6.5.438/`, version + SHA-256 pinned in its
  README; ~1.75 MB raw, ~516 KB gzip). Lazy-loaded on the first PDF
  pick only — never SW-precached, never in the offline core;
  cache-first in the preserved `anf-spanish-pdf` cache in the PWA
  (first web import needs network once, stated in the UI), bundled
  asset in the native shell, honestly unavailable in the
  single-file build. Extraction only: no rendering, no
  annotation/form/scripting layers (`enableXfa: false`,
  `disableFontFace: true`; this version has no `isEvalSupported`
  option — the CVE-2024-4367 eval path was removed upstream), so
  PDF JavaScript never runs. Parsing runs in a real module Worker
  handed to pdf.js as `workerPort` — no main-thread fallback; if
  the worker cannot start, import fails honestly. Cleanup
  (lines, header/footer + page-number strip, de-hyphenation,
  outline/heading/page-chunk chapters, ES/EN classification +
  pairing) is pure functions in `app/book-import.js` over the
  extracted `{page, items}` shape, shared-core ready for AnFBooks.
  Scanned/image-only PDFs fail honestly (no OCR claim),
  password-protected PDFs fail honestly, partial text imports with
  a textless-page count; progress + cancel during extraction.
  Sentences may be `{es, en}` / `{es, lang: 'en'}` objects alongside
  the plain strings TXT/EPUB already used. UNVERIFIED: real device,
  the user's own book (never a repo fixture), Tauri CSP/WebView
  worker behaviour.

## Gated queue (outcome + pass/fail attached, ready to claim)

Allocation: AnFSpanish owns the learning loop; cards/analytics
patterns are reusable in AnFBooks later (shared core, ship the slice
each app needs).

1. **Personal book import — PDF slice: built** (see above).
   Remaining: on-device verification with the user's own book (his
   tap, never a fixture), Tauri CSP/WebView worker check, and a
   later password-prompt slice if wanted. AnFBooks can reuse the
   cleanup/classification/pairing core; it already has its own
   pdf.js route, so no second engine copy.

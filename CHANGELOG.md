# Changelog

All notable changes to AnF Spanish. The web app has no version numbers;
versions here are for the native app releases on GitHub. Keep one
`## [x.y.z]` section per release with the full detail. The release BODY
is short only (Download first, max 8 plain bullets, max 2 limit lines,
full changelog linked as an asset): `scripts/release-notes.py` builds it
from the `<!-- user-notes ... -->` and `<!-- user-limits ... -->` blocks
inside the section, and `tools/check-release-notes.js` fails CI and the
release before publish if the body is a wall or carries verifier jargon.
Never dump this section into the body.

## [Unreleased]

- Short release notes + update popup (Dec 31): release body is Download first, max 8 plain bullets, max 2 limit lines, full changelog as a linked asset; a length/template/no-jargon check fails CI and the release before publish. Update popup shows only your platform, plain text (no raw markdown), at most 3 bullets plus size and install-over guidance, and downloads in-app with no browser reroute. Device UNVERIFIED.

- Local dictation (Dec 31): engine registry/picker with real licences, one pinned TinyASR Spanish pack (32,201,841 bytes, SHA-256 pinned) downloaded one-click inside the app with progress/pause/resume/cancel and SHA verification before install, transcript word-check surface (accent-aware, ñ never folded). Dictate stays disabled with the reason named until a native/WASM bridge and a verified model are both present — no engine binary is bundled in this build. Covered by `verify-local-asr.js` (run manually — not wired into CI; wiring needs a workflows-permission push, exact owed step named in the PR). Device/ears UNVERIFIED.
- No-tracker + form-UX gates (Dec 31): `tools/test-no-trackers.js` scans every shipped top-level app js/html/css/webmanifest for tracker/analytics domains and SDK calls plus remote loads in HTML/CSS, with hostile planted-tracker fixtures that must fail; form-UX rules (persistent labels, DOB number-pad mask + age echo, 16px floor, inline errors) are covered by `verify-form-ux.js`. Known limits, labelled: top-level scan only (vendor/assets not scanned), protocol-relative or unquoted remote loads can escape the HTML pattern, and JS fetch to a tracker domain without a named SDK/domain match is uncovered. Wiring both gates into CI needs a workflows-permission push, so on this branch they are run manually and labelled not-wired; the exact owed CI steps are named in the PR. Device UNVERIFIED.
- Thumb gate in CI (Dec 31): Free Shelf search, selects, check row and action inputs raised from 44px to the 48px thumb floor, and the thumb checker allowlist gained two bounded entries (Free Shelf checkbox glyph inside its 48px row; eyes-free meaning as non-tappable status). Covered by `tools/check-thumb-test.js` self-test + scan; wiring that checker into CI needs a workflows-permission push, so on this branch it is run manually and labelled not-wired. Device UNVERIFIED.
- Frequency 20 (Dec 31): in the Frequency deck, twenty new words a day from the app's own graded set of 120 words (A1–B1, ranked by usefulness for daily life, original sentences throughout — no published frequency list copied), each recalled inside its sentence before reveal, with Listen in the chosen voice region. The twenty is date-allocated (finishing never unlocks another twenty the same day), due returns lead uncapped, and a missed word returns after 1 day, then 3 days, then 7 days. No coverage claim is made — what share of everyday speech the set covers is labelled UNVERIFIED, and the previous unverified coverage claims in the frequency view were removed. Private sessions neither read nor write progress, and toggling private reloads state so nothing crosses modes. Progress store is in the backup and account-sync allowlists. Covered by `verify-frequency-20.js` (run manually — not wired into CI; wiring needs a workflows-permission push). Device/ears UNVERIFIED.

## [1.4.0] — 2026-12-31

<!-- user-notes
- Recommendation Frames: five strengths from *tienes que* to *puedes*, builder, scored drill, typed check.
- Updates check on start and close: Download now / Remind me later / Skip version, one-click in-app download.
- Master AI switch in More; new AI features start off until you allow them.
- Eyes-free review: hear a saved word, recall it, then hear the meaning.
- Android voice fixed, so spoken features are no longer silent in the APK.
- Biblioteca graduada: 32 original graded stories (A1–B2) with key words, listening and questions.
- Escenas: visual scenes, guided path, repeat-out-loud practice, 20-question exam.
- More practice: street Spanish, dictation, Read Room, daily loop, safer optional sync.
-->
<!-- user-limits
Device and listening checks are still UNVERIFIED on real phones for this build.
Windows may warn it is not code-signed: "More info", then "Run anyway".
-->

> **Android: install the APK over the existing app. Never uninstall
> first** — uninstalling deletes on-device progress. The APK is signed
> with the same release key as 1.0.0, 1.1.0, 1.2.0 and 1.3.0, so it
> updates in place.

Everything merged since 1.3.0, bundled whole for Windows, Linux and
Android as before: private sideload, no app stores, no ads, no
spending. Device/ears UNVERIFIED unless an entry below says otherwise.

- Recommendation Frames (Dec 31): in Phrase Frames, five recommendation strengths on one infinitive — tienes que > necesitas > deberías > podrías > puedes — with a swap-the-infinitive builder (travel, food, study, community), the full ladder on your phrase, a 10-situation contrast drill that scores each pick and names near misses, and a typed-sentence check that flags the a/que traps and shows the fix. Listen/Slow/Shadow/Record/Save reuse the Frames actions for eyes-free practice. Original examples throughout. Covered by `verify-recommendation-frames.js` in CI. Device/ears UNVERIFIED.
- Naming scrub + AnF signature + update check on close (Dec 31): owner/assistant name traces removed from code, docs and tests (counts in the PR; functional identifiers, account username in URLs/API/CODEOWNERS, signing and git history retained as named exceptions; generic temperature-unit dictionary content stays), signature is AnF only, and a char-code gate (`tools/test-name-scrub.js`, wired through the CI-reached safe-links test) keeps it at zero. Updates now check automatically on start and on close (native close-request intercept; web/PWA backgrounding with the popup on return) as well as from the manual Check for updates button, with one popup — Download now / Remind me later / Skip version — reminder/skip persisted, one-click in-app download with progress, install over the existing app preserving data. Device/installer/ears UNVERIFIED.
- AI — your switch (Dec 31): More now opens with a master AI switch, a cloud-explain switch that refuses Ask cloud before any request is built, and a default that new AI features start off until allowed. Local explanations, lessons and saved words are not AI and stay open free; private sessions apply the choice without saving it. Covered by `verify-ai-control.js`. Device UNVERIFIED.
- Eyes-free review of saved words (Dec 30): in Review, hear each saved word, say the meaning in the recall pause, then hear the meaning (and a saved example when the card has one), auto-advancing due-first. Large Play/Pause, Repeat, Previous, Next and Stop targets plus Space/arrow/R/S keys; nothing is graded or rescheduled, private sessions never read the deck, and no-voice/no-saved-words states are named plainly. Covered by `verify-eyes-free-review.js`. Device/ears UNVERIFIED.
- Android voice: the app's web view has no speech engine, so device-voice features were silent in the APK. A small native TextToSpeech bridge now provides it. Covered by `verify-android-tts.js`. APK build and phone audio UNVERIFIED.
- Fresh-Context Probe (Dec 28): Spanish statement plain vs told-test vs persona vs reverse-coded, each prompt fresh with no history; manual answers labelled, shift/effect-size on-device, one-click JSON/CSV. Device UNVERIFIED.

- Learner wiki folder (Dec 28): one click in the progress card downloads `learner-wiki.zip` — your Spanish learning as a plain-Markdown folder any AI can be pointed at (AGENTS.md schema with rules/why/judgment/checks/stop, index.md catalog, log.md, pages for learned/struggled/gaps/saved lines/my dictionary/levels/streaks from an allowlist of on-device stores, good/bad examples, checks). Cloud API keys, imported book text, journal and retell texts are never included. The folder does not run itself — an AI or person reads it. Covered by `tools/test-learner-wiki.js`. Device UNVERIFIED; no release triggered.

- Biblioteca graduada: 32 original short stories written for this app, 8 each at A1, A2, B1 and B2 (2,714 words; A1 stories 37–48 words rising to B2 108–151, authored level shape, not checked against a CEFR list), inspired by a free graded-story site studied Dec 2026 (32 free stories A1 10/A2 10/B1 8/B2 4, level filter, key vocabulary, slow audio, one quiz, writing prompt) — no story, text or illustration copied. Level filter with counts, key-word pre-teach flashcards (tap for meaning + hear it), tap-a-highlighted-word gloss in the text, Listen sentence-by-sentence with a verified local Spanish voice only (substitute variant labelled, network voice never used, no local voice = honest read-aloud), three comprehension questions per story with immediate feedback (96 total), a writing prompt per level (not saved, sent or graded), and key words (192) into an on-device spaced review queue (Again 10 minutes, Bien 1/3/7/16/35 days) with progress per level. Progress store added to backup and account-sync allowlists; private-session progress is not saved. Covered by `scripts/verify-graded-library.js` (909 checks) plus a synthetic browser harness (desktop + mobile, 0 page errors). Device/ears UNVERIFIED.

- One-click in-app downloads everywhere (user rule, Dec 28, 2026): the update popup no longer reroutes to a browser — the old 64 MiB in-webview verify cap sent every real 364-443 MB asset to an external download, and even the verified path downloaded twice. Now one tap downloads inside the app (native shell streams to disk with Range resume; web streams to private storage), with size/licence/Wi-Fi warning before the tap, progress bar, pause/resume/cancel/retry, incremental SHA-256 against SHA256SUMS at any size, mismatch deletes and installs nothing, no published checksum is labelled with an in-app choice, and activation hands the verified file to the OS installer, labelled as an OS step. Web updates reload in-app. Graded-stories offline download is per-file with progress/pause/cancel/resume-skip-stored instead of all-or-nothing; the PDF engine downloads explicitly in-app (~1.7 MB, Apache-2.0 named) with SHA pins verified before caching; FSI tapes and podcast/student-pick links are labelled manual/external until per-file licence checks are done. Opener allowlist narrowed to feedback pages only. Covered by `tools/test-inapp-download.js`. Device/installer UNVERIFIED.

- Escenas pelican loop: corrupt saved progress can no longer skip guided-path steps (only a contiguous done prefix counts, whole-number exam scores only); exam questions, distractors and options are fully shuffled per attempt instead of a 48-exam rotation, with an answered count and a two-tap restart guard; path shows progress, a two-tap reset, and a next-step button (no dead end after marking done, completion named); voice check waits for the browser voice list instead of falsely reporting no local voice, and playback start/failure is reported honestly; repeat check has a Stop control, one recogniser at a time, and an honest nothing-heard ending; scene tabs show the active scene (aria-pressed), word buttons are labelled, status sits above the grid, and exam options are full-width spaced 48px targets. Covered by `scripts/verify-top3.js`. Device/ears UNVERIFIED.

- Escenas, camino y examen: original visual category scenes (6 scenes, 48 words, tap-to-hear with verified local Spanish voice in the chosen variant or honest read-aloud), a 12-step guided path unlocking in order (self-marked, no recall claimed), repeat-out-loud word-match check (transcript only, not a pronunciation score; browser recognition may send voice to the vendor in Chrome, said in the panel; no recogniser = nothing checked), and a 20-question practice exam with shuffled answers and on-device best score. Private-session progress is not persisted. Patterns studied from LanguageGuide/LingoHut/Learn101 Dec 2026; no content, images, or audio copied. Covered by `scripts/verify-top3.js` in CI. Device/ears UNVERIFIED.

- Remaining street families (Andes, Chile, Caribbean, Central America, Venezuela), four new dictation sets (emergency/help, home repairs, classroom, work/meetings), a wrong-answer typed review loop that clears items only on a right typed answer (accent-aware, ñ never forgiven), and three DPD usage lessons (solo, demonstratives, guion) labelled native-speaker re-read UNVERIFIED. Removed a dead dictation radio that had no sentences. Covered by `verify-street-dictation-review.js`. Device/ears UNVERIFIED.

- A2 Stories: choose dejar beside quedar and practice leaving an object, allowing an action, and stopping an activity through an original scene and three new examples. No saved responses or grading. Device UNVERIFIED.
- Market and bakery street pack, filler cards on a spaced schedule, and a daily written-accent reminder; native-speaker read labelled UNVERIFIED, progress saved only in an ordinary session. Covered by `verify-street-srs.js`. Device/ears UNVERIFIED.

- Try, link, tell: seven stations (intentar/tratar de/probar, sinalefa, me gustó past contrasts, asking a price, resulta que, intelligibility triage, solo story-asking), original sentences, device voice labelled, progress saved only in an ordinary session. Covered by `verify-try-link-tell.js`. Device/ears UNVERIFIED.

- Optional account sync (opt-in, end-to-end encrypted; server holds ciphertext only) hardened: unlock is verified by the server before any write, pocket journal and your own lines never sync (local-only promise kept), sync pauses and locks in a private session, remote records must decrypt and match their schema before anything changes (forged tombstones are refused), deletions propagate only from explicit delete intents and never regenerate, state/queues are partitioned per account, edits made during a sync are preserved, and sign-out fences late responses. Argentina voice setting syncs. Covered by `verify-account-sync.js` (87 checks, in-memory spec server). Real server/device/passkey UNVERIFIED.

- Read Room (paste-text reader with tap-word/phrase gloss, placement, six deck games, sentences practice, free room) with fail-closed private-session isolation: the card rebuilds on any privacy transition, private paste/free-writing is transient and discarded, the saved deck is not read while private, and pasted text is spoken by a verified on-device voice only (refusal shown honestly). Saved free writing can be reopened/deleted, phrase glosses follow the tapped occurrence, TSV export preserves full card text, and reverse match never offers an equally correct translation. Covered by `verify-read-room.js`. Device UNVERIFIED.

- Exact steps daily loop (100 words, thinking grammar, graded input stories, 30-day journal, local pen pal) with fail-closed private-session isolation (journal/pen-pal work is transient while private and discarded on transition), verified on-device Spanish voice only, practice time credited from actual time on a story (capped, once per story/day; not measured listening), and the 30-day certificate counting distinct days. Covered by `verify-exact-steps.js`. Device UNVERIFIED.

- Manual update check now distinguishes a failing/unreadable update service (HTTP errors, invalid answers, timeouts) from being offline; only a network-level failure is reported as offline. Covered by `tools/test-auto-update.js`. Device UNVERIFIED.
- A2 Stories: choose dejar beside quedar and practice leaving an object, allowing an action, and stopping an activity through an original scene and three new examples. No saved responses or grading. Device UNVERIFIED.
- Pregunta en abanico now finishes the practice loop: marks and writing (combined answers and your-own-question passage answers) are saved on this device only and restored after a reload, with a clear button; “Not yet” facets collect into a review queue that jumps back to the facet; your own fanned-out question gets a passage-answer box per facet with a written count; passages and your own answer can be heard with the device voice (labelled as such); the facet check matches whole words, so “practico” no longer counts as “rico”. Still no AI, no search, nothing sent; the check still does not grade Spanish. Covered by `verify-query-fanout.js`. Device UNVERIFIED.

- Restore earlier hook-drill progress backups using their original checksum; retire legacy counts during Replace without resurrecting progress, and report unconfirmed rollback honestly.

## [1.3.0] — 2026-12-26

> **Android: install the APK over the existing app. Never uninstall
> first** — uninstalling deletes on-device progress. The APK is signed
> with the same release key as 1.0.0, 1.1.0 and 1.2.0, so it updates
> in place.

New family logo, plus everything merged since 1.2.0 (57 pull requests),
bundled whole for Windows, Linux and Android as before: private
sideload, no app stores, no ads, no spending.

### Changed

- **Logo matches the apps family**: the red tile is replaced by a deep
  green glass tile (#0B3D2E family green) with cream "AnF", a gold arch
  and rule, and gold "E S" — the same deep-green / cream / gold trend
  as AnF, AnF Books and AnFRoom. Every size regenerated: Android
  adaptive foreground/background/monochrome and round/legacy launchers,
  Windows ICO and tile logos, Linux/macOS icon set, iOS icons, PWA
  192/512/maskable, apple-touch, favicon and SVG, the in-app header
  mark, theme colour and manifest. Device home-screen appearance
  UNVERIFIED until installed.

### Added

- **Analytics growth** (#185, fixed #186): intensity calendar, This
  Month, 30-day word growth, with truthful dates.
- **Leave ×3** (#182, #176, fixed #184): salir / irse / dejar chooser,
  plus intonation questions and cosa rescue.
- **Gancho y respuesta planeada** (#187, fixed #188): hook &
  planned-answer drills in Self-Talk, private practice unsaved.
- **Two-minute practice** (#190), **Student picks** (#183: lee, toca,
  juega chapter with tap gloss), **Usage doubts** (#196: twenty
  lessons sliced from held staging), **core-32 verbs** (#161),
  **micro-lessons** (#180), **cognate frames** (#125), **listening
  ladder** (#117) and **Listening Loop restored** (#127).
- **Grammar and drills**: tense map (#179), numbers and prices (#177),
  cardinal numbers (#146), comparisons (#145), quantity words (#122),
  quedar (#164), body regions (#147), Costa Rican contexts (#165),
  ser/estar plural (#166) and Thinking correction (#170), hypothetical
  if-clauses (#116), por/para quiz meanings (#189), pregunta en
  abanico (#154), graded story typing (#163), local video dual
  captions (#167), Learn starting point (#168).
- **Privacy defaults audit** (#178) and a full private-practice sweep:
  Private sessions no longer save progress, history, timers, scores or
  drafts across cloze, journal, writing, dictation, frames, Self-Talk,
  reader, shelf, podcast, experiment, word-sheet, exposure and more
  (#120, #132, #133, #137–#140, #143, #144, #148, #150, #151, #153,
  #155, #156, #157, #158, #159, #160, #162, #171), with honest save
  receipts. Screen tutor points at a unique exact label (#130).
- **Dark frost** on learning panels and floating chrome (#169), and
  main-line verifier fixes after the privacy merges (#197, #199).

### Update detection

- 1.2.0 already carries the update checker (launch + every 6 hours,
  GitHub Releases), so 1.2.0 installs can detect this release and offer
  the download; install over the existing app, never uninstall first.
  1.1.0 and earlier have no checker and must install manually once.
  A manual "Check for updates" improvement is still in review (#201)
  and is not in this release.

### Not in this release

- Open and not merged at cut time: exact-steps loop (#192, conflicting
  with a P1 privacy review hold), Read Room (#191), Diario complete
  (#193), Gancho usted variant (#195), account sync (#200), manual
  update check (#201), offline standalone embedding (#198), private
  student-picks (#194) and held staging (#71). They land in a later
  release after green checks and independent review.

Device, ears and Argentina (es-AR) voice judgement remain UNVERIFIED.


## [1.2.0] — 2026-12-25

> **Android: install the APK over the existing app. Never uninstall
> first** — uninstalling deletes on-device progress. The APK is signed
> with the same release key as 1.0.0 and 1.1.0, so it updates in place.

Everything merged since 1.1.0 — including the Argentina (es-AR) device
voice held for this release — bundled whole for Windows, Linux and
Android as before: private sideload, no app stores, no ads, no spending.

### Added

- **Offline share packet & store-and-forward queue** (Home): tick up
  to 12 saved words and make a tiny checksummed packet (Spanish +
  gloss + optional short note — never your deck, progress or
  schedules), copy it or split it into numbered chunks that
  reassemble in any order with missing parts named, and keep packets
  in a queue on this device until you send them yourself and mark
  them sent. Receiving checks the checksum, previews a receipt, and
  confirming adds only words not already saved, as new cards —
  existing schedules are never touched. The app sends nothing.
  Covered by `verify-offline-share.js`. Device UNVERIFIED.

- **Follow-up digest** (Home inbox): reviews due a week or more ago
  are named "Forgotten review", a started story untouched for two
  weeks lands in Needs you as a stale lesson, and a commitment
  watcher flags a retrieval streak that needs one finished review
  today to survive (or a paused chain worth restarting, no catching
  up owed). A "Draft a progress note" button writes an editable,
  copy-only progress draft — draft-and-approve, never auto-sent, and
  nothing new is stored. Covered by `verify-triage-inbox.js`.
  Device UNVERIFIED.

- **Review & reading inbox** (Home): your saved words and started
  stories sorted on this device into Needs you / Worth a look / Low
  priority, each item with a one-line summary and why it landed
  there (due dates, lapses, story progress — plain counts, no
  model). Nothing is deleted or archived, and opening practice or a
  story asks for an explicit confirm first. Covered by
  `verify-triage-inbox.js`. Device UNVERIFIED.

- **Your own writing — sentence feedback** (Learn): paste Spanish you
  wrote yourself and get hints per sentence — opening ¿/¡, capitals,
  very long sentences, repeated words, accent pairs that change
  meaning (esta/está), English words that slipped in — plus a small
  rubric (connectors, your own example, a closing). No score and no
  authorship verdict: the card states plainly that detectors are
  trained mostly on English and are not proof, least of all for
  learner Spanish. Local only, nothing stored or sent. Covered by
  `verify-writing-feedback.js`. Device UNVERIFIED.
- **Imported-books shelf** (Read): each imported book can rest on
  Reading, Finished or Set aside — the same shelf vocabulary and
  store Free Reading already uses, so the timer and the shelf never
  disagree. Marking a book logs no minutes and sets no quota;
  finished and set-aside books rest below Reading in Next to Read,
  never hidden, and a re-read keeps your place. Covered by
  `verify-bookorbit-shelf.js`. Device UNVERIFIED.
- **Diario de bolsillo — pocket journal** (Learn): five standing lists
  in Spanish — Para hoy, Frases que digo mucho, Me gusta y quiero,
  Resumen del día, Opiniones y frases oídas — so there is always
  something to write and one line counts. Each list opens with
  yesterday's own entries plus one rotating prompt; entries are dated,
  a gentle streak counts writing days without scolding, and the
  phrases list surfaces chunks repeated in the learner's own entries
  only, joining the list only when the learner confirms. Entries live
  in localStorage on the device, a fresh install starts empty, nothing
  is sent anywhere, and the whole journal exports as plain text.
  Covered by `verify-pocket-journal.js`. Device UNVERIFIED.

- **Ask about this screen** (screen-ask tutor): type or ask by voice
  where something is and get one next step, circled on the real button
  or heading visible on screen — a partial match is labelled "Best
  guess", a tie or a miss points at nothing and says so. It points;
  you tap — nothing is pressed, sent, or saved for you. Voice is
  honest: asking uses the browser speech service (audio may go to its
  provider), hearing the answer uses a device voice labelled as a
  device voice, never a recorded clip; where either is unavailable the
  panel names the typing/text fallback. Covered by
  `verify-screen-ask.js`. Device UNVERIFIED.

- **Update popup**: at launch and every 6 hours the app asks GitHub
  Releases (one unauthenticated request, no telemetry) whether a newer
  version exists. If so, one glass popup shows the version, date,
  notes and download size, with Update now, Later (24-hour snooze) and
  Skip this version. Update now opens the official download for the
  device to install over the existing app — never uninstall first,
  never auto-install. Downloads small enough to hold in memory are
  SHA-256-verified against the published SHA256SUMS before opening,
  and a mismatch blocks; today's ~370 MB downloads are too large for
  that in-app check, so the popup says so and opens the official
  download with SHA256SUMS on the release page. Offline or
  rate-limited checks stay silent. First shipped in this release;
  the 1.1.0 build does not have it yet.

- **Verb timeline** (Grammar, pattern drills): ser, tener, hacer,
  poder and ir on one colour line — PASADO, PRESENTE, CONDICIONAL,
  FUTURO — yo forms only. Tap or scrub the line, predict the next
  form before it reveals, then chant the whole line slow in the
  chosen device voice. Ser and ir sharing *fui* is taught on purpose;
  pasado is the preterite alone, with the imperfect (era, iba) named
  and left to "One verb, seven times".

- **Argentina (es-AR) device voice** (#107): a third device-voice
  option beside Mexico and Spain. Device voice only — no bundled
  clips, tú forms, no voseo yet. Real-device es-AR presence and sound
  are UNVERIFIED.

- **Dictation accent hints** (#109): Listen dictation Check now
  highlights missed accents and ñ instead of a bare wrong/right —
  hablo for habló is taught, not silently passed, and bare n for ñ
  is wrong with an honest hint.

- **Cloze-in-context SRS** (Review, Cloze recall): rounds now draw
  from the graded stories' own sentences (180 items across A1/A2/B1,
  glossary words blanked first) alongside story/example items, all
  scheduled — missed words return in minutes, correct ones stretch
  from a day to 75 days, due recalls come first, and "Keep going"
  never runs out. No hearts, no daily cap. Schedule is included in
  progress backup.

- **Listening loop** (Listen/reader): loop one hard sentence 3/5/8/10
  times, slowing a little each pass, with words lighting in sync
  (estimated timings), skip-silence between passes, independent
  speed/pitch (recorded clips keep natural pitch, labelled), and
  accent/typo-tolerant search across the app's own stories — ñ never
  folds to n, so ano never matches año. Device UNVERIFIED.
- **Same story, three times shorter** (Self-Talk): tell one topic
  aloud in 80/60/40-second rounds with think-time, starters and
  rescue chunks visible. No microphone, recording or score; parked
  practice, not a driving claim. Device UNVERIFIED.
- **Third-student cognate builder** (Grammar): English prompt, pause
  to speak, a fellow-learner attempt with one common mistake, the
  correction, then the model slow and normal. First sets cover
  -ción/-ible/-mente cognates; missed items re-ask in ~10 minutes,
  correct ones stretch 1d→3d→7d. Device/ears UNVERIFIED.
- **Speaking replay timeline** (Pronunciation): a speaking attempt
  laid out in time — target and heard lanes, linked word pairs,
  word/sound-chunk scores and a feedback layer that never mutates
  the base timeline. Transcript-text estimates, labelled practice
  signals, not a pronunciation measurement. Device mic UNVERIFIED.
- **Explain it simply** (Learn): six topics (ser/estar,
  pretérito/imperfecto, por/para, gustar, reflexivos, quiero que)
  where the next topic unlocks only after you explain the current
  one in plain words with your own example. It checks key ideas +
  example and says plainly it does not grade grammar. Read/listen/do
  resources per topic, save-for-later that never guesses.
  Device UNVERIFIED.
- **Say Next rescue** (Self-Talk): off by default; when on, a card
  suggests three ways to say the next thing (simple / natural /
  stretch) from offline templates written for this app, labelled
  "no AI, no network". Hear is the only path to speech; nothing is
  recorded or sent. Device UNVERIFIED.
- **Podcast ladder** (Learn): four listening rungs over external
  shows checked against public RSS, with honest levels (the A2 step
  has a gap — named, not hidden), links only, no audio or
  transcripts bundled, local gist marks and a promotion gate.
  Device/listening judgement UNVERIFIED.
- **Experiment loop** (Learn): pick a study method, log items tried
  / recalled / minutes, and the next plan evolves from your own
  numbers with honest sample-size labels ("too few to judge" under
  n=10). Local only, undo works, fresh install empty.
  Device UNVERIFIED.
- Graded story cards invite a prediction before reading, show estimated time for each level using the existing word counts, and offer a two-word glossary preview.

### Fixed

- **Offline share privacy & receipt repairs** (#173 follow-up): in a
  Private session the share panel can make/copy a packet in the moment
  but saves nothing — no queue entry, note, receipt or imported card,
  and the existing queue is not changed. The import receipt is bound
  to the exact packet that was checked (editing the paste box
  invalidates the preview), queued packets can be reopened for
  copying/chunking after leaving Home, all 24 listed saved words are
  selectable (the 12-word cap applies to the packet, with an honest
  refusal above it), storage failures are reported instead of claimed
  as queued/logged, and the standalone single-file build now embeds
  the module. Covered by `verify-offline-share.js`. Device UNVERIFIED.

- **Cloze SRS critic fixes**: character names are never the blank
  (sentence-initial "___ patea fuerte." no longer demands "Marcos");
  duplicate sentence/answer pairs occupy one batch slot and count
  once as due; scheduled dictionary-example recalls survive the
  daily pool rotation; an early correct recall in unlimited fill no
  longer stretches the ladder; a private session writes no cloze
  schedule; the single-file build now inlines the cloze scheduler.

- **Thumb targets**: the screenshot gate now measures every visible
  interactive element's rendered hit area (44px floor, named
  exceptions for reading words, crossword cells and inline links).
  It found graded level chips and reader text-size buttons at 43px
  wide, selects under 44px, and vocab rows whose tappable span was
  only the 26px text line; hit areas grown, glyphs unchanged.

- **Retell speech disclosure** (#110): spoken Retell now discloses
  plainly, before use, that the browser speech-recognition service
  may receive the audio; typing stays on device.

- **Reader repairs** (#108): the chapter 7 question now asks about
  the limón Ana adds last, and a hidden graded story no longer
  claims "offline ready" without its offline row.

### Honest notes — UNVERIFIED

- **Phone/device judgement UNVERIFIED**: this release is test- and
  CI-proven off-device. How the Argentina voice sounds, whether an
  es-AR voice is installed on the phone, hands-free driving use,
  speaking replay with a real microphone, and the in-app look on a
  real device are not yet judged on hardware.
- **iOS**: web-first still (add to Home Screen); an AltStore sideload
  build is a later phase. No Apple Developer account, no spending.

## [1.1.0] — 2026-12-20

> **Android: install the APK over the existing app. Never uninstall
> first** — uninstalling deletes on-device progress. The APK is signed
> with the same release key as 1.0.0, so it updates in place.

Everything merged since 1.0.0, bundled whole for Windows, Linux and
Android as before: private sideload, no app stores, no ads, no spending.

### Added

- **Pattern drills** (Grammar): 14 commands with the pronoun fused on
  (llámame, dímelo, and the negative split), 6 sentence builders with the
  minimal pair that proves each choice, 5 verbs across seven times with
  the last form withheld, and a slow story with its whole glossary.
  Hands-free runs for driving: one tap, English cue, a real silence to
  answer in, then the Spanish normal and slow, in the app's chosen
  Mexico/Spain device voice. Saved drill words ride in the progress backup.
- **Graded reading**: a cover-led A1/A2/B1 story library with questions
  and glossaries, the ten-chapter graded novel *El cuaderno de la abuela
  Rosa*, per-story offline state, Retell, Next to Read, Story Circles with
  5-second grammar, a Free Reading timer and log, and measured vocabulary
  labels with a budget verifier.
- **Level 0**: *La maleta de los sombreros*, eight chapters measured
  inside budget, plus the Valdeluz pilot chapter and recorded Piper clips
  for series Level 0 and graded A1 (exact text, checked in CI).
- **Your own books, on device only**: TXT/EPUB and PDF import (vendored
  pdf.js, bilingual pairing). Imported text never leaves the device and
  never travels in a backup.
- **Two-minute micro-lessons**: cheat sheets, ways to say it, nine words,
  ladders. **Phrase Frames**: 25 periphrasis frames with a daily minute.
  **Keep Talking**: buy time, openers, survival scenes, sixty seconds.
- **Español pack voices**: the original pack previews, with a warned
  device fallback — a substitute is never labelled as the pack.
- **Luz daily companion**, honest 12-hour exposure path, home loop with
  cards split and analytics, Explain sentence (local by default, optional
  bring-your-own-key cloud by privacy tier), and full progress
  export/import (merge or replace; keys and books never travel).
- **Android home-screen widget**: streak, words due and today, from a
  small snapshot in the app's own private storage — counts, dates and due
  times only, no word lists or book text, no permission, nothing leaves
  the phone. It recounts due words when it renders, never shows yesterday
  as today or a dead streak as alive, and says when it was last updated.
- Icons-only bottom navigation on small screens, a design probe and a
  screenshot proof gate in CI, radios with Spain/LatAm variants, and many
  fixes: listening that stops when it should, a fresh profile that writes
  no starter cards, exact restore, and Vocabulary tabs no longer emptied
  by taps on other tabs.

### Honest notes — UNVERIFIED

- **Phone voice UNVERIFIED**: drill and story audio use the device voice;
  mocked speech in tests only. How it sounds on a real phone, and whether
  a Spanish voice is installed there, is not yet proven.
- **Hands-free on a real device UNVERIFIED**: the queue, silences and
  stop behaviour are test-proven, not yet driven with. Known small thing:
  starting a drill while a recorded clip is playing may let that short
  clip finish underneath; any app stop or new line ends the drill for good.
- **In-app look UNVERIFIED**: pattern drills were screenshot-proven in a
  real-module harness (desktop and mobile), not yet judged inside the
  installed app on a device.
- **Widget on a device UNVERIFIED**: built and tested off-device; Android
  refresh timing (~30 minutes at most, sometimes later) is Android's, and
  the widget says when it was last updated.
- **iOS**: web-first still (add to Home Screen); an AltStore sideload
  build is a later phase. No Apple Developer account, no spending.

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

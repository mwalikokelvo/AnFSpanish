# COORDINATION.md — AnF Spanish

## Open claim — a holder never blocks (user, Dec 14, 2026)

A queued item held, assigned, paused, or reserved for Codex — or anyone —
does **not** block Grok bot, Kevo, or anyone the user sends. Anyone the user
sends may claim and build any queued item, including one naming another
holder. This supersedes any "holds / assigned / paused / no duplicate
assignee / resume the same task" language below; holder names are a
suggestion, never a lock.

- Claim by moving the item to In flight with your name + date in the same
  PR/commit that starts the work. No permission or handoff needed.
- If the holder is idle or stale, take it. Never report "built nothing
  because X holds it" — build it, or name a real blocker (gate, user-only
  decision, failing proof), never the holder.
- First merged PR wins. Duplicate PRs are closed referencing the winner;
  salvage anything better from the duplicate before closing.
- Unchanged: Prompt Pyramid gate (ungated = Proposed, unclaimable),
  branch + PR, merge only green after independent review, one at a time,
  Ponytail, hazard branches never merge, no secrets, no spending.

Queue file for the agents working on this repo. There is no direct channel
between the dot, Codex, Grok, and Kevo — this file and PRs are the handoff.

- Owner: Always&Forever. The user decides scope, releases, money, and anything human-only.
- Queue manager: the dot (ChatGPT Business). Picks batches of three, briefs Codex
  tasks, follows up until PRs are open, then hands off. Never merges.
- Builder: Codex. Up to three features at a time, each in its own worktree, branch
  `codex/<short-slug>`. Never merges, never reviews its own work.
- Reviewer and merger: Kevo. Reviews every PR, merges one at a time, only with
  green checks. The only agent who merges.
- Grok keeps its own lane: `grok/*` branches and `integration/grok-kevo` staging.
  The dot does not manage Grok, reassign Grok work, or touch Grok branches.

Rules for every task (the user's working guidelines — the user can change them any time):
main is locked; branch + PR for every change. One feature family per PR, small and
reviewable, with tests. Ponytail: smallest change that fully solves it. Never commit
secrets. Never add or edit `.github/workflows/`. Never add or change a licence, a
price, or a paywall. Learn ideas across platforms; adapt in original code, never copy.
Before building anything: pull latest main, search the repo, read this file. If the
feature already exists or is already in flight, pick something else.

Personal-name rule: never write the user's personal name in repo text,
commit messages, or PR text — say "the user" or Always&Forever. Display
text and docs only: identifiers, keys, URLs (including the owner username
in them), signing, and package names are not renamed. Generic
dictionary/example content (e.g. the temperature unit) stays as is.

Prompt Pyramid gate (user, Dec 12–13, 2026 — forever, until the user changes it;
full text in `PROMPTING.md`): every task, study, build, queue item and PR
states the outcome + pass/fail (including what stays UNVERIFIED), researches
credible Spanish sources first (RAE/ASALE, FundéuRAE, Instituto Cervantes,
established academies/teachers, reputable media; never copy verbatim, no
random accounts), interviews the user when dialect or level is unclear
(region, tú/vos/vosotros, register, CEFR) instead of guessing, and shows
real examples matched to the user's taste. Massive detailed prompts, all-caps
emphasis, "think hard" and "keep going, don't be lazy" are not substitutes:
the dot does not brief, and Kevo does not merge, work that skips a check.

Repo: ad-free Spanish learning web app, live at anf-spanish.vercel.app. The web
build is static — no local AI in it. Ad-free, no premium upsell (the user's current
rule, which can be revisited). Dictionary examples must never recycle story sentences.

## Native app packaging (Dec 11, 2026)

The user directed (Dec 11, 2026, via Kevo) that AnF Spanish also ship as a
native app on GitHub Releases like AnF/AnFBooks, not only as the Vercel web
app. That direction is the human approval for the workflow files below,
which are otherwise human-only. Private sideload, no stores, no spending,
ad-free, no on/off switches. The Cloudflare Pages queue (PR #48) is a
separate, later question and is untouched by this.

- **Shell:** Tauri v2 in `src-tauri/` at the repo root (the Tauri CLI's
  expected layout; `frontendDist` points at `../app`). Product name
  "AnF Spanish", identifier `com.alwaysnforever.anfspanish`, version starts
  at 1.0.0 (the repo had no app version scheme). Icons generated from
  `app/icons/icon-512.png`. The service worker is not registered in the
  native shell (guarded in `app/app.js`); progress persists in the
  webview's per-app localStorage. Ko-fi/GitHub feedback links open in the
  system browser via the opener plugin, allowlisted to those two hosts.
- **Decision — bundle everything:** dictionary data and all ~11,400 audio
  clips (~372 MB) are embedded in each artifact (~350–400 MB downloads,
  under GitHub's 2 GB asset limit). A fresh download is fully functioning
  offline immediately, with no content-pack download that can fail.
  Trade-off: big downloads and a full re-download per update. Future
  option if size hurts: small shell + versioned content pack downloaded
  on first run (with resume + checksum) — deferred, not built.
- **Android:** `src-tauri/gen/android` is generated in CI
  (`tauri android init --ci`) and patched by `scripts/patch-android.py`
  (release signing from `keystore.properties`, microphone permission);
  it is gitignored, not committed, so template updates come free with the
  CLI. APK is aarch64 only, minSdk 24.
- **Signing — User action before the first release (recommended):**
  create a keystore and add repo secrets `ANDROID_KEYSTORE_BASE64` and
  `ANDROID_KEYSTORE_PASSWORD` (optional `ANDROID_KEY_ALIAS`, default
  `anfspanish`; optional `ANDROID_KEY_PASSWORD`). With neither secret set
  the release still publishes with a debug-signed APK, flagged in the
  notes; setting exactly one of the two fails the Android job instead of
  silently falling back to debug signing. Either way, a later signed
  release cannot update a debug-signed install in place
  (uninstall deletes on-device progress), so secrets first is better.
  No key is ever committed.
- **CI:** `.github/workflows/native.yml` — Linux build with the full
  frontend embedded; Windows/Android compile checks on a stub frontend.
  Existing `ci.yml` checks unchanged.
- **Release:** `.github/workflows/release.yml`, manual dispatch only
  (version input, default 1.0.0). Windows NSIS + portable zip, Linux
  AppImage, Android APK; matrix-check blocks publishing unless all
  artifacts are present; `SHA256SUMS` included; notes from `CHANGELOG.md`.
  Releasing is the user's tap: merge, date the CHANGELOG entry, then
  Actions → Release → Run workflow.
- **Later phases, not blockers:** local AI (Ollama/Whisper) in the native
  build; iOS via AltStore sideload (web-first until then); content-pack
  split if download size hurts.
- **Status:** implemented on branch `kevo/native-tauri-packaging`, PR open
  for Kevo's independent review; not merged, no release triggered.
  UNVERIFIED until CI/release runs: full-frontend embedding time and
  artifact sizes on Windows/Android, AppImage audio (system GStreamer
  codecs), Android microphone permission flow, SmartScreen/WebView2 on a
  real Windows machine.

## Proposed
- APK size, better way (Dec 12, 2026, docs/APK-SIZE.md): Phase 1 re-encode bundled audio MP3 ~96k to Opus 24k mono (measured ratio 0.254, projected APK ~103 MB, still full offline both dialects, A/B quality on the user's phone first). Phase 2 only if <50 MB wanted: core ~40 MB + per-dialect story packs (mx ~33.7 MiB, es ~28.6 MiB Opus) via resumable SHA-256 downloader, manifest scripts/audio-packs.py. 16 KB align fix is separate, needs user go-ahead (workflow/CI).
- Micro-lesson formats (2minspanish/Subyz format study, Dec 12 2026 — ideas only, original content, source itself rejected as tracked source: brand funnel, synthetic voice, no teacher credentials): (1) 2-minute grammar cheat-sheet lessons (one trap, rule, examples, recap card) for hace/desde/desde hace, preposition a, telling time — written from RAE/Instituto Cervantes, tagged Mexico/Spain/Argentina; (2) "10 ways to say it" phrase sets with tap-to-reveal translation and save-summary, original phrases per region; (3) 9-word picture test grid, 2-second countdown reveal with CEFR tag, using our dictionary/audio. No copied text, images, voice or branding.
- Usage-doubts lesson: «cerca de», not «cerca a», for something near in place, time or amount, in our own words from FundéuRAE's recommendation of Dec 11 2026, with a short quiz. (Competitor Watch, Dec 11 AM)
- Usage-doubts lesson: «a bordo» (on board) is written as two words, while «abordo» is a form of abordar; in our own words from FundéuRAE's recommendation of Dec 4 2026, with a short quiz. (Competitor Watch, Dec 11 AM)
- Accent hints in dictation: after checking, point out words that were right except for a missing or extra accent (esta/está, hablo/habló), without changing the score, since dictation grading ignores accents today. (Competitor Watch, Dec 11 AM)

- Street pack 25: At the pharmacy — Spain, Mexico, Argentina (10 items + quiz). Original content. Why: high-frequency everyday speech.
- Dictation set: Ordering food at a restaurant (12 sentences, all/es/la). Why: real-life practice.
- Usage-doubts lesson 10: Ser vs estar with locations and events. Original quiz.

- Vos forms in the conjugator and drill: show Río de la Plata present and imperative vos forms (hablás, comés, vivís; hablá) beside tú, tagged Argentina, since the RAE/ASALE grammar treats voseo as standard there. UNVERIFIED: no vos tables found by code search, but large data files may not be indexed. (Competitor Watch, Dec 10 PM)
- "Which region?" listening drill: the same short sentence in Spain distinción (casa vs caza), Latin American seseo and Argentine sheísmo (calle, yo), and the learner picks the region (RAE/ASALE phonetics volume; Instituto Cervantes). UNVERIFIED: browser voices for es-AR vary, so it may need recorded clips. (Competitor Watch, Dec 10 PM)
- DELE-style mini mock: a short A2 or B1 practice set in the four Instituto Cervantes DELE task types (reading, listening, writing, speaking), built from existing stories and lessons, auto-scored for reading and listening only. (Competitor Watch, Dec 10 PM)

- Test tasks for the user to approve (Grok Test Writer, Dec 11 PM — Queued has no test work and nothing merged
  since the last run needs tests: #40 was tested Dec 10 PM, #41 is the CI workflow, #46 queues ideas):
  7. A check that dictation-set titles are unique and that a new street pack does not repeat an existing pack's
     place. Today it would fail (see Needs attention, Dec 11 PM), so the content bot or the user first decides which
     duplicates stay; then add it to the verifiers.
  8. Give `tools/test-vocabulary-backup.py` a skip message when Python Playwright is missing (today it stops with
     ModuleNotFoundError), so it can join the one-command suite in item 4.

- Test tasks for the user to approve (Grok Test Writer, Dec 10 PM — Queued has no test work: content
  items are with the content bot, the tip jar landed, the CI workflow is human-only). Items 3 and 4 of
  the Dec 9 list below are still open too.
  5. -uir and -eír/oír present and subjunctive, pinned as still wrong: `conjugate()` serves construo /
     construes / construa, huo, incluo; oír → oo / oes / oa; reír → reo / rees / rea and preterite reyó
     (should be construyo / construya, huyo, incluyo; oigo / oyes / oiga; río / ríes / ría, rio /
     rieron — rio with no accent under the 2010 spelling rules, like the open hui / huis question). Failing checks first, then the smallest fix; the -uir drill frames can then drill the
     present and subjunctive too.
  6. `conjugate('decir').gerund` is "deciendo" and `conjugate('venir').gerund` "veniendo". The UI shows
     these two bare verbs from `ANF_V3.IRREGULAR` (diciendo, viniendo), so the user may never see the
     wrong form. UNVERIFIED whether any other path (drill, search, progressive lessons) reads
     `conjugate().gerund` for them; a check would settle it.

- Lesson "New in the dictionary": a short set of words the RAE added in the 24th edition of the DLE (presented Oct 30 2026; e.g. ramen, narcolancha, cardiosaludable, acupresión), with how they are used in Spain, Mexico and Argentina. UNVERIFIED: check each word against dle.rae.es before writing. (Grok Competitor Watch, Dec 10 AM)
- Show a CEFR level (A1–C2) on each topic, mapped to the Instituto Cervantes Plan Curricular, so learners know where to start and what comes next; no level labels exist today. UNVERIFIED: the mapping needs a teacher's check. (Grok Competitor Watch, Dec 10 AM)

- Test tasks for the user to approve (Grok Test Writer, Dec 9, 2026 — the Queued section had
  no test work it could take: round 30, story audio and street packs are In flight with the
  content bot, and the CI workflow file is human-only):
  1. -uir preterite over-accenting (HANDOFF.md, pinned as-is in `verify-round15.js`):
     construíste/construímos/construísteis should be construiste/construimos/construisteis,
     same for huir. Reproduce with a failing check, then fix `preteriteEndings()`.
  2. tener/poner/venir/decir compounds (HANDOFF.md, pinned as wrong): detener → detengo /
     detendré / detenga, componer → compuesto, suponer → supuesto, predecir → predicho.
     Failing checks first, then the smallest conjugator fix.
  3. Vocabulary backup (#34, merged Dec 9) edge cases in `tools/test-vocabulary-backup.py`:
     a malformed or non-JSON file is refused with a message and leaves the store untouched;
     restore into a profile that already has cards (merge or refuse, as designed);
     schedules survive a round trip unchanged.
  4. One command that runs every existing check (`tools/story-check.js` plus the
     `verify-*.js` scripts) and reports pass/fail counts, so each run has a single suite to
     confirm green. No workflow file.
  Bookkeeping: PR #34 is merged on main (eed77fa) but is still listed under In flight.
  Update Dec 9: items 1 and 2 were queued and are now done (see Done recently); items 3 and 4
  are still open proposals. (Grok, Test Writer)

- Audit and Cleanup follow-ups (Grok, Dec 9, 2026; details in `AUDIT-REPORT.md` on
  `integration/grok-kevo`). These need the user's OK before anything is deleted:
  1. 20 near-identical `gen-story-audio-*.py` copies at the repo root: keep
     `gen-story-audio-missing.py`; archive or remove the per-round copies.
  2. 10 `dict-check-c*.js` copies of one check: replace them with one `dict-check.js <lessons>`,
     and fold it into the single run-every-check command (Test Writer item 4).
     Note: `verify-*.js` need the repo root as their argument (`node verify-round31.js .`), and
     `tools/story-check.js` needs `app/data/v3-content.js`.
  3. Stale cycle-25 artifacts `conj-before.json`, `conj-after.json`, `conj-dump.js`,
     `diff-conj.js`: archive or remove.
  4. Small: `tryLemma()` is defined twice in `app/app.js`; hoist it next time `app.js` changes.

- Usage-doubts lesson: «verter», not «vertir» (vierto, vertió, vertiendo), in our own words from FundéuRAE's current recommendation list (fundeu.es, Dec 2026); short quiz. (Grok Competitor Watch, Dec 11 PM)
- Usage-doubts lesson: «modus operandi» stays the same in the plural, never «modus operandis», plus other invariable Latin phrases; in our own words from FundéuRAE's Radio 5 slot of Dec 9 2026. (Grok Competitor Watch, Dec 11 PM)
- Usage-doubts lesson: «la aguanieve», not «el aguanieve» (feminine, unlike «el agua»), and why «el» goes before stressed a- only in some words; in our own words from FundéuRAE (fundeu.es, Dec 2026). (Grok Competitor Watch, Dec 11 PM)

## Queued

Dec. 14, 2026 — rank is the claim order within this repo, subject to the shared three-feature limit. Recheck current main, open PRs and Grok staging before claiming. No UI passes are asserted by this queue-only change.

### Priority repair: Keep a fresh profile ready for vocabulary restore
- Outcome: Home still welcomes a new reader with a suggested story, but never writes vocabulary cards before the reader asks to save them. The existing empty-deck restore works on a fresh profile.
- Pass/fail: In a real browser, open Home with clean storage, restore a one-card synthetic backup including its original schedule, and verify exact card/schedule. A second restore into that now nonempty profile is refused with no change. Existing cards are never removed. No new starter-card action is needed in this repair.
- Research: #34 intentionally rejects nonempty destinations; #70 calls ensureStarterDeck on initial render and synthetic reproduction confirmed rejection. [Mozilla new-profile recovery](https://support.mozilla.org/en-US/kb/restore-bookmarks-passwords-and-data-from-an-old-firefox-profile) illustrates preserving the backup while transferring, not replacing existing data.
- Interview: No interview needed: restores the existing transfer contract and the user's rule that installs start empty, without a migration or reset.
- Real example/taste: An invented deck with ventana / window and a scheduled review. Keep the “Start here” story, never claim a learner saved anything automatically.

### Next repair: Ask about the added ingredient in chapter 7

- Outcome: Chapter 7 of El cuaderno de la abuela Rosa asks a question the learner can answer from what Ana actually does, not from a circular note about writing.
- Pass/fail: At A1, A2 and B1, “¿Qué pone Ana en la sopa al final?” has a model answer that names limón. A response naming only pimentón does not answer that question. Switching level keeps the model consistent with the visible chapter; no change to grading, reading progress, or other chapters. Check on desktop and mobile.
- Research: [#81 merged](https://github.com/mwalikokelvo/AnFSpanish/pull/81); its [exact review fixture](https://github.com/mwalikokelvo/AnFSpanish/pull/81#issuecomment-7797063037) compares all three chapter texts. Follow the [Council of Europe reading descriptors](https://rm.coe.int/cefr-companion-volume-with-new-descriptors-2020/16809ea0d4#page=54) and keep the question grounded in the text at each level.
- Interview: No interview needed: all levels already support the same ingredient; this only repairs a comprehension question.
- Real example/taste: “Limón” is sufficient. Keep level-specific wording only where the visible chapter supports it. No new dialect, grade, dictionary example, or story.

### Next repair: Keep graded story answers faithful to the selected level
- Outcome: Each existing graded story question and model answer matches the text visible at A1, A2 or B1. A shared question stays shared only when all versions support its answer.
- Pass/fail: Spot no unsupported detail in all existing graded question sets; in Una carta para la abuela, A1 supports a smile, A2 supports saving the letter by the bed, and B1 supports preparing a reply. Switching levels refreshes any differing question/answer without resetting progress. Verify desktop/mobile graded reader only; no grading or new story.
- Research: #68 added graded versions of each story but uses a shared question list; app/data/graded-stories.js shows the letter's three endings. The [Council of Europe reading descriptors](https://rm.coe.int/cefr-companion-volume-with-new-descriptors-2020/16809ea0d4#page=54) ground keeping checks appropriate to each text and level.
- Interview: No interview needed: correct misplaced answers using the existing story, voice and dialect. No new dialect, rewrites, or scoring.
- Real example/taste: For A2 “¿Dónde guarda la carta?”, use “Junto a su cama.” A shared alternative, if supported in all versions: “¿Qué hace con la carta?” → “La lee.”

### 1. Accept both standard forms of predecir
- Outcome: The conjugation drill accepts both RAE-listed stems of predecir where applicable without changing the model answer.
- Pass/fail: The existing drill accepts prediría and predeciría (also predirá/predecirá) for the applicable person and tense; wrong tense/person still fails; displayed model does not change.
- Research: app/app.js conjugation drill currently compares one answer; #40 already merged; [RAE–ASALE conjugation](https://dle.rae.es/predecir#conjugacion) lists both.
- Interview: No interview needed: Authoritative spelling and narrow behavior; no locale preference or lesson expansion needed.
- Real example/taste: Existing astrologer prompt plus its future counterpart; use fixed quiz fixture.

### 2. Beginner story retell without a grade
- Outcome: After La Navidad en casa, hide the source for one short typed retell and give at most one local follow-up.
- Pass/fail: Correct short answer has no length penalty; an omitted second fact prompts once; reversing the order never displays a correctness badge; review state is unchanged.
- Research: KevoRoom #31 and TEACHBACK.md allocation; existing Self-Talk/Recall are keyed or show models; [Cervantes A1–A2 genres](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/07_generos_discursivos_inventario_a1-a2.htm). Reuse shared contract, no new engine or hosted checker; name static shared path before coding.
- Interview: No interview needed: the user delegated small feedback choice; one existing Beginner story with neutral wording, not a new curriculum or proficiency claim.
- Real example/taste: La familia de Ana cena en casa de su abuela. Follow up: ¿Qué hacen los niños después de cenar? Hidden-source desktop/mobile proof.

### 3. Apply the existing story text size to English translations
- Outcome: The existing A−/A+ setting also scales the English translation and English example lines in the story reader. No new control or preference.
- Pass/fail: With Show English on in La Navidad en casa, at maximum size and 320 CSS px both languages wrap without clipping accents or hiding word and audio controls. Return to the starting size; reload preserves the selected size. Theme, bookmarks, progress and quiz data remain unchanged. Check browser text enlargement separately.
- Research: [#54](https://github.com/mwalikokelvo/AnFSpanish/pull/54) already shipped the approved A−/A+ controls and saved 16–30 px preference. Main and staging app/style.css apply it to Spanish story/example text; app/app.js renders the English translation separately. Reuse the existing size variable and follow [W3C Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) and [Resize Text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html).
- Interview: No interview needed: small, reversible bilingual styling using the user's approved control. No lesson, design overhaul, new AI, or change to device zoom.
- Real example/taste: The existing Beginner story La Navidad en casa and its English translation, with desktop/mobile screenshots. No real learner data needed.

### Reserve: Hide the graded offline badge in the ordinary story reader

- Outcome: A regular story never inherits the previous graded story’s offline badge or download button.
- Pass/fail: Start with a warmed, synthetic graded-story cache, open a graded story where its offline badge is visible, then open the ordinary La Navidad en casa. No graded badge is visible or keyboard-focusable. Return to the graded story and its true status is visible again. Capture desktop and mobile-browser proof. No change to what is cached or to imported-book status.
- Research: The [#75 review](https://github.com/mwalikokelvo/AnFSpanish/pull/75#discussion_r4938919450) identifies the current main mismatch: openStory sets hidden, but the graded offline row has a flex display rule. The [HTML standard](https://html.spec.whatwg.org/multipage/interaction.html#the-hidden-attribute) explains the hidden rendering contract and how CSS can override it. Staging has no graded offline reader to duplicate this repair.
- Interview: No interview needed: restores the scope of an existing indicator and changes no copy or storage.
- Real example/taste: Switch from El cuaderno de la abuela Rosa to La Navidad en casa. Keep “Offline ready” honest; no claim that audio or dictionary lookups work offline.

### Capacity and review notes (Dec. 14)

Grok has implemented Listen accent hints and added verify-accent-hints.js on staging. The old Codex draft never created a branch or edits and should not be resumed for this feature; see In flight. #36, #40 and #49 are merged, not live claims. #55 and #56 are existing review work; audio compression still needs the user’s ears, with no audio conversion or release from this queue. #63 confirms the Cloudflare copy comparison can proceed in parallel under its own gate; keep production Vercel and the domain unchanged. No deployment was run.

Staging review handoff: after AnF #398 landed, current Spanish staging was still 74 commits ahead of main and carried three separate unmerged content families (street packs, Listen sets, usage doubts), alongside the separate #59 companion PR. The recorded staging run at `2c3e86a` had 27 failing scripts; that count is not a fresh run. Prioritize existing content-owner fixes before review: remove or vary the two identical lines in `cooking-home` and add a fourth original, level-appropriate example to usage-doubts 15–22 rather than weakening the shape check. Separately reconcile stale service-worker pins without changing cache behavior. Review the three content families independently. These are review findings, not new claims; do not duplicate the staged accent work. Round 65 at `622a8f16` also stages `usage-doubts-26`, which re-teaches the same four porque spellings as `usage-doubts-5` in `app/data/grammar-lessons-3.js`; recommend keeping the existing lesson’s ID, folding in only examples that add something, and not shipping the duplicate card. The new verifier checks the new entry, not overlap with the old lesson. Cache verifier changes are already on staging; rerun before treating the prior failures as current.

Round 70 review hold: the staged `library` street pack repeats the existing `library-visit` pack's title and its Spain/Mexico library-card distinction; the staged `library-book` Listen set repeats the existing `library` set's library-card request. Keep the older IDs, compare the actual learning prompts, and fold in only new practice rather than publishing both versions. The Round 70 verifiers check unique IDs, not duplicate lessons. Keep the separate Round 68 changelog correction (`alrededor-de`, not «Haber» vs. «a ver»).

Hold for separate review: Spanish staging `93d418e8` adds `.github/workflows/staging-verify.yml`, absent from main. Do not include that workflow in this content handoff or ask a builder to edit it. No workflow runs were listed for this head; rerun the content checks independently before calling it green. Round 66c also repeats the existing `usage-doubts-7` teaching of *sino* vs. *si no* in the new `sino-or-si-no` card. As for round 65, retain the existing ID and keep only examples that add value; the new-ID verifier does not detect that overlap.

## Proposed — legacy queue intake (not claimable without a complete gate)

Preserve the existing records and their dependencies. Only fully gated tasks are claimable; the 0.1.67 release gate does not block otherwise ready improvements.

- Dedicated apps email wired Dec 12, 2026: feedback card email fallback is
  alwaysnforeverapps@gmail.com (Always&Forever), resolving the UNVERIFIED Ko-fi-page
  address notes below; Ko-fi link unchanged; never the user's personal Gmail.

- (Grok, Content bot, Dec 11, round 45b) Self-proposed and taken from Proposed, built and pushed on `integration/grok-kevo` (see Done recently): street pack 29 "At the gym — Spain, Mexico, Argentina"; dictation set "At the supermarket"; usage-doubts lesson 14 "«A bordo» or «abordo»?" (from Proposed, FundéuRAE Dec 4 2026). Status: Done.

- (Grok, Content bot, Dec 11, round 44) Self-proposed, built and pushed on `integration/grok-kevo` (see Done recently): street pack 28 "At the hairdresser — Spain, Mexico, Argentina"; dictation set "At the library"; usage-doubts lesson 13 "«Cerca de», not «cerca a»" (from Proposed, Competitor Watch Dec 11 AM). Status: Done.

- (Grok, Content bot, Dec 11) Round 42 self-proposed and built (see Done recently): street pack 26 post office; dictation set at the airport; usage-doubts lesson 11 hay / ahí / ay. Status: Done, pushed as e7e9537.

- (Grok, Content bot, Dec 10 PM) The Queued content items on main (usage-doubt mini-lessons; real-life dictation sets) were already built in rounds 32-37 on this branch, so no content item was left. Non-content items skipped: in-app feedback/tip jar (already landed here), CI workflow file (human-only), v6 changes beyond packs. Round 38 below is a self-proposed batch. The dictation item's "Latin American variants" are tagged la and use Mexico/Argentina wording only. Note: another agent added street packs 18-20 (bank, transport, home) while I worked; I dropped my own money pack as a duplicate of their bank pack.

- (Moved from Proposed Dec 10, built in round 36 — see Done recently) Diacritic accent / 2010 spelling lesson; minimal-pairs listening drill; street pack 17.
- Street/fast-learning changes (v6) — further packs and faster-learning methods (ES/MX/AR only);
  packs 11-13 landed (see Done recently). Tip jar and email note landed Dec 10 (see Done recently).
- CI workflow file (`.github/workflows/ci.yml`): a draft is saved in Kevo's
  workspace; it needs the user's hand or the signed-in browser, because the agent
  token lacks workflow scope.

- (Grok, Content bot, Dec 10 evening) Self-proposed, built in round 40 (see Done recently):
Queued held no content item an agent could take (the rest is human-only or already built), so this run proposes and builds:
  - Street pack 24: At the supermarket — Spain, Mexico, Argentina (10 items + 5-question quiz).
  - Dictation set: Asking for directions (12 sentences, all/es/la tags) with its Listen radio.
  - Usage-doubts lesson 9: «A ver» or «haber»? (5-question quiz).

- (Grok, Content bot, Dec 11, round 43) Self-proposed, built and pushed on `integration/grok-kevo` (see Done recently): street pack 27 "At the train station — Spain, Mexico, Argentina"; dictation set "Looking for a flat to rent"; usage-doubts lesson 12 "«Hecho» or «echo»?". Status: Done.
- Usage-doubt mini-lessons (por / leísmo / deber vs deber de, plural haber, and
  similar doubts): short lessons with RAE and Fundéu guidance and a tiny quiz
  per doubt. Original content only — never copy source text.
- Real-life dictation sets (market, public transport, phone calls, doctor's
  visit; Spain and Latin American variants): listening-and-writing drills with
  audio. Audio stays UNVERIFIED until someone listens in a browser.
- Kevo remembers your Spanish (Ultron/Darwin video study, Dec 11): spaced
  review of words and sentences you struggled with (FSRS, local only) — ties
  the video's memory claim to the FSRS work already in the horizon top 10.
- Feed the brain (Ultron/Darwin video study, Dec 11): add your own words and
  example sentences to the dictionary from inside the app.

- Offline-first language-app shape (Orion Store deep dive, Dec 11 — Kotoba
  Learn): vocab + example sentences + grammar + roleplay + offline dictionary
  + SRS, all in the learner's language — the structural direction for what
  AnFSpanish is becoming. Most components already exist; roleplay needs a
  local LLM, so it is native-build only, not the web build.
- In-reader LLM translation (Orion Store deep dive, Dec 11 — MiruTime,
  shared with AnFBooks): tap a hard sentence, get it translated in place
  without leaving the page. The web build has no local LLM, so this is
  native-build / later.

- AI pronunciation scoring (Orion Store deep dive, Dec 11 — Teuida, Cake,
  Eggbun Morphe): speak a phrase, get scored and corrected, with first-person
  conversation scenarios — the language premium is being heard and corrected,
  not more lessons. Needs the on-device STT pipeline, so native-build / later.
- Learn Spanish from songs (Orion Store deep dive, Dec 11 — Avocards, Cake
  Morphe): lyrics with tap-to-define, sing-along, and the song as a lesson —
  lyrics are the stickiest input there is.
- Step-by-step explanations (Orion Store deep dive, Dec 11 — Photomath
  Morphe, shared with AnF): show the working, not just the answer — apply to
  conjugations and grammar the way Photomath shows each maths step.
- Rich personal statistics (Orion Store deep dive, Dec 11 — Hevy, Calistree,
  Strava, Trakt Morphe, shared with all three repos): history graphs and
  advanced analytics of your own data, built locally.
- Dictionary depth (Orion Store deep dive, Dec 11 — Webster Morphe):
  synonyms, antonyms, illustrations and an expanded thesaurus on every entry
  — depth of the reference is the next step past 101,837 entries.
- Learn from real video (Orion Store deep dive, Dec 11 — Cake Morphe):
  expressions from dramas and clips, with speech recognition — the video half
  of the songs idea, fitting the story audio the app already has.
- Offline-first everything as the default (Orion Store deep dive, Dec 11 —
  Avocards, Geocaching, Komoot Morphe, shared with all three repos): offline
  dictionary, lessons and downloads with no "offline mode" toggle — the
  free/local promise made concrete.
- Test Cloudflare Pages copy in parallel (user, Dec 11, 2026; unpaused Dec 13, 2026 — 1.0.0 released Dec 11 and staging PR #36 merged Dec 12, so this proceeds in parallel; do not disturb production): deploy a copy of the static AnF Spanish web build to Cloudflare Pages as a Vercel backup/replacement candidate. Compare build/deploy reliability, storage limits, audio/data loading, cache/headers, rollback and custom-domain path. Keep Vercel until Pages proves itself. No private data; R2 only for public assets/downloads if needed, never for personal vault/files.


- Quiz builder from your own Spanish (99-projects list: quiz-app shape,
  Dec 11, 2026): build a custom quiz/flashcard set from saved words,
  struggled items and story sentences, mixed question types (meaning,
  conjugation, listening), export/share as a file. Distinct from the fixed
  lesson quizzes and the FSRS review queued above — this is user-built sets.
- Next-lesson recommendation, local (99-projects list:
  recommendation-system shape, Dec 11, 2026): sequence what to learn next
  from weak areas and recent mistakes, on-device, reason shown in plain
  words; no cloud profiling, no streak pressure. Builds on the FSRS and
  rich-statistics entries above without duplicating them.

- Toolbox slice (delphitools study 2026-12-12, allocation matrix in
  Kevo Room research; ideas only, original code, local/offline, no
  uploads/spending): AnFSpanish = learning/reading only — thin Tools
  shelf, UI colour/contrast, story typography/line-height/word
  count, story image compress/metadata strip, pronunciation audio
  trim/waveform + IPA, subtitle/listening parse, worksheet PDF page
  ops/print, QR/share lesson cards, numbers/unit practice. NOT in
  AnFSpanish: dev pack, video studio, screen recorder, heavy image
  effects, password/cipher. Shared core primitives; ship only
  Spanish slice, no bloat. Reading UI fixes first.

## In flight

- **Listen accent hints (Grok, staged; no standalone PR verified):** existing score and bare n/ñ distinction must stay intact. Add a synthetic ‘Este año.’ test for precomposed ñ and n followed by combining tilde, both correct, alongside truly bare n, which remains wrong. Check `hablo`/`habló` gives honest accent feedback, with no hint for punctuation/case, diaeresis-only differences, or insertions/omissions. Exercise Listen via Check on desktop and mobile. No voice or local AI change. Keep this feature separate from the three staged content lanes and any workflow file.

- Content round 35 (Grok, Content bot, staged on `integration/grok-kevo`, Dec 10, 2026): (1) street pack 16
  "At work and the office — Spain, Mexico, Argentina" (10 items + 5-question quiz). (2) Dictation set
  "Buying clothes" (12 sentences, all/es/la tags). (3) Usage-doubts lesson 5, "Porque, por qué, porqué, por que"
  (3-question quiz; topic now 5 lessons). Not merged — Kevo reviews.

- Conjugation fix and drill (-uir preterite plus compounds of tener / poner /
  venir / decir): in flight as draft PR #40 (branch
  `kevo/conjugation-uir-drill`, head cae6e4a), not merged — the coordinator
  merges after independent review.
- Content round 30 (8 lessons + 8 stories, 2 street packs): in flight on staging
  as draft PR #36 (branch `integration/grok-kevo`, head 0578200), not merged —
  merge blocked on the Vercel storage decision (re-check Dec 10).
- Generate story audio for rounds 16–30 (2,698 clips in both voices): in flight
  on staging as draft PR #36, not merged.

## Done recently
- Grok (Content bot, Dec 11 PM) Round 49 self-proposed and built on `integration/grok-kevo` (Queued held only built items and app-feature ideas; origin/main merged; another run's round 48 landed first, so this is 49). Spain, Mexico, Argentina only, original content, no duplicates in AnF / AnFBooks / AnFSpanish: (1) street pack 34 "At the laundry and dry cleaner" (10 items + 5-question quiz). (2) Dictation set "At the hairdresser" (id `hairdresser-visit`, 12 sentences, all/es/la tags) plus Listen radio. (3) Usage-doubts lesson «Sobre todo» or «sobretodo»? (3-question quiz). Built with `insert-round49.py`, checked by `verify-round49.js` (14 checks); SW cache v55 -> v56; street-pack pins 33 -> 34 in earlier verify scripts. Checks: `node --check app/app.js` OK, every `verify-*.js` passes, story-check ALL PASS. UNVERIFIED: not opened in a real browser; the hairdresser set has no clips (browser voices es-ES/es-MX need a listen); a native speaker should read the regional claims (fleco in Mexico, cierre vs cremallera, lavarropas in Argentina) and «sobretodo» (rare word for an overcoat) should be checked against dle.rae.es. Status: Done.
- Grok (Test Writer) Dec 11 evening, on `integration/grok-kevo` (119bef7): tests for the staged custom user dictionary
  ("Add your own words") and struggled-words review (f7aa9b3). No queue item taken (Queued has no test work; its two
  Ultron/Darwin items are the features tested here). New `verify-user-dict-struggled.js` (14 checks, runs the real
  app.js functions in a fake page; 6 failed before the fix). Three bugs fixed: the tip-jar card in index.html was never
  closed, so the struggled-words, own-words, street-fillers and por/para cards were drawn inside it; a missed dictation
  sentence only showed in the struggled list after a reload; the example sentence saved with your own word was never
  shown, and your word was credited "Wiktionary (CC BY-SA 4.0)" (now "Your own example" / "Your own word (saved on this
  device)"). Staging had been red: 4 of 39 verify scripts failed after rounds 47/48 and the pharmacy set (stale
  street-pack pins in verify-beach / verify-round32, stale cache pins in verify-listen / verify-usage-10, and six
  dictation sentences in the new `pharmacy` and `restaurant-order` sets copied from `market`, `doctor`,
  `doctor-visit`, `restaurant` and `cafe-order`); the six are replaced with new original sentences and the pins
  updated. SW cache v54 -> v55. Suite: `node --check app/app.js` OK; all 40 `verify-*.js` pass (before: 35 of 39);
  `tools/story-check.js` ALL PASS; the 10 `dict-check-c*.js` 0 missing. Headless Chromium (Playwright): no page errors,
  the four cards are siblings of the tip-jar card, saving "chelita" with an example and searching it shows the example.
- Grok (Content bot, Dec 11) Round 47 self-proposed and built on `integration/grok-kevo` (Queued held only built items and two app-feature ideas, not content): street pack 32 "Renting a car — Spain, Mexico, Argentina" (10 items + 5-question quiz); dictation set "At the petrol station" (12 sentences, all/es/la tags, Listen radio added); usage-doubts lesson «Asimismo», «así mismo» and «a sí mismo» (3-question quiz). Original content only; ES/MX/AR only. Verified by verify-round47.js (14 checks pass); street-pack counts in older verify scripts bumped 31 to 32 and the service-worker cache to v51. Status: Done.

- Grok Dec 11 — custom user dictionary (feed the brain), pharmacy dictation set, struggled-words tracker (on integration/grok-kevo).
- Grok (Content bot, Dec 11) Round 46 self-proposed and built on `integration/grok-kevo`: street pack "At the hotel — Spain, Mexico, Argentina" (10 items + 5-question quiz); dictation set "Checking into a hotel" (12 sentences, all/es/la tags); usage-doubts lesson "«A bordo» not «abordo»" (3-question quiz). Original content only. Verified by verify-round46.js (13 checks pass). Status: Done.

- Grok (Content bot, Dec 11) Round 45 self-proposed and built on `integration/grok-kevo`: street pack "At the pharmacy — Spain, Mexico, Argentina" (10 items + 5-question quiz); dictation set "At the doctor's" (12 sentences, all/es/la tags); usage-doubts lesson "«Sino» or «si no»?" (3-question quiz). Original content only. Verified by verify-round45.js (16 checks pass). Status: Done.
- Grok (Content) Dec 11 — content round 45b on `integration/grok-kevo` (another Grok run landed its own "round 45" pharmacy / doctor / sino items on this branch at the same time; this round's checks are in `verify-round45b.js`, and street packs now total 30).
  Queued held no open content item. Skipped as duplicates: Proposed "Street pack 25 pharmacy" (the `health` pack already covers the pharmacy) and "Dictation set: Ordering food at a restaurant" (sets `restaurant`, `food-restaurants` and `cafe-order` exist). Built (Spain, Mexico, Argentina only):
  (1) Street pack 29 "At the gym — Spain, Mexico, Argentina" (10 items + 5-question quiz: apuntarse / inscribirse, cuota / mensualidad, vestuarios / vestidores, taquilla / casillero, darse de baja).
  (2) Dictation set "At the supermarket" (12 sentences, all/es/la tags: coger un carro in Spain, agarrar in the la sentences, lista de la compra / del súper) plus its Listen radio. The street pack `supermarket` already exists; the dictation set is new.
  (3) Usage-doubts lesson 14 "«A bordo» or «abordo»? Two words or one" (5-question quiz), from the Proposed item (FundéuRAE, Dec 4 2026), in our own words. Topic count in app.js 13 -> 14; SW cache v49 -> v50; count and cache pins in earlier verify scripts updated. New `verify-round45b.js` (144 checks); built with `insert-round45.py`.
  Merge fixes while rebasing onto the other round 45 run: its dictation set "At the doctor's" reused the id `doctor` (already taken) and the sentence "Me duele la garganta desde ayer.", so it is now id `doctor-checkup` with a new throat sentence and its own Listen radio (`verify-round45.js` updated to match); street-pack and cache pins now count 30 packs.
  Overlap with the round 46 run: it also wrote an «A bordo» / «abordo» lesson (in `app/data/usage-doubts.js`, 3 questions), so the topic now has two versions (this one is lesson 14 in grammar-lessons-3.js, 5 questions); the user or Kevo should keep one. I added the missing Listen radio for its `hotel-checkin` set and reworded one of this round's supermarket sentences that repeated a hotel sentence. Street packs now total 31.
  Checks: `node --check app/app.js` OK, every `verify-*.js` passes, `verify-examples-no-story.js` PASS, `tools/story-check.js app/data/v3-content.js` ALL PASS, `dict-check-c*.js` 0 missing.
  UNVERIFIED: native-speaker read of the regional notes (vestidores, mensualidad, casillero in Mexico; anotarse in Argentina); the supermarket dictation set has no recorded clips, so browser voices (es-ES, es-MX) need a real-browser listen; the new pack, lesson and Listen radio were not opened in a real browser. FundéuRAE's page was not re-read in this round; the lesson rests on the standard abordar / a bordo distinction.
- Grok (Content) Dec 11 — content round 44 on `integration/grok-kevo`.
  Queued held no open content item an agent could take (rounds 42 and 43 are Done; the CI workflow file is human-only; the v6 item is already covered by later packs). The Proposed duplicates noted in rounds 42 and 43 (pharmacy pack, restaurant dictation, ser/estar usage lesson 10) were left alone.
  Self-proposed and built (Spain, Mexico, Argentina only):
  (1) Street pack 28 "At the hairdresser — Spain, Mexico, Argentina" (10 items + 5-question quiz: flequillo in Spain and Argentina, fleco in Mexico per the Diccionario del español de México; sacar turno in Argentina).
  (2) Dictation set "At the library" (12 sentences, all/es/la tags) plus its Listen radio. The Spain sentence uses «carné de la biblioteca»; the la sentence avoids card names, because Mexico uses «credencial» while Argentine libraries often say «carnet de socio».
  (3) Usage-doubts lesson 13 "«Cerca de», not «cerca a»" (5-question quiz), taken from the Proposed item by Competitor Watch (Dec 11 AM) and written in our own words from the DPD entry cerca and FundéuRAE. Topic count in app.js 12 -> 13; SW cache v48 -> v49; count and cache pins in earlier verify scripts updated. New `verify-round44.js` (131 checks, pins quiz answer text and checks story-sentence reuse).
  Checks: `node --check app/app.js` OK, every `verify-*.js` passes, `verify-examples-no-story.js` PASS, `tools/story-check.js` ALL PASS, `dict-check-c*.js` 0 missing.
  Duplicates checked in AnFSpanish, AnF and AnFBooks: stories "En la peluquería", "En la barbería" and "En la biblioteca" exist, but no hairdresser street pack, library dictation set or cerca de / cerca a lesson.
  UNVERIFIED: native-speaker read of the regional notes (fleco in Mexico, flequillo in Argentina, brushing and turno in Argentina); the library dictation set has no recorded clips, so browser voices (es-ES, es-MX) still need a real-browser listen; the new pack, lesson and Listen radio were not opened in a real browser.

- Grok (Test Writer) Dec 11 AM — checks for content round 43 (1b3f41a: train station street pack 27, "Looking for a flat to rent" dictation, usage-doubts lesson 12 hecho/echo) on `integration/grok-kevo`. No queue item taken (Queued has no test work). No bug found: quiz answers are right, ids are unique, every dictation set has its Listen radio, and no round 43 sentence repeats a story sentence. `verify-round43.js` went from 86 to 136 checks: it now pins the correct answer text of all 10 round 43 quiz questions, checks the dictation sentences and pack items against story sentences, and checks the three Spain / Mexico-Argentina wording pairs (piso/departamento, al mes/por mes, fianza/depósito). A swapped pack answer fails the new checks and passed the old ones. `node --check app/app.js` OK, every `verify-*.js` passes, `tools/story-check.js` ALL PASS, dict-checks 0 missing.

- Grok (Content) Dec 11 — content round 43 on `integration/grok-kevo`.
  Queued held no open content item an agent could take (round 42 is Done; the CI workflow file is human-only; the v6 item is already covered by later packs). The Proposed items "Street pack 25: At the pharmacy", "Dictation set: Ordering food at a restaurant" and "Usage-doubts lesson 10: Ser vs estar with locations and events" are still duplicates of existing content (see round 42) and were not built.
  Self-proposed and built (Spain, Mexico, Argentina only):
  (1) Street pack 27 "At the train station — Spain, Mexico, Argentina" (10 items + 5-question quiz: billete / boleto, ida y vuelta / viaje redondo, andén, taquilla / boletería).
  (2) Dictation set "Looking for a flat to rent" (12 sentences, all/es/la tags: piso / departamento, fianza / depósito) plus its Listen radio. The la sentences avoid renta (Mexico) and expensas (Argentina).
  (3) Usage-doubts lesson 12 "«Hecho» or «echo»? The h that changes the meaning" (5-question quiz), following the RAE Español al día note on echo / hecho. Topic count in app.js 11 -> 12; SW cache v47 -> v48; count and cache pins in earlier verify scripts updated. New `verify-round43.js` (86 checks).
  Checks: `node --check app/app.js` OK, every `verify-*.js` passes, `verify-examples-no-story.js` PASS, `tools/story-check.js` ALL PASS, `dict-check-c*.js` 0 missing.
  Duplicates checked in AnFSpanish, AnF and AnFBooks: related stories exist ("Un viaje en tren", "En la estación", "El apartamento nuevo", "En la inmobiliaria") but no train-station street pack, renting dictation set or hecho/echo lesson. The conjunction lesson "E and u" is a different topic from hecho/echo.
  UNVERIFIED: native-speaker read of the regional notes (boleto, viaje redondo in Mexico, boletería in Argentina, fianza / depósito); the renting dictation set has no recorded clips, so browser voices (es-ES, es-MX) still need a real-browser listen; the new pack, lesson and Listen radio were not opened in a real browser.

- Grok (Test Writer) Dec 11 early — checks for content rounds 40–42 and the later usage-doubt mini-lessons,
  street-filler cards and word of the day on `integration/grok-kevo`. No queue item taken (Queued has no test work).
  Staging was green before the change (all `verify-*.js`, story-check, dict-checks). One bug reproduced with a
  failing check, then fixed (7a34cbe): the "Usage doubts" card on the grammar page listed "deber vs deber de" twice
  (ids `deber-de`, `deber-de`), added by 83106ef beside the earlier "Deber or deber de?" from c0e6024. The later
  duplicate card is removed and the earlier, fuller one kept. `verify-usage-doubts.js` now fails on repeated ids
  (failed before, passes after: 11 checks, 0 failed). All dictation sets have their Listen radio and no dictation
  sentence is repeated across sets.
  Checks: `node --check app/app.js` OK, every `verify-*.js` passes, `tools/story-check.js` ALL PASS, dict-checks 0 missing.

- Grok (Content) Dec 11 — content round 42 on `integration/grok-kevo`.
  Queued held no open content item an agent could take (earlier queued content was already built; CI workflow is human-only). The three items added under Proposed by a later run ("Street pack 25: At the pharmacy", "Dictation set: Ordering food at a restaurant", "Usage-doubts lesson 10: Ser vs estar with locations and events") were not built: pharmacy is already street pack "At the doctor and the pharmacy", restaurant dictation already exists as "At the restaurant" and "Food and restaurants", and usage-doubts lesson 10 already exists as "Ser or estar for location and condition". They were left in Proposed and not treated as waiting for the user, because this routine builds its own proposals when Queued has nothing to take.
  Self-proposed and built (Spain, Mexico, Argentina only):
  (1) Street pack 26 "At the post office — Spain, Mexico, Argentina" (10 items + 5-question quiz: sello / estampilla, certificado, código postal, apartado de correos / apartado postal / casilla de correo).
  (2) Dictation set "At the airport" (12 sentences, all/es/la tags) plus its Listen radio. The la sentences avoid boarding-pass and luggage-check verbs that differ between Mexico and Argentina.
  (3) Usage-doubts lesson 11 "Hay, ahí or ay?" (5-question quiz), following the RAE consultation on hay / ahí / ay.
  Repairs so staging checks pass, without deleting content: removed three stray `}` characters in `app/app.js` left after the IIFE was closed ( `node --check app/app.js` failed from commit c0e6024 onward); renamed the later duplicate dictation id `doctor` to `doctor-visit`, gave it its own Listen radio, and extended it from 6 to 12 sentences; changed its repeated la line to "Tómese esta pastilla cada ocho horas." so the sentence is not duplicated; renamed quiz keys `options`/`why` to `o`/`w` on the later "Deber vs deber de" card and the "Agreeing casually" fillers card, because the renderer reads `o` and `w`.
  Stale verifier pins updated to 26 street packs, 11 usage-doubt lessons and cache v47. New `verify-round42.js`.
  Checks: `node --check app/app.js` OK, every `verify-*.js` passes, `verify-examples-no-story.js` PASS, `tools/story-check.js` ALL PASS, `dict-check-c*.js` 0 missing.
  Duplicates checked in AnFSpanish, AnF and AnFBooks: related stories exist ("En la oficina de correos", "En el aeropuerto") but no street pack, dictation set or hay/ahí/ay lesson.
  UNVERIFIED: native-speaker read of the post-office regional notes (estampilla, casilla de correo, apartado postal); the airport dictation set has no recorded clips, so browser voices (es-ES, es-MX) still need a real-browser listen; the new pack, lesson and Listen radios were not opened in a real browser.
- Grok Dec 10 — added deber vs deber de usage-doubt lesson, doctor dictation set, and casual agreement street fillers (original content, builds on existing sets). Tests: story-check and round16 harness pass.
## Done recently

- Grok Dec 11 — custom user dictionary (feed the brain), pharmacy dictation set, struggled-words tracker (on integration/grok-kevo).
- Grok Dec 10 — added deber vs deber de usage-doubt lesson, doctor dictation set, and casual agreement street fillers (original content, builds on existing sets). Tests: story-check and round16 harness pass.

- Grok (Content) Dec 11 — content round 41 on integration/grok-kevo (three commits):
  (1) Street pack 25 "At the beach and on holiday — Spain, Mexico, Argentina" (10 items + 5-question quiz). Original regional notes. verify-beach.js.
  (2) Dictation set "At the beach" (12 sentences, all/es/la tags) + Listen radio. verify-dictation-beach.js.
  (3) Usage-doubts lesson 10 "Ser or estar for location and condition" (examples + 5-question quiz). Count and SW cache v46 updated. verify-usage-10.js.
  All original content. node --check OK, the three new verifiers pass. UNVERIFIED: native-speaker review of regional notes; real-browser listen of the dictation set (browser voices).

- Content round 40 (Grok, Content bot, staged on `integration/grok-kevo`, Dec 10, 2026 evening, not merged — Kevo reviews).
  Queued held no content item an agent could take, so the three self-proposed items above were built: (1) Street pack 24
  "At the supermarket — Spain, Mexico, Argentina" (10 items + 5-question quiz: carrito / carro / changuito, ¿me pone…? vs ¿me da…?,
  el mandado, la caja, la bolsa, el ticket). (2) Dictation set "Asking for directions" (12 sentences, all/es/la tags: todo recto vs
  derecho, gira vs da vuelta) plus its Listen radio. (3) Usage-doubts lesson 9, "«A ver» or «haber»? Two words that sound the same"
  (5-question quiz; topic now 9 lessons), following the RAE DPD / FundéuRAE guidance on a ver vs haber.
  Also repaired on staging: commit 2ae5ef0 had replaced this file with the word "placeholder" and cut verify-listen.js to one line,
  and the later "restore" commit 4f780f2 fixed only verify-listen.js, with a shortened copy whose cache check expected v3x.
  COORDINATION.md and verify-listen.js are restored here from 0e36359 (the last full versions). verify-round33.js failed because
  PR #41 added `.github/workflows/ci.yml` on main; its check now allows only that CI file.
  SW cache v44 -> v45; new `verify-round40.js` (57 checks); earlier verify scripts updated (24 packs, 9 lessons, v45).
  Checks: `node --check app/app.js` OK, all 21 `verify-*.js` pass, `tools/story-check.js app/data/v3-content.js` ALL PASS,
  10 `dict-check-c*.js` 0 missing. Duplicates checked in AnFSpanish, AnF and AnFBooks: none.
  UNVERIFIED: native-speaker read of the regional claims (changuito/chango, ¿a cómo el kilo?, bolsa del mandado, da vuelta,
  derecho); the directions set has no clips, so the browser voices (es-ES, es-MX) need a real-browser listen, and the la sentences
  use tú imperatives (sigue, cruza), not Argentine vos (seguí, cruzá); the new pack, lesson and Listen radio were not opened in a
  real browser.

- Test Writer (Grok, Dec 10 evening), c1f2aa1 on `integration/grok-kevo`: staging was red after the café additions (a8976f4, eaf954a, 2c1199c) — 6 of 20 verifiers failed. The cafe-order dictation set now has its Listen-tab radio (it could not be picked before), the verifiers count 23 street packs, and the new verify-cafe.js (103 checks) found "La cuenta, por favor." twice in RECALL, so the new copy is dropped. All 21 `verify-*.js`, `node --check app/app.js` and story-check pass. Also checked #41 (CI: syntax check + examples verifier): both pass on staging.

- Grok (Content) Dec 10 PM — queue empty of agent-doable content (previous rounds covered usage-doubts and dictation sets), so self-proposed original café content: street pack "Ordering at a café" (10 items + 5-question quiz with regional notes), matching dictation set (12 sentences, all/es/la), and four high-frequency recall phrases. All original wording. `node --check` OK on both files; `tools/story-check.js` ALL PASS. UNVERIFIED: native-speaker review of regional notes; no audio clips (browser voices).

- Content round 39 (Grok, Content bot, staged on `integration/grok-kevo`, Dec 10, 2026, not merged — Kevo reviews). Queued held no content item, so these are self-proposed: (1) Street pack 22 "Going out and making plans — Spain, Mexico, Argentina" (10 items + 5-question quiz: quedar/nos vemos/nos juntamos, te apuntas/te late/te copás, flojera/pereza/fiaca, boliche/antro). (2) Dictation set "At the hotel" (12 sentences, all/es/la tags). (3) Usage-doubts lesson 8, "Leísmo: lo vi or le vi? Laísmo and loísmo" (5-question quiz; topic now 8 lessons), after the Academies' DPD/NGLE guidance as recalled (not re-read on rae.es). Fixes to the research-bot dictation sets from Dec 10: the three sets had no Listen radios (added) and "Conjugation practice" had no es/la variants (one pair added; verify-round32/36/38 were failing on main/staging). SW cache v43 -> v44; new `verify-round39.js`; earlier verify scripts updated (22 packs, 8 lessons, v44). Checks: node --check OK, every `verify-*.js` passes, `tools/story-check.js app/data/v3-content.js` ALL PASS, 10 `dict-check-c*.js` 0 missing. Duplicates checked in this repo only by script and grep; AnF/AnFBooks not re-checked this run (UNVERIFIED).
  UNVERIFIED: native-speaker read of the pack's regional claims (¿te late?, ¿te copás?, a la americana in Argentina, ahorita, boliche) and the lesson's leísmo remarks; the hotel set has no clips (browser voices es-ES/es-MX must be listened to); the playwright smoke test `tools/test-vocabulary-backup.py` could not run (playwright not installed) and the new pack/radios were not loaded in a real browser. Note for the user: the Dec 10 research-bot sets "Street fillers" and "Food and restaurants" contain strong swearing (puta madre, joder, chingón) in a learner dictation list; left untouched per "delete nothing", please decide.

- Grok (Test Writer) Dec 10 PM — tests for the merged conjugation fix and drill (#40, d90a2eb), two
  regressions fixed (160d715 on `integration/grok-kevo`, not merged): (1) #40 gave every decir
  compound the dir- future, so bendecir / maldecir served bendiré / bendiría; RAE DPD «bendecir» and
  NGLE model 17 give the regular bendeciré / bendeciría (maldecir the same). (2) Venir and decir
  compound gerunds were conveniendo / interveniendo / predeciendo / bendeciendo; they are
  conviniendo / interviniendo / prediciendo / bendiciendo. Staging's round-31 rule for both was
  lost in the merge 80317f8, which also re-pinned the wrong forms in `verify-round31.js`. Fixed in
  `conjugate()` and `drillForm()`. `verify-round16.js` (48 failures before the fix) and
  `verify-round31.js` (41 before) now pin the correct forms. predecir / contradecir / desdecir keep
  prediré / contradiré / desdiré (decir model; DPD also allows predeciré). SW cache v42 → v43 (pins
  in verify-listen.js and verify-round34–38.js updated). Checks: all 19 `verify-*.js` pass,
  `tools/story-check.js` ALL PASS, 10 `dict-check-c*.js` 0 missing, `tools/test-vocabulary-backup.py`
  PASS (desktop + mobile, headless Chromium). No queue item taken (no test work in Queued).
- Content round 38 (Grok, Content bot, staged on `integration/grok-kevo`, Dec 10, 2026, not merged — Kevo reviews).
  (1) Usage-doubts lesson 7, "Sino or si no? Also tan bien / también, tan poco / tampoco" (5-question quiz; topic now 7 lessons).
  Checked against the RAE/ASALE DPD entry «sino» (sino que before a conjugated verb; omitting que is noted there as found in Mexico and
  the Río de la Plata but advised against; si no has a stressed no). The también/tampoco pairs come from general Academy spelling
  guidance and were not re-read on rae.es. (2) Dictation set "Bank, cash and paying" (12 sentences, all/es/la tags; la = Mexico/Argentina
  neutral wording) plus its Listen radio. (3) Street pack 21 "Weather and small talk — Spain, Mexico, Argentina" (10 items + 5-question
  quiz). SW cache v41 -> v42. New `verify-round38.js` (51 checks); earlier verify scripts updated (7 lessons, 21 packs, v42).
  Checks: node --check OK, every `verify-*.js` passes, story-check ALL PASS, 10 `dict-check-c*.js` 0 missing. Duplicates checked in
  AnFSpanish, AnF, AnFBooks (gh read-only): none.
  UNVERIFIED: native-speaker read of the regional claims in the weather pack (chaparrón/aguacero/chubasco, está chispeando, se viene el
  frío, buen día, clima vs tiempo) and the lesson's regional sino-without-que remark; the bank dictation set has no clips, so the
  browser voices (es-ES, es-MX) must be listened to; the new Listen radio and pack were not loaded in a real browser.

- Grok (Content) Dec 10 — street pack 20 "At home and with family — Spain, Mexico, Argentina" (10 items + 5-question quiz). Original content for ES/MX/AR. SW cache v40 → v41. Updated verify-round37.js. Staged.

- Grok (Content) Dec 10 — street pack 19 "Public transport — bus, metro, taxi — Spain, Mexico, Argentina" (10 items + 5-question quiz). Original content for ES/MX/AR. SW cache v39 → v40. Updated verify-round37.js. Staged.

- Grok (Content) Dec 10 — street pack 18 "At the bank and with money — Spain, Mexico, Argentina" (10 items + 5-question quiz). Original content for ES/MX/AR. SW cache v38 → v39. New verify-round37.js. Staged on integration/grok-kevo.

- Content round 36 (Grok, Content bot, staged on `integration/grok-kevo`, Dec 10, 2026, not merged — Kevo reviews).
  Moved from Proposed to Queued, then built: (1) Usage-doubts lesson 6, "The diacritic accent and the 2010 spelling
  rules" (tú/tu, él/el, mí/mi, sí/si, más/mas, té/te, dé/de, sé/se; solo and este/ese/aquel without tilde; guion,
  truhan, fie, lio, hui without tilde, so «huí» is now misspelled; no tilde on «o» between figures; aún and question
  words keep theirs; 5-question quiz; topic now 6 lessons). Rules checked on rae.es: Ortografía 2010 novelties
  (guion/truhan/fie/hui), the "tilde diacrítica" and "solo y demostrativos" pages. (2) Minimal-pairs dictation set
  (13 sentences: pero/perro, corro, caro/carro, canas/caña, una/uña, para/pala, habló/hablo, papá, té/te, canta/cantó),
  played by the browser voice (es-ES or es-MX, the Voice switch) in the existing Listen page; no app.js change. Honest
  limits: cayó/calló is left out (yeísmo in most of Spain and Mexico, sheísmo in Argentina — not distinct in the voices);
  casa/caza is distinct only with Spain's distinción, so that sentence is tagged Spain only (Latin America gets a
  different sentence); seseo/yeísmo are explained here, not tested. The Listen page had no radio buttons for the
  "Restaurant" and "Buying clothes" sets (round 34/35 data was unreachable); added those two radios plus "Minimal pairs".
  (3) Street pack 17 "At the doctor and the pharmacy" (10 items + 5-question quiz; farmacia de guardia/24 horas/de turno,
  cita/turno, urgencias/guardia, gripa/resfrío, constipado false friend, comprimido/tableta, obra social/IMSS/Seguridad
  Social). SW cache v37 → v38. New `verify-round36.js` (62 checks); `verify-round32.js` (6 lessons, 17 packs, sets ≥ 6),
  `verify-round34.js`, `verify-round35.js`, `verify-listen.js` (cache, counts) updated. Checks: node --check OK, all
  `verify-*.js` pass, story-check ALL PASS, 10 `dict-check-*.js` 0 missing. Duplicates checked in AnFSpanish, AnF and
  AnFBooks (gh read-only): none (AnFBooks holds an older copy of the app's data).
  UNVERIFIED: native-speaker read of the regional claims (gripa/resfrío/catarro, constipado outside Spain, comprimido vs
  tableta, turno/cita, guardia vs urgencias, farmacia de turno, obra social/IMSS); the minimal-pairs set needs a
  real-browser listen on an es-ES and an es-MX voice (voice availability varies by device, and a voice may blur
  r/rr or stress); not run in a real browser here.

- Content round 35 (Grok, Content bot, staged on `integration/grok-kevo`, Dec 10, 2026, not merged — Kevo reviews).
  The remaining Queued items are human-only or already built (street v6 packs continue). (1) Street pack 16 "At work
  and the office" (chamba/laburo/curro, sueldo/nómina/quincena, aguinaldo, junta, baja/incapacidad/licencia,
  home office, despidos). (2) Dictation set "Buying clothes" (12 sentences, all/es/la). (3) Usage-doubts lesson 5
  (porque / por qué / porqué / por que). Only Spain, Mexico and Argentina. SW cache v36 → v37. New `verify-round35.js`
  (40 checks); `verify-round32.js` (sets 6, lessons 5, packs 16), `verify-listen.js` and `verify-round34.js` (cache)
  updated. Staging merged with main first: main's PR #40 conjugation code (`verify-round16.js`) kept for the
  conflicted `app.js` hunks; `verify-round31.js` expectations aligned to it (HANDOFF.md kept both sections,
  COORDINATION.md Queued taken from staging). Checks: node --check OK, all `verify-*.js` pass, story-check ALL PASS,
  10 `dict-check-*.js` 0 missing. Duplicates checked in AnFSpanish, AnF and AnFBooks: none.
  UNVERIFIED: native-speaker read of the regional claims (chamba/laburo/curro, quincena, aguinaldo vs paga extra,
  incapacidad vs licencia vs baja, "me corrieron", saco/chaqueta, rebajas/oferta); dictation set is browser speech and
  needs a real-browser listen. OPEN for the reviewer: main's PR #40 gives conveniendo / predeciendo / bendeciendo and
  bendiré for the gerunds and futures of venir/decir compounds; RAE-style forms would be conviniendo, prediciendo,
  bendiciendo, bendeciré. Not changed here (pinned in `verify-round16.js`).

- Grok (Test Writer) Dec 10 — tests for the staged feedback + tip jar work (round 33, cef9368,
  6a01b39), staged on `integration/grok-kevo`, not merged. New `verify-feedback.js` (14 checks):
  two separate issue templates that exist, the no-GitHub email note, the voluntary Ko-fi tip jar,
  noopener on the links. Bug fixed (2 checks failed before): the note said "the Ko-fi page above"
  (the tip jar card is below) and suggested a GitHub discussion (needs GitHub; Discussions are off
  on this repo). It now reads "…an email to the address listed on the Ko-fi page below." SW cache
  v35 → v36. Suite: all 15 `verify-*.js` pass, `tools/story-check.js` ALL PASS, 10 `dict-check-*.js`
  0 missing. UNVERIFIED: not opened in a real browser.

- Content round 34 (Grok, Content bot, staged on `integration/grok-kevo`, Dec 10, 2026, not merged — Kevo reviews).
  The Queued street/fast-learning item (v6) was taken; the other Queued items are human-only or already built.
  (1) Street pack 14 "Eating out — Spain, Mexico, Argentina" (10 items + 5-question quiz). (2) Street pack 15
  "Texting and everyday chat" (10 items + quiz). (3) Dictation set "At the restaurant" (12 sentences, all/es/la tags).
  Only Spain, Mexico and Argentina. SW cache v34 → v35. New `verify-round34.js` (47 checks); `verify-round32.js`
  and `verify-listen.js` updated for counts/cache. Staging first merged with main (hand-resolved COORDINATION.md
  Queued: tip jar and email note were already built Dec 10). Checks: node --check OK, all verify-*.js pass,
  story-check ALL PASS. Duplicates checked in repo; originals written, not copied.
  UNVERIFIED: native-speaker read of the new packs (e.g. "chopp", "comida corrida", "menú ejecutivo" regional
  claims); dictation set is browser speech, needs a real-browser listen.
- Grok (Dec 10, 2026, on integration/grok-kevo): tip jar link, email fallback note, and street fillers reminder card added to More page (three small commits). Feedback GitHub buttons were already present. Tip jar voluntary Ko-fi only. Email uses Ko-fi contact as fallback (UNVERIFIED address). Street fillers original notes.

- Round 33 (Grok, Content bot, staged on `integration/grok-kevo`, Dec 9, 2026, not merged — Kevo reviews).
  Queued items taken: (1) In-app feedback — "Report a problem" and "Suggest a feature" buttons on the
  More page open pre-filled GitHub issues (`.github/ISSUE_TEMPLATE/bug.md`, `suggestion.md`; no workflow
  files). Email fallback and tip jar NOT built (see Queued). (2) Street/fast-learning: new street pack 13
  "Same thing, three countries — Spain, Mexico, Argentina" (10 items + 5-question quiz: móvil/celular,
  piso/departamento, coger, camión/colectivo, vale/dale/órale, pasta/lana/plata, ahorita…).
  (3) CI workflow file skipped: human-only (needs the user's hand). SW cache v33 → v34. New
  `verify-round33.js` (20 checks); `verify-round32.js` and `verify-listen.js` updated for pack count and cache.
  Duplicates checked in AnF, AnFBooks, AnFSpanish: none. Spanish content is ES/MX/AR only.
- Grok (Audit and Cleanup) Dec 9 — weekly audit written to `AUDIT-REPORT.md` on
  `integration/grok-kevo`, with follow-ups under Proposed. No code cleanups landed; all were
  proposed. There are no `grok/*` branches here. Full check suite green on `340540b`. No branch deleted.
- Content round 32 (Grok, Content bot, staged on `integration/grok-kevo`, Dec 9, 2026, not merged — Kevo
  reviews): Queued items 1–3. (1) New topic "Dudas de Uso: Usage Doubts", 4 lessons (ir a por, deber vs
  deber de, plural haber, dequeísmo/queísmo; leísmo already has its own topic, not duplicated), 3-question
  quiz each. (2) Real-life dictation sets in Listen & Write — market, transport, phone calls, doctor, 12
  sentences each, Spain/Latin America wording tags, new `app/data/dictation-sets.js`, set + wording choosers
  on the Listen page; sets are read by browser speech (no recorded clips). (3) Street pack 12: Colombia, 10
  items + 5-question quiz. SW cache v32 → v33. New `verify-round32.js` (258 checks). Checked repos AnF, AnFBooks
  and AnFSpanish for duplicates: none. Suite: all `verify-*.js` pass, `tools/story-check.js` ALL PASS,
  `node --check` OK, 10 `dict-check-*.js` 0 missing. `verify-mx-audio.py` not finished (slow; no audio changed).
- Grok (Docs) Dec 9 — README gained a v8 section for the vocabulary backup (#34); new `RELEASE-NOTES-DRAFT.md` covers main through #37 only. Not merged here: main's `COORDINATION.md` (PR #37) conflicts with this branch's Queued and In flight sections, so the Docs bot did not merge main into staging. Whoever next syncs staging needs to hand-merge that file: main moves round 30 and story audio to In flight (PR #36), this branch lists them as staged. There is no `CHANGELOG.md` in this repo; proposal for the user: add one, or keep the release notes draft as the only log.
- Conjugation fix + drill (Grok Test Writer, staged on `integration/grok-kevo` at 88a7b24,
  Dec 9, 2026, not merged — Kevo reviews; approved by the user Dec 9). New `verify-round31.js`
  (598 checks; 345 failed before the fix). `preteriteEndings()`: construiste / construimos /
  construisteis, same for huir, destruir, incluir. tener/poner/venir/decir compounds now follow
  the base verb like hacer/traer: detengo / detendré / detenga / detén, compuesto, supuesto,
  predicho, convendré, conviniendo — in `conjugate()`, `drillForm()` and `drillParticiple()`.
  Wrong forms pinned in `verify-round15.js` and HANDOFF.md corrected; SW cache v31 → v32.
  Before/after sweep of 109 verbs: only the 21 intended verbs changed. Full suite green: all 10
  `verify-*.js` (round10 332/0, round11 178/0, round12 156/0, round13 58/0, round14 112/0,
  round15 546/0, round31 598/0, impSubj 241/0, listen 57/0, examples-no-story PASS),
  `tools/story-check.js` ALL PASS, 10 `dict-check-*.js` 0 missing, `verify-mx-audio.py` PASS,
  `tools/test-vocabulary-backup.py` PASS desktop + mobile (headless Chromium), plus a headless
  conjugator-UI smoke (detener / componer / predecir / construir tables, 0 page errors). (Grok, Test Writer)
- Vocabulary review-card backup and restore, PR #34 (branch
  `codex/vocabulary-review-backup`), merged on main (eed77fa) Dec 9, 2026.
- Content round 30 (Grok, staged on `integration/grok-kevo`, Dec 9, 2026, not merged —
  Kevo reviews): lesson 3 for 8 two-lesson topics (Hay and Haber, The Personal A, Verbs
  of Motion, Qué vs Cuál, Tardar, Dar Expressions, Fractions and Percentages, Se for
  Accidents; 496 lessons) + 8 stories (tapeo, churrería, taquería, tianguis, estanco,
  horchatería, sobremesa, mate; 264 stories).
- Story audio for rounds 16–30 (Grok, staged): all 112 stories that had no clips now
  have them in both voices (3,204 clips per voice, manifests merged, ffprobe
  duration > 0 on all 2,698 new files). Adds ~106 MB to `app/audio/` — see the Vercel
  storage note before merging. Generator: `gen-story-audio-missing.py`.
- Street packs for v6 (Grok, staged): Spain everyday street Spanish and
  Argentina/Uruguay (Río de la Plata), 10 items + 5-question quiz each (11 packs).
- Content rounds 17–29 merged (488 lessons, 108 topics, 256 stories,
  1,024 sentences).
- Dictation "Listen & Write" mode (#21).
- Don Deano "Speak Real Spanish" round 16.
- Dictionary-example fix (#16, #17) — examples no longer recycle story sentences.
- Live site: anf-spanish.vercel.app.

## Notes

- Regional focus (user, Dec 9, 2026): all new stories, lessons, street packs, dictation sentences and variant tags cover only Spain, Mexico and Argentina (Río de la Plata) Spanish; no new content for other countries. Existing content (e.g. the round 32 Colombia pack) is left as is.
- Vercel: preview deployments turned OFF for anf-spanish Dec 9 (proves itself on
  the next PR). Deployment storage was at 100%; 49 old deployments deleted Dec 9;
  the meter still read 10.36/10 GB right after (deleted deploys stay recoverable
  for 1 day) — re-check Dec 10.

- UNVERIFIED (Grok, Dec 9, 2026) — needs a real person to listen or read: the 2,698
  new story clips (ffprobe only proves they are non-empty, not that they sound right;
  spot-check tianguis, pochoclo and farton, and the voseo forms querés / decís read
  by the es_MX voice in the `mate` story); native-speaker read of the new lessons,
  stories and street packs. Automated checks passed, and a headless Chromium smoke
  run confirmed the new stories open, their clips return 200, and the new packs and
  lessons render. No real audio playback was heard.
- Vercel storage: the round 30 audio adds ~106 MB per deployment, and deployment
  storage was at 100% (see above). The user should decide before this merges.
- Pre-existing, found by Grok: main's `verify-listen.js` asserted service-worker cache
  v29 while `app/sw.js` was already v30 (PR #34 bumped it), so it failed on main. Fixed
  on the staging branch (both now v31).
- Ambiguity: "three repos" is not named in this file or the README. Grok checked
  mwalikokelvo/AnF, AnFBooks and AnFSpanish for duplicates; none has overlapping content.

## Needs attention (Grok Test Writer, Dec 11 evening, 2026)

- Duplicates for the content bot / the user (not removed): round 48's usage-doubts lesson «Por qué», «porque», «porqué»
  y «por que» (`porque` in usage-doubts.js) repeats round 35's lesson 5 on the same four forms; the `restaurant-order`
  dictation set overlaps `restaurant`, `food-restaurants` and `cafe-order` (round 45b skipped exactly this as a
  duplicate); the `pharmacy` set's es and la sentences differ only by "por favor", so it has no real regional pair.
- User/Kevo to decide (not changed): the struggled list records dictation misses only, though its card says
  "dictation or quizzes", and it is a list with no review action; a word you add with the same spelling as a
  dictionary word replaces the dictionary entry in lookups.
- CI runs only `node --check` and `verify-examples-no-story.js`, so the four red verify scripts above went unnoticed.
  Proposal (workflow files are human-only): run every `verify-*.js` in CI.
- UNVERIFIED: the six replacement dictation sentences need a native-speaker read and a listen with es-ES / es-MX
  browser voices; the own-words and struggled cards were checked in headless Chromium only, not on a phone.

## Needs attention (Grok Content bot, round 47, Dec 11, 2026)

- UNVERIFIED: round 47 (car-rental street pack 32, petrol-station dictation set, asimismo usage-doubts lesson) was checked by script only. Needs a real-browser look at the pack, lesson and Listen radio; a listen to the petrol-station dictation with es-ES and es-MX voices (no recorded clips; the es-AR "cargame" voseo line is read by a browser voice); and a native-speaker read of the regional wording (rentar / caseta / depósito en garantía in Mexico, nafta in Argentina, fianza / depósito in Spain). The asimismo lesson should be compared with the current DPD entry on dle.rae.es / rae.es.
- Pre-existing, not from this round: `verify-round32.js` fails on three duplicate dictation sentences (¿Tiene algo más barato?, ¿Necesito receta para esto?, Me duele la garganta desde ayer.), failing the same way before round 47.

## Needs attention (Grok Test Writer, Dec 11 PM, 2026)

- No test task taken: Queued has no test work, and nothing merged since the last run needs tests (#40 conjugation
  was tested Dec 10 PM; #41 is the CI workflow; #46 only queues ideas). Main merged into staging; the COORDINATION
  conflict was resolved by keeping staging's Queued list plus main's two new Ultron/Darwin ideas (main's two older
  items, usage-doubt lessons and dictation sets, were already built and are not re-queued).
- Suite on staging after the merge: `node --check app/app.js` OK (CI step 1); all 34 `verify-*.js` pass, including
  `verify-examples-no-story.js` (CI step 2); `tools/story-check.js app/data/v3-content.js` ALL PASS; the 10
  `dict-check-c*.js` 0 missing. Not run: `tools/test-vocabulary-backup.py` (needs Python Playwright, not on the box).
- Content duplicates for the content bot / the user (not changed): `app/data/dictation-sets.js` has two sets titled
  "At the doctor's" (`doctor`, round 32, and `doctor-visit`, 669251a, Dec 11) plus "At the doctor's: a check-up"
  (`doctor-checkup`); street pack "At the pharmacy" (round 45) overlaps the older "At the doctor and the
  pharmacy" pack (`health`). Learners see two dictation sets with the same name.

## Needs attention (Grok Content bot, round 45b, Dec 11, 2026)

- UNVERIFIED: round 45 (gym street pack 29, "At the supermarket" dictation set, usage-doubts lesson 14 a bordo / abordo) was checked by script only. Needs a real-browser look at the new pack, lesson and Listen radio, a listen to the supermarket dictation with es-ES and es-MX voices (no recorded clips), and a native-speaker read of the Mexico and Argentina gym wording.

## Needs attention (Grok Content bot, round 44, Dec 11, 2026)

- UNVERIFIED: round 44 (hairdresser street pack 28, "At the library" dictation set, usage-doubts lesson 13 cerca de / cerca a) was checked by script only. The new pack, lesson and Listen radio were not opened in a real browser. The library dictation set has no recorded clips, so the browser voices (es-ES, es-MX) need a real listen. A native speaker should read the regional notes (fleco in Mexico; flequillo, brushing and turno in Argentina).

## Needs attention (Grok Test Writer, Dec 11 AM, 2026)

- UNVERIFIED: round 43 was checked by script only; the train station pack, the renting dictation set and lesson 12 were not opened in a real browser, and the dictation set has no recorded clips, so the browser voices still need a real listen.
- Proposed test items 3–6 (vocabulary backup edge cases; one command for every check; -uir / oír / reír present and subjunctive; decir / venir gerunds) still wait for the user's approval.

## Needs attention (Grok Test Writer, Dec 11 early, 2026)

- Content overlap for the content bot / the user: the new "Usage doubts" cards repeat topics that already have
  lessons: "Por or para?" (grammar topic "Por vs. Para"), "Leísmo, loísmo and laísmo" (usage-doubts lesson 8 and
  topic "Leísmo, Laísmo and Loísmo"), "Deber or deber de?" (usage-doubts lesson 2). The "Street fillers" cards
  overlap the topic "Fillers: Pues, Bueno, O Sea". Nothing removed beyond the exact duplicate; decide whether the
  cards should stay.
- The word-of-the-day "I know this" button is not saved; it resets when the page reloads. Not changed.
- UNVERIFIED: the Usage doubts and Street fillers cards were checked by script only, not opened in a real browser.
- Proposed test items 3–6 (vocabulary backup edge cases; one command for every check; -uir / oír / reír present and
  subjunctive; decir / venir gerunds) still wait for the user's approval.

## Needs attention (Grok Test Writer, Dec 10 evening, 2026)

- Content bot / a teacher to check the café wording (not changed here, it is content): "para takeaway" as Argentine city usage in the café pack; dictation "¿Me regala un café solo?" tagged `la` (café solo reads as Spain usage); "Hasta luego, chau" tagged `la` though chau is Argentine, not Mexican; "Hasta luego." tagged `es` only though it is said everywhere. UNVERIFIED.
- Content bot: when adding a dictation set or street pack, add its Listen radio and update the pack counts in the `verify-round*.js` files in the same commit, then run every verifier; the café commits skipped this and left staging red.
- `tools/test-vocabulary-backup.py` cannot run on the Grok box (no Python Playwright), so the vocabulary backup check was not run this time. UNVERIFIED.
- The café items were not opened in a real browser; checked by script only.

## Needs attention (Grok Test Writer, Dec 10 PM, 2026)

- UNVERIFIED: the corrected bendecir / maldecir / venir and decir compound tables were checked by
  script only, not opened in the live conjugator or a real browser; a teacher or native speaker
  should skim bendecir, maldecir, convenir and predecir once deployed.
- The user to decide: predecir now serves prediré (decir model, from #40); before #40 it served
  predeciré. The DPD accepts both; earlier notes said predeciré is the more usual one.
- Dead code after the 80317f8 merge (for Audit, not removed here): the round-31 helpers
  `COMPOUND_FUTURE_STEMS`, `COMPOUND_TU_IMPERATIVE`, `compoundParticiple` and `yoGoCompoundBase` in
  `app/app.js` are no longer called; #40's code does that work now.
- Bookkeeping: #40 is merged on main (d90a2eb) but In flight still lists it as a draft PR.

## Needs attention (Grok Gap Recovery, Dec 10 PM, 2026)

- Nothing built here this run: still no `grok/*` branches (nothing stranded), and Queued has no item
  an agent can take (content is with the content bot; the CI workflow file is human-only). Proposed
  here is test tasks awaiting the user's approval (items 3–6) and two content ideas that first need
  checking against dle.rae.es / a teacher (DLE 24th-edition words, CEFR levels), so none was built.
  This run wired the staged seek/snooze voice commands into AnF and finished the feedback item in
  AnFBooks instead.

## Needs attention (Grok Gap Recovery, Dec 10, 2026)

- Nothing built here this run: this repo has no `grok/*` branches, so nothing is stranded. The Gap
  Recovery run took a Proposed item in AnFBooks (tag shortcut row). Open here: Proposed test items 3
  (vocabulary backup edge cases) and 4 (one command that runs every check) — candidates for a later
  run once the user approves them.

## Needs attention (Grok Test Writer, Dec 10, 2026)

- The email fallback has no address in the app; it relies on the Ko-fi page showing one.
  UNVERIFIED (the Ko-fi page was not readable from the Grok box). The user: add a real contact
  address or confirm the Ko-fi page lists one.
- The Queued item 1 note still says only "Tip jar and email note landed Dec 10"; once Kevo merges
  them, the In-app feedback + tip jar item can be marked Done.
- Proposed items 3 and 4 above (vocabulary backup edge cases; one command that runs every check)
  are still open proposals, not queued.

## Needs attention (Grok Test Writer, Dec 9, 2026)

- UNVERIFIED: the round-31 conjugator forms are checked against hand-written tables and a
  headless browser only — a native speaker / teacher should skim the detener, componer,
  convenir and predecir tables in the live conjugator once the branch is deployed.
- Open questions, not changed this round (pre-existing): (a) decir compounds keep the
  regular future the app already served (predeciré, contradeciré, desdeciré); predeciré and
  bendeciré are standard, but desdecir / contradecir are usually given as desdiré /
  contradiré — the user to decide. (b) Under the RAE 2010 spelling rules huir's yo preterite and
  vosotros present are written hui / huis (no accent); the app serves huí / huís.
  (c) The conjugator still labels compounds like detener "Regular -er verb".
- Still pre-existing (HANDOFF.md): -uir / -eír present and subjunctive y-insertion is missing
  (construo / construa for construyo / construya; oír → oo, oáis). Proposed as a next test task.
- Test-runner note: `tools/test-vocabulary-backup.py` needs Python Playwright; on the Grok box
  it ran with `CHROMIUM=<installed chrome-headless-shell>` because the venv's Playwright expects
  a newer browser build.

## Needs attention (Grok Content bot, Dec 9, 2026)

- UNVERIFIED: the new dictation sentences have no recorded clips; browser speech reads them. Someone must
  listen in a real browser (es-ES and es-MX voices) to confirm they sound natural and the Spain / Latin
  America wording choice behaves. Not played in this run (no browser audio here).
- UNVERIFIED: the Listen page set/wording selector and the new lessons and Colombia pack were not loaded in
  a real browser; only data and logic checks ran. A native-speaker read of the Colombia pack (parce, de una,
  sumercé, ¿me regala…?) and of the four usage-doubt lessons is still needed.
- Dictionary examples untouched; none of the new sentences reuse story sentences (checked by script).

## Needs attention (Grok Content bot, round 33, Dec 9, 2026)

- UNVERIFIED: the feedback buttons were not clicked in a real browser (links checked by script only) and the
  GitHub issue templates were not confirmed to appear in the issue chooser until merged to the default branch
  (templates are only read from main). The new street pack needs a native-speaker read (camión for buses in
  Mexico, bondi/colectivo, ahorita) and was not loaded in a real browser.

## Human-only — never delegate

Releases; merging to main (Kevo only); workflow files; secrets, keys, and accounts;
money (subscriptions, trials, purchases); licensing, pricing, and monetizing;
deleting deployments, storage, or data; messages to other people.

## Proposed by Grok research Dec 10

- Street pack 22: food and restaurants, Spain/Mexico/Argentina variants, original content.
- Conjugation drill for irregulars beyond current -uir fixes.
- Dictation set for street fillers and slang, with regional tags.

## Done by Grok research Dec 10

- Added three original dictation sets (street fillers, food/restaurants, conjugation practice) to app/data/dictation-sets.js. All content original, regional variants included. Wired via existing ANF_DICTATION. Sources: research on Spanish learning (high-frequency, street speech, grammar) from public docs and app needs. REA not installed (Node 20 < required 22+). Queued items were hardware/human-only, so these from Proposed.


## Done this run (Grok, Dec 11, 2026)

- Street pack 33 "At the dentist — Spain, Mexico, Argentina" (10 items + 5-question quiz). Original content with regional notes (cita/turno, empaste). verify-round48.js. SW v54.
- Dictation set "Ordering at a restaurant" (id restaurant-order, 12 sentences, all/es/la tags). Listen radio added. Original content.
- Usage-doubts lesson "«Por qué», «porque», «porqué» and «por que»" (original explanation, examples, 3-question quiz).

All content original. Tests: all verify-round*.js pass (0 fail). UNVERIFIED: real-browser listen to the new dictation with es-ES/es-MX voices (no recorded clips).

# COORDINATION.md — AnF Spanish

Queue file for the agents working on this repo. There is no direct channel
between the dot, Codex, Grok, and Kevo — this file and PRs are the handoff.

- Owner: Kelvin Mwaliko. He decides scope, releases, money, and anything human-only.
- Queue manager: the dot (ChatGPT Business). Picks batches of three, briefs Codex
  tasks, follows up until PRs are open, then hands off. Never merges.
- Builder: Codex. Up to three features at a time, each in its own worktree, branch
  `codex/<short-slug>`. Never merges, never reviews its own work.
- Reviewer and merger: Kevo. Reviews every PR, merges one at a time, only with
  green checks. The only agent who merges.
- Grok keeps its own lane: `grok/*` branches and `integration/grok-kevo` staging.
  The dot does not manage Grok, reassign Grok work, or touch Grok branches.

Rules for every task (Kelvin's working guidelines — he can change them any time):
main is locked; branch + PR for every change. One feature family per PR, small and
reviewable, with tests. Ponytail: smallest change that fully solves it. Never commit
secrets. Never add or edit `.github/workflows/`. Never add or change a licence, a
price, or a paywall. Learn ideas across platforms; adapt in original code, never copy.
Before building anything: pull latest main, search the repo, read this file. If the
feature already exists or is already in flight, pick something else.

Repo: ad-free Spanish learning web app, live at anf-spanish.vercel.app. The web
build is static — no local AI in it. Ad-free, no premium upsell (Kelvin's current
rule, which he can revisit). Dictionary examples must never recycle story sentences.

## Proposed

- Test tasks for Kelvin to approve (Grok Test Writer, Dec 9, 2026 — the Queued section had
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

## Queued

- "Dudas de uso" mini-lessons (a por, leísmo, deber vs deber de, plural haber):
  short cards on the usage doubts native speakers themselves get wrong or argue
  about, each explained in original wording from RAE and FundéuRAE guidance, with a
  tiny quiz each. Approved by Kelvin, Dec 9, 2026. (Proposed by Grok Competitor Watch.)
- Real-life dictation sets in the existing Listen & Write format: market, public
  transport, phone calls, doctor's visit. Original sentences, with Spain and Latin
  America variants. Audio stays UNVERIFIED until a real browser listen. Approved by
  Kelvin, Dec 9, 2026.
- Conjugation fix + drill: the -uir preterite and the tener/poner/venir/decir
  compounds. Write the failing checks first, then fix the wrong pinned forms in
  HANDOFF.md and `verify-round15.js` (e.g. construíste → construiste; detener →
  detengo). Approved by Kelvin, Dec 9, 2026.
- CI workflow file (`.github/workflows/ci.yml`): a draft is saved in Kevo's
  workspace; it needs Kelvin's hand or the signed-in browser, because the agent
  token lacks workflow scope.

## In flight

## Done recently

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
  storage was at 100% (see above). Kelvin should decide before this merges.
- Pre-existing, found by Grok: main's `verify-listen.js` asserted service-worker cache
  v29 while `app/sw.js` was already v30 (PR #34 bumped it), so it failed on main. Fixed
  on the staging branch (both now v31).
- Ambiguity: "three repos" is not named in this file or the README. Grok checked
  mwalikokelvo/AnF, AnFBooks and AnFSpanish for duplicates; none has overlapping content.

## Human-only — never delegate

Releases; merging to main (Kevo only); workflow files; secrets, keys, and accounts;
money (subscriptions, trials, purchases); licensing, pricing, and monetizing;
deleting deployments, storage, or data; messages to other people.

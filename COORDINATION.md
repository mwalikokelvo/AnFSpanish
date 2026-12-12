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

## Queued

- In-app feedback + tip jar (Kelvin, Dec 9): report an issue and suggest a feature from inside
  the app — pre-filled GitHub issue (separate bug and suggestion templates) with an email
  fallback for users without GitHub; plus a voluntary "Buy me a coffee" tip link. Tip
  jar links to Kelvin's Ko-fi page: https://ko-fi.com/alwaysnforever1. Voluntary
  donation only — apps stay free and ad-free, nothing locked behind it.

- Street/fast-learning changes (v6: street nuances, faster-learning methods) —
  follow once the v4 dictionary and v5 grammar/audio builds land.
- CI workflow file (`.github/workflows/ci.yml`): a draft is saved in Kevo's
  workspace; it needs Kelvin's hand or the signed-in browser, because the agent
  token lacks workflow scope.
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
- Test Cloudflare Pages after release (Kelvin, Dec 11, 2026; AFTER release and after staging PR #36 deploy is verified — do not disturb production before then): deploy a copy of the static AnF Spanish web build to Cloudflare Pages as a Vercel backup/replacement candidate. Compare build/deploy reliability, storage limits, audio/data loading, cache/headers, rollback and custom-domain path. Keep Vercel until Pages proves itself. No private data; R2 only for public assets/downloads if needed, never for personal vault/files.

## In flight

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

- Export saved review cards and schedules as a local backup, restorable into an
  empty profile without an account (PR #34, merged Dec 9, 2026).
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

## Human-only — never delegate

Releases; merging to main (Kevo only); workflow files; secrets, keys, and accounts;
money (subscriptions, trials, purchases); licensing, pricing, and monetizing;
deleting deployments, storage, or data; messages to other people.

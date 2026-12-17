# Project map — AnF Spanish

One index for planning, architecture, flows, acceptance, testing, security,
backup and release. It points at the documents that already hold the detail
instead of copying them. Audited against a generic 11-step app roadmap
(steps 1–9 and 11; step 10 was not supplied) on 2026-12-17, `main` at
`7a4e8485`. Status words: **Done** (evidence in repo), **Partial**,
**N/A-local** (deliberately absent in a local-first app), **Gap** (worth
doing, not done), **UNVERIFIED** (not proven on a real device/live).

Shape in one line: static vanilla HTML/CSS/JS in `app/` (no build step, no
runtime dependencies), served as a PWA on Vercel and wrapped unchanged by
Tauri v2 in `src-tauri/` for Windows/Linux/Android sideloads. No account,
no backend, no tracking, ad-free, no paywall, no public stores, no
spending. Progress lives on the device; imported books never leave it.

## 1. Planning documents

| Item | Status | Evidence / where it lives |
|---|---|---|
| PRD / product spec | Done | `SPEC.md` (clean-room behaviour spec, v1–v6+ additions), `README.md` feature record |
| Design | Partial | `app/style.css` is the design system in practice; no separate design doc, and none is invented here |
| Tech stack | Done | `README.md` "Run it"/"Native app", `package.json` (only devDep: Tauri CLI), `src-tauri/tauri.conf.json` |
| Tasks / queue | Done | `COORDINATION.md` (queue, roles, gates), `HANDOFF.md`, `PROMPTING.md`, `AGENTS.md` |
| Architecture | Done here | §Architecture below; detail in `COORDINATION.md` native-packaging section |
| Database schema | N/A-local | No server database. On-device stores are listed in §Architecture |
| API documentation | Done here | §5 below — the app exposes no API; two optional outbound calls only |
| User flows | Done here | §User flows |
| Acceptance criteria | Done here | §Acceptance criteria |
| README | Done | `README.md` (run, native, features, data sources/licences, known limits) |
| `.env.example` | N/A-local | No app code reads environment variables (checked `app/`, `package.json`); `.gitignore` already ignores `.env*` except a future example. Adding an empty template would document nothing |

## 2. Coding workflow

Done, with one honest gap. Branch + PR for every change, one feature family
per PR, independent review, merge only with green checks, one merge at a
time, Prompt Pyramid gate before building (`AGENTS.md`, `PROMPTING.md`,
`COORDINATION.md`; PR/issue templates in `.github/`). CI: `.github/workflows/ci.yml`
(every push/PR) and `native.yml` (path-filtered Linux full-frontend build,
Windows/Android compile checks). **Gap:** `main` is not server-side branch
protected (checked via the GitHub API, 2026-12-17) — "locked main" is a
working rule the agents follow, not a setting GitHub enforces. Turning
protection on is the user's repo-settings call.

## Architecture

- `app/index.html`, `app/style.css`, `app/app.js` — the app. Small shared
  cores sit beside it: `book-import.js` (personal book parse/store),
  `phrase-frames.js`, `companion.js`, `exposure.js`, `safe-links.js`.
- `app/data/` — generated dictionary shards, lessons, graded stories/novel,
  audio manifests. Generated files are not edited by hand (`README.md`).
- `app/audio/` — recorded clips. Web: never cached by the service worker,
  always network. Native: bundled, fully offline from first launch.
- `app/sw.js` — offline-first PWA: shell + small data precached, dictionary
  shards cache-first on first use, vendored PDF engine cache-first only
  after a first PDF import (not precached), audio never cached. Not
  registered in the native shell.
- `app/vendor/pdfjs-*/` — vendored pdf.js, lazy-loaded only when a PDF is
  picked; builds without it refuse PDF honestly.
- `src-tauri/` — Tauri v2 shell, `frontendDist: ../app`, bundle targets
  NSIS + AppImage, Android minSdk 24. Generated Android project is not
  committed (`scripts/patch-android.py` patches it at build time).
- On-device state (the "schema"): `localStorage` keys under
  `anf-spanish-*` for progress/settings (lessons, levels, stories, graded,
  FSRS/SM-2 review, streaks, lookups, voice, theme, explain settings,
  etc.); IndexedDB for imported books; `sessionStorage` only for the
  private-practice flag. Every install starts empty — no personal data is
  bundled, committed or synced.

## 3. Frontend

Done. Responsive vanilla UI: viewport with `viewport-fit=cover`, 11 media
queries in `app/style.css` (420/520/560/720 px breakpoints, dark scheme,
`prefers-reduced-motion`), PWA manifest, home loop, Cards and analytics.
No component framework by design — no build step is a feature here, not a
missing step. State is plain JS + the on-device stores above.
**UNVERIFIED:** real-device judgement of the newest reader/import screens.

## 4. Backend, database, auth

N/A-local, all of it: no server, no SQL, no CRUD endpoints, no accounts,
no auth/authz, no row-level security. There is nothing to secure on a
server because no user data leaves the device except the two explicit,
user-tapped calls in §5. Do not add a backend to satisfy a generic
roadmap; cloud sync would be a product decision for the user, with cost
and privacy consequences.

## 5. APIs

The app exposes no REST API, webhooks, OAuth, email service or cloud
storage (N/A-local). Outbound, both optional and user-initiated:

1. **MyMemory translation** — only when a word is not in the offline
   dictionary and the user taps "Try online translation"; timeout and
   failure are reported honestly, result labelled as not from the offline
   dictionary.
2. **Explain this sentence (bring your own key)** — local deterministic
   explanation is the default. Optional cloud explain sends the one
   sentence to a provider the user chose, with the user's own key kept on
   the device only, never bundled. Tier A (no training / opt-out) may
   receive private text; Tier B (free tiers that may train) is public text
   only; no automatic failover, so failover can never cross tiers.
   Imported-book text is refused cloud explain outright.

Feedback/tips are links (GitHub issues, Ko-fi, dedicated apps email),
allowlisted in the Tauri opener capability — not an email API.

## 6. Testing

Partial — lots of checks, thin CI.

- **Existing:** 59 root `verify-*` scripts (content rounds, graded
  stories/novel/offline/answers, book/PDF import, phrase frames, vocabulary budgets (`docs/measured-reading.md`), listen,
  home loop, fresh-profile restore, explain-sentence, safe routes…), plus
  `tools/` and `scripts/` checks (`test-safe-links.js`, `story-check.js`,
  `test-vocabulary-backup.py`, `verify-exposure.js`, `check-version.py`)
  and `dict-check-*.js`. `AUDIT-REPORT.md` records a full manual run.
- **In CI today:** only syntax checks, `tools/test-safe-links.js` and
  `verify-examples-no-story.js` (`ci.yml`), plus native compile/build
  checks (`native.yml`). Most verifiers run only when an agent runs them.
- **Gaps, in order:** (a) one runner command for the existing verifiers,
  then run the fast subset in CI — workflow files are human-only here, so
  this waits for the user's word; (b) no committed E2E suite (Playwright
  has been used in cycle dirs, not shipped; `tools/test-vocabulary-backup.py`
  needs Python Playwright, which is not a repo dependency); (c) no
  unit-test framework (Vitest etc.) — the `verify-*` scripts are that
  layer, and a framework should only arrive if the runner proves painful.
- **Gated E2E plan** (no dependency added blindly; build only on the
  user's go-ahead, against `app/` served on localhost, zero console
  errors required): 1) first run → home loop renders, dictionary lookup
  hits and misses honestly; 2) lesson → quiz answered, progress survives
  reload; 3) graded story at A1/A2/B1 → questions, glossary, listen-all;
  4) novel chapter → per-level answers; 5) import a small fixture TXT,
  EPUB and PDF → chapters render as text, nothing uploaded, oversize and
  malformed files refused; 6) offline reload after first visit → shell,
  lessons and cached shards work, audio failure is honest; 7) vocabulary
  export → fresh profile → restore, and restore into a non-empty deck
  refused; 8) private session on → practice not persisted.
- Auth/API testing: N/A-local (no auth, no own API). Edge cases live in
  the import and restore verifiers.

## 7. Security and privacy

- **Input validation:** book import caps file/entry/total sizes, zip entry
  count, compression ratio, chapters, sentences and PDF pages/items;
  EPUB mimetype check, `..` path rejection, sizes enforced while reading
  (`app/book-import.js`). Vocabulary backup validates format/version and
  a 10 MiB cap before restore.
- **XSS:** imported text is plain text rendered via `textContent`/DOM APIs,
  never markup. **Gap:** `app.js` still contains `innerHTML` uses for
  app-generated content; a line-by-line audit that no user/imported string
  reaches them has not been recorded. **Gap:** Tauri `csp` is `null` —
  a real content-security policy is worth a tested PR, not a drive-by.
- **Links/capabilities:** `safe-links.js` strips tracking parameters and
  rejects non-http(s); Tauri opener is allowlisted to Ko-fi, this repo and
  the apps email. Private-practice session stops history/resume writes
  and is never labelled anonymity.
- **SQL injection / CSRF / RLS / rate limiting:** N/A-local — no server,
  no SQL, no cookies or sessions to forge. Outbound calls are single,
  user-tapped, timed out.
- **Secrets:** none in the repo; no bundled API keys (bring-your-own-key
  only, device-only); signing material outside repo; `.gitignore` covers
  local env files.
- **Error monitoring:** none, deliberately — no telemetry, no cloud error
  tracking by default. Failures are shown to the user in plain words.
  Adding monitoring would need the user's explicit privacy call.
- **Backups:** see §Backup and export. **Gap:** only vocabulary cards
  export today; full progress and imported books do not.

## 8. Git

Done apart from §2's protection gap. Branches per agent lane, PRs, green
checks, one merge at a time, staging flow for partner work (a held draft
staging PR is fixed when ready, never merged as-is). Rollback: web =
redeploy/revert to the previous known-good `main` commit on Vercel;
native = the previous GitHub Release stays downloadable, and a bad
release is superseded by a fixed version, never silently replaced.
History is not rewritten without the user's explicit word.

## 9. Deploy and release

- **Web (live):** static `app/` on Vercel at anf-spanish.vercel.app,
  iPhone/iPad web-first (add to Home Screen). No `vercel.json` in the
  repo — project settings live in Vercel, so build/output settings are
  UNVERIFIED from the repo alone. Preview deployments are off
  (`COORDINATION.md`); a deploy is the user's call.
- **Native (release held):** 1.0.0 is the latest GitHub Release. Newer
  work (graded novel, personal import, phrase frames…) is merged and
  unreleased — the user said keep building, not yet. No release without
  the user's tap. `release.yml` runs by hand only, checks the version
  everywhere (`scripts/check-version.py`), and publishes only after every
  expected artifact exists.
- **Monitoring/domain:** no analytics or uptime monitoring by design;
  custom domain and a Cloudflare Pages comparison are queued questions in
  `COORDINATION.md`, not done, and production stays untouched meanwhile.

### Deploy / release checklist

Web: 1) `main` green (CI + native); 2) service-worker cache version
bumped if the shell changed; 3) relevant `verify-*` scripts run and
recorded; 4) deploy on the user's word; 5) live check — home, lookup,
one lesson, one story, offline reload, console clean; 6) rollback target
named before deploying.

Native release (only on the user's tap): 1) version raised in
`src-tauri/tauri.conf.json`, `src-tauri/Cargo.toml`, `package.json` with a
`CHANGELOG.md` section; 2) `main` green; 3) run Release by hand; 4) every
artifact present (Windows, Linux, Android) with checksums; 5) install
over the existing app — never uninstall first; 6) device verdict recorded
honestly, UNVERIFIED until the user has used it; 7) no stores, no
spending, signing material outside repo.

## User flows

1. **First run / daily loop:** open → home shows today's loop, streak and
   next step → lesson, review or story in one tap. No account, no setup.
2. **Lesson:** pick level/lesson → read, listen, answer quiz → progress,
   learned words and review cards saved on device → review (FSRS/SM-2)
   resurfaces them later.
3. **Dictionary:** search Spanish or English → offline entry, conjugation,
   examples, audio; miss → honest "not in the offline dictionary" with an
   optional online-translation tap.
4. **Graded stories and novel:** choose A1/A2/B1 → read with glossary and
   sentence help, listen-all, answer questions at that level → progress
   saved; the ten-chapter original novel works the same way per chapter.
5. **Phrase frames:** daily frames → chain, shadow, record, speak →
   practice saved unless a private session is on.
6. **Personal book import:** pick the user's own TXT/EPUB/PDF → parsed on
   device into chapters/sentences (PDF engine loads only then; bilingual
   lines paired as "From your book") → stored in IndexedDB, read like a
   story, cloud explain refused. Nothing is uploaded. Malformed or
   oversize files are refused with a plain reason.
7. **Offline:** web — after a first visit the shell, lessons, stories and
   used dictionary shards work offline; audio needs network and says so.
   Native — everything bundled, offline from first launch.
8. **Backup/restore:** export vocabulary cards to a JSON file → on a fresh
   profile, restore; restore into a non-empty deck is refused honestly
   rather than merging inexactly.

## Acceptance criteria

A change is done when: the Prompt Pyramid gate is stated (outcome,
pass/fail, what stays UNVERIFIED); a `verify-*` check covers the new
behaviour including its failure state; CI is green; an independent review
has read the diff; no secret, personal name, copyrighted text or personal
data entered the repo; the service-worker cache is bumped when the shell
changed; and claims match proof — merged is not "works on the phone".

Per journey: lesson progress survives reload; story answers are correct
for the level shown; import renders the user's real book as text with no
network upload (the user's actual PDF on the user's phone is the verdict
— **UNVERIFIED**); offline reload loses nothing silently; restore is
exact or refused; optional cloud calls fail back to the local result with
an honest message; audio that cannot play says so instead of pretending.

## Backup and export

Today: vocabulary cards only — JSON export (`anf-spanish-vocabulary`,
version 1, 10 MiB cap) and exact restore into an empty deck, in Review.
Not exported yet (**Gap**, in value order): lesson/story/graded progress
and settings (one versioned JSON of the `anf-spanish-*` keys, same
validate-then-restore pattern), then imported books (IndexedDB — larger,
and the original file is already the user's backup). Until then, clearing
site data or uninstalling loses progress; say so plainly wherever backup
is mentioned. No cloud backup by default.

## 11. Portfolio / SaaS

N/A by decision. This is a private, sideloaded, ad-free learning app for
the user — not a SaaS, chatbot, shop or finance product, and no such
thing is built to complete a roadmap. The transferable proof, if ever
wanted, is already here: offline-first PWA, Tauri native builds, safe
file import, generated data pipelines and a large verifier suite.

## Open gaps, one list

1. Server-side branch protection on `main` (user's settings call).
2. One verifier runner + fast subset in CI (workflow change = user's word).
3. Committed E2E for the eight journeys above (gated, §6).
4. Tauri CSP instead of `null`; recorded `innerHTML` audit.
5. Full-progress export/restore beyond vocabulary cards.
6. Design doc, only if the UI starts drifting.
7. Real-device verdicts: graded novel, TXT/EPUB/PDF import (the user's
   own PDF), phrase frames, offline behaviour — all UNVERIFIED.
8. Vercel project settings not in repo; custom domain undecided.

Release stays held until the user says otherwise.

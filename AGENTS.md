# AGENTS.md — AnF Spanish

Read `COORDINATION.md` first: it holds the roles (the user decides, the dot
owns the queue, Codex builds, AnF reviews and merges, Grok keeps its lane),
the locked-main branch + PR rule, and the queue.

Before any task, study, build or PR, apply the Prompt Pyramid gate in
`PROMPTING.md` — the user's standing rule, forever, until the user changes it:

1. Outcome + pass/fail: the finished thing and how we know it works,
   including what stays UNVERIFIED.
2. Research first from credible Spanish sources (RAE/ASALE, FundéuRAE,
   Instituto Cervantes, established academies/teachers, reputable media),
   named in the brief or PR; never copy verbatim, no random accounts.
3. Interview the user when dialect or level is unclear (region, tú/vos/
   vosotros, register, CEFR level) — ask, do not guess; if the user is
   unreachable, queue the question and take unambiguous work.
4. Real examples and taste: sample sentences, a sample item, or a mock,
   not just a description.

Massive detailed prompts, all-caps emphasis, "think hard" and "keep going,
don't be lazy" are not substitutes for the four checks; a brief or PR
missing one is returned, not merged. Ponytail still applies: full scope,
no excess code or writing where less does the same job, and it never
limits scope or contribution. One feature family per PR, tests, green
checks, never secrets, never workflow files, ad-free, no paywall,
no public stores, no spending.

Naming rule (user, Dec 31, 2026): no owner or assistant name traces or
allusions in repo text, code, docs, commit messages, PR text or artifacts
— say "the user" or AnF. The signature is AnF only. This rule and its
checks state the ban generically; banned variants are never spelled in
the repo (the gate in `tools/test-name-scrub.js` builds them from
character codes). Named exceptions, retained because renaming breaks
function: the account username inside repo URLs, API paths and
CODEOWNERS; signing identity and secrets; git history (never rewritten);
functional identifiers (sync namespaces, application/package ids,
crypto domain strings, relay and tip/email URLs, migration dual-read
keys). Generic dictionary/example content (e.g. the temperature unit)
stays as is.

Update rule (user, Dec 31, 2026): the app checks for a newer release
automatically on start and on close, and from a manual check button the
user physically clicks. A newer release shows one popup — Download now /
Remind me later / Skip version — with the reminder/skip choice persisted.
Download now starts the download inside the app with progress (never a
reroute to a website) and installs over the existing app, preserving
data. Covered by `tools/test-auto-update.js` and
`tools/test-name-scrub.js`; device/installer behaviour is UNVERIFIED
until a device run proves it.

CLAIM = PROOF (user, Dec 22, 2026): no 'built/queued/merged/released/done' claim without checking the canonical source (this repo / canonical spine / filesystem) in the same breath. Never declare work missing from one unchecked location. One canonical folder per system; diverged duplicates are detected and unified, never written to in parallel. The user never follows up agent claims; agents audit their own and report false ones plainly.

CORRECTION -> CHECK (user, Dec 29, 2026): corrections become mechanical
checks, not more prose. (1) Misused patterns are banned in
`tools/banned-patterns.json`, enforced by `tools/check-banned-patterns.js`
in CI; every ban traces to the correction that spawned it and names its
replacement, so a failure says what to do instead. (2) Review reads the
proof pack in the PR (core-journey run/screenshot or UNVERIFIED, test
output, banned-pattern result), not only the diff; token-lean: cheap
lint first, proof pack on the core journey only. (3) Every new correction
lands as a lint rule, type, or test in the same round — including
explaining-away comments, which fail CI (C2C-ES-003); licence/why-comments
naming a real constraint stay. Ban-config changes
(`tools/banned-patterns.json`, `tools/check-banned-patterns.js`,
`.github/workflows/ci.yml`) need independent review: a check the violating
PR can quietly edit is not a check. `.github/CODEOWNERS` names the owner
and main is branch-protected with the CI `checks` job required; merges
still wait for independent review, one at a time, green only. Escape hatch: `c2c-allow <RULE-ID>: <reason>` on the
line or the line above; escapes print in CI and need reviewer sign-off
in the PR. Baselines only ratchet down.

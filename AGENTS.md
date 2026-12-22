# AGENTS.md — AnF Spanish

Read `COORDINATION.md` first: it holds the roles (the user decides, the dot
owns the queue, Codex builds, Kevo reviews and merges, Grok keeps its lane),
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
missing one is returned, not merged. Ponytail still applies: smallest
change that fully solves it, one feature family per PR, tests, green
checks, never secrets, never workflow files, ad-free, no paywall, no
public stores, no spending.

Personal-name rule: never write the user's personal name in repo text,
commit messages, or PR text — say "the user" or Always&Forever. Display
text and docs only: identifiers, keys, URLs (including the owner username
in them), signing, and package names are not renamed. Generic
dictionary/example content (e.g. the temperature unit) stays as is.

CLAIM = PROOF (user, Dec 22, 2026): no 'built/queued/merged/released/done' claim without checking the canonical source (this repo / canonical spine / filesystem) in the same breath. Never declare work missing from one unchecked location. One canonical folder per system; diverged duplicates are detected and unified, never written to in parallel. The user never follows up agent claims; agents audit their own and report false ones plainly.

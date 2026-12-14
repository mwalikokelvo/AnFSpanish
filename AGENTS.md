# AGENTS.md — AnF Spanish

Read `COORDINATION.md` first: it holds the roles (Kelvin decides, the dot
owns the queue, Codex builds, Kevo reviews and merges, Grok keeps its lane),
the locked-main branch + PR rule, and the queue.

Before any task, study, build or PR, apply the Prompt Pyramid gate in
`PROMPTING.md` — Kelvin's standing rule, forever, until he changes it:

1. Outcome + pass/fail: the finished thing and how we know it works,
   including what stays UNVERIFIED.
2. Research first from credible Spanish sources (RAE/ASALE, FundéuRAE,
   Instituto Cervantes, established academies/teachers, reputable media),
   named in the brief or PR; never copy verbatim, no random accounts.
3. Interview Kelvin when dialect or level is unclear (region, tú/vos/
   vosotros, register, CEFR level) — ask, do not guess; if he is
   unreachable, queue the question and take unambiguous work.
4. Real examples and taste: sample sentences, a sample item, or a mock,
   not just a description.

Massive detailed prompts, all-caps emphasis, "think hard" and "keep going,
don't be lazy" are not substitutes for the four checks; a brief or PR
missing one is returned, not merged. Ponytail still applies: smallest
change that fully solves it, one feature family per PR, tests, green
checks, never secrets, never workflow files, ad-free, no paywall, no
public stores, no spending.

## Self-learning (.learn/)

- At the start of a task, read `.learn/LESSONS.md`.
- Append raw notes to `.learn/log.md`. It is append-only and is never treated as rules.
- Keep one evidence file per lesson in `.learn/evidence/`, linking the PR, commit, failing check, test or the user's words.
- Read `.learn/skills/*` only when the task needs that how-to.
- Lessons: one principle per line; hard cap of 30 lines; one in, one out.
- Every lesson links to its evidence file. Unproven lessons are marked UNVERIFIED and are never promoted to rules.
- Promotion gate: a lesson or `.learn/skills/*` skill is promoted, changed or removed only with linked evidence, on a branch via PR, with green CI and independent review. No free self-editing: never edit `.learn/LESSONS.md`, `.learn/skills/*` or this section directly on a base branch, and never treat a `log.md` note as promoted.
- Standing rules in `AGENTS.md` are human-only (the user): agents do not add, change or remove them on their own initiative; a user-directed change still goes through branch/PR, green CI and independent review.
- `.learn/LESSONS.md` and `.learn/skills/*` never override `AGENTS.md`; on conflict `AGENTS.md` wins and the lesson/skill is returned for a gated fix or removal.
- Every promotion or removal of a lesson or skill adds a dated `.learn/CHANGELOG.md` entry in the same PR, linking its evidence.

# PROMPTING.md — Prompt Pyramid gate

The user's standing rule (Dec 12–13, 2026): every task, study, build, queue item
and PR in this repo passes through the Prompt Pyramid, forever, until the user
changes it. It applies to every agent here — the dot, Codex, Grok and Kevo.
A brief or PR that skips a step is not ready: the reviewer returns it instead
of merging, and the queue manager does not brief it until it passes.

## The four checks

1. **Outcome + pass/fail.** State the finished thing the user gets, not a list
   of steps, and how we will know it passes or fails: the observable result,
   the check or test that proves it, and what stays UNVERIFIED (for example
   audio nobody has listened to, or a level mapping no teacher has checked).
2. **Research first.** Before building or writing Spanish, check credible
   sources and name them in the brief or PR: RAE/ASALE (DLE, grammar,
   orthography), FundéuRAE for usage doubts, Instituto Cervantes (Plan
   Curricular, DELE task types and CEFR levels), established academies and
   teachers, and reputable Spanish media or podcasts for real usage. Track
   real Spanish as spoken and taught; no random accounts, and never copy
   source text verbatim — write in our own words. Competitor formats may be
   studied for ideas, never for code or content.
3. **Interview when unclear.** If dialect or level is unclear, ask the user
   before building — do not guess. That includes region (Spain, Mexico,
   Argentina, or pan-Hispanic), tú / vos / vosotros, seseo or distinción,
   register, CEFR level (A1–C2), and what the learner should be able to do
   afterwards. If the user is unreachable, queue the question, mark the item
   UNVERIFIED, and pick unambiguous queued work instead.
4. **Real examples and taste.** Show the thing, not just a description:
   sample sentences, a sample lesson or quiz item, a screenshot or mock, or
   a real example of the format being adapted, matched to the user's taste.
   Dictionary examples never recycle story sentences.

## Not substitutes

Length and pressure are not clarity. Reject briefs that substitute a massive
detailed prompt, all-caps emphasis, "think hard", or "keep going, don't be
lazy" for the four checks above, and briefs that micromanage steps instead
of stating the outcome. A short brief that fills in the four checks passes;
a long one that skips them does not.

## Where it is enforced

- `AGENTS.md` points every agent here before starting.
- `COORDINATION.md` queue items carry the four checks, or the open question
  for the user.
- The PR template asks for outcome + pass/fail, sources, dialect/level, and
  examples; Kevo checks them in review before merging, one PR at a time,
  only with green checks.

## Prompt Pyramid gate (see PROMPTING.md)

- [ ] Outcome + pass/fail: the finished thing, how it was checked, and what
      stays UNVERIFIED.
- [ ] Research: credible sources named (RAE/ASALE, FundéuRAE, Instituto
      Cervantes, established academies/teachers, reputable media); original
      wording, nothing copied verbatim.
- [ ] Dialect and level clear (region, tú/vos/vosotros, register, CEFR), or
      the user was asked — no guessing.
- [ ] Real examples shown (sample sentences/items or a screenshot/mock)
      matching the user's taste; dictionary examples do not recycle story
      sentences.
- [ ] No massive prompt, all-caps pressure, or "think hard / keep going"
      standing in for the checks above.

## Change

What changed, and why this is the smallest change that fully solves it:

## Checks

Commands run and results (green CI required before merge):

## Proof pack (review reads this, not only the diff)

Token-lean: cheap lint first, proof pack on the core journey only —
no screenshot/video farm for non-UI changes.

- [ ] Core journey run: what was actually run, with screenshot/video or
      output attached — or UNVERIFIED with the reason (device, ears).
- [ ] Test/verify output pasted or linked (commands + results).
- [ ] Banned-pattern check (`node tools/check-banned-patterns.js`):
      result, plus any `c2c-allow` escape with its reason for sign-off.
- [ ] New correction in this PR? It landed as a lint rule, type, or test
      (name it), not only as prose.

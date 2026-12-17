# Measured reading

Reading labels in this app are measured, never asserted.

- `node tools/analyze-vocab.js --write-report` regenerates
  `app/data/vocab-report.js` (counts only: running words, different
  word forms, lemma estimate, repetition, structure encounters,
  method and evidence notes, source hashes). Never hand-edit a count.
- `node tools/analyze-vocab.js --markdown` prints the full tables;
  `--self-test` runs the analyzer's own fixtures.
- `node verify-vocab-budgets.js` fails if the committed report differs
  from a fresh run, fixture-tests every budget rule, and enforces any
  budget the data declares. It is verifier-enforced, not CI-enforced:
  CI runs no verifiers today, and workflow files are the owner's.

A book may declare, per level:
`budget: { A1: { maxSurface, minTokens, minTokensPerForm, maxHapaxPct,
maxNewPerChapterAfter: { after, max }, structureMinimums: { name: n },
waivers: [{ rule, reason }] } }`.
Surface forms are the gate; the lemma estimate is reported, never
gated. A waiver without a reason fails. The measured series
(`docs/series-valdeluz.md`) is the first text written to a declared
budget: a pilot book declares its pilot budget as the enforceable one,
the complete-book budget is reported as what it still owes, and
`node verify-series-budgets.js` enforces both sides of that honesty.

Honesty rules carried in the UI: short texts are called short, A1/A2/B1
describe authored sentence shape and have not been checked against any
CEFR vocabulary list, questions shared across levels say so, and the
method note states that classroom evidence for story-based input is
mixed and that solo use here is unverified until the user reads it.
Original text only; no copyrighted readers, plots or covers, and no
trademarked method name in the UI.

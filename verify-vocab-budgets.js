#!/usr/bin/env node
/* Measured vocabulary labels + declared budgets.
   Verifier-enforced, NOT CI-enforced: CI runs no verifiers and AGENTS.md
   says never workflow files, so the one-step CI addition is the owner's
   to apply by hand (written out in the PR that added this file).
   Run from the repo root: node verify-vocab-budgets.js */
'use strict';
const fs = require('fs');
const vm = require('vm');
process.chdir(__dirname);
const A = require('./tools/analyze-vocab.js');
let fails = 0;
const check = (name, ok, detail) => {
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (!ok && detail ? ' — ' + detail : ''));
  if (!ok) fails++;
};
const read = f => fs.readFileSync(f, 'utf8');

/* Analyzer self-test + known-count fixture (synthetic, hand-counted). */
A.selfTest();
const m = A.measure(['La casa es grande.', 'La casa tiene una puerta grande.'], null, new Set());
check('known-count fixture: tokens/forms/hapax',
  m.tokens === 10 && m.unique_surface === 7 && m.repetition_surface.once === 4,
  JSON.stringify([m.tokens, m.unique_surface, m.repetition_surface.once]));

/* Committed report == fresh run (no hand-typed count can survive). */
const committed = read('app/data/vocab-report.js');
check('vocab-report.js matches a fresh analyzer run', committed === A.reportText(),
  'regenerate: node tools/analyze-vocab.js --write-report');
const ctx = {}; vm.createContext(ctx); vm.runInContext(committed, ctx);
const r = ctx.ANF_VOCAB_REPORT;
check('report has novel/graded/library levels + method + evidence + hashes',
  ['A1', 'A2', 'B1'].every(l => r.novel.levels[l].tokens > 0 && r.gradedStories.levels[l].tokens > 0) &&
  r.libraryStories.total.stories > 0 && r.libraryStories.total.tokens > 0 &&
  /estimate/.test(r.method) && /not been checked against any CEFR/.test(r.method) &&
  /unverified until you use it/.test(r.evidence) &&
  /^[0-9a-f]{64}$/.test(r.sources.graded.sha256) && r.sources.v6.stories === 0);
check('levels really grade by measured sentence length',
  r.novel.levels.A1.meanSentenceTokens < r.novel.levels.A2.meanSentenceTokens &&
  r.novel.levels.A2.meanSentenceTokens < r.novel.levels.B1.meanSentenceTokens);

/* Budget machinery: every rule breaches on a fixture, waivers need a
   reason, and the lemma estimate is never a gate. */
const level = { tokens: 600, uniqueSurface: 240, lemmaEstimate: 9999, tokensPerForm: 2.5,
  hapaxPct: 61, structures: { 'ir a + infinitive': 0 },
  units: [{ id: 'c1', newSurface: 40 }, { id: 'c2', newSurface: 30 }, { id: 'c3', newSurface: 25 }] };
const budget = { maxSurface: 170, minTokens: 2000, minTokensPerForm: 13, maxHapaxPct: 15,
  maxNewPerChapterAfter: { after: 2, max: 10 },
  structureMinimums: { 'ir a + infinitive': 12 }, maxLemma: 1 };
const breach = A.checkBudget(level, budget);
check('each budget rule fails on a breaching fixture',
  ['maxSurface', 'minTokens', 'minTokensPerForm', 'maxHapaxPct',
   'maxNewPerChapterAfter', 'structureMinimums']
    .every(rule => breach.failures.some(f => f.startsWith(rule))),
  breach.failures.join('; '));
check('lemma estimate is never gated (maxLemma ignored)',
  !breach.failures.some(f => /lemma/i.test(f)));
const good = { tokens: 2400, uniqueSurface: 150, tokensPerForm: 16, hapaxPct: 10,
  structures: { 'ir a + infinitive': 14 },
  units: [{ id: 'c1', newSurface: 60 }, { id: 'c2', newSurface: 40 }, { id: 'c3', newSurface: 8 }] };
check('a book inside its budget passes', A.checkBudget(good, budget).failures.length === 0);
const waived = A.checkBudget(level, { maxHapaxPct: 15,
  waivers: [{ rule: 'maxHapaxPct', reason: 'pilot chapter, prose first' }] });
check('waiver with a reason waives, and is reported',
  waived.failures.length === 0 && waived.waived.length === 1);
check('waiver without a reason fails',
  A.checkBudget(level, { maxHapaxPct: 15, waivers: [{ rule: 'maxHapaxPct' }] }).failures.length > 0);

/* Whatever budgets the data declares are enforced here. */
for (const d of r.budgetsDeclared || []) {
  const measured = d.collection === 'series'
    ? r.series && r.series.books[d.book]
    : r[d.collection].levels[d.level];
  if (!measured) { check('declared budget ' + d.collection + ' ' + d.level, false, 'no measured text'); continue; }
  const res = A.checkBudget(measured, d.budget);
  check('declared budget ' + d.collection + ' ' + d.level,
    res.failures.length === 0, res.failures.join('; '));
}
console.log('declared budgets enforced: ' + (r.budgetsDeclared || []).length +
  ' (a pilot declares its pilot budget; the complete-book budget is ' +
  'reported as owed by verify-series-budgets.js, never quietly waived)');

/* UI honesty + four-place tax. */
const app = read('app/app.js'), html = read('app/index.html'),
  sw = read('app/sw.js'), build = read('build-single-file.py'), css = read('app/style.css');
const labelSlice = app.slice(app.indexOf('Measured vocabulary labels'),
  app.indexOf('function renderGraded'));
check('no hand-typed measured count in label code',
  !/\b(626|238|1240|1,240|1829|1,829|354|29396|29,396|60\.9|2\.63)\b/.test(labelSlice));
check('counts read from ANF_VOCAB_REPORT, lemma labelled estimate',
  app.includes('ANF_VOCAB_REPORT') && app.includes('lemmas, estimate'));
check('no trademarked method name, no graded-novel UI string, no proven/guaranteed copy',
  !/TPRS/i.test(app + html) && !/'[^'\n]*graded novel[^'\n]*'/i.test(app) &&
  !/graded novel/i.test(html) &&
  !/\bproven method\b|guaranteed|fluent in/i.test(labelSlice + r.method + r.evidence));
check('honest short-story + shared-questions wording present',
  app.includes('not a vocabulary-controlled novel') && app.includes('shared, not levelled'));
check('method note one tap away (details) in library and reader',
  app.includes("el('details', 'vocab-method')") && app.includes("$('graded-vocab')") &&
  html.includes('id="graded-vocab"'));
check('four-place tax: index + precache + offline core + single-file',
  html.includes('<script src="data/vocab-report.js"></script>') &&
  sw.includes("'data/vocab-report.js'") && app.includes("'data/vocab-report.js'") &&
  build.includes('vocab_report') && css.includes('.vocab-method'));
check('service worker cache at least the v72 that shipped the report (a floor, not a freshness proof)',
  Number((sw.match(/anf-spanish-v(\d+)/) || [])[1]) >= 72);
check('no PRO/paywall in label code', !/\bPRO\b|paywall|premium/i.test(labelSlice));

console.log(fails ? fails + ' FAILURES' : 'ALL PASS');
process.exit(fails ? 1 : 0);

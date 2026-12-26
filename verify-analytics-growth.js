/* verify-analytics-growth.js — intensity calendar levels, backfill
   honesty, This Month sums + month boundary, best run, 30-day
   cumulative deck growth from dated evidence, honest empty state,
   next action, and index/sw/app wiring.
   Run: node verify-analytics-growth.js */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const AG = require(path.join(root, 'app', 'analytics-growth.js'));

/* Intensity: nothing, backfilled-only (lightest, no count), then
   recorded-action bands. Junk never becomes a count. */
assert.deepStrictEqual(AG.dayIntensity(null), { count: 0, level: 0, backfilled: false });
assert.deepStrictEqual(AG.dayIntensity({}), { count: 0, level: 0, backfilled: false });
assert.deepStrictEqual(AG.dayIntensity({ backfilled: true }),
  { count: 0, level: 1, backfilled: true }, 'backfilled stays lightest, count stays 0');
assert.strictEqual(AG.dayIntensity({ visit: 1 }).level, 1);
assert.strictEqual(AG.dayIntensity({ visit: 1, reading: 2 }).level, 2);
assert.strictEqual(AG.dayIntensity({ cards: 5, reading: 1 }).level, 3);
assert.strictEqual(AG.dayIntensity({ cards: 9 }).level, 4);
assert.strictEqual(AG.dayIntensity({ cards: 'lots', reading: -3, visit: 1 }).count, 1,
  'non-numeric and negative kinds are not counts');
assert.strictEqual(AG.dayIntensity({ backfilled: true, cards: 2 }).backfilled, false,
  'a day with real counts is not labelled evidence-only');

/* Impossible dates are not active days. */
assert.strictEqual(AG.parseKey('2026-02-30'), null);
assert.deepStrictEqual(AG.activeKeys({ '2026-02-30': { visit: 1 }, '2026-12-01': { visit: 1 }, '__backfilled': true }),
  ['2026-12-01']);

/* This Month: boundary, future entries ignored, best run in-month. */
const act = {
  '2026-11-30': { cards: 10, reading: 3 },          /* last month: excluded */
  '2026-12-01': { cards: 2, reading: 1, visit: 1 },
  '2026-12-02': { cards: 3 },
  '2026-12-03': { backfilled: true },
  '2026-12-05': { cards: 1, reading: 2 },
  '2026-12-31': { cards: 99 }                        /* future vs today: excluded */
};
const cards = [
  { added: new Date(2026, 10, 15).getTime() },       /* November */
  { added: new Date(2026, 11, 2).getTime() },
  { added: new Date(2026, 11, 4).getTime() },
  { added: 0 }, { added: 'yesterday' }, {}           /* undated: never guessed */
];
const m = AG.monthSummary(act, cards, '2026-12-10');
assert.deepStrictEqual(m, { month: '2026-12', reviewed: 6, reading: 3, learned: 2, activeDays: 4, bestRun: 3 });
assert.strictEqual(AG.monthSummary({}, [{ added: new Date(2026, 11, 20).getTime() }], '2026-12-10').learned, 0,
  'future-dated card is not learned yet');
assert.deepStrictEqual(AG.monthSummary({}, [], '2026-12-10'),
  { month: '2026-12', reviewed: 0, reading: 0, learned: 0, activeDays: 0, bestRun: 0 },
  'zero month is a plain zero, nothing invented');
assert.strictEqual(AG.bestRunInMonth({ '2026-11-29': { visit: 1 }, '2026-11-30': { visit: 1 }, '2026-12-01': { visit: 1 } }, '2026-12'), 1,
  'run crossing the boundary counts only in-month days');

/* 30-day growth: baseline before window, cumulative inside it,
   undated/future-stamped cards named not plotted, empty state. */
const g = AG.vocabGrowth(cards.concat([
  { added: new Date(2026, 11, 10).getTime() },
  { added: new Date(2027, 0, 5).getTime() }          /* future stamp */
]), '2026-12-10', 30);
assert.strictEqual(g.points.length, 30);
assert.strictEqual(g.points[0].day, '2026-11-11');
assert.strictEqual(g.baseline, 0, 'Nov 15 card is inside the 30-day window');
assert.strictEqual(g.total, 4);
assert.strictEqual(g.addedInWindow, 4);
assert.strictEqual(g.undated, 4, 'zero, string, missing and future stamps are undated');
assert.strictEqual(g.hasEvidence, true);
for (let i = 1; i < g.points.length; i++) {
  assert.ok(g.points[i].total >= g.points[i - 1].total, 'cumulative never shrinks');
}
const old = AG.vocabGrowth([{ added: new Date(2026, 0, 1).getTime() }], '2026-12-10', 30);
assert.strictEqual(old.baseline, 1);
assert.strictEqual(old.addedInWindow, 0);
assert.strictEqual(old.points[29].total, 1, 'flat because nothing was added — and labelled as such in UI');
const empty = AG.vocabGrowth([], '2026-12-10', 30);
assert.strictEqual(empty.hasEvidence, false, 'no dated evidence = honest empty state');
assert.strictEqual(AG.vocabGrowth([{}, { added: 0 }], '2026-12-10', 30).hasEvidence, false);

/* Next action: due practice, then new words, then reading. */
assert.strictEqual(AG.nextAction({ practice: 3, fresh: 5 }, 0).kind, 'practice');
assert.strictEqual(AG.nextAction({ practice: 0, fresh: 2 }, 0).kind, 'learn');
assert.strictEqual(AG.nextAction({ practice: 0, fresh: 0 }, 0).label, 'Read one story — a few lines count');
assert.strictEqual(AG.nextAction({}, 4).kind, 'read');
assert.ok(!/fluent|fluency|level up/i.test(AG.nextAction({ practice: 1 }, 0).label), 'no hype claims');

/* Wiring: core loaded before app.js, precached, cache bumped,
   renderAnalytics uses it, no network in the core. */
const index = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
assert.ok(index.indexOf('analytics-growth.js') > -1 &&
  index.indexOf('analytics-growth.js') < index.indexOf('app.js'), 'core loads before app.js');
const sw = fs.readFileSync(path.join(root, 'app', 'sw.js'), 'utf8');
assert.ok(sw.includes("'analytics-growth.js'"), 'precached for offline');
assert.ok(!sw.includes('anf-spanish-v112'), 'cache bumped');
const app = fs.readFileSync(path.join(root, 'app', 'app.js'), 'utf8');
assert.ok(app.includes('renderAnalyticsGrowth(wrap, AG, act, c)'), 'wired into renderAnalytics, not a standalone panel');
assert.ok(app.includes('analytics-l'), 'intensity classes applied to calendar cells');
const core = fs.readFileSync(path.join(root, 'app', 'analytics-growth.js'), 'utf8');
assert.ok(!/fetch\(|XMLHttpRequest|https?:\/\//.test(core), 'no network, no external calls');
assert.ok(!/fluent|fluency/i.test(app.slice(app.indexOf('renderAnalyticsGrowth'), app.indexOf('function renderAnalytics()'))),
  'no fluency claims in the growth UI');

console.log('verify-analytics-growth: all checks passed');

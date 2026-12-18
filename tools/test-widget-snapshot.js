/* Widget snapshot contract: build + render-time honesty rules.
   SpanishWidgetProvider.java mirrors derive(); these tests pin the rules. */
'use strict';
const assert = require('node:assert/strict');
const W = require('../app/widget-snapshot.js');
const at = (y, m, d, h) => new Date(y, m - 1, d, h || 12).getTime();
const NOW = at(2026, 12, 18, 12);

/* Fresh profile: real empties, no invented data. */
let s = W.build({}, NOW);
assert.equal(s.version, 1); assert.equal(s.date, '2026-12-18');
assert.equal(s.totalWords, 0); assert.deepEqual(s.dueEpochs, []);
assert.ok(JSON.stringify(s).startsWith('{"version":1,"app":"anf-spanish",'),
  'Rust prefix check depends on field order');
let d = W.derive(s, NOW);
assert.equal(d.attend.status, 'none'); assert.equal(d.due, 0);
assert.equal(d.stepsDone, 0); assert.equal(d.fresh, true);

/* Corrupt stores never crash or leak text. */
s = W.build({ streaks: 'x', fsrs: [1], today: null, points: { total: 'NaN' },
  challenge: { date: 'not-a-date', done: 1 } }, NOW);
assert.equal(s.totalWords, 0); assert.equal(s.points.total, 0);
assert.equal(s.challenge.date, '');
s = W.build({ fsrs: { hola: { due: NOW - 1, lemma: 'hola', en: 'hello' },
  bad: { due: 'soon' }, later: { due: NOW + 3600000 } } }, NOW);
assert.equal(s.totalWords, 3); assert.equal(s.dueEpochs.length, 2);
assert.ok(!JSON.stringify(s).includes('hola'), 'no word text in snapshot');

/* Due epochs recount at render: a word becomes due while the app is closed. */
assert.equal(W.derive(s, NOW).due, 1);
assert.equal(W.derive(s, NOW + 3600000).due, 2);

/* Streaks: alive today, at risk the next day, ended after that. */
s = W.build({ streaks: { lastVisit: '2026-12-18', attend: 5,
  lastRetrieval: '2026-12-17', retrieval: 3 } }, NOW);
d = W.derive(s, NOW);
assert.deepEqual(d.attend, { status: 'alive', days: 5 });
assert.deepEqual(d.retrieval, { status: 'at-risk', days: 3 });
d = W.derive(s, at(2026, 12, 19, 8));
assert.deepEqual(d.attend, { status: 'at-risk', days: 5 });
assert.equal(d.retrieval.status, 'ended');
d = W.derive(s, at(2026, 12, 25, 8));
assert.deepEqual(d.attend, { status: 'ended', days: 0 }, 'dead streak not shown alive');

/* Midnight rollover: yesterday's today-steps/points/challenge vanish. */
s = W.build({ today: { date: '2026-12-18', steps: { 1: true, 2: true, 9: true } },
  points: { date: '2026-12-18', today: 40, total: 900 },
  challenge: { date: '2026-12-18', done: true, score: 8 } }, NOW);
d = W.derive(s, NOW);
assert.equal(d.stepsDone, 2, 'only the real 3 steps count');
assert.equal(d.pointsToday, 40); assert.equal(d.challengeDone, true);
d = W.derive(s, at(2026, 12, 19, 0) + 60000);
assert.equal(d.fresh, false); assert.equal(d.stepsDone, null);
assert.equal(d.pointsToday, null); assert.equal(d.challengeDone, false);

/* Opened today, no step yet: honest 0 of 3, not yesterday's 3. */
s = W.build({ today: { date: '2026-12-17', steps: { 1: 1, 2: 1, 3: 1 } },
  points: { date: '2026-12-17', today: 99, total: 900 } }, NOW);
d = W.derive(s, NOW);
assert.equal(d.stepsDone, 0); assert.equal(d.pointsToday, 0);

/* Month/year boundaries for yesterday. */
assert.equal(W.yesterdayKey(at(2027, 1, 1, 8)), '2026-12-31');
assert.equal(W.yesterdayKey(at(2026, 3, 1, 8)), '2026-02-28');

/* Not a v1 snapshot: null, so the widget shows "open once". */
for (const bad of [null, {}, { version: 2, app: 'anf-spanish', generatedAt: 1, date: '2026-12-18' },
  { version: 1, app: 'other', generatedAt: 1, date: '2026-12-18' },
  { version: 1, app: 'anf-spanish', generatedAt: 'x', date: '2026-12-18' }])
  assert.equal(W.derive(bad, NOW), null);

/* Size cap: a full 20k deck stays under the writer/widget limit. */
const deck = {};
for (let i = 0; i < 21000; i++) deck['w' + i] = { due: NOW + i };
s = W.build({ fsrs: deck }, NOW);
assert.equal(s.dueEpochs.length, W.MAX_DUE_EPOCHS);
assert.equal(s.dueEpochsTruncated, true);
assert.ok(Buffer.byteLength(JSON.stringify(s)) < W.MAX_BYTES);
assert.equal(W.derive(s, NOW + 99999999).dueAtLeast, true);
console.log('widget-snapshot ok');

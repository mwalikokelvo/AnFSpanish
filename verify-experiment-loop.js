/* verify-experiment-loop.js — try method, score recall, evolve the
   next plan; honest sample sizes, undo, empty install, wiring.
   Run: node verify-experiment-loop.js */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const L = require(path.join(root, 'app', 'experiment-loop.js'));

assert.deepStrictEqual(L.METHODS.map(m => m.id),
  ['say-aloud', 'write-memory', 'listen-retell', 'read-recall']);
L.METHODS.forEach(m => assert.ok(m.name && m.tryIt && m.scoreIt, m.id));

let s = L.emptyState();
assert.deepStrictEqual(s, { trials: [] }, 'fresh install empty');
let p = L.nextPlan(s);
assert.strictEqual(p.phase, 'explore');
assert.strictEqual(p.method.id, 'say-aloud');
assert.strictEqual(p.items, 10);

/* Validation: blanks, recalled>tried, zero/over caps, bad dates. */
assert.strictEqual(L.addTrial(s, 'nope', 10, 5, 10, '2026-12-23'), null);
assert.strictEqual(L.addTrial(s, 'say-aloud', '', 5, 10, '2026-12-23'), null);
assert.strictEqual(L.addTrial(s, 'say-aloud', 10, 11, 10, '2026-12-23'), null);
assert.strictEqual(L.addTrial(s, 'say-aloud', 0, 0, 10, '2026-12-23'), null);
assert.strictEqual(L.addTrial(s, 'say-aloud', 201, 5, 10, '2026-12-23'), null);
assert.strictEqual(L.addTrial(s, 'say-aloud', 10, 5, 0, '2026-12-23'), null);
assert.strictEqual(L.addTrial(s, 'say-aloud', 10.5, 5, 10, '2026-12-23'), null);
assert.strictEqual(L.addTrial(s, 'say-aloud', 10, 5, 10, '2026-02-30'), null);
assert.strictEqual(s.trials.length, 0, 'refused trials never land');

/* Explore before judging: a perfect tiny sample must not win yet. */
L.addTrial(s, 'say-aloud', 4, 4, 5, '2026-12-23');
assert.ok(/too few to judge/.test(L.sampleLabel(4)));
p = L.nextPlan(s);
assert.strictEqual(p.phase, 'explore');
assert.strictEqual(p.method.id, 'write-memory', 'least sampled next');
assert.ok(/n=0/.test(p.why) || /Sample before you judge/.test(p.why));

/* Sample-size labels at the honest thresholds. */
assert.ok(/no sample yet/.test(L.sampleLabel(0)));
assert.ok(/early signal/.test(L.sampleLabel(10)));
assert.ok(/early signal/.test(L.sampleLabel(29)));
assert.ok(/steadier signal, still your own data/.test(L.sampleLabel(30)));

/* Once all methods reach n=10, the plan leans on the best rate. */
let t = L.emptyState();
L.addTrial(t, 'say-aloud', 10, 6, 10, '2026-12-20');
L.addTrial(t, 'write-memory', 10, 7, 20, '2026-12-21');
L.addTrial(t, 'listen-retell', 10, 5, 10, '2026-12-22');
L.addTrial(t, 'read-recall', 10, 7, 10, '2026-12-23');
p = L.nextPlan(t);
assert.strictEqual(p.phase, 'lean');
assert.strictEqual(p.method.id, 'read-recall',
  'rate tie broken by fewer minutes per recalled item');
assert.ok(/70% recall/.test(p.why) && /n=10/.test(p.why),
  'plan carries rate and sample size');

/* Evolution both ways: weak recall shrinks, strong recall raises. */
let weak = L.emptyState();
L.METHODS.forEach(m => L.addTrial(weak, m.id, 10, 4, 10, '2026-12-23'));
p = L.nextPlan(weak);
assert.strictEqual(p.phase, 'shrink');
assert.strictEqual(p.items, 5);
let strong = L.emptyState();
L.METHODS.forEach(m => L.addTrial(strong, m.id, 10, 9, 10, '2026-12-23'));
p = L.nextPlan(strong);
assert.strictEqual(p.phase, 'raise');
assert.strictEqual(p.items, 15);

let zero = L.emptyState();
L.METHODS.forEach(m => L.addTrial(zero, m.id, 10, 0, 10, '2026-12-23'));
assert.strictEqual(L.nextPlan(zero).phase, 'shrink', 'zero recall everywhere still plans');

/* Stats aggregate sittings; undo removes exactly the last trial. */
let u = L.emptyState();
L.addTrial(u, 'say-aloud', 10, 8, 12, '2026-12-22');
L.addTrial(u, 'say-aloud', 20, 10, 18, '2026-12-23');
let st = L.statsFor(u, 'say-aloud');
assert.deepStrictEqual([st.tried, st.recalled, st.minutes, st.sittings],
  [30, 18, 30, 2]);
assert.strictEqual(st.rate, 0.6);
assert.strictEqual(L.removeLastTrial(u).recalled, 10, 'undo last trial');
assert.strictEqual(L.statsFor(u, 'say-aloud').tried, 10);
assert.strictEqual(L.removeLastTrial(L.emptyState()), null);

/* Corrupt stored data is dropped, never trusted. */
assert.deepStrictEqual(L.normalizeState({ trials: [
  { methodId: 'x', tried: 10, recalled: 5, minutes: 5, date: '2026-12-23' },
  { methodId: 'say-aloud', tried: 5, recalled: 9, minutes: 5, date: '2026-12-23' },
  { methodId: 'say-aloud', tried: 10, recalled: 5, minutes: 5, date: '2026-12-23' }
] }).trials.length, 1);
assert.deepStrictEqual(L.normalizeState(null), { trials: [] });

const src = fs.readFileSync(path.join(root, 'app', 'experiment-loop.js'), 'utf8');
assert.ok(!/fetch\(|XMLHttpRequest|WebSocket/.test(src), 'local only, no network');
const html = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
assert.ok(html.includes('<script src="experiment-loop.js"></script>'), 'index wiring');
const sw = fs.readFileSync(path.join(root, 'app', 'sw.js'), 'utf8');
assert.ok(sw.includes("'experiment-loop.js'"), 'sw wiring');
const build = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
assert.ok(build.includes('experiment-loop.js'), 'single-file wiring');
const backup = fs.readFileSync(path.join(root, 'app', 'progress-backup.js'), 'utf8');
assert.ok(backup.includes("'anf-spanish-experiment-loop-v1'"), 'backup store wired');
console.log('verify-experiment-loop: PASS');

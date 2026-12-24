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

/* Counts are descriptive only: high, low, and zero scores do not
   create a ranking or imply material difficulty. */
L.addTrial(s, 'say-aloud', 4, 4, 5, '2026-12-23');
p = L.nextPlan(s);
assert.strictEqual(p.method.id, 'write-memory', 'least logged next');
assert.match(p.why, /For variety/);
assert.match(p.why, /any method instead/);
assert.match(p.why, /check recall again later/);
assert.strictEqual(L.sampleLabel(0), 'no trials yet');
[4, 10, 29, 30, 100].forEach(n =>
  assert.strictEqual(L.sampleLabel(n), 'n=' + n + ' self-reported items'));

let t = L.emptyState();
L.addTrial(t, 'say-aloud', 10, 0, 10, '2026-12-20');
L.addTrial(t, 'write-memory', 10, 7, 20, '2026-12-21');
L.addTrial(t, 'listen-retell', 10, 10, 10, '2026-12-22');
L.addTrial(t, 'read-recall', 10, 7, 10, '2026-12-23');
p = L.nextPlan(t);
assert.strictEqual(p.method.id, 'say-aloud', 'optional variety, not best rate');
assert.strictEqual(p.items, 10);
let flipped = L.normalizeState({trials: t.trials.map(x => ({...x, recalled: x.tried-x.recalled}))});
assert.deepStrictEqual(L.nextPlan(flipped), p, 'scores do not rank methods');
assert.doesNotMatch(p.why, /best|winner|failed method|steadier signal|harder/i);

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

/* Real export -> parse -> Merge: no lost distinct destination
   history, exact legacy occurrence max, stable repeats and date order. */
const backupCore = require(path.join(root, 'app', 'progress-backup.js'));
const key = 'anf-spanish-experiment-loop-v1';
const mk = (trials) => {
  const record = {[key]: JSON.stringify({trials})};
  return {getItem:k=>record[k]??null,setItem:(k,v)=>record[k]=String(v),
    removeItem:k=>delete record[k]};
};
const a = {methodId:'say-aloud', tried:10, recalled:7, minutes:5, date:'2026-12-23'};
const b = {...a, methodId:'write-memory', recalled:6};
const old = {...a, date:'2026-12-21'};
const next = {...a, date:'2026-12-24'};
const dest = mk([a,a,next]), source = mk([old,a,b,b,b]);
const file = backupCore.exportProgress(source, Date.UTC(2026,11,24)).file;
const parsed = backupCore.parseProgress(JSON.stringify(file));
backupCore.applyProgress(dest, parsed, 'merge');
assert.deepStrictEqual(JSON.parse(dest.getItem(key)).trials, [old,a,a,b,b,b,next]);
const once = dest.getItem(key);
backupCore.applyProgress(dest, parsed, 'merge');
assert.strictEqual(dest.getItem(key), once, 'repeat merge idempotent');
assert.deepStrictEqual(JSON.parse(JSON.stringify(backupCore.exportProgress(dest,Date.UTC(2026,11,24)).file.stores[key])),
  {trials:[old,a,a,b,b,b,next]});
const malformedSource = mk('not an array');
const malformedFile = backupCore.exportProgress(malformedSource, Date.UTC(2026,11,24)).file;
backupCore.applyProgress(dest, backupCore.parseProgress(JSON.stringify(malformedFile)), 'merge');
assert.strictEqual(dest.getItem(key), once, 'malformed incoming history cannot replace known trials');
const unreadable = mk([]);
unreadable.setItem(key, '{');
assert.throws(() => backupCore.applyProgress(unreadable, parsed, 'merge'));
assert.equal(unreadable.getItem(key), '{', 'failed merge leaves unreadable destination intact');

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

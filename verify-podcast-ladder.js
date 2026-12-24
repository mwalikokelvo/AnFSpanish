/* verify-podcast-ladder.js — four rungs, honest levels, gist sweet
   spot, promotion gate, empty install, no bundled audio, wiring.
   Run: node verify-podcast-ladder.js */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const L = require(path.join(root, 'app', 'podcast-ladder.js'));

assert.deepStrictEqual(L.RUNGS.map(r => r.id),
  ['immersive', 'easy', 'intermediate', 'advanced']);
assert.deepStrictEqual(L.RUNGS.map(r => r.episodes), [115, 286, 272, 111]);
L.RUNGS.forEach(r => {
  assert.ok(r.honest && r.transcript && r.accent, r.id + ' honest fields');
  assert.ok(/^https:\/\//.test(r.feed), r.id + ' https feed link only');
});
assert.ok(/B1–B2 in practice/.test(L.rungById('easy').honest),
  'Easy gap named, video claim not repeated as fact');
assert.strictEqual(L.LOOP.length, 4);

let s = L.emptyState();
assert.deepStrictEqual(s, { marks: [] }, 'fresh install empty');
assert.strictEqual(L.recommend(s).rung.id, 'immersive');
assert.strictEqual(L.addMark(s, 'nope', 80, true, '2026-12-23'), null);
assert.strictEqual(L.addMark(s, 'easy', 101, true, '2026-12-23'), null);
assert.strictEqual(L.addMark(s, 'easy', 'x', true, '2026-12-23'), null);
assert.strictEqual(L.addMark(s, 'easy', '', true, '2026-12-23'), null, 'blank gist refused');
assert.strictEqual(L.addMark(s, 'easy', 80, true, 'bad-date'), null, 'bad date refused');
L.addMark(s, 'immersive', 95, true, '2026-12-20');
L.addMark(s, 'easy', 75, false, '2026-12-23');
assert.strictEqual(L.recommend(s).rung.id, 'easy', 'sweet spot wins');

let t = L.emptyState();
L.addMark(t, 'intermediate', 90, true, '2026-12-21');
L.addMark(t, 'intermediate', 88, false, '2026-12-22');
assert.strictEqual(L.readyToPromote(t, 'intermediate'), false, 'needs 3');
L.addMark(t, 'intermediate', 86, true, '2026-12-23');
assert.strictEqual(L.readyToPromote(t, 'intermediate'), true, 'gate passed');
L.addMark(t, 'intermediate', 60, true, '2026-12-24');
assert.strictEqual(L.readyToPromote(t, 'intermediate'), false,
  'latest 3 decide, no permanent promotion');
assert.deepStrictEqual(
  L.normalizeState({ marks: [{ rungId: 'x', gist: 50, date: '2026-12-23' }] }).marks,
  [], 'corrupt/unknown marks dropped');

const src = fs.readFileSync(path.join(root, 'app', 'podcast-ladder.js'), 'utf8');
assert.ok(!/fetch\(|XMLHttpRequest/.test(src), 'no network calls');
assert.ok(!/\.mp3|enclosure/.test(src), 'no bundled audio');
const html = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
assert.ok(html.includes('<script src="podcast-ladder.js"></script>'), 'index wiring');
const sw = fs.readFileSync(path.join(root, 'app', 'sw.js'), 'utf8');
assert.ok(sw.includes("'podcast-ladder.js'"), 'sw wiring');
const build = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
assert.ok(build.includes('podcast-ladder.js'), 'single-file wiring');
let u = L.emptyState();
[96, 97, 98].forEach((g, i) => L.addMark(u, 'immersive', g, true, '2026-12-2' + i));
assert.strictEqual(L.readyToPromote(u, 'immersive'), true);
assert.strictEqual(L.recommend(u).rung.id, 'easy', 'comfort points up, not back');
assert.strictEqual(L.removeLastMark(u, 'immersive').gist, 98, 'undo last mark');
assert.strictEqual(L.marksFor(u, 'immersive').length, 2);
const backup = fs.readFileSync(path.join(root, 'app', 'progress-backup.js'), 'utf8');
assert.ok(backup.includes("'anf-spanish-podcast-ladder-v1'"), 'backup store wired');
console.log('verify-podcast-ladder: PASS');
const B = require('./app/progress-backup.js');
const key = 'anf-spanish-podcast-ladder-v1';
function memory(data) {
  const m = new Map([[key,JSON.stringify(data)]]);
  return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};
}
const a={rungId:'easy',gist:90,retold:true,date:'2026-12-23'};
const b={rungId:'immersive',gist:75,retold:false,date:'2026-12-23'};
const c={...a,gist:91};
const destination=memory({marks:[a,a,c]});
const incoming=memory({marks:[a,b]});
const parsed=B.parseProgress(JSON.stringify(B.exportProgress(incoming,Date.UTC(2026,11,24)).file));
B.applyProgress(destination,parsed,'merge');
assert.deepStrictEqual(JSON.parse(destination.getItem(key)).marks,[a,a,c,b]);
B.applyProgress(destination,parsed,'merge');
assert.deepStrictEqual(JSON.parse(destination.getItem(key)).marks,[a,a,c,b]);
assert.strictEqual(L.addMark(L.emptyState(),'easy',' ',false,'2026-12-23'),null);
console.log('podcast backup union retains existing multiplicity and is idempotent');

const older = {...a,date:'2026-12-20',gist:20};
const oldFile=B.parseProgress(JSON.stringify(B.exportProgress(memory({marks:[older]}),Date.UTC(2026,11,24)).file));
B.applyProgress(destination,oldFile,'merge');
assert.deepStrictEqual(JSON.parse(destination.getItem(key)).marks,[older,a,a,c,b]);

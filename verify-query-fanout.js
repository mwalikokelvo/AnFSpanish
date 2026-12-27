/* verify-query-fanout.js — Pregunta en abanico: preset fan-outs,
   own-question templates, synthesis coverage, session-only marks,
   and wiring (index tag, SW precache, single-file build).
   Run: node verify-query-fanout.js [repoRoot] */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || __dirname);
const M = require(path.join(root, 'app', 'query-fanout.js'));

/* Presets: 3 broad prompts, 4 facets each, complete and unique. */
assert.strictEqual(M.PROMPTS.length, 3);
const facetIds = new Set();
M.PROMPTS.forEach(p => {
  assert.ok(p.prompt.includes('¿'), p.id + ' prompt is a question');
  assert.strictEqual(p.facets.length, 4, p.id + ' fans into four facets');
  p.facets.forEach(f => {
    assert.ok(f.label && f.subQuery.includes('¿'), p.id + '/' + f.id + ' sub-question');
    assert.ok(f.passage.length > 60, p.id + '/' + f.id + ' passage is a real passage');
    assert.ok(f.keywords.length >= 2, p.id + '/' + f.id + ' keywords');
    facetIds.add(p.id + ':' + f.id);
  });
});
assert.strictEqual(facetIds.size, 12, 'facet ids unique per prompt');

/* Own question: templates fill the topic, marks stripped, capped. */
let fan = M.fanOutOwn('¿por y para?');
assert.strictEqual(fan.topic, 'por y para');
assert.strictEqual(fan.facets.length, 5);
assert.ok(fan.facets.every(f => f.subQuery.includes('por y para')));
assert.deepStrictEqual(fan.facets.map(f => f.id),
  ['significado', 'ejemplos', 'patron', 'error', 'decirlo']);
assert.strictEqual(M.fanOutOwn('«ser y estar»').topic, 'ser y estar');
assert.strictEqual(M.fanOutOwn(''), null);
assert.strictEqual(M.fanOutOwn('   ¿?  '), null);
assert.strictEqual(M.fanOutOwn(null), null);
assert.ok(M.fanOutOwn('x'.repeat(500)).topic.length <= M.MAX_PROMPT);

/* Coverage: keyword presence per facet, accents folded, honest. */
let cov = M.coverage('restaurante',
  'Buenas tardes, ¿tienen una mesa para dos, por favor? Me gustaría la sopa. ' +
  '¿Qué lleva? ¿Pica mucho? La cuenta, por favor. Muchas gracias, estaba rico.');
assert.deepStrictEqual(cov.missing, [], JSON.stringify(cov));
assert.strictEqual(cov.covered.length, 4);
cov = M.coverage('restaurante', 'Buenas tardes, una mesa por favor.');
assert.deepStrictEqual(cov.covered, ['saludar']);
assert.strictEqual(cov.missing.length, 3);
cov = M.coverage('farmacia', 'Me duele la cabeza desde ayer. ¿Tiene algo para el dolor de cabeza? ¿Cada cuántas horas lo tomo, con comida?');
assert.deepStrictEqual(cov.missing, [], 'accent-folded keywords match');
assert.deepStrictEqual(M.coverage('nope', 'hola'), { covered: [], missing: [], total: 0 });
assert.strictEqual(M.coverage('tarde', '').covered.length, 0);

/* Marks: toggle on, toggle off, switch, unknown ids are no-ops,
   and the input state is never mutated. */
let s = {};
s = M.toggleMark(s, 'restaurante', 'pedir', 'can');
assert.deepStrictEqual(M.markSummary(s, 'restaurante'),
  { can: 1, yet: 0, unmarked: 3, total: 4 });
const before = Object.assign({}, s);
s = M.toggleMark(s, 'restaurante', 'pedir', 'yet');
assert.deepStrictEqual(before, { 'restaurante:pedir': 'can' }, 'no mutation');
assert.strictEqual(M.markSummary(s, 'restaurante').yet, 1);
s = M.toggleMark(s, 'restaurante', 'pedir', 'yet');
assert.strictEqual(M.markSummary(s, 'restaurante').unmarked, 4, 'toggle clears');
assert.deepStrictEqual(M.toggleMark(s, 'restaurante', 'nope', 'can'), s);
assert.deepStrictEqual(M.toggleMark(s, 'nope', 'pedir', 'can'), s);
assert.deepStrictEqual(M.toggleMark(s, 'restaurante', 'pedir', 'maybe'), s);
assert.deepStrictEqual(M.markSummary({}, 'nope'),
  { can: 0, yet: 0, unmarked: 0, total: 0 });

/* Local only, honestly labelled: no network, no storage, no AI claim. */
const src = fs.readFileSync(path.join(root, 'app', 'query-fanout.js'), 'utf8');
assert.ok(!/fetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket/.test(src),
  'no network calls');
assert.ok(!/localStorage|sessionStorage|indexedDB/.test(src),
  'nothing saved');
assert.ok(src.includes('no AI, no search, nothing sent and nothing saved'),
  'card states its limits');
assert.ok(src.includes('does not grade'), 'synthesis check limits stated');
assert.ok(!/innerHTML/.test(src), 'user text never injected as HTML');

/* Wiring: index loads it, SW precaches it, single-file keeps it. */
const index = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
assert.ok(index.includes('<script src="query-fanout.js"></script>'),
  'index.html loads query-fanout.js');
const sw = fs.readFileSync(path.join(root, 'app', 'sw.js'), 'utf8');
assert.ok(sw.includes("'query-fanout.js'"), 'sw.js precaches query-fanout.js');
const build = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
assert.ok(build.includes('query-fanout.js'), 'single-file build keeps the card');

console.log('verify-query-fanout: PASS (3 prompts x 4 facets, own-question ' +
  'templates, coverage, marks, local-only, wiring)');

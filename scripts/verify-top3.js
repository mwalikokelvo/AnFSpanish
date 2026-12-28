'use strict';
const assert = require('assert');
const m = require('../app/top3-sites.js');
// scenes: 6 x 8, unique words, icons render, no emoji in content
assert.strictEqual(m.SCENES.length, 6);
const words = new Set();
for (const s of m.SCENES) {
  assert.strictEqual(s.items.length, 8, s.id);
  for (const [es, en, ic] of s.items) {
    assert.ok(!words.has(es), 'dup ' + es); words.add(es);
    assert.ok(es && en && m.icon(ic).startsWith('<svg'));
    assert.ok(!/[\u{1F300}-\u{1FAFF}]/u.test(es + en), 'emoji-free');
  }
}
assert.strictEqual(words.size, 48);
// path unlock order
assert.strictEqual(m.PATH.length, 12);
assert.strictEqual(m.unlocked({}, 0), true);
assert.strictEqual(m.unlocked({}, 1), false);
assert.strictEqual(m.unlocked({0: true}, 1), true);
assert.strictEqual(m.unlocked({0: true}, 2), false);
// repeat score: accent-folded, ñ distinct, missed named, no fake pass
let s = m.repeatScore('¿Dónde está la estación?', 'donde esta la estacion');
assert.strictEqual(s.pct, 100); assert.deepStrictEqual(s.missed, []);
s = m.repeatScore('El año nuevo', 'el ano nuevo');
assert.strictEqual(s.hit, 2); assert.deepStrictEqual(s.missed, ['año']);
s = m.repeatScore('Quiero pan y queso', '');
assert.strictEqual(s.pct, 0); assert.strictEqual(s.missed.length, 4);
// exam: 20 Q, 4 unique options, answer points at true gloss, grading exact
for (const seed of [0, 1, 17, 47, 999]) {
  const qs = m.buildExam(seed);
  assert.strictEqual(qs.length, 20);
  const gloss = {};
  m.SCENES.forEach(sc => sc.items.forEach(it => gloss[it[0]] = it[1]));
  for (const q of qs) {
    assert.strictEqual(new Set(q.options).size, 4);
    assert.strictEqual(q.options[q.answer], gloss[q.q]);
  }
  assert.strictEqual(m.gradeExam(qs, qs.map(q => q.answer)).pct, 100);
  assert.strictEqual(m.gradeExam(qs, qs.map(() => -1)).right, 0);
}
assert.strictEqual(m.repeatScore('El año','el an\u0303o').pct,100,'decomposed ñ');
const posSeq=m.buildExam(3).map(q=>q.answer).join('');
for(const sd of [0,1,3,17,47]){const sq=m.buildExam(sd).map(q=>q.answer);let rot=true;for(let i=1;i<sq.length;i++)if(sq[i]!==(sq[i-1]+1)%4)rot=false;assert.ok(!rot,'exam +1 rotation seed '+sd);}
console.log('top3 verify: all assertions passed (6 scenes/48 words, 12-step path, repeat, exam x5 seeds)');
// pelican loop Dec 27: persistence cannot skip, shuffle is real
assert.deepStrictEqual(m.sanitizeState({done:{5:true}}).done, {}, 'corrupt done cannot unlock step 7');
assert.deepStrictEqual(m.sanitizeState({done:{0:true,1:true,3:true}}).done, {0:true,1:true}, 'only contiguous prefix counts');
assert.deepStrictEqual(m.sanitizeState({done:{0:'yes'}}).done, {}, 'non-boolean done rejected');
assert.deepStrictEqual(m.sanitizeState({done:[true,true]}).done, {}, 'array done rejected');
assert.strictEqual(m.sanitizeState({exam:{right:2.5,total:20}}).exam, null, 'fractional exam rejected');
assert.strictEqual(m.sanitizeState({exam:{right:21,total:20}}).exam, null, 'over-range exam rejected');
assert.strictEqual(m.sanitizeState(null).exam, null);
const examSeqs = new Set();
for (let seed = 1; seed <= 200; seed++) {
  const qs = m.buildExam(seed * 2654435761 >>> 0);
  assert.strictEqual(new Set(qs.map(q => q.q)).size, 20, 'no repeated question seed ' + seed);
  examSeqs.add(qs.map(q => q.q).join('|'));
}
assert.ok(examSeqs.size > 190, 'exams vary beyond old 48 rotation: ' + examSeqs.size);
assert.deepStrictEqual(m.buildExam(42), m.buildExam(42), 'same seed deterministic');
console.log('top3 pelican verify: sanitize + shuffle assertions passed (' + examSeqs.size + '/200 distinct exams)');

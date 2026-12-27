/* Verify exact-steps pure logic. Run: node verify-exact-steps.js */
'use strict';
const assert = require('assert');
const m = require('./app/exact-steps.js');

assert.strictEqual(m.TOP100.length, 100, 'exactly 100 words');
assert.strictEqual(new Set(m.TOP100.map(w => w[0])).size, 100, 'words unique');
m.TOP100.forEach(w => { assert.ok(w[0] && w[1] && w[2].includes(' '), 'word+gloss+sentence: ' + w[0]); });
assert.ok(m.THINK.length >= 10 && m.THINK.every(q => q.say && q.es && q.why), 'thinking prompts complete');
assert.deepStrictEqual([...new Set(m.INPUT.map(i => i.level))].sort(),
  ['Advanced', 'Beginner', 'Intermediate', 'Superbeginner'], 'four input levels');
m.INPUT.forEach(i => assert.ok(i.opts[i.answer], 'gist answer exists: ' + i.title));
assert.strictEqual(m.JOURNAL_THEMES.length, 30, '30 journal days');
assert.strictEqual(m.journalDay(1).day, 1); assert.strictEqual(m.journalDay(30).theme, 'Mi vida en español');
assert.ok(m.PRONUN.length >= 8, 'pronunciation cheat sheet');
assert.deepStrictEqual(Object.keys(m.DIALECTS).sort(),
  ['argentina', 'colombia', 'mexico', 'puertorico', 'spain'], 'five dialects');

let c = m.correctMessage('yo es cansado y estoy hambre');
assert.strictEqual(c.corrected, 'Yo estoy cansado y tengo hambre.');
assert.strictEqual(c.notes.length, 3);
c = m.correctMessage('me gusta los libros');
assert.strictEqual(c.corrected, 'Me gustan los libros.');
c = m.correctMessage('quiero que tu vienes mañana?');
assert.ok(c.corrected.startsWith('¿'), 'opening ¿ added');
c = m.correctMessage('Hola, hoy estoy bien');
assert.strictEqual(c.clean, true, 'clean message uncorrected');

assert.ok(m.penpalReply('hola', 'argentina', 0, null).includes('Che'), 'dialect greeting');
assert.ok(m.penpalReply('hola', 'mexico', 1, 'fui al mercado').includes('fui al mercado'), 'memory follow-up');

const s = m.normalizeState(null);
assert.strictEqual(m.dayProgress(s, '2026-12-26'), 0, 'fresh install empty');
s.days['2026-12-26'] = { words: true, think: true, input: true, journal: true, talk: true };
assert.strictEqual(m.dayProgress(s, '2026-12-26'), 5, 'full day = 5/5');
assert.strictEqual(m.roadmapStage(0).label, 'Starting out');
assert.ok(m.roadmapStage(60 * 700).h >= 600, 'roadmap top stage');
const r = m.weeklyReport(s);
assert.strictEqual(r.journalDays, 0); assert.strictEqual(r.topError, null);
assert.ok(m.COGNATES.length >= 6 && m.SWAPS.length >= 5 && m.CHUNKS.length >= 5, 'adjacent tools present');
console.log('verify-exact-steps: ALL PASS');

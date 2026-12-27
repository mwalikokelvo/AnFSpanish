/* verify-student-picks.js — original chapter, tap gloss, saved
   words, teacher game, honest external picks, empty install,
   no network, wiring. Run: node verify-student-picks.js */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const P = require(path.join(root, 'app', 'student-picks.js'));

assert.strictEqual(P.CHAPTER.sentences.length, 8);
P.CHAPTER.sentences.forEach(s => assert.ok(s.es && s.en, 'bilingual sentence'));
assert.strictEqual(P.CHAPTER.glossary.length, 10);
assert.strictEqual(P.CHAPTER.questions.length, 3);
P.CHAPTER.questions.forEach(q => assert.ok(q.q && q.a, 'question with answer'));
/* every glossed key word actually appears in the chapter (stem ok) */
const text = P.CHAPTER.sentences.map(s => s.es).join(' ');
P.CHAPTER.glossary.forEach(g => {
  const stem = g.es.replace(/(ar|er|ir)$/, '');
  assert.ok(text.toLowerCase().includes(stem), 'gloss used: ' + g.es);
});
assert.strictEqual(P.glossFor('andén').en, 'platform (train)');
assert.strictEqual(P.glossFor('señala').es, 'señalar', 'verb form finds gloss');
assert.strictEqual(P.glossFor('¿Ventana?').en, 'window', 'punctuation stripped');
assert.strictEqual(P.glossFor('ordenador'), null, 'unglossed word is honest null');
assert.strictEqual(P.glossFor(''), null);

let s = P.emptyState();
assert.deepStrictEqual(s, { saved: [], game: {} }, 'fresh install empty');
assert.ok(P.saveWord(s, 'andén', 'platform (train)', 'Busca el andén dos.'));
assert.ok(P.saveWord(s, 'andén', 'platform (train)', 'dup'), 'dup returns entry');
assert.strictEqual(s.saved.length, 1, 'no duplicate saves');
assert.strictEqual(P.saveWord(s, '', 'x', ''), null, 'blank refused');
assert.strictEqual(P.removeWord(s, 'andén'), true);
assert.strictEqual(P.removeWord(s, 'andén'), false);
assert.deepStrictEqual(
  P.normalizeState({ saved: [{ es: 5 }, { es: 'tren', en: 'train' }],
    game: { g1: true, nope: true } }),
  { saved: [{ es: 'tren', en: 'train', context: '' }], game: { g1: true } },
  'corrupt state dropped, unknown game ids dropped');

assert.strictEqual(P.GAME.length, 4);
P.GAME.forEach(g => {
  assert.strictEqual(g.options.length, 2, g.id);
  assert.ok(g.why && g.peer, g.id + ' explanation');
});
assert.strictEqual(P.gradeGame(s, 'g1', 0).correct, true);
assert.strictEqual(P.gradeGame(s, 'g1', 1).correct, false);
assert.strictEqual(P.gradeGame(s, 'nope', 0), null);

assert.deepStrictEqual(P.PICKS.map(p => p.id), ['marta', 'lingua', 'twintext']);
P.PICKS.forEach(p => assert.ok(/^https:\/\//.test(p.url), p.id + ' https link only'));
assert.ok(/A2 upper-beginner/.test(P.PICKS[0].honest), 'Marta level honest');
assert.ok(/Intermediate, not beginner/.test(P.PICKS[1].honest), 'podcast level honest');
assert.ok(/21 episodes, latest Feb 2025/.test(P.PICKS[1].honest), 'podcast dormancy named');
assert.ok(/Freemium/.test(P.PICKS[2].honest), 'tap-reader paywall named');
assert.ok(/had not tried it/.test(P.PICKS[2].honest), 'untried recommendation named');

const spSrc = fs.readFileSync(path.join(root, 'app', 'student-picks.js'), 'utf8');
assert.ok(!/fetch\(|XMLHttpRequest/.test(spSrc), 'no network calls');
assert.ok(!/\.mp3/.test(spSrc), 'no bundled audio');
const html = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
assert.ok(html.includes('<script src="student-picks.js"></script>'), 'index wiring');
const sw = fs.readFileSync(path.join(root, 'app', 'sw.js'), 'utf8');
assert.ok(sw.includes("'student-picks.js'"), 'sw wiring');
const build = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
assert.ok(build.includes('student-picks.js'), 'single-file wiring');
const backup = fs.readFileSync(path.join(root, 'app', 'progress-backup.js'), 'utf8');
assert.ok(backup.includes("'anf-spanish-student-picks-v1'"), 'backup store wired');
assert.ok(spSrc.includes('AnFSpanishSafe') && spSrc.includes('shouldPersist'),
  'private session: saves must not persist');
console.log('verify-student-picks: PASS');

/* Read Room verify: pure core + wiring. Run: node verify-read-room.js */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const R = require(path.join(root, 'app', 'read-room.js'));

/* Phrases: multiword gloss beats word-by-word. */
assert.ok(R.PHRASES.length >= 25, 'phrase bank size');
let hit = R.phraseForWord('Tengo que estudiar hoy.', 'que');
assert.ok(hit && hit.phrase.es === 'tener que', 'tener que detected via que');
hit = R.phraseForWord('Sin embargo, siguió leyendo.', 'embargo');
assert.ok(hit && /however/.test(hit.phrase.en), 'sin embargo gloss');
hit = R.phraseForWord('La echo de menos cada día.', 'menos');
assert.ok(hit && /miss/.test(hit.phrase.en), 'echar de menos gloss');
assert.strictEqual(R.phraseForWord('El perro duerme.', 'perro'), null, 'no false phrase');
assert.ok(R.findPhrases('De repente, al final, llegó.').length === 2, 'two phrases one sentence');

/* Placement: 18 items, 3 per level, honest scoring. */
assert.strictEqual(R.PLACEMENT.length, 18);
R.LEVELS.forEach(lv => assert.strictEqual(
  R.PLACEMENT.filter(i => i.level === lv).length, 3, lv + ' has 3 items'));
R.PLACEMENT.forEach(i => assert.ok(i.options.length === 3 &&
  i.answer >= 0 && i.answer < 3, 'placement item shape'));
let allRight = R.PLACEMENT.map(i => i.answer);
assert.strictEqual(R.scorePlacement(allRight).level, 'C2', 'all right places C2');
assert.strictEqual(R.scorePlacement(allRight).right, 18);
assert.strictEqual(R.scorePlacement([]).level, 'A1', 'empty places A1 floor');
let a2Only = R.PLACEMENT.map(i => (i.level === 'A1' || i.level === 'A2') ? i.answer : -1);
assert.strictEqual(R.scorePlacement(a2Only).level, 'A2', 'gap stops climb');
let luckyC2 = R.PLACEMENT.map(i => i.level === 'C2' ? i.answer : -1);
assert.strictEqual(R.scorePlacement(luckyC2).level, 'A1', 'lucky top answers do not place high');

/* Sentences practice. */
assert.ok(R.SENTENCES.length >= 16, 'sentence bank');
R.SENTENCES.forEach(s => assert.ok(s.es && s.en && R.LEVELS.includes(s.level), 'sentence shape'));
let ro = R.makeReorder(R.SENTENCES[4], 7);
assert.notStrictEqual(ro.shuffled.join(' '), ro.words.join(' '), 'reorder actually shuffles');
assert.ok(R.checkReorder(ro.words, ro.words), 'reorder accepts correct order');
assert.ok(!R.checkReorder(ro.words, ro.shuffled), 'reorder rejects shuffled order');
let cl = R.makeCloze(R.SENTENCES[7], 3);
assert.ok(cl.shown.includes('_____'), 'cloze blanks a word');
assert.ok(R.checkCloze(cl.answer, cl.answer.toUpperCase()), 'cloze case-insensitive');
assert.ok(!R.checkCloze(cl.answer, 'xyz'), 'cloze rejects wrong word');

/* Six games from own deck. */
assert.strictEqual(R.GAMES.length, 6, 'six games');
const deck = [
  { es: 'perro', en: 'dog' }, { es: 'casa', en: 'house' },
  { es: 'libro', en: 'book' }, { es: 'agua', en: 'water' },
  { es: 'sol', en: 'sun' }, { es: 'luna', en: 'moon' },
  { es: 'perro', en: 'dog' }, { es: '', en: 'x' }, { es: 'roto' }
];
assert.strictEqual(R.cleanDeck(deck).length, 6, 'deck deduped and cleaned');
assert.strictEqual(R.makeReverse(deck.slice(0, 3), 1), null, 'games need 4+ words');
let rev = R.makeReverse(deck, 42);
rev.forEach(item => {
  assert.strictEqual(item.options.length, 4, 'reverse has 4 options');
  assert.strictEqual(item.options[item.answer], item.es, 'reverse answer is the Spanish');
  assert.strictEqual(item.prompt, item.en, 'reverse prompt is English');
});
let typ = R.makeTypeIt(deck, 42);
typ.forEach(item => assert.ok(item.answer && item.hint.startsWith(item.answer.charAt(0)), 'type-it hint'));
let lis = R.makeListenPick(deck, 42);
lis.forEach(item => {
  assert.strictEqual(item.speak, item.es, 'listen speaks Spanish');
  assert.strictEqual(item.options[item.answer], item.en, 'listen answer is English');
});
let match = R.makeMatch(deck, 42);
assert.strictEqual(match.pairs.length, 5);
assert.deepStrictEqual(match.left.slice().sort(), match.pairs.map(p => p.es).sort(), 'match left = pairs');
assert.deepStrictEqual(match.right.slice().sort(), match.pairs.map(p => p.en).sort(), 'match right = pairs');
let tf = R.makeTrueFalse(deck, 42);
tf.forEach(item => {
  if (item.truthful) assert.strictEqual(item.shownEn, item.realEn, 'true gloss shown true');
  else assert.notStrictEqual(item.shownEn, item.realEn, 'false gloss shown false');
});
assert.ok(tf.some(i => i.truthful) && tf.some(i => !i.truthful), 'true/false mixes both');

/* Podcast games + false friends. */
R.TWO_TRUTHS.forEach(round => {
  assert.strictEqual(round.statements.filter(s => s.lie).length, 1, 'exactly one lie');
});
R.GUESS_CITY.forEach(g => assert.ok(g.clues.length >= 3 &&
  g.options[g.answer], 'guess-city shape'));
assert.ok(R.TONGUE_TWISTERS.length >= 4, 'tongue twisters');
let ff = R.makeFalseFriends(9);
ff.forEach(item => assert.strictEqual(item.options[item.answer], item.real, 'false-friend answer'));
assert.ok(R.FALSE_FRIENDS.some(f => f.es === 'embarazada' && f.real === 'pregnant'),
  'classic false friend correct');

/* Chapter 2 bridge. */
assert.ok(R.CHAPTER2.sentences.length >= 6 && R.CHAPTER2.questions.length >= 3, 'chapter2 shape');
R.CHAPTER2.sentences.forEach(s => assert.ok(s.es && s.en, 'chapter2 bilingual'));

/* TSV export: Anki headers, one card per line, no tab leaks. */
let tsv = R.tsvExport(deck, [{ es: 'andén', en: 'platform', context: 'Busca el\tandén\ndos.' },
  { es: 'perro', en: 'dog', context: 'dup' }]);
let lines = tsv.trim().split('\n');
assert.strictEqual(lines[0], '#separator:tab');
assert.strictEqual(lines.length, 3 + 6 + 1, 'header + deck + one saved, dup dropped');
lines.slice(3).forEach(l => assert.strictEqual(l.split('\t').length, 3, 'three fields per card'));
assert.ok(!tsv.includes('Busca el\tandén'), 'tabs flattened in context');

/* Paste library bounds + corrupt state. */
let st = R.normalizeState(null);
assert.deepStrictEqual(st.texts, []);
assert.strictEqual(st.prefs.showHeader, true);
let entry = R.addText(st, 'Mi texto', 'Hola mundo. ¿Cómo estás?', 123);
assert.ok(entry && entry.title === 'Mi texto', 'addText');
assert.strictEqual(R.addText(st, 'x', '   ', 1), null, 'empty text refused');
for (let i = 0; i < 30; i++) R.addText(st, 't' + i, 'Texto número ' + i + '.', i);
assert.strictEqual(st.texts.length, R.LIMITS.texts, 'library capped');
let corrupt = R.normalizeState({ texts: [{ title: 5, body: null }, 'junk',
  { title: 'ok', body: 'Hola.', progress: -3 }], level: 'Z9',
  prefs: { font: 7 }, freeWrites: [{ text: '' }, { text: 'Escribo.' }] });
assert.strictEqual(corrupt.texts.length, 1, 'corrupt texts dropped');
assert.strictEqual(corrupt.texts[0].progress, 0, 'negative progress clamped');
assert.strictEqual(corrupt.level, '', 'bad level dropped');
assert.strictEqual(corrupt.prefs.font, 1, 'bad font reset');
assert.strictEqual(corrupt.freeWrites.length, 1, 'empty free write dropped');
assert.deepStrictEqual(R.splitSentencesFallback('Hola. ¿Qué tal? Muy bien'),
  ['Hola.', '¿Qué tal?', 'Muy bien'], 'fallback splitter');

/* Wiring. */
const src = fs.readFileSync(path.join(root, 'app', 'read-room.js'), 'utf8');
assert.ok(!/fetch\(|XMLHttpRequest/.test(src), 'no network calls of its own');
assert.ok(src.includes('AnFSpanishSafe') && src.includes('shouldPersist'),
  'private session: nothing persists');
assert.ok(src.includes('AnFSpanishHook'), 'uses shared dictionary/deck/voice hook');
const appJs = fs.readFileSync(path.join(root, 'app', 'app.js'), 'utf8');
assert.ok(appJs.includes('window.AnFSpanishHook'), 'app.js exposes hook');
const html = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
assert.ok(html.includes('<script src="read-room.js"></script>'), 'index wiring');
const sw = fs.readFileSync(path.join(root, 'app', 'sw.js'), 'utf8');
assert.ok(sw.includes("'read-room.js'"), 'sw wiring');
const build = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
assert.ok(build.includes('read-room.js'), 'single-file wiring');
const backup = fs.readFileSync(path.join(root, 'app', 'progress-backup.js'), 'utf8');
assert.ok(backup.includes("'anf-spanish-read-room-v1'"), 'backup store wired');

const sp = fs.readFileSync(path.join(root, 'app', 'student-picks.js'), 'utf8');
assert.ok(sp.includes('AnFSpanishHook') && sp.includes('addToReview'),
  'student-picks saves enter Review deck');
console.log('verify-read-room: PASS');

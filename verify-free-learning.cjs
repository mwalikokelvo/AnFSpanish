'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const dual = require('./app/dual-captions.js');
const free = require('./app/free-learning.js');

/* Dual subtitles: SRT + VTT, own-media only, word tokens. */
const srt = dual.parseAny('1\n00:00:01,000 --> 00:00:03,500\n<i>¿Dónde</i> está {\\an8}la llave?\n\n2\n00:00:04,000 --> 00:00:05,000\nSobre la mesa.');
assert.equal(srt.length, 2);
assert.equal(srt[0].start, 1); assert.equal(srt[0].end, 3.5);
assert.equal(srt[0].text, '¿Dónde está la llave?');
assert.equal(dual.parseAny('WEBVTT\n\n00:00.000 --> 00:01.000\nHola')[0].text, 'Hola');
assert.throws(() => dual.parseAny('1\n99:99:99,000 --> 00:00:01,000\nX'));
assert.throws(() => dual.parseAny('not subtitles at all'));
assert.deepEqual(dual.wordsOf('¿Dónde está?').map(w => w.word), ['Dónde', 'está']);
const dualSrc = fs.readFileSync('./app/dual-captions.js', 'utf8');
assert.ok(!/fetch\(|XMLHttpRequest|https?:\/\//.test(dualSrc), 'no network/scraping in dual player');
assert.ok(dualSrc.includes('codec limit'), 'codec limits labelled');
assert.ok(dualSrc.includes('Loop this line') && dualSrc.includes('Save line to Review'));
assert.ok(dualSrc.includes('playbackRate'), 'speed control wired');

/* Anki TSV with headers, HTML, cloze, tags column. */
const anki = free.parseDeck(
  '#separator:tab\n#html:true\n#columns:Spanish\tEnglish\tNote\n' +
  'la llave\tthe key\t<b>example</b>\n' +
  '{{c1::mesa}} — table\t\tcloze card\n' +
  'la llave\tthe key again\tdup\n' +
  'solo\n' +
  'casa\thouse\t\n');
assert.equal(anki.format, 'anki');
assert.equal(anki.cards.length, 4);
assert.equal(anki.cards[0].note, 'example');
assert.equal(anki.cards[1].es, '___ — table');
assert.equal(anki.cards[1].en, 'mesa');
assert.equal(anki.skipped, 1);

/* Quizlet tab export + dash export + swapped header mapping. */
const quiz = free.parseDeck('el perro\tthe dog\nla casa\tthe house');
assert.deepEqual(quiz.cards.map(c => c.es), ['el perro', 'la casa']);
const dash = free.parseDeck('gracias - thank you\npor favor - please');
assert.equal(dash.cards[0].en, 'thank you');
const swapped = free.parseDeck('English,Spanish\n"the key, metal",la llave');
assert.equal(swapped.cards[0].es, 'la llave');
assert.equal(swapped.cards[0].en, 'the key, metal');
assert.throws(() => free.parseDeck(''));
assert.throws(() => free.parseDeck('PK\u0000\u0003binary'), /binary package/);
assert.throws(() => free.parseDeck('x'.repeat(2 * 1024 * 1024 + 1)));

/* Dedupe (accent-folded), caps, receipt counts, scheduling. */
const now = 1700000000000;
const m1 = free.mergeDeck([], anki.cards, now, 'anki');
assert.equal(m1.added, 3); assert.equal(m1.duplicates, 1);
const m2 = free.mergeDeck(m1.deck, [{ es: 'La Llave', en: 'key' }, { es: 'nuevo', en: 'new' }], now, 'quizlet-text');
assert.equal(m2.added, 1); assert.equal(m2.duplicates, 1);
const good = free.grade(m2.deck[0], true, now);
assert.equal(good.box, 1); assert.equal(good.due, now + 86400000);
const again = free.grade(good, false, now);
assert.equal(again.box, 0); assert.equal(again.due, now + 600000);

/* People honesty: AI never labelled native, real people manual. */
const kinds = Object.fromEntries(free.PEOPLE.map(p => [p.name, p.kind]));
assert.equal(kinds['Gliglish / TalkPal'], 'ai');
assert.equal(kinds['Tandem / HelloTalk'], 'manual');
assert.equal(kinds['HiNative'], 'ask');
for (const p of free.PEOPLE) {
  if (p.kind === 'ai') assert.ok(/not a native|still AI|software/i.test(p.detail), p.name);
  else assert.ok(/outside this app/i.test(p.detail), p.name);
}
assert.ok(free.SAFETY.some(s => /never send money/i.test(s)));
const freeSrc = fs.readFileSync('./app/free-learning.js', 'utf8');
assert.ok(!/fetch\(|XMLHttpRequest|https?:\/\//.test(freeSrc), 'no network/trackers in import+people module');

/* Wiring: shell, SW cache, backup allowlist, single-file embed. */
const index = fs.readFileSync('./app/index.html', 'utf8');
assert.ok(index.includes('<script src="free-learning.js"></script>'));
const sw = fs.readFileSync('./app/sw.js', 'utf8');
assert.ok(sw.includes("'free-learning.js'") && !sw.includes('anf-spanish-v193'), 'SW bumped + precached');
const backup = fs.readFileSync('./app/progress-backup.js', 'utf8');
assert.ok(backup.includes('anf-spanish-imported-deck-v1') && backup.includes('anf-spanish-saved-lines-v1'));
assert.ok(fs.readFileSync('./build-single-file.py', 'utf8').includes('free_learning'));

console.log('free-learning: SRT/VTT dual lines, tap-word/loop/speed/save wired, Anki+Quizlet parse/dedupe/caps/schedule, people honesty + safety, shell/SW/backup wiring PASS');

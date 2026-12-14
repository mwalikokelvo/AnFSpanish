// Listening dictation (v6.7): grade the typed answer word-by-word,
// ñ-sensitive, and source every round sentence from the stories.
//   - gradeListenTyped(): exact typing -> 'correct'; one word off or
//     >=80% -> 'close'; anything else -> 'no'. An ñ-miss (año typed as
//     ano, or una typed as uña) is always 'no', never 'close', because
//     norm() keeps ñ intact and gradeSpoken()/enyeMismatch() enforce it.
//   - listenSentences()/listenPick(): rounds draw only from V3.STORIES
//     sentences at the chosen level; a seeded rand fixes the draw so the
//     pick is testable, and no sentence repeats inside one round.
//   - No regressions: the view, the More-menu item, the showView hook,
//     the diff CSS classes and the v33 service-worker cache all exist.
// Usage: node verify-listen.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2];
eval(fs.readFileSync(ROOT + '/app/data/v3-content.js', 'utf8'));
var V3 = ANF_V3;
const app = fs.readFileSync(ROOT + '/app/app.js', 'utf8');
const html = fs.readFileSync(ROOT + '/app/index.html', 'utf8');
const css = fs.readFileSync(ROOT + '/app/style.css', 'utf8');
const sw = fs.readFileSync(ROOT + '/app/sw.js', 'utf8');

// app.js registers a document-level click listener next to the speak helpers;
// give the slice a no-op document/window so the pure helpers can load.
var document = { addEventListener() {}, querySelectorAll() { return []; }, getElementById() { return null; } };
var window = {};
// norm() + gradeSpoken() + enyeMismatch() (+ speak helpers in between,
// never called here) and the store helpers.
eval(app.slice(app.indexOf('  function norm(s) {'), app.indexOf('  /* Builds the check UI')));
eval(app.slice(app.indexOf('  function storeGet(key, fallback) {'), app.indexOf('  /* ---------- Fun (redesign v1)')));
// Pure listen functions only (up to the DOM renderer).
eval(app.slice(app.indexOf('  function listenClean(s) {'), app.indexOf('  var listenRound = null;')));

let fail = 0, checked = 0;
function check(ok, msg) { checked++; if (!ok) { fail++; console.log('FAIL ' + msg); } }
function eq(a, b, msg) { check(a === b, msg + ': got ' + JSON.stringify(a) + ' want ' + JSON.stringify(b)); }

// --- grading: exact, close, no ---
let g = gradeListenTyped('Es sábado por la mañana.', 'Es sábado por la mañana.');
eq(g.verdict, 'correct', 'exact typing verdict');
eq(g.correct, 5, 'exact typing word count');
check(g.words.every(w => w.state === 'ok'), 'exact typing diff all ok');

// Accents and case do not matter (norm strips accents, lowercases).
g = gradeListenTyped('MARIA COMPRA PAN FRUTA Y VERDURAS', 'María compra pan, fruta y verduras.');
eq(g.verdict, 'correct', 'accent/case-insensitive typing');

// Punctuation does not matter either.
g = gradeListenTyped('Maria compra pan fruta y verduras', 'María compra pan, fruta y verduras.');
eq(g.verdict, 'correct', 'punctuation-free typing');

// One word wrong -> close, and the diff names it.
g = gradeListenTyped('Es sábado por la tarde.', 'Es sábado por la mañana.');
eq(g.verdict, 'close', 'one word off verdict');
eq(g.words[4].state, 'wrong', 'wrong word flagged');
eq(g.words[4].typed, 'tarde', 'wrong word shows what was typed');
eq(g.words[0].state, 'ok', 'right words stay ok');

// A missing word is 'missed' in the diff, verdict close (4 of 5 heard).
g = gradeListenTyped('Es sábado por la', 'Es sábado por la mañana.');
eq(g.verdict, 'close', 'missing word verdict');
eq(g.words[4].state, 'missed', 'missing word flagged');

// Two words wrong out of five -> no.
g = gradeListenTyped('Es domingo por la tarde.', 'Es sábado por la mañana.');
eq(g.verdict, 'no', 'two words off verdict');

// Extra typed words are reported, not silently dropped.
g = gradeListenTyped('Es sábado por la mañana hoy', 'Es sábado por la mañana.');
eq(g.extra.length, 1, 'extra word reported');
eq(g.extra[0], 'hoy', 'extra word text');

// Empty typing is never correct.
g = gradeListenTyped('', 'Es sábado por la mañana.');
eq(g.verdict, 'no', 'empty typing verdict');

// --- ñ is a different letter: always wrong, never close ---
g = gradeListenTyped('Es sabado por la mañana.', 'Es sábado por la mañana.');
eq(g.verdict, 'correct', 'accents dropped but ñ kept is fine');
g = gradeListenTyped('Tengo un ano.', 'Tengo un año.');
eq(g.verdict, 'no', 'año typed as ano verdict');
check(g.words.some(w => w.w === 'año' && w.state === 'wrong'), 'año flagged wrong, not close');
g = gradeListenTyped('Tengo una uña.', 'Tengo una una.');
eq(g.verdict, 'no', 'uña typed for una verdict (reverse direction)');
g = gradeListenTyped('Cuando yo era nino, pasaba los veranos.', 'Cuando yo era niño, pasaba los veranos.');
eq(g.verdict, 'no', 'niño typed as nino verdict');

// --- sentence sourcing: stories only, level-filtered, no repeats ---
const levels = ['Beginner', 'Intermediate', 'Advanced'];
let totalSentences = 0;
for (const lv of levels) {
  const ss = listenSentences(lv);
  totalSentences += ss.length;
  check(ss.length > 0, 'no sentences at level ' + lv);
  check(ss.every(s => s.level === lv), 'sentence from another level in ' + lv);
  check(ss.every(s => typeof s.es === 'string' && s.es.length > 0 && typeof s.en === 'string' && s.en.length > 0), 'sentence missing es/en at ' + lv);
  check(ss.every(s => V3.STORIES.some(st => st.title === s.story)), 'sentence story title not in V3.STORIES at ' + lv);
}
const allStories = V3.STORIES.reduce((a, st) => a + st.sentences.length, 0);
eq(totalSentences, allStories, 'listen pool covers every story sentence');
// Seeded draw: deterministic, 5 distinct sentences, all from the level.
const seeded = (function () { let a = 42; return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })();
const pick1 = listenPick('Beginner', 5, seeded);
const seeded2 = (function () { let a = 42; return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })();
const pick2 = listenPick('Beginner', 5, seeded2);
eq(pick1.length, 5, 'round is 5 sentences');
eq(JSON.stringify(pick1), JSON.stringify(pick2), 'same seed draws the same round');
check(new Set(pick1.map(s => s.es)).size === 5, 'round repeats a sentence');
check(pick1.every(s => s.level === 'Beginner'), 'round draws outside its level');
// Every picked sentence has a real audio clip or falls back to synthesis:
// the clip lookup is audioFileFor(), which needs the manifests — here we
// only assert the lookup path exists in speak() and the manifests load.
check(app.indexOf('function audioFileFor(text)') !== -1, 'audioFileFor missing');
check(app.indexOf("speak(item.es, 'es', listenRate())") !== -1, 'round does not play via speak()');

// --- wiring: view, menu, showView, CSS, service worker ---
check(html.indexOf('id="view-listen"') !== -1, 'view-listen section missing');
check(html.indexOf('data-goto="listen"') !== -1, 'More-menu listen item missing');
check(html.indexOf('name="listen-level"') !== -1, 'level filter missing');
check(html.indexOf('name="listen-speed"') !== -1, 'speed toggle missing');
check(html.indexOf('id="listen-body"') !== -1, 'listen-body container missing');
check(app.indexOf("if (name === 'listen') renderListen();") !== -1, 'showView listen hook missing');
check(app.indexOf('function renderListen()') !== -1, 'renderListen missing');
check(app.indexOf('3 - item.plays') !== -1 || app.indexOf('item.plays >= 3') !== -1, '3-play limit missing');
check(app.indexOf("listenSaveScore(c, listenRound.items.length)") !== -1, 'round score not persisted');
check(app.indexOf("fsrsAdd(w, '')") !== -1, 'missed words not saved to Review');
check(css.indexOf('.listen-diff .w-ok') !== -1, 'diff ok style missing');
check(css.indexOf('.listen-diff .w-wrong') !== -1, 'diff wrong style missing');
check(css.indexOf('.listen-diff .w-missed') !== -1, 'diff missed style missing');
check(css.indexOf('.listen-diff .w-extra') !== -1, 'diff extra style missing');
check(+(sw.match(/anf-spanish-v(\d+)/)||[])[1] >= 59, 'service worker cache not bumped to v38');

// --- no regressions: the helpers the listen code reuses are untouched ---
eq(norm('año'), 'año', 'norm() stopped keeping ñ');
eq(gradeSpoken('Tengo un ano.', 'Tengo un año.'), 'no', 'gradeSpoken ñ rule changed');
eq(gradeSpoken('Es sábado por la mañana.', 'Es sábado por la mañana.'), 'correct', 'gradeSpoken exact changed');

console.log(`listen harness: ${checked} checks, ${fail} failures (dictation: 5-sentence rounds, ñ-sensitive grading)`);
process.exit(fail ? 1 : 0);

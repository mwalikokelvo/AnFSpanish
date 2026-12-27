// Listening dictation accent hints: Check shows which written accents
// were missed, highlighted, instead of bare wrong/right.
//   - ñ accepted precomposed AND combining (n + U+0303); bare n for ñ is
//     wrong (never close) with an honest ñ hint and the ñ highlighted.
//   - hablo typed for habló is hinted ('accent' verdict, ó highlighted),
//     never silently passed as word-perfect.
//   - An accent typed where none belongs is hinted too; exact typing,
//     case differences and punctuation still pass clean.
// Usage: node verify-dictation-accent-hints.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const app = fs.readFileSync(ROOT + '/app/app.js', 'utf8');
const css = fs.readFileSync(ROOT + '/app/style.css', 'utf8');
const sw = fs.readFileSync(ROOT + '/app/sw.js', 'utf8');

// Narrow extraction: norm(), gradeSpoken()/enyeMismatch(), and the pure
// listen grading helpers (up to the DOM renderer). Nothing DOM-bound.
eval(app.slice(app.indexOf('  function norm(s) {'), app.indexOf('  function $(id) {')));
eval(app.slice(app.indexOf('  function gradeSpoken(heard, expected) {'), app.indexOf('  /* Builds the check UI')));
eval(app.slice(app.indexOf('  function listenClean(s) {'), app.indexOf('  /* Every sentence of every story')));

function grade(typed, expected) { const r = gradeListenTyped(typed, expected); r.hints = r.hints || []; r.words.forEach(w => { w.marks = w.marks || []; }); return r; }
let fail = 0, checked = 0;
function check(ok, msg) { checked++; if (!ok) { fail++; console.log('FAIL ' + msg); } }
function eq(a, b, msg) { check(a === b, msg + ': got ' + JSON.stringify(a) + ' want ' + JSON.stringify(b)); }

// --- ñ: precomposed and combining both accepted ---
let g = grade('Tengo un año.', 'Tengo un año.');
eq(g.verdict, 'correct', 'precomposed ñ verdict');
check(g.words.every(w => w.state === 'ok'), 'precomposed ñ diff all ok');
eq(g.hints.length, 0, 'precomposed ñ no hints');

g = grade('Tengo un an\u0303o.', 'Tengo un año.'); // combining tilde
eq(g.verdict, 'correct', 'combining ñ verdict');
check(g.words.every(w => w.state === 'ok'), 'combining ñ diff all ok');
eq(norm('an\u0303o'), 'año', 'norm() keeps combining ñ as the letter ñ');
eq(norm('AN\u0303O'), 'año', 'norm() keeps combining capital Ñ');

// --- bare n for ñ: wrong, honest hint, ñ highlighted ---
g = grade('Tengo un ano.', 'Tengo un año.');
eq(g.verdict, 'no', 'bare n for ñ verdict (never close)');
const enyeWord = g.words.find(w => w.w === 'año');
check(!!enyeWord && enyeWord.state === 'wrong', 'año flagged wrong');
check(!!enyeWord && enyeWord.marks.length === 1 && enyeWord.w[enyeWord.marks[0]] === 'ñ',
  'the ñ itself is the highlighted letter');
eq(g.hints.length, 1, 'bare n hint count');
check(g.hints[0] && g.hints[0].kind === 'enye' && g.hints[0].word === 'año' && g.hints[0].typed === 'ano',
  'bare n hint names año vs ano');

// Reverse direction: ñ typed where plain n belongs is also wrong + hinted.
g = grade('Tengo una uña.', 'Tengo una una.');
eq(g.verdict, 'no', 'uña for una verdict');
check(g.hints.some(h => h.kind === 'enye' && h.word === 'una' && h.typed === 'uña'),
  'uña hint names una vs uña');

// --- hablo vs habló: hinted, not silently passed ---
g = grade('Ayer hablo con Ana.', 'Ayer habló con Ana.');
eq(g.verdict, 'accent', 'hablo for habló verdict is accent, not correct');
const hablo = g.words.find(w => w.w === 'habló');
check(!!hablo && hablo.state === 'accent', 'habló flagged accent');
check(!!hablo && hablo.marks.length === 1 && hablo.w[hablo.marks[0]] === 'ó',
  'the ó itself is the highlighted letter');
check(g.hints.some(h => h.kind === 'accent' && h.word === 'habló' && h.typed === 'hablo' &&
  h.letters.join('') === 'ó'), 'accent hint names habló, hablo and the ó');
eq(g.correct, 3, 'accent-missed word does not count correct');
eq(g.total, 4, 'total words');

// Exact accents pass clean; case and punctuation still do not matter.
g = grade('AYER HABLÓ CON ANA', 'Ayer habló con Ana.');
eq(g.verdict, 'correct', 'exact accents + case verdict');
eq(g.hints.length, 0, 'exact accents no hints');

// Combining accent typed (o + U+0301) is the same writing as ó.
g = grade('Ayer hablo\u0301 con Ana.', 'Ayer habló con Ana.');
eq(g.verdict, 'correct', 'combining acute verdict');

// Accent typed where none belongs: hinted, not passed, not wrong-word.
g = grade('Yo habló con Ana.', 'Yo hablo con Ana.');
eq(g.verdict, 'accent', 'extra accent verdict');
check(g.hints.some(h => h.kind === 'accent' && h.word === 'hablo' && h.typed === 'habló' &&
  h.letters.length === 0), 'extra accent hint says no accent belongs');

// Several accent misses in one sentence each get a hint.
g = grade('Maria compro cafe el sabado.', 'María compró café el sábado.');
eq(g.verdict, 'accent', 'multiple accent misses verdict');
eq(g.hints.filter(h => h.kind === 'accent').length, 4, 'one hint per accent-missed word');

// Accent hint survives alongside a genuinely wrong word (close/no kept).
g = grade('Ayer hablo con Luis.', 'Ayer habló con Ana.');
check(g.verdict === 'close' || g.verdict === 'no', 'wrong word keeps close/no verdict, got ' + g.verdict);
check(g.hints.some(h => h.kind === 'accent' && h.word === 'habló'), 'accent hint still shown');

// ü is a written mark too, highlighted the same way.
g = grade('El pinguino nada.', 'El pingüino nada.');
eq(g.verdict, 'accent', 'missing ü dots verdict');
check(g.hints.some(h => h.letters.join('') === 'ü'), 'ü hint names the ü');

// Display words keep real accents (the diff no longer shows stripped text).
g = grade('Es sabado por la manana.', 'Es sábado por la mañana.');
eq(g.words.map(w => w.w).join(' '), 'es sábado por la mañana', 'diff shows written words');
// mañana typed manana is an ñ-miss: wrong overall, sábado still hinted.
eq(g.verdict, 'no', 'manana for mañana verdict');
check(g.hints.some(h => h.kind === 'enye' && h.word === 'mañana'), 'mañana ñ hint');
check(g.hints.some(h => h.kind === 'accent' && h.word === 'sábado'), 'sábado accent hint');

// --- wiring: render + styles + service worker ---
check(app.indexOf("g.verdict === 'accent'") !== -1, 'render has accent verdict line');
check(app.indexOf("'w-accent'") !== -1, 'render uses w-accent class');
check(app.indexOf("'accent-char'") !== -1, 'render highlights missed letters');
check(app.indexOf('listen-hint') !== -1, 'render shows hint lines');
check(css.indexOf('.listen-diff .w-accent') !== -1, 'w-accent style missing');
check(css.indexOf('.listen-diff .accent-char') !== -1, 'accent-char style missing');
check(Number((sw.match(/anf-spanish-v(\d+)/)||[])[1])>=92, 'service worker cache bumped to v92 or later (monotonic)');

console.log(`dictation accent hints harness: ${checked} checks, ${fail} failures`);
process.exit(fail ? 1 : 0);

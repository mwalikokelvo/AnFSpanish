#!/usr/bin/env node
/* Eyes-free saved-words review: deck cleaning/order, spoken plan, and
   the session machine (play, recall gap, meaning/example, auto-next,
   pause/resume, repeat, prev/next, stop, done, empty) with a fake
   voice and fake timers — no browser, no real speech. Also pins the
   wiring: index tag, service-worker precache, single-file embed. */
'use strict';
const fs = require('fs');
const path = require('path');
const root = __dirname;
const EF = require(path.join(root, 'app/eyes-free-review.js'));
let n = 0, fails = 0;
function check(ok, msg) { n++; if (!ok) { fails++; console.log('FAIL', msg); } }
function eq(a, b, msg) { check(JSON.stringify(a) === JSON.stringify(b),
  msg + ' — got ' + JSON.stringify(a) + ' want ' + JSON.stringify(b)); }

/* deck cleaning + due-first order */
const now = 100000;
const items = EF.cleanDeck({
  futuro: { lemma: 'futuro', en: 'future', due: now + 9999, added: 1 },
  mesa: { lemma: 'mesa', en: 'table', due: now - 5, added: 3 },
  casa: { lemma: 'casa', en: 'house', due: now - 50, added: 2,
    example: { es: 'La casa es grande.', en: 'The house is big.' } },
  dup: { lemma: 'Casa', en: 'dupe', due: 0, added: 0 },
  bad: { en: 'no lemma' }, junk: 'nope', proto: null
}, now);
eq(items.map(i => i.es), ['casa', 'mesa', 'futuro'], 'due first, oldest due first, dupes dropped');
eq(EF.cleanDeck(null), [], 'null deck is empty');
eq(EF.cleanDeck([1, 2]), [], 'array deck is empty');
eq(items[0].exampleEs, 'La casa es grande.', 'nested example read');

/* spoken plan */
eq(EF.planFor(items[0], 'es-ES').map(s => s.kind + ':' + s.lang),
  ['word:es-ES', 'gap:undefined', 'meaning:en-US', 'example:es-ES', 'example-en:en-US'],
  'word, recall gap, meaning, example, example meaning');
check(EF.planFor(items[0]).find(s => s.kind === 'gap').ms >= 2000, 'recall pause is real');
eq(EF.planFor({ es: 'suelto', en: '' }).map(s => s.text),
  ['suelto', undefined, 'No meaning saved for this word.'],
  'missing meaning named, never invented');

eq(EF.cleanDeck({a:{lemma:'a',due:0,added:1},b:{lemma:'b',due:0,added:2}}, now, 1).length, 1,
  'session limit caps the sitting');
eq(EF.normKey('Árbol'), 'arbol', 'example key folds accents');
eq(EF.normKey('Año'), 'año', 'example key keeps ñ');
const enriched = EF.attachExamples(
  [{ es: 'árbol', en: 'tree', exampleEs: '', exampleEn: '' },
   { es: 'casa', en: 'house', exampleEs: 'Ya.', exampleEn: '' }],
  { arbol: [['El árbol es alto.', 'The tree is tall.']], casa: [['Otra.', 'Other.']] });
eq(enriched[0].exampleEs, 'El árbol es alto.', 'dictionary example attached');
eq(enriched[1].exampleEs, 'Ya.', 'saved example never overwritten');
eq(EF.attachExamples(enriched, null), enriched, 'missing shard leaves items alone');

/* session machine with fake voice + timers */
function harness(deck) {
  const spoken = [], timers = [];
  const s = EF.createSession({
    items: deck, esLang: 'es-MX',
    speak: (step, done) => { spoken.push(step.text); s._done = done; },
    schedule: (ms, fn) => { const t = { ms, fn, live: true }; timers.push(t);
      return () => { t.live = false; }; },
    cancelSpeech: () => { spoken.push('[cancel]'); },
    onState: st => { s._last = st; }
  });
  s._spoken = spoken;
  s._timers = () => timers.filter(t => t.live);
  s._fireTimer = () => { const t = s._timers()[0]; if (t) { t.live = false; t.fn(); } };
  return s;
}
const deck = EF.cleanDeck({
  casa: { lemma: 'casa', en: 'house', due: 0, added: 1 },
  mesa: { lemma: 'mesa', en: 'table', due: 0, added: 2 }
}, now);
let s = harness(deck);
check(s.state === 'idle', 'starts idle');
s.play();
eq(s._spoken, ['[cancel]', 'casa'], 'play cancels then speaks first word');
s._done(); /* word finished -> recall gap */
check(s.state === 'gap' && s._timers().length === 1 && s._timers()[0].ms === EF.GAP_MS,
  'recall gap scheduled');
s._fireTimer();
eq(s._spoken, ['[cancel]', 'casa', 'house'], 'meaning after the pause');
s._done(); /* card done -> between gap -> next card */
s._fireTimer();
eq(s._spoken, ['[cancel]', 'casa', 'house', 'mesa'], 'auto-advances to next word');
/* pause mid-line cancels; resume re-speaks the same line once */
s.pause();
check(s.state === 'paused' && s._spoken[s._spoken.length - 1] === '[cancel]', 'pause cancels voice');
const stale = s._done;
s.resume();
eq(s._spoken[s._spoken.length - 1], 'mesa', 'resume re-speaks current line');
stale(); /* cancelled line finishing late must not advance */
eq(s._spoken[s._spoken.length - 1], 'mesa', 'stale callback cannot advance');
s._done(); s._fireTimer(); /* meaning */
eq(s._spoken[s._spoken.length - 1], 'table', 'second meaning');
s._done(); /* last card -> done announcement */
check(s.state === 'done', 'ends done');
check(/Done\. 2 words reviewed\./.test(s._spoken[s._spoken.length - 1]), 'done is spoken');

/* repeat / prev / next / stop */
s = harness(deck); s.play(); s._done(); s._fireTimer();
s.repeat();
eq(s._spoken[s._spoken.length - 1], 'casa', 'repeat restarts the card');
s.next();
eq(s._spoken[s._spoken.length - 1], 'mesa', 'next jumps a card');
s.prev();
eq(s._spoken[s._spoken.length - 1], 'casa', 'prev goes back');
s.stop();
check(s.state === 'idle' && s._timers().length === 0, 'stop clears timers');
const before = s._spoken.length;
s._fireTimer();
check(s._spoken.length === before, 'nothing speaks after stop');
s.next(); s.next(); /* past the end */
check(s.state === 'done', 'next past last card finishes, not wraps');

/* empty deck */
s = harness([]);
check(s.state === 'empty', 'empty deck state');
s.play(); s.next(); s.repeat();
eq(s._spoken, [], 'empty deck never speaks');

/* wiring pins */
const index = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8');
const build = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
const css = fs.readFileSync(path.join(root, 'app/style.css'), 'utf8');
check(index.split('<script src="eyes-free-review.js"></script>').length === 2,
  'index loads the module once');
check(sw.includes("'eyes-free-review.js'"), 'service worker precaches the module');
check(build.includes('"eyes-free-review.js"'), 'single-file build embeds the module');
check(/\.eyes-free-btn \{[^}]*min-height: 64px/.test(css), 'large 64px touch targets');
const src = fs.readFileSync(path.join(root, 'app/eyes-free-review.js'), 'utf8');
check(src.includes('anf-spanish-fsrs'), 'reads the saved-words deck');
check(!/localStorage\.setItem/.test(src), 'never writes the deck (no reschedule)');
check(src.includes('No device voice here'), 'honest no-voice state');
check(src.includes('No saved words yet'), 'honest empty state');
check(src.includes('Private session'), 'private session fail-closed');

/* wrapped shard shape + prototype-named word (review blockers) */
const wrapped = EF.attachExamples(
  [{ es: 'abril', en: 'April', exampleEs: '', exampleEn: '' }],
  { examples: { abril: [['En abril llueve.', 'In April it rains.']] } });
check(wrapped[0].exampleEs === 'En abril llueve.', 'wrapped dict-examples shard unwraps');
const ctor = EF.cleanDeck({ a: { lemma: 'constructor', en: 'builder' } }, Date.now());
check(ctor.length === 1, 'word named constructor is not dropped');
check(src.includes('startToken'), 'async start token guards enrich window');

console.log((fails ? 'FAIL ' : 'PASS ') + (n - fails) + '/' + n + ' eyes-free-review checks');
process.exit(fails ? 1 : 0);

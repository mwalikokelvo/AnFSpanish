#!/usr/bin/env node
/* Next to Read + comprehension signal verifier: token-weighted
   coverage exact on fixtures, learning is not known, a brand-new
   card is not known, low comprehension is never pushed up a level,
   abandoned is never suggested, the word is always estimate, and
   imported-book estimation makes no network call.
   Verifier-enforced, NOT CI-enforced. Run: node verify-reading-path.js */
'use strict';
const fs = require('fs');
process.chdir(__dirname);
const RP = require('./app/reading-path.js');
let fails = 0;
const check = (name, ok, detail) => {
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (!ok && detail ? ' — ' + detail : ''));
  if (!ok) fails++;
};
const read = f => fs.readFileSync(f, 'utf8');

/* Tokenizer seam, documented not hidden: analyzer keeps accents,
   card keys strip them, so coverage strips them too; ñ stays. */
check('tokens: accents conflated, ñ distinct, numbers counted',
  RP.tokens('Sí, si. ¡Uña! 1972').join(' ') === 'si si uña 1972' &&
  RP.tokens('una').join() !== RP.tokens('uña').join());

const learned = { la: 1, mesa: 1 };
for (let i = 0; i < 25; i++) learned['relleno' + i] = 1;
const sets = RP.knownSets(learned, {
  gato: { state: 'review', stability: 5 },
  casi: { state: 'review', stability: 1 },
  nuevo: { state: 'new', stability: 0 }
});
check('wordState semantics: stable review known, new/weak only learning',
  sets.known.gato && !sets.known.nuevo && sets.learning.nuevo &&
  !sets.known.casi && sets.learning.casi);
const c = RP.coverage('La mesa, la mesa y el gato nuevo.', sets);
check('token-weighted, exact on the fixture (5/8 known, 1/8 learning)',
  c.tokens === 8 && c.knownPct === 63 && c.learningPct === 13 &&
  c.newForms === 2 && c.enough, JSON.stringify(c));
check('learning never merged into known',
  RP.coverage('nuevo nuevo casi', sets).knownPct === 0);
check('empty profile: not enough evidence, no 0% theatre',
  !RP.coverage('La mesa.', RP.knownSets({}, {})).enough &&
  RP.coverageLine(RP.coverage('La mesa.', RP.knownSets({}, {})))
    .startsWith('Not enough evidence'));
check('the word is always estimate',
  RP.coverageLine(c).startsWith('Estimate:'));
const big = RP.coverage('la '.repeat(100000), sets);
check('long book sampled, sample stated, bounded work',
  big.sampled && big.tokens === RP.SAMPLE_TOKENS &&
  RP.coverageLine(big).includes('first ' + RP.SAMPLE_TOKENS + ' words'));

let store = RP.recordSignal(null, 'a', 'most', 1);
store = RP.recordSignal(store, 'b', 'little', 2);
store = RP.recordLost(store, 'b');
check('signal: latest wins, lost taps count, junk refused',
  RP.latestSignal(store) === 'little' && store.units.b.lostTaps === 1 &&
  RP.latestSignal(RP.recordSignal(store, 'c', 'brilliant', 3)) === 'little');

const items = [
  { id: 'cast', levelRank: 0, cast: true, unfinished: true, order: 2 },
  { id: 'same-low', levelRank: 0, order: 3, coverage: { knownPct: 70, enough: true } },
  { id: 'same-high', levelRank: 0, order: 4, coverage: { knownPct: 95, enough: true } },
  { id: 'up', levelRank: 1, order: 1 },
  { id: 'gone', levelRank: 0, abandoned: true, order: 0 },
  { id: 'done', levelRank: 0, finished: true, order: 0 }
];
for (const signal of ['little', 'half', null]) {
  check('signal ' + signal + ': never pushed up a level',
    !RP.nextToRead(items, { currentRank: 0, signal }).some(x => x.id === 'up'));
}
check('most: advancement may be suggested, cast still first',
  RP.nextToRead(items, { currentRank: 0, signal: 'most' })[0].id === 'cast' &&
  RP.nextToRead(items, { currentRank: 0, signal: 'most', limit: 9 })
    .some(x => x.id === 'up'));
check('same level by coverage; abandoned and finished never suggested',
  RP.nextToRead(items, { currentRank: 0, signal: 'little' })
    .map(x => x.id).join(',') === 'cast,same-high,same-low');
check('short list, never padded',
  RP.nextToRead([], { currentRank: 0 }).length === 0 &&
  RP.nextToRead(items, { currentRank: 0, signal: 'most' }).length <= 4);

const mod = read('app/reading-path.js'), app = read('app/app.js');
check('no network in the estimator; imported text on explicit tap',
  !/fetch\(|XMLHttpRequest|sendBeacon/.test(mod) &&
  app.includes('Estimate my imported books (on this device)') &&
  app.includes('One book at a time'));
check('honest seams in UI copy',
  app.includes('accent-insensitive, surface forms not lemmas, names and') &&
  app.includes('because the shelf is short'));
check('signal skippable/changeable, not a grade, blocks nothing',
  mod.includes('Optional and changeable') && mod.includes('blocks nothing') &&
  mod.includes('I’m lost'));
check('older storyKnownPct left alone, debt noted',
  app.includes('function storyKnownPct(story)') && app.includes('noted'));
check('signal travels in the progress backup',
  read('app/progress-backup.js').includes("'anf-spanish-comprehension-v1': 'object'"));
check('four-place tax',
  read('app/index.html').includes('src="reading-path.js"') &&
  read('app/sw.js').includes("'reading-path.js'") && app.includes("'reading-path.js'") &&
  read('build-single-file.py').includes('reading_path'));
check('no method trademark in app or docs text',
  !/TPRS|Teaching Proficiency through/i.test(
    mod + read('app/retell.js') + read('docs/retell-next-to-read.md')));
console.log(fails ? fails + ' FAILURES' : 'ALL PASS');
process.exit(fails ? 1 : 0);

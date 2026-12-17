#!/usr/bin/env node
/* Story Circles + 5-second grammar verifier. The Spanish is authored,
   so this pins what a machine honestly can: every anchor exists
   verbatim in its text, every circle form stays inside that text's
   own words plus the declared question allowance (analyzer
   tokenization, accents kept), distractors differ from the truth,
   grammar notes stay five seconds long, sittings are capped, skip
   and exit exist, and the four-place offline tax is paid. Whether
   the questions are good Spanish is independent human review, not
   this file. Verifier-enforced, NOT CI-enforced.
   Run from the repo root: node verify-story-circles.js */
'use strict';
const fs = require('fs');
const vm = require('vm');
process.chdir(__dirname);
const A = require('./tools/analyze-vocab.js');
const SC = require('./app/story-circles.js');
const P = require('./app/data/reading-practice.js');
let fails = 0;
const check = (name, ok, detail) => {
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (!ok && detail ? ' — ' + detail : ''));
  if (!ok) fails++;
};
const read = f => fs.readFileSync(f, 'utf8');
const load = f => { const c = {}; vm.createContext(c); vm.runInContext(read(f), c); return c; };
const graded = load('app/data/graded-stories.js');
const series = load('app/data/series-valdeluz.js').ANF_SERIES;
const frameIds = new Set([...read('app/phrase-frames.js')
  .matchAll(/\{ id: '([a-z0-9-]+)', level:/g)].map(m => m[1]));

/* Reader item id -> the exact Spanish sentences of that text. */
const texts = {};
for (const book of series.books) for (const ch of book.chapters) {
  texts['graded-series-' + ch.id] =
    ch.paragraphs.flatMap(p => p.es);
}
for (const st of graded.ANF_GRADED) for (const lv of Object.keys(st.levels)) {
  texts['graded-' + st.id + '-' + lv] = st.levels[lv].map(s => s.es);
}
for (const ch of graded.ANF_NOVEL.chapters) for (const lv of Object.keys(ch.levels)) {
  texts['graded-novel-' + ch.id + '-' + lv] = ch.levels[lv].map(s => s.es);
}

const unitIds = Object.keys(P.units);
const circles = unitIds.flatMap(id => P.units[id].circles.map(c => ({ id, c })));
const spans = unitIds.flatMap(id => (P.units[id].grammarSpans || []).map(g => ({ id, g })));
check('curated subset: 6 units, 16 circles, 8 grammar spans',
  unitIds.length === 6 && circles.length === 16 && spans.length === 8,
  unitIds.length + '/' + circles.length + '/' + spans.length);
check('every unit is a real reader text; no imported book, ever',
  unitIds.every(id => texts[id] && !id.startsWith('imported')));
check('circle ids unique', new Set(circles.map(x => x.c.id)).size === circles.length);
check('allowance is question words only, declared and small',
  P.allowance.length <= 8 && P.allowance.every(w => A.tokens(w).length === 1));

for (const { id, c } of circles) {
  const sentences = texts[id] || [];
  const forms = new Set(sentences.flatMap(s => A.tokens(s)).concat(P.allowance));
  const spanish = [c.fact, c.yes, c.eitherOr && c.eitherOr.q,
    ...(c.eitherOr ? c.eitherOr.options : []),
    c.no && c.no.q, c.no && c.no.correction,
    c.wh && c.wh.q, c.wh && c.wh.a, ...(c.wh ? c.wh.chips : [])].filter(Boolean);
  const outside = [...new Set(spanish.flatMap(s => A.tokens(s)))].filter(w => !forms.has(w));
  check(c.id + ': anchor verbatim in its text', sentences.includes(c.anchor));
  check(c.id + ': all forms inside text + allowance', outside.length === 0, outside.join(' '));
  check(c.id + ': full authored sequence, inverted marks, English check',
    !!(c.fact && c.en && /^¿.+\?$/.test(c.yes) && /^¿.+\?$/.test(c.eitherOr.q) &&
       /^¿.+\?$/.test(c.no.q) && c.no.correction.startsWith('No.') &&
       (!c.wh || /^¿.+\?$/.test(c.wh.q))));
  check(c.id + ': distractors differ from the truth, truth is a chip',
    c.eitherOr.options.length === 2 &&
    c.eitherOr.options[0] !== c.eitherOr.options[1] &&
    (!c.wh || (c.wh.chips.includes(c.wh.a) &&
      new Set(c.wh.chips).size === c.wh.chips.length)));
  check(c.id + ': target, if any, is a real Phrase Frames id',
    !c.target || frameIds.has(c.target), c.target);
}
for (const { id, g } of spans) {
  check('grammar "' + g.span + '": sentence verbatim, span really in it',
    (texts[id] || []).includes(g.sentence) &&
    g.sentence.toLowerCase().includes(g.span.toLowerCase()));
  check('grammar "' + g.span + '": note is five seconds (<=20 words)',
    g.note.trim().split(/\s+/).length <= 20, g.note);
  check('grammar "' + g.span + '": frame, if any, is real',
    !g.frameId || frameIds.has(g.frameId), g.frameId);
}

/* --- pure core --- */
const pilot = P.units['graded-series-valdeluz-1-c1'].circles;
const sitting = SC.session(pilot, [], '2026-12-17:test');
check('sitting capped at 3 facts / 12 questions, rest held back out loud',
  sitting.circles.length === 3 && sitting.questions <= 12 && sitting.heldBack === 3);
check('unfinished facts come first',
  SC.session(pilot, pilot.slice(0, 3).map(c => c.id), 's')
    .circles[0].id === pilot[3].id);
check('step order: statement, yes, either/or, no, wh',
  SC.stepsFor(pilot[0], 's').map(s => s.kind).join(',') ===
  'statement,yes,either-or,no,wh');
check('shuffle moves display order only, same seed same order',
  SC.shuffled(['a', 'b', 'c'], 'x').join() === SC.shuffled(['a', 'b', 'c'], 'x').join() &&
  SC.shuffled(['a', 'b', 'c'], 'x').slice().sort().join() === 'a,b,c');
check('typed check: accents tolerant, ñ distinct, punctuation ignored',
  SC.answerMatches('en la estacion', 'En la estación') &&
  SC.answerMatches('¿Doce?', 'Doce') &&
  !SC.answerMatches('una', 'uña') && !SC.answerMatches('', 'Doce'));
check('findSpan: consecutive exact words, absence is -1',
  SC.findSpan(['Marta', 'quiere', 'abrir', 'la'], 'quiere abrir').at === 1 &&
  SC.findSpan(['Marta', 'abrir'], 'quiere abrir').at === -1);
let ledger = SC.recordCircle(null, 'u1', pilot[2], '2026-12-17');
ledger = SC.recordCircle(ledger, 'u1', pilot[2], '2026-12-17');
check('ledger: counts only, circle remembered once, target met twice',
  ledger.v === 1 && ledger.units.u1.circlesDone.length === 1 &&
  ledger.targets[pilot[2].target].circles === 2 &&
  !JSON.stringify(ledger).includes(pilot[2].fact));
check('damaged ledger heals to the empty shape',
  JSON.stringify(SC.saneLedger('junk')) === '{"v":1,"targets":{},"units":{}}');

/* --- wiring, honesty, four-place tax --- */
const app = read('app/app.js'), html = read('app/index.html'),
  sw = read('app/sw.js'), single = read('build-single-file.py'),
  mod = read('app/story-circles.js'), css = read('app/style.css');
check('reader wiring: series + graded only, one shared helper',
  (app.match(/mountReadingPractice\(extra, textP, pseudo\);/g) || []).length === 2 &&
  app.includes('function mountReadingPractice(extra, textP, pseudo)'));
check('skip, stop, lost and honest absence are in the UI',
  ['Skip', 'Stop circling', 'I’m lost', 'No circles were written for this text yet',
   'nothing is locked behind this', 'unverified until your own reading']
    .every(s => mod.includes(s)));
check('no runtime question formation, no network, no imported text',
  !/fetch\(|XMLHttpRequest|AnFBookImport|indexedDB/.test(mod));
check('no punishment economy in the module',
  !/anf-spanish-points|anf-spanish-streaks|badge|leaderboard/.test(mod));
check('four-place tax: html, precache, offline core, single file',
  html.includes('src="story-circles.js"') && html.includes('src="data/reading-practice.js"') &&
  sw.includes("'story-circles.js'") && sw.includes("'data/reading-practice.js'") &&
  app.includes("'story-circles.js'") && app.includes("'data/reading-practice.js'") &&
  single.includes('story_circles') && single.includes('reading_practice'));
check('pre-existing CORE red fixed: progress-backup.js is in the offline core',
  /GRADED_OFFLINE_CORE = \[[\s\S]*?'progress-backup\.js'/.test(app));
check('encounter ledger travels in the progress backup',
  read('app/progress-backup.js').includes("'anf-spanish-reading-encounters-v1': 'object'"));
check('styles present, shell cache bumped',
  css.includes('.circles-line') && css.includes('.grammar-span') && /anf-spanish-v\d+/.test(sw));
check('no method trademark in app or docs text',
  !/TPRS|Teaching Proficiency through/i.test(
    mod + read('app/data/reading-practice.js') + read('docs/story-circles.md')));
console.log(fails ? fails + ' FAILURES' : 'ALL PASS');
process.exit(fails ? 1 : 0);

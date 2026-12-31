#!/usr/bin/env node
/* Competitor-radar slices: verb-card detection, free Explain My
   Answer, time-boxed speaking log, year recap from dated evidence,
   AI/suggested filter, and wiring pins (index tag, SW precache,
   single-file embed, app.js hooks). Run: node verify-radar-slices.js */
'use strict';
const fs = require('fs');
const path = require('path');
const root = __dirname;
const R = require(path.join(root, 'app/radar-slices.js'));
let n = 0, fails = 0;
function check(ok, msg) { n++; if (!ok) { fails++; console.log('FAIL', msg); } }
function eq(a, b, msg) { check(JSON.stringify(a) === JSON.stringify(b),
  msg + ' — got ' + JSON.stringify(a) + ' want ' + JSON.stringify(b)); }

/* 14: verb cards only — nouns ending -ar/-er never get a table */
eq(R.verbBase('hablar', 'to speak', {}), { base: 'hablar', reflexive: false }, 'regular verb');
eq(R.verbBase('levantarse', 'to get up', {}), { base: 'levantar', reflexive: true }, 'reflexive peeled');
eq(R.verbBase('tener', '', { tener: {} }), { base: 'tener', reflexive: false }, 'known irregular without gloss');
check(R.verbBase('lugar', 'place', {}) === null, 'lugar is a noun, no table');
check(R.verbBase('mujer', 'woman', {}) === null, 'mujer is a noun, no table');
check(R.verbBase('casa', 'house', {}) === null, 'casa no table');
check(R.verbBase('hablar', 'speech', {}) === null, 'no to-gloss and not known: no guessed table');

/* 16: explain my answer — free, names only what it can see */
let e = R.explainAnswer({ typed: 'habló', expected: 'habló' });
check(e.verdict === 'right', 'exact answer right');
e = R.explainAnswer({ typed: 'hablo', expected: 'habló' });
check(/only the written accent/.test(e.lines[0]), 'accent-only named');
e = R.explainAnswer({ typed: 'ano', expected: 'año' });
check(/ñ is the difference/.test(e.lines[0]), 'ñ named, never forgiven');
e = R.explainAnswer({ typed: 'hablas', expected: 'habla' });
check(/different ending/.test(e.lines[0]), 'ending difference named');
e = R.explainAnswer({ typed: '', expected: 'fui', note: 'ir and ser share it.' });
check(/left this blank/.test(e.lines[0]) && /From this lesson/.test(e.lines.join(' ')), 'blank + lesson note quoted');
check(R.explainAnswer({ typed: 'x', expected: '' }).verdict === 'unknown', 'no expected: honest unknown');

/* 15: speaking boxes — partial never rounds up */
check(R.CHALLENGES.length >= 6 && R.DURATIONS.join() === '30,60,90', 'prompts and boxes');
eq(R.challengeForDay('2026-12-31'), R.challengeForDay('2026-12-31'), 'daily prompt stable');
let log = R.logChallenge([], { day: '2026-12-31', id: 'ayer', box: 60, seconds: 60 });
check(log[0].finished === true, 'full box finished');
log = R.logChallenge(log, { day: '2026-12-31', id: 'ayer', box: 60, seconds: 25 });
check(log[1].finished === false && log[1].seconds === 25, 'partial stays partial');
eq(R.logChallenge(log, { day: '2026-12-31', box: 45, seconds: 45 }).length, 2, 'unknown box refused');
let sum = R.challengeSummary(log, '2026-12-31');
check(sum.finished === 1 && sum.doneToday && sum.totalSeconds === 85, 'summary counts honestly');
eq(R.cleanChallengeLog([{ day: 'junk', box: 60, seconds: 60 }, null]).length, 0, 'junk log cleaned');

/* 3: year recap — dated evidence only, nothing invented */
const recap = R.yearRecap({ year: 2026,
  activity: { '2026-01-01': { visit: 1, cards: 4 }, '2026-01-02': { backfilled: true },
    '2026-01-03': { reading: 2 }, '2025-12-31': { cards: 9 }, '__backfilled': true },
  cards: { hablar: { added: new Date(2026, 2, 1).getTime(), reps: 5,
      lastReviewed: new Date(2026, 5, 1).getTime() },
    casa: { added: new Date(2025, 2, 1).getTime(), reps: 1 } } });
check(recap.activeDays === 3 && recap.totalActions === 7, 'year scoped, backfilled adds no count');
check(recap.backfilledDays === 1 && recap.longestStreak === 3, 'backfilled + streak');
check(recap.busiestMonth.month === 1 && recap.cardsAdded === 1 && recap.solidCards === 1,
  'busiest month and cards');
check(R.yearRecap({ year: 2024, activity: {}, cards: {} }).hasEvidence === false,
  'empty year says so');

/* 17: AI/suggested filter hides and restores exactly */
function fakeDoc(nodes) {
  return { querySelectorAll(sel) { return nodes[sel] || []; } };
}
function fakeNode(hidden) {
  return { hidden, attrs: {},
    hasAttribute(k) { return k in this.attrs; },
    setAttribute(k, v) { this.attrs[k] = v; },
    getAttribute(k) { return this.attrs[k]; },
    removeAttribute(k) { delete this.attrs[k]; } };
}
const shown = fakeNode(false), wasHidden = fakeNode(true);
const doc = fakeDoc({ '.explain-cloud': [shown], '#say-next-card': [wasHidden] });
check(R.applyAiFilter(doc, true) === 2 && shown.hidden && wasHidden.hidden, 'hide touches both');
check(R.applyAiFilter(doc, false) === 2 && shown.hidden === false && wasHidden.hidden === true,
  'restore returns each surface to its own prior state');
check(R.AI_SURFACES.every(s => /AI/.test(s.label)), 'every surface labelled AI or no-AI honestly');

/* wiring pins */
const html = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8');
const app = fs.readFileSync(path.join(root, 'app/app.js'), 'utf8');
const builder = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
check(html.indexOf('radar-slices.js') !== -1 &&
  html.indexOf('radar-slices.js') < html.indexOf('src="app.js"'), 'script tag before app.js');
check(sw.includes("'radar-slices.js'"), 'SW precaches the module');
check(builder.includes('radar_slices'), 'single-file build embeds the module');
check(app.includes('appendCardConjugation(ans, node)'), 'flashcard back shows the table');
check((app.match(/appendExplainAnswer\(/g) || []).length >= 3,
  'explain button wired in drill and cloze');
check(app.includes('function conjugationTables(q)'), 'one conjugator feeds Grammar and cards');

console.log((fails ? 'FAIL' : 'PASS') + ' verify-radar-slices: ' + (n - fails) + '/' + n);
process.exit(fails ? 1 : 0);

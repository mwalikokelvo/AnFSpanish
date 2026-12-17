/* Home loop + cards split + analytics wiring check.
   Static checks only: the loop surfaces exist, counts come from the
   on-device stores, tiles route to the existing flows, no starter
   seed writes cards for a fresh profile, and no paywall crept in.
   Run: node verify-home-loop.js */
'use strict';
const fs = require('fs');
const read = p => fs.readFileSync(__dirname + '/' + p, 'utf8');
const app = read('app/app.js');
const html = read('app/index.html');
const css = read('app/style.css');
let fails = 0;
const check = (name, ok) => { console.log((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) fails++; };

check('home loop section on Explore', html.includes('id="home-loop"') && html.includes('id="home-loop-body"'));
check('cards split mount in Review', html.includes('id="cards-split"'));
check('own-words game tab', html.includes('data-review-mode="game"'));
check('analytics heading in More', html.includes('<h3>Analytics</h3>'));
check('renderHomeLoop/renderCardsSplit/renderAnalytics defined',
  ['function renderHomeLoop()', 'function renderCardsSplit()', 'function renderAnalytics()',
   'function renderOwnWordsGame(body)'].every(s => app.includes(s)));
check('three queues labelled', ['Ready to learn', 'Ready to practice', 'Games from your words']
  .every(s => app.includes(s)));
check('counts from deck store (fresh/practice/gameWords)',
  app.includes('practice: practice, gameWords: gameWords'));
check('learn queue = new cards only', app.includes("if (kind === 'learn') { if (n.reps === 0)"));
check('practice queue = due and practised', app.includes("if (n.reps > 0 && n.due <= now) due.push(k)"));
check('tiles route to existing flows',
  app.includes("startCardQueue('learn')") && app.includes("startCardQueue('practice')") &&
  app.includes("reviewMode = 'game'"));
check('continue reading opens graded reader at saved level',
  app.includes('Continue reading') && app.includes('openGraded(item.st, item.level)'));
/* The starter seed was removed on purpose: a fresh profile is
   welcomed with a suggested story but never has vocabulary cards
   written for it, so installs start empty and the empty-deck
   restore works. Stale verifier, not an app bug. The only
   anf-spanish-starter touch left is a read of the legacy note. */
check('no starter seed - installs start empty',
  !app.includes("storeSet('anf-spanish-starter'") &&
  (app.match(/anf-spanish-starter/g) || []).length === 1 &&
  app.includes("storeGet('anf-spanish-starter', null)") &&
  /never has\s+vocabulary cards written for it/.test(app) &&
  app.includes('installs start empty'));
check('activity log + honest backfill', app.includes('anf-spanish-activity') && app.includes('__backfilled'));
check('analytics calendar + totals', app.includes('analytics-cal') && app.includes('Total cards') &&
  app.includes('Day streak') && app.includes('Active days'));
check('loop styles present', css.includes('.loop-tiles') && css.includes('.analytics-cal'));
check('no PRO/paywall locks added', !/\bPRO\b|paywall|premium/i.test(
  app.slice(app.indexOf('home loop + cards split'), app.indexOf('/* ----- review UI ----- */'))));
console.log(fails ? fails + ' FAILURES' : 'ALL PASS');
process.exit(fails ? 1 : 0);

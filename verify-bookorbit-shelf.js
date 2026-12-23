/* Imported-books shelf — functional verifier.
   Usage: node verify-bookorbit-shelf.js .
   Synthetic data only. Runs the real core (app/free-reading.js):
   Reading / Finished / Set aside reuse the free-reading shelf
   vocabulary (set aside = stored 'abandoned', no new schema),
   marking a book logs no minutes and sets no quota, finished and
   set-aside books are demoted (never removed) in Next to Read
   ordering, and the shelf survives normalize/merge. Static pins:
   imported cards carry the chips, the estimate list sorts by
   shelf, deleting a book clears its shelf entry.
   Device UNVERIFIED. */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || '.');
const F = require(path.join(root, 'app/free-reading.js'));
let fails = 0, total = 0;
function ok(c, m) { total++; if (!c) { fails++; console.error('FAIL:', m); } }
const T = new Date(2026, 11, 23, 12, 0, 0).getTime();

/* Vocabulary: exactly the free-reading statuses, kinder label. */
ok(F.SHELF.map(s => s.status).join(',') === 'reading,finished,abandoned',
  'shelf reuses free-reading statuses, no new schema');
ok(F.SHELF.map(s => s.label).join(',') === 'Reading,Finished,Set aside',
  'shelf labels Reading/Finished/Set aside');
ok(F.shelfLabel('abandoned') === 'Set aside' && F.shelfLabel('quota') === '',
  'set aside is the abandoned label; unknown status has none');

/* Marking by hand: only the shelf moves. */
let s = F.empty();
F.log(s, 12, 'stopped', T, { itemId: 'book-a', kind: 'imported', title: 'Libro A' }, true);
const logBefore = JSON.stringify({ sessions: s.sessions, monthly: s.monthly });
const sumBefore = F.summarize(s, T);
ok(F.shelfStatus(s, 'book-a') === 'reading', 'a stopped sitting already shelves as reading');
ok(F.setShelf(s, 'book-a', 'finished', T + 1) === true &&
   F.shelfStatus(s, 'book-a') === 'finished', 'mark finished by hand');
ok(F.setShelf(s, 'book-b', 'abandoned', T + 2) === true &&
   F.shelfStatus(s, 'book-b') === 'abandoned', 'set a book aside by hand');
ok(JSON.stringify({ sessions: s.sessions, monthly: s.monthly }) === logBefore,
  'shelf marks log no minutes and rewrite no history');
const sumAfter = F.summarize(s, T);
ok(sumAfter.totalMinutes === sumBefore.totalMinutes &&
   sumAfter.totalSessions === sumBefore.totalSessions,
  'no quota: totals unchanged by shelf marks');
ok(sumAfter.finished === 1 && sumAfter.abandoned === 1 && sumAfter.reading === 0,
  'summary counts the shelf descriptively');

/* Refusals and undo. */
ok(F.setShelf(s, 'book-a', 'want-to-read', T) === false &&
   F.shelfStatus(s, 'book-a') === 'finished', 'outside vocabulary refused, shelf kept');
ok(F.setShelf(s, '', 'reading', T) === false, 'empty id refused');
ok(F.setShelf(s, '__proto__', 'reading', T) === false &&
   F.shelfStatus(s, 'book-b') === 'abandoned', 'prototype id refused, shelf intact');
ok(F.setShelf(s, 'book-a', null, T) === true && F.shelfStatus(s, 'book-a') === null,
  'tap again takes it off the shelf');
ok(F.shelfStatus(s, 'never-seen') === null && F.shelfStatus(null, 'x') === null,
  'unset reads as unset, never invented');
ok(F.setShelf({}, 'book-a', 'reading', T) === false &&
   F.setShelf(null, 'book-a', null, T) === false,
  'damaged state refused, never a crash');

/* Demotion in Next to Read: below, never gone, order kept. */
ok(F.shelfDemoted('finished') && F.shelfDemoted('abandoned') &&
   !F.shelfDemoted('reading') && !F.shelfDemoted(null),
  'finished/set-aside demote; reading/unset do not');
const metas = [{ id: 'done-1' }, { id: 'reading-1' }, { id: 'aside-1' },
  { id: 'fresh-1' }, { id: 'done-2' }];
const shelf = { 'done-1': { status: 'finished' }, 'reading-1': { status: 'reading' },
  'aside-1': { status: 'abandoned' }, 'done-2': { status: 'finished' } };
const ordered = F.sortByShelf(metas, shelf).map(m => m.id).join(',');
ok(ordered === 'reading-1,fresh-1,done-1,aside-1,done-2',
  'demoted below reading/unset, stable, none removed: ' + ordered);
ok(F.sortByShelf(metas, null).length === metas.length &&
   F.sortByShelf(null, shelf).length === 0, 'missing shelf/list is safe');
ok(metas[0].id === 'done-1', 'input order not mutated');

/* Persistence: normalize round-trip and backup merge keep the shelf. */
const round = F.normalize(JSON.parse(JSON.stringify(s)));
ok(F.shelfStatus(round, 'book-b') === 'abandoned', 'shelf survives normalize');
let other = F.empty();
F.setShelf(other, 'book-b', 'reading', T + 100);
ok(F.shelfStatus(F.merge(s, other), 'book-b') === 'reading',
  'backup merge keeps the later shelf mark');

/* Static pins: UI wiring, no quota language on the shelf. */
const app = fs.readFileSync(path.join(root, 'app/app.js'), 'utf8');
ok(app.includes("data-shelf-status") && app.includes('fr().SHELF.forEach'),
  'imported cards render the shelf chips from the core vocabulary');
ok(app.includes('fr().sortByShelf(metas, freeShelf)'),
  'Next to Read estimate demotes finished/set-aside imported books');
ok(app.includes('fr().setShelf(frLoad(), meta.id, null'),
  'deleting an imported book clears its shelf entry');
const shelfBlock = app.slice(app.indexOf('imported-shelf'),
  app.indexOf('imported-shelf') + 2600);
ok(!/streak|target|goal|quota|points/i.test(shelfBlock),
  'shelf copy carries no quota/streak/target language');
const core = fs.readFileSync(path.join(root, 'app/free-reading.js'), 'utf8');
const setShelfSrc = core.slice(core.indexOf('function setShelf'),
  core.indexOf('function shelfDemoted'));
ok(!/sessions|monthly|minutes/.test(setShelfSrc),
  'setShelf touches no log, minutes or totals');

console.log((fails ? 'FAIL' : 'PASS') + ' verify-bookorbit-shelf: ' +
  (total - fails) + '/' + total);
process.exit(fails ? 1 : 0);

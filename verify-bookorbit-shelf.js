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

/* A confirmed imported deletion must not resurrect its timer's shelf.
   Existing reading history and an unrelated timer are untouched. */
const gone = F.empty();
F.log(gone, 8, 'stopped', T, {itemId:'book-a', kind:'imported', title:'Libro A'}, true);
F.start(gone, {itemId:'book-a', kind:'imported', title:'Libro A'}, 10, T+1);
ok(F.removeImportedShelf(gone, 'book-a') && !gone.active &&
   !F.shelfStatus(gone,'book-a'), 'matching deleted-book timer discarded with shelf');
ok(F.log(gone, 5, 'finished', T+2) === null && !F.shelfStatus(gone,'book-a') &&
   F.summarize(gone,T+2).totalMinutes === 8, 'cannot resurrect shelf or alter logged history');
F.start(gone, {itemId:'book-b', kind:'imported', title:'Libro B'}, 10, T+3);
ok(!F.removeImportedShelf(gone,'book-a') && gone.active.itemId === 'book-b',
   'unrelated timer stays');
F.start(gone, {itemId:'book-a', kind:'manual', title:'Libro A'}, 10, T+4);
ok(!F.removeImportedShelf(gone,'book-a') && gone.active.kind === 'manual',
   'manual timer is not mistaken for an imported one');

/* Static pins: UI wiring, no quota language on the shelf. */
const app = fs.readFileSync(path.join(root, 'app/app.js'), 'utf8');
ok(app.includes("data-shelf-status") && app.includes('fr().SHELF.forEach'),
  'imported cards render the shelf chips from the core vocabulary');
ok(app.includes('fr().sortByShelf(metas, freeShelf)'),
  'Next to Read estimate demotes finished/set-aside imported books');
ok(app.includes('fr().removeImportedShelf(state, meta.id)'),
  'deleting an imported book clears its shelf entry');
const chipHandler = app.slice(app.indexOf("chip.addEventListener('click', function () {\n          if (!chip.isConnected)"), app.indexOf('shelfRow.appendChild(chip)'));
ok(chipHandler.indexOf('!safe.shouldPersist()') >= 0 &&
   chipHandler.indexOf('!safe.shouldPersist()') < chipHandler.indexOf('frLoad()') &&
   chipHandler.indexOf('frLoad()') < chipHandler.indexOf('frSave()'),
   'private shelf tap refused before touching cached state or store');
/* Execute the exact shelf listener with synthetic state and a toggled
   privacy setting. No real browser account, storage or book is used. */
const listenerSrc = chipHandler.slice(chipHandler.indexOf('function () {'),
  chipHandler.lastIndexOf('});') + 1);
const synthetic = F.empty(), shelfNote = {textContent: ''}, chip = {isConnected:true};
let privateMode = true, loads = 0, saves = 0, paints = 0;
const click = Function('chip','window','shelfNote','frLoad','fr','frSave','paintShelf','meta','s',
  'return ('+listenerSrc+');')(chip,
  {AnFSpanishSafe:{shouldPersist:()=>!privateMode}}, shelfNote,
  ()=>{loads++;return synthetic;}, ()=>F, ()=>{saves++;}, ()=>{paints++;},
  {id:'book-a'},{status:'finished'});
click();
ok(loads === 0 && saves === 0 && paints === 0 && !F.shelfStatus(synthetic,'book-a') &&
   /Private session/.test(shelfNote.textContent), 'private click never accesses or mutates shared state');
privateMode = false; click();
ok(loads === 1 && saves === 1 && paints === 1 && F.shelfStatus(synthetic,'book-a') === 'finished',
   'normal click after private changes only the intended shelf');
privateMode = true; click(); privateMode = false;
ok(loads === 1 && saves === 1 && F.shelfStatus(synthetic,'book-a') === 'finished',
   'already-rendered chip refuses new Private mode; no delayed mutation');
chip.isConnected = false; click();
ok(loads === 1 && saves === 1, 'detached chip cannot resurrect a deleted book');
ok(app.includes('if (!input.isConnected || state.active !== a) return;'),
   'stale timer form cannot log an old or replacement timer');
const shelfBlock = app.slice(app.indexOf('imported-shelf'),
  app.indexOf('imported-shelf') + 2600);
ok(!/streak|target|goal|quota|points/i.test(shelfBlock),
  'shelf copy carries no quota/streak/target language');
const core = fs.readFileSync(path.join(root, 'app/free-reading.js'), 'utf8');
const setShelfSrc = core.slice(core.indexOf('function setShelf'),
  core.indexOf('function removeImportedShelf'));
ok(!/sessions|monthly|minutes/.test(setShelfSrc),
  'setShelf touches no log, minutes or totals');

console.log((fails ? 'FAIL' : 'PASS') + ' verify-bookorbit-shelf: ' +
  (total - fails) + '/' + total);
process.exit(fails ? 1 : 0);

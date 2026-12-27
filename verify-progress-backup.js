/* Full progress export/import — functional verifier.
   Usage: node verify-progress-backup.js .
   Runs the real core (app/progress-backup.js) against in-memory
   storage: round-trip, corruption, size, wrong app/version, partial
   files, merge vs replace, rollback, prototype pollution, and the
   two exclusions that matter most (cloud API keys, imported book
   text). Static pins keep the UI, service worker and single-file
   build wired. Device behaviour stays UNVERIFIED until used there. */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || '.');
const P = require(path.join(root, 'app/progress-backup.js'));
let fails = 0, total = 0;
function ok(cond, msg) { total++; if (!cond) { fails++; console.error('FAIL:', msg); } }
function throws(fn, re, msg) {
  try { fn(); ok(false, msg + ' (did not throw)'); }
  catch (e) { ok(re.test(e.message), msg + ' — got: ' + e.message); }
}
function storage(seed) {
  const m = Object.assign({}, seed || {});
  return { m, getItem: k => (k in m ? m[k] : null),
    setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; } };
}
const J = JSON.stringify;

/* A realistic profile, plus the things that must never travel. */
const src = storage({
  'anf-spanish-voice': 'mx',
  'anf-spanish-theme': J('dark'),
  'anf-spanish-reader-size': J(22),
  'anf-spanish-points': J({ total: 340, today: 20, date: '2026-12-17' }),
  'anf-spanish-fsrs': J({ hola: { lemma: 'hola', en: 'hello', reps: 3 },
    constructor: { lemma: 'constructor', en: 'builder', reps: 1 } }),
  'anf-spanish-lessons': J({ 'l1-1': true, 'l1-2': true }),
  'anf-spanish-graded': J({ 'cuaderno-1': { level: 'A2', at: 123 } }),
  'anf-spanish-streaks': J({ lastVisit: '2026-12-17', attend: 5, lastRetrieval: '', retrieval: 2 }),
  'anf-spanish-frames-daily': J({ '2026-12-17': 4 }),
  'anf-spanish-selftalk': J([{ date: '2026-12-16', text: 'Acabo de llegar.' }]),
  'anf-spanish-user-dict': J([{ es: 'órale', en: 'right on' }]),
  'anf-spanish-companion-v1': J({ goal: 50 }),
  'anf-spanish-exposure-v1': J({ seen: { hola: 9 } }),
  'anf-spanish-explain': J({ provider: 'x', keys: { x: 'SECRET-KEY-VALUE' } }),
  'anf-spanish-books': J({ text: 'COPYRIGHTED IMPORTED BOOK TEXT' }),
  'unrelated': 'keep out'
});
const made = P.exportProgress(src, Date.UTC(2026, 11, 17));
const text = J(made.file);
ok(made.file.format === 'anf-spanish-progress' && made.file.app === 'anf-spanish' &&
   made.file.schemaVersion === 1 && /^2026-12-17/.test(made.file.exportedAt), 'versioned envelope');
ok(!text.includes('SECRET-KEY-VALUE') && !('anf-spanish-explain' in made.file.stores), 'API keys never exported');
ok(!text.includes('COPYRIGHTED') && !text.includes('keep out'), 'book text and unknown keys never exported');
ok(Object.keys(made.file.stores).length === 13 && made.skipped.length === 0, 'all 13 present stores exported');

/* Round-trip into an empty profile is exact (raw voice included). */
const dst = storage();
P.applyProgress(dst, P.parseProgress(text), 'replace');
Object.keys(made.file.stores).forEach(k => {
  const want = k === 'anf-spanish-voice' ? 'mx' : J(made.file.stores[k]);
  ok(dst.m[k] === want, 'round-trip exact: ' + k);
});
ok(JSON.parse(dst.m['anf-spanish-fsrs']).constructor.en === 'builder',
  '"constructor" survives as a real Spanish card key');
ok({}.polluted === undefined, 'no prototype pollution from a normal file');
const s = P.summary(P.parseProgress(text));
ok(s.sections === 13 && s.lines.some(l => /2 vocabulary cards/.test(l)) &&
   s.lines.some(l => /340 points/.test(l)), 'summary counts for the preview');

/* Refusals: nothing is applied by any of these (parse throws first). */
throws(() => P.parseProgress(text.replace('340', '9999')), /checksum/, 'tampered file refused');
throws(() => P.parseProgress(text.slice(0, 40)), /unreadable JSON/, 'truncated file refused');
throws(() => P.parseProgress('x'.repeat(P.LIMIT + 1)), /10 MiB/, 'oversized refused');
throws(() => P.parseProgress(J({ format: 'anf-books-progress', app: 'anf-books', schemaVersion: 1, stores: {} })),
  /not an AnF Spanish/, 'wrong app refused');
const newer = JSON.parse(text); newer.schemaVersion = 2;
throws(() => P.parseProgress(J(newer)), /newer version/, 'newer schema refused clearly');
const extra = JSON.parse(text); extra.surprise = 1;
throws(() => P.parseProgress(J(extra)), /does not know/, 'unknown top-level field refused');
const sneak = JSON.parse(text); sneak.stores['anf-spanish-explain'] = { keys: { x: 'k' } };
throws(() => P.parseProgress(J(sneak)), /not progress/, 'file cannot write the API-key store');
const badType = JSON.parse(text); badType.stores['anf-spanish-selftalk'] = { nope: 1 };
throws(() => P.parseProgress(J(badType)), /should be a list/, 'wrong store type refused');
const badVoice = JSON.parse(text); badVoice.stores['anf-spanish-voice'] = 'xx';
throws(() => P.parseProgress(J(badVoice)), /voice/, 'out-of-bounds setting refused');
throws(() => P.parseProgress(text.replace('"hola"', '"__proto__"')), /not allowed|checksum/,
  '__proto__ key refused');
ok({}.polluted === undefined && Object.prototype.reps === undefined, 'prototype still clean');

/* Partial file (older backup with fewer sections) is fine. */
const partialSrc = storage({ 'anf-spanish-points': J({ total: 7 }) });
const partial = P.parseProgress(J(P.exportProgress(partialSrc).file));
ok(Object.keys(partial.stores).length === 1, 'partial backup parses');

/* Merge: keeps local-only, file wins shared leaves, lists dedup. */
const local = storage({
  'anf-spanish-points': J({ total: 10, today: 1, date: '2026-12-01' }),
  'anf-spanish-lessons': J({ 'l9-1': true }),
  'anf-spanish-selftalk': J([{ date: '2026-12-16', text: 'Acabo de llegar.' },
    { date: '2026-12-10', text: 'Voy a estudiar.' }]),
  'anf-spanish-explain': J({ keys: { x: 'LOCAL-KEY' } })
});
P.applyProgress(local, P.parseProgress(text), 'merge');
const masteryKey = 'anf-spanish-explain-mastery-v1';
const localMastery = storage({[masteryKey]: J({mastered:{pasado:10}, selfChecked:{pasado:11}, saved:['pasado-do', 'ser-estar-read']})});
const importedMastery = storage({[masteryKey]: J({mastered:{gustar:20}, selfChecked:{gustar:21}, saved:[]})});
P.applyProgress(localMastery, P.parseProgress(J(P.exportProgress(importedMastery).file)), 'merge');
ok(JSON.parse(localMastery.m[masteryKey]).saved.join(',') === 'pasado-do,ser-estar-read', 'empty imported saved list preserves local');
importedMastery.m[masteryKey] = J({mastered:{gustar:20}, selfChecked:{gustar:21}, saved:['ser-estar-read','ghost','gustar-listen']});
P.applyProgress(localMastery, P.parseProgress(J(P.exportProgress(importedMastery).file)), 'merge');
ok(JSON.parse(localMastery.m[masteryKey]).saved.join(',') === 'pasado-do,ser-estar-read,gustar-listen', 'saved resources union in local order and filters unknown IDs');
ok(JSON.parse(localMastery.m[masteryKey]).mastered.pasado === 10, 'existing practice identity preserved');
ok(JSON.parse(localMastery.m[masteryKey]).selfChecked.pasado === 11 && JSON.parse(localMastery.m[masteryKey]).selfChecked.gustar === 21, 'explicit self-check metadata union preserved');
ok(JSON.parse(local.m['anf-spanish-lessons'])['l9-1'] === true &&
   JSON.parse(local.m['anf-spanish-lessons'])['l1-1'] === true, 'merge keeps both sides');
ok(JSON.parse(local.m['anf-spanish-points']).total === 340, 'merge: file wins shared leaf');
ok(JSON.parse(local.m['anf-spanish-selftalk']).length === 2, 'merge dedups list entries');
ok(local.m['anf-spanish-explain'].includes('LOCAL-KEY'), 'merge never touches API keys');

/* Replace: absent allowlisted stores cleared, keys/books untouched. */
const rep = storage({ 'anf-spanish-lessons': J({ old: true }),
  'anf-spanish-explain': J({ keys: { x: 'LOCAL-KEY' } }) });
P.applyProgress(rep, partial, 'replace');
ok(!('anf-spanish-lessons' in rep.m) && JSON.parse(rep.m['anf-spanish-points']).total === 7,
  'replace matches the file exactly');
ok(rep.m['anf-spanish-explain'].includes('LOCAL-KEY'), 'replace never touches API keys');

/* Rollback: a storage that fails mid-write gets its old profile back. */
const flaky = storage({ 'anf-spanish-points': J({ total: 1 }), 'anf-spanish-lessons': J({ a: 1 }) });
const realSet = flaky.setItem; let writes = 0;
flaky.setItem = (k, v) => { if (++writes === 3) throw new Error('quota'); realSet(k, v); };
throws(() => P.applyProgress(flaky, P.parseProgress(text), 'replace'), /put back/, 'failed import reports rollback');
ok(JSON.parse(flaky.m['anf-spanish-points']).total === 1 &&
   JSON.parse(flaky.m['anf-spanish-lessons']).a === 1 && !('anf-spanish-fsrs' in flaky.m),
  'rollback restores the previous profile exactly');

/* Damaged current store: skipped on export, file wins on merge. */
const damaged = storage({ 'anf-spanish-points': '{broken', 'anf-spanish-lessons': J({ a: 1 }) });
const dm = P.exportProgress(damaged);
ok(dm.skipped.join() === 'anf-spanish-points' && 'anf-spanish-lessons' in dm.file.stores,
  'one damaged store never blocks export');
P.applyProgress(damaged, partial, 'merge');
ok(JSON.parse(damaged.m['anf-spanish-points']).total === 7, 'merge repairs a damaged store from the file');
throws(() => P.applyProgress(storage(), partial, 'sideways'), /merge or replace/, 'unknown mode refused');

/* Static wiring pins. */
const html = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8');
const single = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
const js = fs.readFileSync(path.join(root, 'app/progress-backup.js'), 'utf8');
['progress-export', 'progress-import', 'progress-file', 'progress-preview',
 'progress-merge', 'progress-replace', 'progress-cancel', 'progress-backup-status']
  .forEach(id => ok(html.includes('id="' + id + '"'), 'UI has #' + id));
ok(html.includes('<script src="progress-backup.js"></script>'), 'script wired');
ok(/never included|never touched/.test(html) && /imported book/.test(html),
  'UI states the exclusions plainly');
ok(sw.includes("'progress-backup.js'"), 'service worker precaches it');
ok(single.includes('progress-backup.js'), 'single-file build embeds it');
ok(!/innerHTML/.test(js), 'file content is never rendered as HTML');
ok(!/eval\(|new Function/.test(js), 'no code execution from a backup file');

console.log((fails ? fails + ' FAILURES' : 'all pass') + ' — ' + total + ' checks');
process.exit(fails ? 1 : 0);

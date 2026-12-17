/* Free Reading — functional verifier. Usage: node verify-free-reading.js .
   Runs the real core (app/free-reading.js): schema, cap, backwards
   clock, killed-tab recovery offer, manual entry, abandon-loses-
   nothing, pruning, damaged data. Static pins: the module reaches no
   exposure/points/streak/badge/progress key, the UI calls no activity
   or reward function and never sums the two lines, analytics copy has
   no quota language, backup allowlist, four-place offline tax.
   Verifier-enforced, CI-enforced. Device UNVERIFIED. */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || '.');
const F = require(path.join(root, 'app/free-reading.js'));
const P = require(path.join(root, 'app/progress-backup.js'));
let fails = 0, total = 0;
function ok(c, m) { total++; if (!c) { fails++; console.error('FAIL:', m); } }
const T = new Date(2026, 11, 17, 12, 0, 0).getTime(); /* a Thursday */
const MIN = 60000;

/* Schema + start + running/time-up */
let s = F.empty();
ok(s.v === 1 && F.SCHEMA === 1 && s.active === null && !s.sessions.length, 'schema v1 empty');
const a = F.start(s, { itemId: 'graded-cuaderno-1-A1', kind: 'novel', title: 'Capítulo 1',
  meta: { level: 'A1', evil: { deep: 1 } } }, 10, T);
ok(a.plannedMin === 10 && a.meta.level === 'A1' && !('evil' in a.meta), 'start; meta shallow strings only');
ok(s.shelf['graded-cuaderno-1-A1'].status === 'reading', 'shelf reading');
ok(F.assess(s, T + 4 * MIN).status === 'running', 'running before planned');
const up = F.assess(s, T + 40 * MIN);
ok(up.status === 'time-up' && up.elapsedMin === 40 && up.plannedMin === 10 && up.cappedMin === 40,
  'killed-tab offer: 40 elapsed for 10 planned, both offerable');
ok(s.sessions.length === 0, 'assess logs nothing — offered, not assumed');
ok(F.assess(s, T + 500 * MIN).cappedMin === 120, 'elapsed offer capped at 120');

/* Backwards clock discards, never negative */
ok(F.assess(s, T - MIN).status === 'backwards' && s.active === null && !s.sessions.length,
  'backwards clock discards timer, logs nothing');

/* Log: cap, refusals, shelf, active cleared */
F.start(s, { itemId: 'graded-series-valdeluz-1', kind: 'series', title: 'La llegada' }, 15, T);
ok(F.log(s, 0, 'stopped', T) === null && s.active, 'zero minutes refused, timer kept');
ok(F.log(s, 10, 'graded', T) === null, 'unknown outcome refused');
const sess = F.log(s, 999, 'stopped', T + 15 * MIN);
ok(sess.minutes === 120 && sess.day === '2026-12-17' && sess.manual === false && s.active === null,
  'session capped 120, local day, timer cleared');

/* Abandon loses nothing: only shelf status changes in this store */
F.start(s, { itemId: 'book-xyz', kind: 'imported', title: 'Mi libro' }, 5, T);
const before = JSON.stringify(s.sessions);
F.log(s, 5, 'abandoned', T + 5 * MIN);
ok(s.shelf['book-xyz'].status === 'abandoned' && JSON.stringify(s.sessions.slice(0, 1)) === before,
  'abandon: status only, history intact');

/* Manual entry: slug, off-app, does not disturb a running timer */
const m = F.manualItem('  El niño — ¡Viaje!  ');
ok(m.itemId === 'manual:el-nino-viaje' && m.kind === 'manual', 'manual slug id');
ok(F.manualItem('   ') === null, 'blank manual refused');
F.start(s, { itemId: 'graded-x-A2', kind: 'graded', title: 'X' }, 10, T);
const ms = F.log(s, 25, 'finished', T, m, true);
ok(ms.manual === true && s.active && s.active.itemId === 'graded-x-A2',
  'manual log leaves the running timer alone');
F.discard(s);

/* Summary: descriptive, Monday week, no target fields */
const sum = F.summarize(s, T);
ok(sum.weekMinutes === 150 && sum.totalMinutes === 150 && sum.totalSessions === 3 &&
   sum.finished === 1 && sum.abandoned === 1, 'summary minutes/sittings/outcomes');
ok(!('streak' in sum) && !('goal' in sum) && !('pct' in sum) && !('target' in sum),
  'summary has no streak/goal/percent');
const old = F.empty();
F.log(old, 30, 'stopped', T - 10 * 86400000, F.manualItem('Viejo'), true);
ok(F.summarize(old, T).weekMinutes === 0 && F.summarize(old, T).totalMinutes === 30,
  'last week not in this week');

/* Pruning folds oldest into monthly, totals stay true */
const big = F.empty();
for (let i = 0; i < 1005; i++) F.log(big, 10, 'stopped', T - (1005 - i) * 3600000, F.manualItem('B'), true);
ok(big.sessions.length === 1000 && F.summarize(big, T).totalMinutes === 10050 &&
   F.summarize(big, T).totalSessions === 1005, 'prune to 1000 + monthly, totals true');

/* Damaged / foreign / hostile data */
ok(F.normalize(null).sessions.length === 0 && F.normalize({ v: 2 }).sessions.length === 0,
  'foreign schema -> empty');
const hostile = F.normalize(JSON.parse('{"v":1,"active":{"itemId":"x","title":"X","startedAt":"soon"},' +
  '"sessions":[{"itemId":"x","title":"X","day":"2026-12-17","minutes":9999,"outcome":"stopped"},' +
  '{"itemId":"y","title":"Y","day":"nope","minutes":5,"outcome":"stopped"}],' +
  '"shelf":{"__proto__":{"status":"reading"},"x":{"status":"cursed"}}}'));
ok(hostile.active === null && hostile.sessions.length === 1 && hostile.sessions[0].minutes === 120 &&
   !hostile.shelf.x && {}.polluted === undefined, 'hostile data cleaned, cap re-applied');
ok(F.start(F.empty(), { itemId: 'x', kind: 'k', title: 't'.repeat(500) }, 10, T).title.length === 120,
  'title capped');

/* Storage round-trip touches only its own key */
const store = { m: {}, getItem(k) { return k in this.m ? this.m[k] : null; },
  setItem(k, v) { this.m[k] = String(v); } };
F.save(store, s);
ok(Object.keys(store.m).length === 1 && F.KEY in store.m, 'writes only its own store');
ok(F.load(store).sessions.length === 3, 'round-trip');

/* Backup: allowlisted, travels; book text still never does */
ok(P.STORES[F.KEY] === 'object', '#88 backup allowlist includes the log');
const src = { m: { [F.KEY]: JSON.stringify(s), 'anf-spanish-books': '{"t":"BOOK TEXT"}' },
  getItem(k) { return k in this.m ? this.m[k] : null; }, setItem() {}, removeItem() {} };
const made = P.exportProgress(src, T);
ok(made.file.stores[F.KEY] && !JSON.stringify(made.file).includes('BOOK TEXT'),
  'log exports, imported book text does not');

/* Backup merge keeps what is here: session union, not file-wins list */
const cur = F.empty();
F.log(cur, 10, 'stopped', T, F.manualItem('Aqui'), true);
F.start(cur, { itemId: 'x', kind: 'graded', title: 'X' }, 10, T);
cur.monthly = { '2026-11': { minutes: 100, sessions: 10 } };
const inc = F.empty();
inc.sessions.push(JSON.parse(JSON.stringify(cur.sessions[0]))); /* shared sitting */
F.log(inc, 20, 'finished', T + 3600000, F.manualItem('Alla'), true);
F.start(inc, { itemId: 'y', kind: 'graded', title: 'Y' }, 10, T + 9999);
inc.shelf['manual:aqui'] = { status: 'finished', updatedAt: T + 5000 };
inc.monthly = { '2026-11': { minutes: 80, sessions: 12 }, '2026-10': { minutes: 30, sessions: 3 } };
const merged = F.merge(cur, inc);
ok(merged.sessions.length === 2 &&
   merged.sessions.map(x => x.title).join(',') === 'Aqui,Alla',
  'merge unions sessions by id — this device\'s sitting survives, shared one dedupes');
ok(merged.active.itemId === 'x' && merged.shelf['manual:aqui'].status === 'finished' &&
   merged.shelf.y.status === 'reading',
  'merge: timer here wins, later shelf updatedAt wins, new shelf kept');
ok(merged.monthly['2026-11'].minutes === 100 && merged.monthly['2026-11'].sessions === 12 &&
   merged.monthly['2026-10'].minutes === 30 &&
   F.summarize(merged, T).totalMinutes === 160, 'monthly per-month max, totals true');
ok(JSON.stringify(F.merge(merged, inc)) === JSON.stringify(merged) &&
   JSON.stringify(F.merge(merged, merged)) === JSON.stringify(merged),
  're-importing the same file is idempotent');
const clash = F.merge(cur, { v: 1, active: null, shelf: {}, monthly: {}, sessions: [
  Object.assign({}, cur.sessions[0], { minutes: 45, title: 'Otro' })] });
ok(clash.sessions.length === 2, 'same-id collision with different facts keeps both sittings');
/* End to end through the real backup import, not just the core */
const dev = { m: { [F.KEY]: JSON.stringify(cur) },
  getItem(k) { return k in this.m ? this.m[k] : null; },
  setItem(k, v) { this.m[k] = String(v); }, removeItem(k) { delete this.m[k]; } };
const fileOf = st => P.parseProgress(JSON.stringify(P.exportProgress(
  { getItem: k => k === F.KEY ? JSON.stringify(st) : null }, T).file));
P.applyProgress(dev, fileOf(inc), 'merge');
const after = F.normalize(JSON.parse(dev.m[F.KEY]));
ok(after.sessions.length === 2 && after.active.itemId === 'x',
  'applyProgress merge: local sessions not silently deleted');
P.applyProgress(dev, fileOf(inc), 'merge');
ok(JSON.stringify(F.normalize(JSON.parse(dev.m[F.KEY]))) === JSON.stringify(after),
  'applyProgress re-merge idempotent');

/* Normalize over the cap folds into monthly — a slice would lose totals */
const raw = { v: 1, active: null, shelf: {},
  monthly: { '2026-12': { minutes: 20, sessions: 2 } },
  sessions: Array.from({ length: 1005 }, (_, i) => ({ id: String(i).padStart(5, '0'),
    itemId: 'manual:b', kind: 'manual', title: 'B', day: '2026-12-01',
    minutes: 10, outcome: 'stopped', manual: true })) };
const folded = F.normalize(raw);
ok(folded.sessions.length === 1000 && folded.monthly['2026-12'].minutes === 70 &&
   F.summarize(folded, T).totalMinutes === 10070 &&
   F.summarize(folded, T).totalSessions === 1007,
  'normalize 1005 sessions: oldest fold in, existing monthly kept, totals true');

/* Exact blocker: 600 here + 600 in a backup folds the oldest 200;
   re-importing that same backup used to re-add them (12,000 ->
   14,000 -> 16,000 minutes, unbounded). Folded keys must make every
   re-import byte-identical, through the core and the real backup. */
const mkLog = (prefix, day, n) => ({ v: 1, active: null, shelf: {}, monthly: {},
  sessions: Array.from({ length: n }, (_, i) => ({ id: prefix + String(i).padStart(4, '0'),
    itemId: 'manual:b', kind: 'manual', title: 'B', day: day, minutes: 10,
    outcome: 'stopped', manual: true })) });
const backupA = mkLog('a', '2026-01-01', 600);
const firstImport = F.merge(mkLog('b', '2026-02-01', 600), backupA);
ok(F.summarize(firstImport, T).totalMinutes === 12000 &&
   F.summarize(firstImport, T).totalSessions === 1200 &&
   firstImport.sessions.length === 1000 && firstImport.folded.length === 200 &&
   firstImport.monthly['2026-01'].minutes === 2000 &&
   firstImport.monthly['2026-01'].sessions === 200,
  '600+600: 12,000 min, 1,000 listed, oldest 200 folded with keys');
const secondImport = F.merge(firstImport, backupA);
const thirdImport = F.merge(secondImport, backupA);
ok(JSON.stringify(secondImport) === JSON.stringify(firstImport) &&
   JSON.stringify(thirdImport) === JSON.stringify(firstImport) &&
   F.summarize(thirdImport, T).totalMinutes === 12000,
  're-importing the same backup is exact-idempotent: 12,000 stays 12,000');
const devBig = { m: { [F.KEY]: JSON.stringify(mkLog('b', '2026-02-01', 600)) },
  getItem(k) { return k in this.m ? this.m[k] : null; },
  setItem(k, val) { this.m[k] = String(val); }, removeItem(k) { delete this.m[k]; } };
P.applyProgress(devBig, fileOf(backupA), 'merge');
const bigOnce = devBig.m[F.KEY];
P.applyProgress(devBig, fileOf(backupA), 'merge');
P.applyProgress(devBig, fileOf(backupA), 'merge');
ok(JSON.stringify(F.normalize(JSON.parse(devBig.m[F.KEY]))) ===
     JSON.stringify(F.normalize(JSON.parse(bigOnce))) &&
   F.summarize(F.normalize(JSON.parse(devBig.m[F.KEY])), T).totalMinutes === 12000,
  'applyProgress 600+600: same file three times, still 12,000 minutes');
/* Normalize alone: a folded sitting still listed, and a duplicate
   copy, each count once; folded keys cap at the newest 5,000. */
const dupSess = { id: 'd1', itemId: 'manual:b', kind: 'manual', title: 'B',
  day: '2026-12-01', minutes: 10, outcome: 'stopped', manual: true };
const dupLog = F.normalize({ v: 1, active: null, shelf: {},
  monthly: { '2026-12': { minutes: 10, sessions: 1 } },
  folded: ['d0\n2026-12-01\nmanual:b\n10\nstopped', 7, '', 'x'.repeat(401)],
  sessions: [Object.assign({}, dupSess, { id: 'd0' }), dupSess,
    Object.assign({}, dupSess, { title: 'Drifted title' })] });
ok(dupLog.sessions.length === 1 && dupLog.folded.length === 1 &&
   F.summarize(dupLog, T).totalMinutes === 20,
  'normalize: folded-listed and duplicate sittings counted once, junk keys dropped');
const capLog = F.normalize({ v: 1,
  folded: Array.from({ length: 6000 }, (_, i) => 'k' + i) });
ok(F.MAX_FOLDED_KEYS === 5000 && capLog.folded.length === 5000 &&
   capLog.folded[0] === 'k1000' && capLog.folded[4999] === 'k5999',
  'folded keys capped at newest 5,000');

/* Week bounded both ends: Sunday counts, next Monday does not */
const fut = F.empty();
F.log(fut, 10, 'stopped', T, F.manualItem('Hoy'), true);
F.log(fut, 5, 'stopped', T + 3 * 86400000, F.manualItem('Domingo'), true);
F.log(fut, 30, 'stopped', T + 4 * 86400000, F.manualItem('Futuro'), true);
ok(F.summarize(fut, T).weekMinutes === 15 && F.summarize(fut, T).weekSessions === 2 &&
   F.summarize(fut, T).totalMinutes === 45,
  'future session (next Monday) excluded from this week, kept in total');

/* Static pins */
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const core = read('app/free-reading.js');
const app = read('app/app.js');
const ui = app.slice(app.indexOf('----- Free Reading'), app.indexOf('----- end Free Reading'));
ok(ui.length > 1000, 'UI block found');
['anf-spanish-exposure-v1', 'anf-spanish-points', 'anf-spanish-streaks',
 'anf-spanish-story-progress', 'anf-spanish-activity', 'fetch(', 'XMLHttpRequest']
  .forEach(k => ok(!core.includes(k), 'core never reaches ' + k));
['recordActivity(', 'pointsAdd', 'recordRetrieval(', 'saveStoryProgress(', 'storeSet(']
  .forEach(k => ok(!ui.includes(k), 'UI never calls ' + k));
ok((ui.match(/anf-spanish-exposure-v1/g) || []).length === 1 && ui.includes("storeGet('anf-spanish-exposure-v1'"),
  'exposure read once, read-only, for the labelled line');
ok(ui.includes('counted automatically') && ui.includes('Free reading you logged') &&
   ui.includes('never added together'), 'two labelled lines, overlap stated');
ok(!/weekMinutes\s*\+\s*num\(|num\(week\.\w+\)\s*\+\s*sum/.test(ui),
  'the two lines are never summed in code');
const analytics = ui.slice(ui.indexOf('function renderFreeReadingAnalytics'));
ok(!/streak|quota|badge|points|goal|keep it up|behind/i.test(analytics),
  'analytics copy: no quota/streak language');
ok(ui.includes('Abandon it — that is fine') && ui.includes('Nothing was logged') &&
   ui.includes('Discard timer'), 'abandon normal; recovery offered; discard always');
ok(ui.includes('openImportedBook') && ui.includes('openSeriesChapter') &&
   ui.includes('openGraded') && ui.includes('manualItem'), 'series/novel/graded/imported/manual all pickable');
ok(!/TPRS|Teaching Proficiency/i.test(core + ui), 'no method trademark in UI or core');

/* Four-place tax + the pre-existing CORE red */
ok(read('app/index.html').includes('<script src="free-reading.js"></script>'), 'index script tag');
const sw = read('app/sw.js');
ok(sw.includes("'free-reading.js'") && Number((sw.match(/anf-spanish-v(\d+)/) || [])[1]) >= 75, 'SW precache + cache at least v75 (monotonic, later bumps stay green)');
const coreList = app.slice(app.indexOf('GRADED_OFFLINE_CORE'), app.indexOf('];', app.indexOf('GRADED_OFFLINE_CORE')));
ok(coreList.includes("'free-reading.js'") && coreList.includes("'progress-backup.js'"),
  'offline CORE: free-reading + pre-existing progress-backup fix');
ok(read('build-single-file.py').includes('free-reading.js'), 'single-file inlining');
ok(read('docs/free-reading.md').includes('version 1') && core.includes('Canonical copy'),
  'schema doc + canonical-copy header');

console.log((fails ? fails + ' FAIL / ' : 'ALL PASS ') + total + ' checks');
process.exit(fails ? 1 : 0);

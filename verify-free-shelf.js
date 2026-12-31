/* Free Shelf — functional verifier. Usage: node verify-free-shelf.js .
   Runs the real core (app/free-shelf.js): catalogue shape and size,
   Spanish weighting, licence/cost truth enums, download-licence gate,
   banned-piracy domains, search/filter/sort, stale flag, honest link
   classification, in-app download with stub fetch, personal bookmark
   validation/import/export/local-only storage. Static pins: index
   section + menu + script, SW precache, offline core list, single-file
   inlining, honest UI labels. Device UNVERIFIED. */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || '.');
const F = require(path.join(root, 'app/free-shelf.js'));
let fails = 0, total = 0;
function ok(c, m) { total++; if (!c) { fails++; console.error('FAIL:', m); } }

/* Banned piracy / cracked-software / shadow-library domains and
   markers. The shipped catalogue must never link any of these. */
const BANNED = ['thepiratebay', 'piratebay', '1337x', 'z-lib', 'zlibrary',
  'annas-archive', 'annasarchive', 'sci-hub', 'scihub', 'libgen',
  'fmhy', 'fitgirl', 'skidrow', 'oceanofgames', 'putlocker', 'flixtor',
  'soap2day', 'torrentgalaxy', 'rarbg', 'yts.', 'eztv', '123movies',
  'fmovies', 'hdtoday', 'vumoo', 'crack', 'keygen', 'warez', 'nyaa',
  'kickasstorrents', 'limetorrents', 'magnet:', 'torrent'];

const cat = F.CATALOGUE;
ok(cat.length >= 48, 'catalogue >= 48 entries, got ' + cat.length);
const spanish = cat.filter(e => e.category === 'spanish').length;
ok(spanish >= 24 && spanish / cat.length >= 0.3,
  'Spanish-weighted: ' + spanish + '/' + cat.length + ' spanish');
F.CATEGORIES.forEach(c =>
  ok(cat.some(e => e.category === c), 'category covered: ' + c));

const ids = new Set(), urls = new Set();
cat.forEach(e => {
  ok(!ids.has(e.id), 'unique id ' + e.id); ids.add(e.id);
  ok(!urls.has(e.url), 'unique url ' + e.url); urls.add(e.url);
  let u = null;
  try { u = new URL(e.url); } catch (_) { /* asserted below */ }
  ok(u && u.protocol === 'https:', 'https official url: ' + e.id);
  ok(F.CATEGORIES.includes(e.category), 'category enum: ' + e.id);
  ok(F.LICENCES.includes(e.licence), 'licence enum: ' + e.id);
  ok(F.COSTS.includes(e.cost), 'cost enum: ' + e.id);
  ok(typeof e.account === 'boolean', 'account bool: ' + e.id);
  ok(typeof e.downloadAllowed === 'boolean', 'download bool: ' + e.id);
  ok(e.blurb && e.blurb.length <= 140, 'one-line blurb: ' + e.id);
  ok(/^\d{4}-\d{2}-\d{2}$/.test(e.checked) &&
     !isNaN(Date.parse(e.checked)), 'checked date: ' + e.id);
  if (e.downloadAllowed) {
    ok(!!F.DOWNLOAD_LICENCES[e.licence],
      'download only where licence allows (PD/CC/open-source): ' + e.id);
  }
  if (e.downloadUrl) {
    ok(e.downloadAllowed && e.downloadUrl.startsWith('https://'),
      'direct file https + allowed: ' + e.id);
  }
  const hay = (e.url + ' ' + (e.downloadUrl || '') + ' ' + e.name)
    .toLowerCase();
  BANNED.forEach(b =>
    ok(!hay.includes(b), 'banned marker "' + b + '" absent: ' + e.id));
});
ok(cat.filter(e => e.downloadUrl).length >= 2,
  'at least 2 stable direct in-app downloads');
['rae-dle', 'cervantes', 'spanishdict', 'language-transfer',
 'fsi-spanish', 'dreaming-spanish', 'conjuguemos', 'gutenberg-es']
  .forEach(id => ok(ids.has(id), 'required Spanish source present: ' + id));

/* Search / filter / sort */
ok(F.filterCatalogue(cat, { query: 'rae' }).length >= 2, 'search rae');
ok(F.filterCatalogue(cat, { query: 'CONJUG' }).length >= 2,
  'search case-insensitive');
ok(F.filterCatalogue(cat, { category: 'spanish' })
  .every(e => e.category === 'spanish'), 'category filter');
ok(F.filterCatalogue(cat, { licence: 'PD' })
  .every(e => e.licence === 'PD'), 'licence filter');
ok(F.filterCatalogue(cat, { cost: 'ads' })
  .every(e => e.cost === 'ads'), 'cost filter');
ok(F.filterCatalogue(cat, { downloadOnly: true })
  .every(e => e.downloadAllowed), 'download-only filter');
ok(F.filterCatalogue(cat, { category: 'spanish', licence: 'CC' })
  .every(e => e.category === 'spanish' && e.licence === 'CC'),
  'combined filters');
ok(F.filterCatalogue(cat, { query: 'zzz-no-match' }).length === 0,
  'no-match search is empty, not everything');
const byName = F.filterCatalogue(cat, { sort: 'name' });
ok(byName[0].name.localeCompare(byName[byName.length - 1].name) <= 0,
  'sort by name');
ok(F.filterCatalogue(cat, { sort: 'category' }).length === cat.length,
  'sort by category keeps all');

/* Stale flag: >45 days */
const e0 = { checked: '2026-12-30' };
ok(!F.isStale(e0, new Date('2027-01-15T00:00:00Z')), 'fresh at 16d');
ok(!F.isStale(e0, new Date('2027-02-13T00:00:00Z')), 'not stale at 45d');
ok(F.isStale(e0, new Date('2027-02-15T00:00:00Z')), 'stale after 45d');
ok(F.isStale({ checked: 'garbage' }), 'unparseable checked = stale');

/* Honest link classification: opaque is unknown, never reachable */
ok(F.classifyProbe({ status: 200 }, null) === 'reachable', '200 reachable');
ok(F.classifyProbe({ status: 301 }, null) === 'reachable', '301 reachable');
ok(F.classifyProbe({ status: 404 }, null) === 'unreachable', '404 unreachable');
ok(F.classifyProbe(null, { type: 'opaque' }) === 'unknown',
  'opaque no-cors = unknown (CORS), never fake green');
ok(F.classifyProbe(null, null) === 'unreachable', 'both failed = unreachable');

async function asyncChecks() {
  const corsOk = () => Promise.resolve({ status: 200 });
  ok(await F.probeLink('https://example.org/', corsOk) === 'reachable',
    'probe cors 200');
  const cors404 = () => Promise.resolve({ status: 404 });
  ok(await F.probeLink('https://example.org/', cors404) === 'unreachable',
    'probe cors 404');
  let calls = 0;
  const corsBlocked = (url, opts) => {
    calls++;
    return opts.mode === 'cors'
      ? Promise.reject(new TypeError('CORS'))
      : Promise.resolve({ type: 'opaque', status: 0 });
  };
  ok(await F.probeLink('https://example.org/', corsBlocked) === 'unknown' &&
     calls === 2, 'probe CORS-blocked falls back to unknown');
  const dead = () => Promise.reject(new TypeError('network'));
  ok(await F.probeLink('https://example.org/', dead) === 'unreachable',
    'probe dead host unreachable');

  /* In-app download: licence gate + stub fetch + honest failure */
  const direct = cat.find(e => e.downloadUrl);
  let saved = null;
  const goodFetch = () => Promise.resolve({
    ok: true, status: 200,
    blob: () => Promise.resolve({ size: 1234 })
  });
  const r1 = await F.downloadInApp(direct, goodFetch,
    (blob, name) => { saved = { size: blob.size, name }; });
  ok(r1.ok && r1.bytes === 1234 && saved && saved.size === 1234 &&
     saved.name.length > 0, 'in-app download saves blob one click');
  const r2 = await F.downloadInApp(
    { licence: 'freemium', downloadUrl: 'https://example.org/x.zip' },
    goodFetch, () => {});
  ok(!r2.ok && r2.reason === 'licence',
    'download refused when licence does not allow it');
  const r3 = await F.downloadInApp(direct,
    () => Promise.reject(new TypeError('CORS')), () => {});
  ok(!r3.ok && r3.reason === 'network-or-cors',
    'blocked download fails honestly for external fallback');
  const r4 = await F.downloadInApp({ licence: 'PD', downloadUrl: '' },
    goodFetch, () => {});
  ok(!r4.ok && r4.reason === 'no-direct-file', 'no direct file, no fake');
}

/* Personal bookmarks: validation, dedupe, import/export, local only */
ok(F.cleanBookmark({ name: 'X', url: 'https://example.org/' }).url ===
   'https://example.org/', 'bookmark https ok');
ok(F.cleanBookmark({ name: 'X', url: 'javascript:alert(1)' }) === null,
  'bookmark javascript: refused');
ok(F.cleanBookmark({ name: 'X', url: 'data:text/html,hi' }) === null,
  'bookmark data: refused');
ok(F.cleanBookmark({ name: '', url: 'https://example.org/a' }).name ===
   'example.org', 'bookmark name defaults to host');
ok(F.parseBookmarks('not json') === null, 'import garbage refused');
ok(F.parseBookmarks('{"nope":1}') === null, 'import wrong shape refused');
const imported = F.parseBookmarks(JSON.stringify({ bookmarks: [
  { name: 'A', url: 'https://a.example/' },
  { name: 'A2', url: 'https://a.example/' },
  { name: 'bad', url: 'javascript:x' },
  { name: 'B', url: 'https://b.example/' }
] }));
ok(imported.length === 2, 'import dedupes and drops invalid');
const exported = F.exportBookmarks(imported);
ok(exported.includes('not vetted') &&
   F.parseBookmarks(exported).length === 2, 'export/import round-trip');
const store = { data: {},
  getItem(k) { return this.data[k] || null; },
  setItem(k, v) { this.data[k] = v; } };
ok(F.saveBookmarks(store, imported) &&
   F.loadBookmarks(store).length === 2 &&
   Object.keys(store.data)[0] === F.BOOKMARK_KEY,
  'bookmarks persist under one local key only');
ok(F.loadBookmarks(null).length === 0, 'no storage = empty, no crash');
ok(F.parseBookmarks(JSON.stringify(
  Array.from({ length: 600 }, (_, i) =>
    ({ name: 'n' + i, url: 'https://e' + i + '.example/' }))))
  .length === F.MAX_BOOKMARKS, 'import capped at MAX_BOOKMARKS');

/* Static wiring pins */
function read(p) { return fs.readFileSync(path.join(root, p), 'utf8'); }
const index = read('app/index.html');
ok(index.includes('id="view-freeshelf"'), 'index Free Shelf view');
ok(index.includes('id="free-shelf-root"'), 'index mount root');
ok(index.includes('data-goto="freeshelf"'), 'More menu reaches Free Shelf');
ok(index.includes('<script src="free-shelf.js"></script>'), 'index script');
const sw = read('app/sw.js');
ok(sw.includes("'free-shelf.js'"), 'SW precaches free-shelf.js');
ok(read('app/app.js').includes("'free-shelf.js'"),
  'offline core list includes free-shelf.js');
ok(read('build-single-file.py').includes('free-shelf.js'),
  'single-file build inlines free-shelf.js');
const src = read('app/free-shelf.js');
ok(src.includes('leaves app'), 'external links labelled leaves app');
ok(src.includes('not shipped, not vetted'),
  'bookmarks labelled not shipped, not vetted');
ok(src.includes('Unknown — the site blocks browser checks (CORS)'),
  'dead-link unknown-CORS copy is honest');
ok(src.includes('Stale — recheck due'), 'stale flag in UI');
ok(!/kelvin|mwaliko/i.test(src.replace(/mwalikokelvo/g, '')),
  'no personal name in shipped module');

asyncChecks().then(() => {
  console.log('verify-free-shelf: ' + (total - fails) + '/' + total +
    ' checks passed, catalogue ' + cat.length + ' entries');
  if (fails) process.exit(1);
}).catch(err => { console.error(err); process.exit(1); });

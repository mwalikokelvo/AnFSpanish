/* Per-story offline state wiring check.
   Static checks only: state is verified against Cache Storage (never a
   stored flag), the download caches exactly the reader core into the
   preserved offline cache and re-checks, native/single-file/uncheckable
   states are honest, and no paywall crept in. The live airplane-mode
   journey is proven in the browser harness, not here.
   Run: node verify-graded-offline.js */
'use strict';
const fs = require('fs');
const read = p => fs.readFileSync(__dirname + '/' + p, 'utf8');
const app = read('app/app.js');
const html = read('app/index.html');
const css = read('app/style.css');
const sw = read('app/sw.js');
let fails = 0;
const check = (name, ok) => { console.log((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) fails++; };

/* The offline engine only: later reader code legitimately stores
   progress and a pilot verdict, and must not be read as a downloaded
   flag. Everything checked below lives inside this slice. */
const slice = app.slice(app.indexOf('graded stories: honest offline state'),
                        app.indexOf('function gradedSaved()'));

check('offline engine defined', ['function gradedOfflineKind()', 'function gradedOfflineReady()',
  'function gradedMakeOffline()', 'function fillGradedOffline('].every(s => app.includes(s)));
check('ready = every core file actually in Cache Storage',
  slice.includes('caches.match(u, { ignoreSearch: true })') &&
  slice.includes('hits.every(function (h) { return !!h && h.ok; })'));
check('core includes shell + graded stories data',
  ["'index.html'", "'app.js'", "'style.css'", "'data/graded-stories.js'"]
    .every(s => slice.includes(s)));
check('no stored downloaded flag (localStorage) in offline slice',
  !slice.includes('localStorage') && !slice.includes('storeSet'));
check('download caches core into dedicated cache then re-checks',
  slice.includes("caches.open(GRADED_OFFLINE_CACHE)") &&
  slice.includes('cache.addAll(GRADED_OFFLINE_CORE)') &&
  slice.includes('}).then(gradedOfflineReady);'));
check('failed download says so, button retries',
  slice.includes('Download didn’t finish') && slice.includes('btn.disabled = false'));
check('honest native / single-file / uncheckable states',
  ['On this device ✓', 'In this file ✓', 'can’t be checked in this browser']
    .every(s => slice.includes(s)));
check('shared-file truth stated in library',
  app.includes('all graded stories travel in one small file, so they become ready together'));
check('per-card indicator in library',
  app.includes("fillGradedOffline(offSlot, st.title"));
check('reader indicator slot + fill + hidden for plain stories',
  html.includes('id="graded-offline"') &&
  app.includes('fillGradedOffline(offReader, st.title, null)') &&
  app.includes("$('graded-offline').hidden = true;"));
check('service worker preserves offline downloads across updates',
  sw.includes("key !== 'anf-spanish-offline'") && /anf-spanish-v\d+/.test(sw));
check('ready requires an active service worker, not just cached files',
  slice.includes('gradedSwActive()') && slice.includes('reg && reg.active') &&
  slice.includes("!('serviceWorker' in navigator)"));
check('no worker registered -> no download offered, honest wording',
  slice.includes('if (!reg) {'));
check('cached content verified, not just existence (portal-proof)',
  slice.includes('h.ok') && slice.includes("indexOf('ANF_GRADED')"));
check('current shell cache wins over preserved download (no update shadowing)',
  sw.includes('function matchCurrentFirst(req)') &&
  (sw.match(/matchCurrentFirst\(req\)/g) || []).length >= 3);
check('offline navigation fallback for query-string links',
  sw.includes("req.mode === 'navigate'"));
// Cross-file invariants this feature's honesty rests on:
const listOf = (src, start) => {
  const seg = src.slice(src.indexOf(start));
  return [...seg.slice(0, seg.indexOf('];')).matchAll(/'([^']+)'/g)].map(m => m[1]);
};
const core = listOf(app, 'GRADED_OFFLINE_CORE = [');
const precache = listOf(sw, 'var PRECACHE = [');
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
check('CORE covers every script index.html boots with',
  scripts.every(src => core.includes(src)));
check('PRECACHE covers CORE (fresh install genuinely ready)',
  core.every(u => precache.includes(u)));
const appCacheName = (app.match(/GRADED_OFFLINE_CACHE = '([^']+)'/) || [])[1];
check('app offline-cache name == name sw.js preserves',
  !!appCacheName && sw.includes("key !== '" + appCacheName + "'"));
/* Regression: .graded-offline is display:flex, so the ordinary
   reader's hidden=true only works while the global [hidden] rule
   wins with !important (display:none also removes the download
   button from keyboard focus). Returning to a graded story must
   unhide and refill the true status. */
check('hidden graded offline row cannot leak into ordinary reader',
  /^\[hidden\] \{ display: none !important; \}$/m.test(css) &&
  /\.graded-offline \{[^}]*display: flex/.test(css) &&
  app.includes("$('graded-offline').hidden = true;"));
check('returning to graded story unhides and refills true status',
  /offReader\.hidden = false;\s*\n\s*fillGradedOffline\(offReader, st\.title, null\)/.test(app));
check('offline styles present', css.includes('.graded-offline-ok') && css.includes('.graded-offline-err'));
check('no PRO/paywall locks added', !/\bPRO\b|paywall|premium/i.test(slice));
console.log(fails ? fails + ' FAILURES' : 'ALL PASS');
process.exit(fails ? 1 : 0);

/* AnF Spanish service worker — offline-first PWA.
   App shell + small data files are precached; the dictionary shards
   (data/dict-*.json, data/dict-examples.json) are cached on first use
   (cache-first). The vendored PDF engine (vendor/pdfjs-.../) is also
   cache-first on first PDF import, in a preserved cache — it is
   deliberately NOT precached and NOT part of the offline core, so
   the shell stays small. Audio is NEVER cached (110 MB) — it always
   goes to the network. No telemetry, no backend. Bump CACHE when
   the shell changes. */
var CACHE = 'anf-spanish-v233';
var PDF_CACHE = 'anf-spanish-pdf';

var PRECACHE = [
  './',
  'index.html',
  'style.css',
  'fonts/AlwaysForeverSans-Regular.woff2',
  'fonts/AlwaysForeverSans-Bold.woff2',
  'fonts/AlwaysForeverSans-Italic.woff2',
  'fonts/AlwaysForeverSans-BoldItalic.woff2',
  'fonts/AlwaysForeverSans-Display.woff2',
  'fonts/AlwaysForeverSerif-Bold.woff2',
  'android-tts.js',
  'eyes-free-review.js',
  'flow-listening.js',
  'radar-slices.js',
  'ai-control.js',
  'app.js',
  'exposure.js',
  'companion.js',
  'screen-ask.js',
  'say-next.js',
  'hook-planned.js',
  'progress-backup.js',
  'account-sync.js',
  'form-ux.js',
  'bottom-sheet.js',
  'nav-hide-scroll.js',
  'safe-links.js',
  'listening-ladder.js',
  'inapp-download.js',
  'auto-update.js',
  'widget-snapshot.js',
  'book-import.js',
  'phrase-frames.js', 'cognate-frames.js', 'recommendation-frames.js',
  'free-reading.js',
  'free-shelf.js',
  'free-shelf-data.js',
  'keep-talking.js',
  'story-circles.js',
  'verb-senses.js',
  'retell.js',
  'reading-path.js',
  'micro-lessons.js',
  'costa-rica.js',
  'pattern-drills.js',
  'diplomat-drill.js',
  'top3-sites.js',
  'try-link-tell.js',
  'graded-library.js',
  'study-table.js',
  'body-diagram.js',
  'graded-translation.js',
  'numbers-prices.js',
  'street-families.js',
  'wrong-answer-review.js',
  'street-srs.js',
  'tense-map.js',
  'privacy-defaults.js',
  'learner-wiki.js',
  'cloze-srs.js',
  'frequency-20.js',
  'listening-loop.js',
  'third-student.js',
  'same-story.js',
  'story-versions.js',
  'describe-it.js',
  'speaking-replay.js',
  'local-asr.js',
  'explain-mastery.js',
  'writing-feedback.js',
  'pocket-journal.js',
  'exact-steps.js',
  'podcast-ladder.js',
  'student-picks.js',
  'dual-captions.js',
  'free-learning.js',
  'paved-paths.js',
  'fresh-probe.js',
  'read-room.js',
  'experiment-loop.js',
  'triage-inbox.js',
  'offline-share.js',
  'query-fanout.js',
  'realuse-core.js',
  'voice-pack-core.js',
  'analytics-growth.js',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-maskable-512.png',
  'favicon.ico',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
  'data/audio-manifest.js',
  'data/audio-manifest-mx.js',
  'data/audio-manifest-mx-ext.js',
  'data/grammar-lessons-1.js',
  'data/grammar-lessons-2.js',
  'data/grammar-lessons-3.js',
  'data/learn-levels.js',
  'data/v3-content.js',
  'data/conjugation-steps.js',
  'data/filler-cloze.js',
  'data/usage-doubts.js',
  'data/street-fillers.js',
  'data/daily-words.js',
  'data/graded-stories.js',
  'data/series-valdeluz.js',
  'data/vocab-report.js',
  'data/reading-practice.js',
  'data/v6-content.js',
  'data/dictation-sets.js',
  'data/irregular-tenses.js',
  'data/freq-rank.json',
  'data/dict-meta.json',
  'learner-proof.js',
];

function isAudio(url) { return url.pathname.indexOf('/audio/') !== -1; }
function isDictShard(url) {
  return url.pathname.indexOf('/data/dict-') !== -1 && url.pathname.slice(-5) === '.json';
}
function isPdfEngine(url) {
  return url.pathname.indexOf('/vendor/pdfjs-') !== -1;
}
function isStatic(url) {
  return url.pathname.slice(-3) === '.js' || url.pathname.slice(-4) === '.css';
}

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(PRECACHE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        /* Keep the user's offline downloads (graded stories) across
           shell updates — deleting them would silently un-download. */
        if (key !== CACHE && key !== 'anf-spanish-offline' &&
            key !== 'anf-spanish-shared' && key !== SHARE_CACHE &&
            key !== PDF_CACHE) return caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Current shell cache first, any other cache (the user's preserved
   offline download) only as fallback — otherwise a download made
   before an update would shadow every newer file forever, because
   caches.match searches in cache-creation order. */
function matchCurrentFirst(req) {
  return caches.open(CACHE).then(function (cache) {
    return cache.match(req);
  }).then(function (hit) {
    return hit || caches.match(req);
  });
}

/* Share batches use their own cache: a previous app shell only knows
   the legacy cache and must not mistake a new receipt for book bytes. */
var SHARE_CACHE = 'anf-spanish-share-batches';
var SHARE_LEGACY = 'anf-spanish-shared';
var shareStage = Promise.resolve();
function sharePage(params) {
  return Response.redirect(new URL('./index.html?' + params, self.location.href).href, 303);
}
function stageSharedBooks(form) {
  var MAX_FILE = 100 * 1024 * 1024, MAX_TOTAL = 150 * 1024 * 1024;
  var MAX_FILES = 20;
  var rejected = 0, total = 0, files = [];
  form.getAll('books').forEach(function (f) {
    if (!f || typeof f !== 'object' || !Number.isSafeInteger(f.size) || f.size <= 0) return;
    if (f.size > MAX_FILE || total + f.size > MAX_TOTAL ||
        files.length >= MAX_FILES) {
      rejected++; return;
    }
    total += f.size; files.push(f);
  });
  if (!files.length) return Promise.resolve(sharePage('shared=0&sharedRejected=' + rejected));
  /* Legacy entries have no reliable size metadata: refuse extra
     staging rather than exceed the cap or silently erase them. */
  return caches.has(SHARE_LEGACY).then(function (exists) {
    return exists ? caches.open(SHARE_LEGACY).then(function (c) { return c.keys(); }) : [];
  }).then(function (old) {
    if (old.length) return sharePage('shared=0&shareFull=1');
    return caches.open(SHARE_CACHE).then(function (cache) {
      return cache.keys().then(function (keys) {
        var used = 0, count = 0, markers = 0;
        return Promise.all(keys.map(function (key) {
          return cache.match(key).then(function (res) {
            /* Missing entries can result from a simultaneous page
               handoff. Unknown entries are conservatively refused. */
            if (!res) return;
            if (/\/share-batch-\d+-[a-f0-9]{32}-receipt$/.test(new URL(key.url).pathname)) { markers++; return; }
            var size = Number(res.headers.get('x-share-size'));
            count++;
            if (!Number.isSafeInteger(size) || size <= 0 || size > MAX_FILE) used = Infinity;
            else used += size;
          });
        })).then(function () {
          if (used + total > MAX_TOTAL || count + files.length > MAX_FILES || markers >= MAX_FILES)
            return sharePage('shared=0&shareFull=1');
          var id = Date.now() + '-' + Array.from(crypto.getRandomValues(new Uint8Array(16)),
            function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
          var prefix = './share-batch-' + id + '-';
          var receipt = prefix + 'receipt';
          /* Write files in sequence; publish the exact batch marker
             only when every write has completed. On failure remove
             only this uncommitted attempt, never another batch. */
          var attempted = [];
          var write = Promise.resolve();
          files.forEach(function (file, i) {
            write = write.then(function () {
              var key = prefix + i;
              attempted.push(key);
              return cache.put(key, new Response(file, {
                headers: {
                  'x-file-name': encodeURIComponent(file.name || 'book.txt'),
                  'x-share-size': String(file.size),
                  'content-type': file.type || 'application/octet-stream'
                }
              }));
            });
          });
          return write.then(function () {
            attempted.push(receipt);
            return cache.put(receipt, new Response(JSON.stringify({
              id: id, count: files.length, rejected: rejected, total: total
            }), { headers: { 'content-type': 'application/json' } }));
          }).then(function () {
            return sharePage('shared=1&shareBatch=' + id);
          }).catch(function () {
            return Promise.all(attempted.map(function (key) {
              return cache.delete(key).catch(function () {});
            })).then(function () { return sharePage('shared=0'); });
          });
        });
      });
    });
  });
}

self.addEventListener('fetch', function (event) {
  var req = event.request, url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // external APIs: network only
  /* Share target: another app shares book file(s) to the installed
     PWA. Stash them in a local cache and hand off to the page,
     which imports them on-device through the normal queue.
     Nothing is uploaded anywhere. */
  if (req.method === 'POST' &&
      url.pathname === new URL('./share-target', self.location.href).pathname && !url.search) {
    /* Serialize capacity checks across concurrent POSTs in this
       active worker. No request can supersede an unfinished share. */
    var job = req.formData().then(function (form) {
      var next = shareStage.then(function () { return stageSharedBooks(form); });
      shareStage = next.catch(function () {});
      return next;
    }).catch(function () { return sharePage('shared=0'); });
    event.respondWith(job);
    return;
  }
  if (req.method !== 'GET') return;
  var scopePath = new URL('./', self.location.href).pathname;
  if (url.pathname.indexOf(scopePath) === 0 &&
      /^(?:share-batch-\d+-[a-f0-9]{32}-|shared-\d+-)\w+$/.test(url.pathname.slice(scopePath.length))) {
    event.respondWith(Promise.resolve(new Response('', { status: 404 })));
    return;
  }
  if (isAudio(url)) return; // never cache audio

  if (isPdfEngine(url) && url.searchParams.get('verify') === '1') {
    /* Verification fetch from ensurePdfEngineDownloaded: network
       only, never cached — the app caches it itself only after the
       SHA-256 pin matches. Caching here would poison the cache with
       unverified bytes and skip verification forever. */
    return;
  }
  if (isPdfEngine(url)) {
    // PDF engine: cache-first in its preserved cache, populated on
    // the first PDF import (first import needs network on the web
    // build; the UI says so). Never precached.
    event.respondWith(
      caches.open(PDF_CACHE).then(function (cache) {
        return cache.match(req).then(function (cached) {
          if (cached) return cached;
          return fetch(req).then(function (res) {
            if (res && res.ok) {
              /* Awaited (and waitUntil): a fire-and-forget put can
                 be dropped when the worker is killed, leaving the
                 engine half-cached for offline import. */
              var put = cache.put(req, res.clone()).catch(function () {});
              event.waitUntil(put);
              return put.then(function () { return res; });
            }
            return res;
          });
        });
      })
    );
    return;
  }

  if (isDictShard(url)) {
    // Offline core: cache-first, populate on first online use.
    event.respondWith(
      matchCurrentFirst(req).then(function (cached) {
        if (cached) return cached;
        return fetch(req).then(function (res) {
          if (res && res.ok) {
            var copy = res.clone();
            event.waitUntil(caches.open(CACHE).then(function (cache) {
              return cache.put(req, copy);
            }).catch(function () {}));
          }
          return res;
        });
      })
    );
    return;
  }

  if (isStatic(url)) {
    // JS/CSS: stale-while-revalidate.
    event.respondWith(
      matchCurrentFirst(req).then(function (cached) {
        var network = fetch(req).then(function (res) {
          if (res && res.ok) {
            var copy = res.clone();
            event.waitUntil(caches.open(CACHE).then(function (cache) {
              return cache.put(req, copy);
            }).catch(function () {}));
          }
          return res;
        }).catch(function () { return cached; });
        return cached || network;
      })
    );
    return;
  }

  // App shell + everything else same-origin: cache-first, fall back to network.
  event.respondWith(
    matchCurrentFirst(req).then(function (cached) {
      if (cached) return cached;
      return fetch(req).catch(function (err) {
        /* A reopened link with a query string must still open offline:
           navigations fall back to the cached shell. */
        if (req.mode === 'navigate') {
          return matchCurrentFirst(new Request('./')).then(function (shell) {
            if (shell) return shell;
            throw err;
          });
        }
        throw err;
      });
    })
  );
});

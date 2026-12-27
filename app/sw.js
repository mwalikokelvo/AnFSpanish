/* AnF Spanish service worker — offline-first PWA.
   App shell + small data files are precached; the dictionary shards
   (data/dict-*.json, data/dict-examples.json) are cached on first use
   (cache-first). The vendored PDF engine (vendor/pdfjs-.../) is also
   cache-first on first PDF import, in a preserved cache — it is
   deliberately NOT precached and NOT part of the offline core, so
   the shell stays small. Audio is NEVER cached (110 MB) — it always
   goes to the network. No telemetry, no backend. Bump CACHE when
   the shell changes. */
var CACHE = 'anf-spanish-v173';
var PDF_CACHE = 'anf-spanish-pdf';

var PRECACHE = [
  './',
  'index.html',
  'style.css',
  'app.js',
  'exposure.js',
  'companion.js',
  'screen-ask.js',
  'say-next.js',
  'hook-planned.js',
  'progress-backup.js',
  'safe-links.js',
  'listening-ladder.js',
  'auto-update.js',
  'widget-snapshot.js',
  'book-import.js',
  'phrase-frames.js', 'cognate-frames.js',
  'free-reading.js',
  'keep-talking.js',
  'story-circles.js',
  'verb-senses.js',
  'retell.js',
  'reading-path.js',
  'micro-lessons.js',
  'costa-rica.js',
  'pattern-drills.js',
  'diplomat-drill.js',
  'try-link-tell.js',
  'body-diagram.js',
  'graded-translation.js',
  'numbers-prices.js',
  'tense-map.js',
  'cloze-srs.js',
  'listening-loop.js',
  'third-student.js',
  'same-story.js',
  'describe-it.js',
  'speaking-replay.js',
  'explain-mastery.js',
  'writing-feedback.js',
  'pocket-journal.js',
  'podcast-ladder.js',
  'student-picks.js',
  'dual-captions.js',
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
  'data/dict-meta.json'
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
            key !== 'anf-spanish-shared' &&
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

self.addEventListener('fetch', function (event) {
  var req = event.request;
  /* Share target: another app shares book file(s) to the installed
     PWA. Stash them in a local cache and hand off to the page,
     which imports them on-device through the normal queue.
     Nothing is uploaded anywhere. */
  if (req.method === 'POST' &&
      new URL(req.url).pathname.slice(-12) === 'share-target') {
    event.respondWith(req.formData().then(function (form) {
      /* Same per-file ceiling as the import queue's largest
         format limit (100 MB audio/archive/CBZ), enforced BEFORE
         anything is stashed, plus a total stash cap — a share
         must never fill Cache Storage with files the queue would
         only refuse. Oversized files are counted and reported
         to the page, never silently dropped. */
      var MAX_FILE = 100 * 1024 * 1024, MAX_TOTAL = 150 * 1024 * 1024;
      var MAX_FILES = 20;
      var rejected = 0, total = 0;
      var files = [];
      form.getAll('books').forEach(function (f) {
        if (!f || typeof f !== 'object' || !(f.size > 0)) return;
        if (f.size > MAX_FILE || total + f.size > MAX_TOTAL ||
            files.length >= MAX_FILES) {
          rejected++; return;
        }
        total += f.size; files.push(f);
      });
      return caches.open('anf-spanish-shared').then(function (cache) {
        /* A new share supersedes any abandoned stash: clear the
           old entries first so shared books never accumulate. */
        return cache.keys().then(function (keys) {
          return Promise.all(keys.map(function (k) { return cache.delete(k); }));
        }).then(function () {
          return Promise.all(files.map(function (file, i) {
            return cache.put('./shared-' + Date.now() + '-' + i, new Response(file, {
              headers: { 'x-file-name': encodeURIComponent(file.name || 'book.txt'),
                'content-type': file.type || 'application/octet-stream' }
            }));
          }));
        });
      }).then(function () { return { count: files.length, rejected: rejected }; });
    }).then(function (r) {
      if (!r.count && !r.rejected) {
        return Response.redirect('./index.html?shared=0', 303);
      }
      return Response.redirect('./index.html?shared=1' +
        (r.rejected ? '&sharedRejected=' + r.rejected : ''), 303);
    }).catch(function () {
      /* Failed hand-off: remove any partial stash, then report. */
      return caches.delete('anf-spanish-shared').catch(function () {})
        .then(function () {
          return Response.redirect('./index.html?shared=0', 303);
        });
    }));
    return;
  }
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // external APIs: network only
  if (isAudio(url)) return; // never cache audio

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

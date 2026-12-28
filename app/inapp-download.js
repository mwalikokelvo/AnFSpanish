/* In-app downloader — the user's permanent rule (Dec 28, 2026): one
   click and the download starts inside the app; never rerouted to
   HuggingFace, GitHub, or any browser page. The file may come from a
   CDN under the hood; the user never leaves the app.

   Streaming fetch + incremental pure-JS SHA-256 (crypto.subtle cannot
   stream, which is what forced the old 64 MiB verify cap and the
   browser reroute for every real 364-443 MB update asset). Bytes land
   in OPFS (origin-private file system) as "<name>.part" so pause,
   app restart, and retry resume with an HTTP Range request instead
   of restarting from zero; the existing partial is re-hashed before
   resuming so the final digest covers the whole file. In the native
   shell the Rust `download_update` command does the same job on disk
   (see src-tauri/src/lib.rs) and this module is the web/PWA path.

   Pure core (hasher + state machine) is node-tested in
   tools/test-inapp-download.js with injected fetch/storage. */
(function (root) {
  'use strict';

  /* ---------- incremental SHA-256 (FIPS 180-4, original code) ---------- */
  var K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1,
    0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
    0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
    0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
    0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
    0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
    0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
    0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
    0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }

  function Sha256() {
    this.h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    this.buf = new Uint8Array(64);
    this.bufLen = 0;
    this.total = 0;
    this.w = new Int32Array(64);
  }
  Sha256.prototype._block = function (bytes, off) {
    var w = this.w, i, t;
    for (i = 0; i < 16; i++) {
      w[i] = (bytes[off + i * 4] << 24) | (bytes[off + i * 4 + 1] << 16) |
        (bytes[off + i * 4 + 2] << 8) | bytes[off + i * 4 + 3];
    }
    for (i = 16; i < 64; i++) {
      var s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      var s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    var a = this.h[0], b = this.h[1], c = this.h[2], d = this.h[3];
    var e = this.h[4], f = this.h[5], g = this.h[6], hh = this.h[7];
    for (i = 0; i < 64; i++) {
      var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      var ch = (e & f) ^ (~e & g);
      t = (hh + S1 + ch + K[i] + w[i]) | 0;
      var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      var maj = (a & b) ^ (a & c) ^ (b & c);
      var t2 = (S0 + maj) | 0;
      hh = g; g = f; f = e; e = (d + t) | 0;
      d = c; c = b; b = a; a = (t + t2) | 0;
    }
    this.h[0] = (this.h[0] + a) | 0; this.h[1] = (this.h[1] + b) | 0;
    this.h[2] = (this.h[2] + c) | 0; this.h[3] = (this.h[3] + d) | 0;
    this.h[4] = (this.h[4] + e) | 0; this.h[5] = (this.h[5] + f) | 0;
    this.h[6] = (this.h[6] + g) | 0; this.h[7] = (this.h[7] + hh) | 0;
  };
  Sha256.prototype.update = function (chunk) {
    var bytes = chunk instanceof Uint8Array ? chunk : new Uint8Array(chunk);
    this.total += bytes.length;
    var off = 0;
    if (this.bufLen) {
      var take = Math.min(64 - this.bufLen, bytes.length);
      this.buf.set(bytes.subarray(0, take), this.bufLen);
      this.bufLen += take; off += take;
      if (this.bufLen === 64) { this._block(this.buf, 0); this.bufLen = 0; }
    }
    while (off + 64 <= bytes.length) { this._block(bytes, off); off += 64; }
    if (off < bytes.length) {
      this.buf.set(bytes.subarray(off), 0);
      this.bufLen = bytes.length - off;
    }
    return this;
  };
  Sha256.prototype.hex = function () {
    /* Finalise a copy so hex() never corrupts a live hasher. */
    var copy = new Sha256();
    copy.h = this.h.slice(); copy.buf.set(this.buf);
    copy.bufLen = this.bufLen; copy.total = this.total;
    var bitLenHi = Math.floor(copy.total / 0x20000000);
    var bitLenLo = (copy.total << 3) >>> 0;
    var pad = [0x80];
    while ((copy.bufLen + pad.length) % 64 !== 56) pad.push(0);
    copy.update(new Uint8Array(pad));
    var lenBytes = new Uint8Array(8);
    var view = new DataView(lenBytes.buffer);
    view.setUint32(0, bitLenHi >>> 0);
    view.setUint32(4, bitLenLo);
    /* Feed length without touching total again. */
    var saved = copy.total;
    copy.update(lenBytes);
    copy.total = saved;
    return copy.h.map(function (x) {
      return ('0000000' + (x >>> 0).toString(16)).slice(-8);
    }).join('');
  };

  /* ---------- download state machine ---------- */
  /* storage adapter: { size():Promise<n>, append(chunk):Promise,
       truncate():Promise, readChunks():AsyncIterable<Uint8Array>,
       remove():Promise, file():Promise<Blob|null> } */
  function createDownload(opts) {
    var url = opts.url, name = opts.name || 'download';
    var expectedSize = typeof opts.size === 'number' ? opts.size : 0;
    var expectedSha = (opts.expectedSha256 || '').toLowerCase() || null;
    var fetchImpl = opts.fetchImpl ||
      (typeof fetch !== 'undefined' ? fetch : null);
    var storage = opts.storage;
    var onProgress = opts.onProgress || function () {};
    var state = 'idle'; /* idle|downloading|paused|verifying|done|error|cancelled */
    var received = 0, controller = null, pauseWanted = false;
    var cancelWanted = false, runPromise = null, lastError = null;
    var rangeRestarted = false;

    function emit() {
      onProgress({ state: state, received: received,
        total: expectedSize || 0, name: name,
        rangeRestarted: rangeRestarted, error: lastError });
    }
    function fail(code, message) {
      var err = new Error(message); err.code = code; return err;
    }

    function run() {
      state = 'downloading'; pauseWanted = false; cancelWanted = false;
      lastError = null; emit();
      return storage.size().then(function (existing) {
        received = existing;
        var hasher = new Sha256();
        var rehash = Promise.resolve();
        if (existing > 0) {
          /* Re-hash the partial so the digest covers the whole file. */
          rehash = (async function () {
            for await (var chunk of storage.readChunks()) hasher.update(chunk);
          })();
        }
        return rehash.then(function () {
          if (cancelWanted) { var ce = fail('cancelled', 'cancelled'); throw ce; }
          if (pauseWanted) { state = 'paused'; emit();
            return { state: 'paused', received: received }; }
          if (expectedSize && existing === expectedSize) {
            return finish(hasher); /* already fully downloaded */
          }
          if (expectedSize && existing > expectedSize) {
            return storage.truncate().then(function () {
              received = 0; return run();
            });
          }
          var headers = {};
          if (existing > 0) headers.Range = 'bytes=' + existing + '-';
          controller = typeof AbortController !== 'undefined'
            ? new AbortController() : null;
          return fetchImpl(url, { headers: headers,
            signal: controller ? controller.signal : undefined })
            .then(function (res) {
              if (existing > 0 && res.status === 200) {
                /* Server ignored Range: honest restart from zero. */
                rangeRestarted = true;
                return storage.truncate().then(function () {
                  received = 0;
                  return pump(res, new Sha256());
                });
              }
              if (res.status === 416 && existing > 0) {
                return finish(hasher); /* partial already complete */
              }
              if (!res.ok && res.status !== 206) {
                throw fail('http', 'Download failed (HTTP ' + res.status + ').');
              }
              if (existing > 0 && res.status === 206) {
                var cr = res.headers && res.headers.get &&
                  res.headers.get('content-range');
                var m = cr && /^bytes (\d+)-/.exec(cr);
                if (!m || Number(m[1]) !== existing) {
                  throw fail('range', 'Server resumed at the wrong place.');
                }
              }
              var len = res.headers && res.headers.get &&
                Number(res.headers.get('content-length'));
              if (!expectedSize && len) {
                expectedSize = (res.status === 206 ? existing : 0) + len;
              }
              return pump(res, hasher);
            });
        });
      }).catch(function (err) {
        if (cancelWanted) {
          state = 'cancelled'; emit();
          return storage.remove().then(function () { throw err; });
        }
        if (pauseWanted || (err && err.name === 'AbortError')) {
          state = 'paused'; emit();
          return { state: 'paused', received: received };
        }
        state = 'error'; lastError = err; emit();
        throw err;
      });
    }
    function pump(res, hasher) {
      if (!res.body || !res.body.getReader) {
        return res.arrayBuffer().then(function (buf) {
          var bytes = new Uint8Array(buf);
          hasher.update(bytes); received += bytes.length;
          return storage.append(bytes).then(function () {
            emit(); return finish(hasher);
          });
        });
      }
      var reader = res.body.getReader();
      var pending = [], pendingLen = 0;
      function flush() {
        if (!pendingLen) return Promise.resolve();
        var merged = new Uint8Array(pendingLen), off = 0;
        pending.forEach(function (c) { merged.set(c, off); off += c.length; });
        pending = []; pendingLen = 0;
        return storage.append(merged);
      }
      function step() {
        return reader.read().then(function (r) {
          if (r.done) return flush().then(function () { return finish(hasher); });
          hasher.update(r.value); received += r.value.length;
          pending.push(r.value); pendingLen += r.value.length;
          emit();
          /* Buffer to 4 MiB: OPFS writable open/close per network
             chunk would crawl on a 370 MB asset. Pause/cancel abort
             still flushes what arrived before settling. */
          if (pendingLen >= 4 * 1024 * 1024) {
            return flush().then(step);
          }
          return step();
        }).catch(function (err) {
          return flush().then(function () { throw err; });
        });
      }
      return step();
    }
    function finish(hasher) {
      if (expectedSize && received > expectedSize) {
        return storage.remove().then(function () {
          received = 0;
          throw fail('oversized',
            'Download was larger than the published size, so it was ' +
            'deleted and nothing was installed.');
        });
      }
      if (expectedSize && received < expectedSize) {
        throw fail('truncated',
          'Download ended early (' + received + ' of ' + expectedSize +
          ' bytes). Retry resumes where it stopped.');
      }
      state = 'verifying'; emit();
      var actual = hasher.hex();
      if (expectedSha && actual !== expectedSha) {
        return storage.remove().then(function () {
          received = 0;
          throw fail('mismatch',
            'Checksum mismatch — the downloaded file does not match ' +
            'the published SHA-256, so it was deleted and nothing ' +
            'was installed.');
        });
      }
      state = 'done'; emit();
      return { state: 'done', received: received, sha256: actual,
        verified: !!expectedSha, rangeRestarted: rangeRestarted };
    }

    return {
      start: function () {
        if (state === 'downloading') return runPromise;
        runPromise = run();
        return runPromise;
      },
      pause: function () {
        if (state !== 'downloading') return;
        pauseWanted = true;
        if (controller) controller.abort();
      },
      cancel: function () {
        cancelWanted = true;
        if (controller) controller.abort();
        if (state !== 'downloading') {
          state = 'cancelled'; emit();
          return storage.remove();
        }
        return Promise.resolve();
      },
      get state() { return state; },
      get received() { return received; }
    };
  }

  /* ---------- OPFS storage (web/PWA) ---------- */
  function opfsStorage(name) {
    var partName = name.replace(/[^\w.\-]+/g, '_') + '.part';
    function handle(create) {
      return navigator.storage.getDirectory().then(function (dir) {
        return dir.getFileHandle(partName, { create: !!create });
      });
    }
    return {
      size: function () {
        return handle(false).then(function (h) { return h.getFile(); })
          .then(function (f) { return f.size; })
          .catch(function () { return 0; });
      },
      append: function (chunk) {
        return handle(true).then(function (h) {
          return h.getFile().then(function (f) {
            return h.createWritable({ keepExistingData: true })
              .then(function (w) {
                return w.seek(f.size)
                  .then(function () { return w.write(chunk); })
                  .then(function () { return w.close(); });
              });
          });
        });
      },
      truncate: function () {
        return handle(true).then(function (h) {
          return h.createWritable({ keepExistingData: false })
            .then(function (w) { return w.close(); });
        });
      },
      readChunks: async function* () {
        var h = await handle(false);
        var file = await h.getFile();
        var reader = file.stream().getReader();
        for (;;) {
          var r = await reader.read();
          if (r.done) break;
          yield r.value;
        }
      },
      remove: function () {
        return navigator.storage.getDirectory().then(function (dir) {
          return dir.removeEntry(partName).catch(function () {});
        });
      },
      file: function () {
        return handle(false).then(function (h) { return h.getFile(); })
          .catch(function () { return null; });
      }
    };
  }
  function opfsAvailable() {
    return typeof navigator !== 'undefined' && !!navigator.storage &&
      typeof navigator.storage.getDirectory === 'function';
  }

  /* Memory storage: last-resort web fallback (labelled in UI) and tests. */
  function memoryStorage() {
    var chunks = [], total = 0;
    return {
      size: function () { return Promise.resolve(total); },
      append: function (c) {
        chunks.push(new Uint8Array(c)); total += c.length;
        return Promise.resolve();
      },
      truncate: function () { chunks = []; total = 0; return Promise.resolve(); },
      readChunks: async function* () { for (var c of chunks) yield c; },
      remove: function () { chunks = []; total = 0; return Promise.resolve(); },
      file: function () {
        return Promise.resolve(typeof Blob !== 'undefined'
          ? new Blob(chunks) : null);
      }
    };
  }

  var api = { Sha256: Sha256, createDownload: createDownload,
    opfsStorage: opfsStorage, opfsAvailable: opfsAvailable,
    memoryStorage: memoryStorage };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.AnFInAppDownload = api;
})(typeof window !== 'undefined' ? window : globalThis);

'use strict';
/* In-app downloader hostile tests (Dec 28, 2026 rule: one click,
   download starts in-app, never rerouted to a browser/HuggingFace).
   Run: node tools/test-inapp-download.js
   CI reaches this through tools/test-safe-links.js. */
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const D = require('../app/inapp-download.js');
const A = require('../app/auto-update.js');

const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');

/* Hasher agrees with node crypto across block boundaries. */
for (const n of [0, 1, 55, 56, 63, 64, 65, 119, 120, 100000]) {
  const buf = crypto.randomBytes(n);
  const h = new D.Sha256();
  for (let i = 0; i < buf.length; i += 7) h.update(buf.subarray(i, i + 7));
  assert.equal(h.hex(), sha(buf), 'sha256 len ' + n);
  assert.equal(h.hex(), sha(buf), 'hex() is repeatable, len ' + n);
}

/* Fake streaming response over a Buffer, honouring or ignoring Range. */
function fakeFetch(buf, opts) {
  opts = opts || {};
  return async (url, init) => {
    const range = init && init.headers && init.headers.Range;
    let start = 0, status = 200;
    if (range && !opts.ignoreRange) {
      start = Number(/^bytes=(\d+)-$/.exec(range)[1]);
      status = 206;
    }
    let body = buf.subarray(start);
    if (opts.truncate) body = body.subarray(0, Math.floor(body.length / 2));
    const headers = new Map([
      ['content-length', String(body.length)],
    ]);
    if (status === 206) {
      headers.set('content-range',
        'bytes ' + (opts.wrongRange ? start + 1 : start) + '-' +
        (buf.length - 1) + '/' + buf.length);
    }
    let i = 0;
    return {
      ok: status < 300, status,
      headers: { get: (k) => headers.get(k.toLowerCase()) || null },
      body: { getReader: () => ({ read: async () => {
        if (init && init.signal && init.signal.aborted) {
          const e = new Error('aborted'); e.name = 'AbortError'; throw e;
        }
        if (opts.onChunk) opts.onChunk(i);
        if (i >= body.length) return { done: true };
        const chunk = body.subarray(i, i + 65536);
        i += chunk.length;
        return { done: false, value: new Uint8Array(chunk) };
      } }) },
    };
  };
}

(async () => {
  /* >64 MiB asset stays in-app (the old cap rerouted every real
     364-443 MB update to the browser). 70 MiB synthetic. */
  const big = crypto.randomBytes(70 * 1024 * 1024);
  let progress = [];
  const dl = D.createDownload({
    url: 'https://github.com/mwalikokelvo/AnFSpanish/releases/download/v9/x.apk',
    name: 'x.apk', size: big.length, expectedSha256: sha(big),
    fetchImpl: fakeFetch(big), storage: D.memoryStorage(),
    onProgress: (p) => progress.push(p),
  });
  const done = await dl.start();
  assert.equal(done.state, 'done');
  assert.equal(done.verified, true);
  assert.equal(done.received, big.length);
  assert.ok(progress.some((p) => p.state === 'downloading' && p.received > 0));
  assert.equal(A.MAX_VERIFY_BYTES, undefined, '64 MiB cap is gone');
  const asset = A.pickAsset([{ name: 'AnF-Spanish-9-android.apk', size: 370037266,
    browser_download_url: 'https://github.com/mwalikokelvo/AnFSpanish/releases/download/v9/AnF-Spanish-9-android.apk' }], 'android');
  assert.equal(asset.size, 370037266, 'real-size asset picked for in-app download');

  /* Pause keeps the partial; resume sends Range and finishes. */
  const buf = crypto.randomBytes(300000);
  const storage = D.memoryStorage();
  let chunks = 0, dl2;
  dl2 = D.createDownload({
    url: 'u', name: 'y.apk', size: buf.length, expectedSha256: sha(buf),
    storage,
    fetchImpl: fakeFetch(buf, { onChunk: () => { if (++chunks === 2) dl2.pause(); } }),
  });
  const paused = await dl2.start();
  assert.equal(paused.state, 'paused');
  assert.ok(paused.received > 0 && paused.received < buf.length);
  const resumed = await D.createDownload({
    url: 'u', name: 'y.apk', size: buf.length, expectedSha256: sha(buf),
    storage, fetchImpl: fakeFetch(buf),
  }).start();
  assert.equal(resumed.state, 'done');
  assert.equal(resumed.verified, true, 'resume re-hash covers whole file');

  /* Server ignores Range: honest restart, still verified. */
  const storage3 = D.memoryStorage();
  await storage3.append(buf.subarray(0, 1000));
  const restarted = await D.createDownload({
    url: 'u', name: 'z.apk', size: buf.length, expectedSha256: sha(buf),
    storage: storage3, fetchImpl: fakeFetch(buf, { ignoreRange: true }),
  }).start();
  assert.equal(restarted.state, 'done');
  assert.equal(restarted.rangeRestarted, true);

  /* Wrong Content-Range start is refused, partial kept for retry. */
  const storage4 = D.memoryStorage();
  await storage4.append(buf.subarray(0, 1000));
  await assert.rejects(D.createDownload({
    url: 'u', name: 'w.apk', size: buf.length, expectedSha256: sha(buf),
    storage: storage4, fetchImpl: fakeFetch(buf, { wrongRange: true }),
  }).start(), /wrong place/);
  assert.equal(await storage4.size(), 1000);

  /* Truncated body: error, partial kept, retry resumes to done. */
  const storage5 = D.memoryStorage();
  await assert.rejects(D.createDownload({
    url: 'u', name: 't.apk', size: buf.length, expectedSha256: sha(buf),
    storage: storage5, fetchImpl: fakeFetch(buf, { truncate: true }),
  }).start(), /ended early/);
  assert.ok((await storage5.size()) > 0);
  const retried = await D.createDownload({
    url: 'u', name: 't.apk', size: buf.length, expectedSha256: sha(buf),
    storage: storage5, fetchImpl: fakeFetch(buf),
  }).start();
  assert.equal(retried.state, 'done');

  /* Checksum mismatch: blocked, partial deleted, nothing kept. */
  const storage6 = D.memoryStorage();
  await assert.rejects(D.createDownload({
    url: 'u', name: 'm.apk', size: buf.length,
    expectedSha256: sha(Buffer.from('other')),
    storage: storage6, fetchImpl: fakeFetch(buf),
  }).start(), /Checksum mismatch/);
  assert.equal(await storage6.size(), 0, 'mismatch deletes the file');

  /* Cancel deletes the partial. */
  const storage7 = D.memoryStorage();
  let dl7, n7 = 0;
  dl7 = D.createDownload({
    url: 'u', name: 'c.apk', size: buf.length, expectedSha256: sha(buf),
    storage: storage7,
    fetchImpl: fakeFetch(buf, { onChunk: () => { if (++n7 === 2) dl7.cancel(); } }),
  });
  await assert.rejects(dl7.start());
  assert.equal(dl7.state, 'cancelled');
  assert.equal(await storage7.size(), 0);

  /* No published checksum: downloads in-app, labelled unverified. */
  const unverified = await D.createDownload({
    url: 'u', name: 'n.apk', size: buf.length, expectedSha256: null,
    storage: D.memoryStorage(), fetchImpl: fakeFetch(buf),
  }).start();
  assert.equal(unverified.state, 'done');
  assert.equal(unverified.verified, false);

  /* Source guard: the update flow contains no browser reroute. */
  const src = fs.readFileSync(
    path.join(__dirname, '..', 'app', 'auto-update.js'), 'utf8');
  assert.ok(!/openExternal|window\.open|root\.open/.test(src),
    'auto-update must never open a browser for the download');
  assert.ok(!/MAX_VERIFY_BYTES|too large to checksum/.test(src),
    'size cap reroute is gone');
  const cap = fs.readFileSync(path.join(__dirname, '..',
    'src-tauri', 'capabilities', 'default.json'), 'utf8');
  assert.ok(!cap.includes('releases/download'),
    'opener allowlist carries no release-download URL');

  console.log('inapp-download ok');
})().catch((e) => { console.error(e); process.exit(1); });

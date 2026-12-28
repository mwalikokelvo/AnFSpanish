/* Actual production service-worker POST handler + app handoff in inert
   VM contexts. Only synthetic one-byte files; no browser profile/network. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { webcrypto } = require('node:crypto');
const ROOT = process.argv[2] || __dirname;
const BASE = 'https://synthetic.invalid/app/';
const LEGACY = 'anf-spanish-shared';
const CACHE = 'anf-spanish-share-batches';
const NOW = 1760000000000;
function fixture() {
  const stores = new Map();
  const log = [];
  const state = { now: NOW, failPut: null, beforeBlob: null, afterDelete: null };
  function absolute(key) { return new URL(typeof key === 'string' ? key : key.url, BASE).href; }
  function storage(name) {
    if (!stores.has(name)) stores.set(name, new Map());
    const entries = stores.get(name);
    return {
      async keys() { log.push(['keys', name]); return [...entries.keys()].map(url => ({url})); },
      async match(key) {
        key = absolute(key); log.push(['match', name, key]);
        const r = entries.get(key);
        if (!r) return undefined;
        const clone = r.clone();
        return { headers: clone.headers, json: () => clone.json(), blob() {
          log.push(['blob', name, key]);
          return Promise.resolve(state.beforeBlob && state.beforeBlob(key)).then(() => clone.blob());
        }};
      },
      async put(key, response) {
        key = absolute(key); log.push(['put', name, key]);
        if (state.failPut && state.failPut(key)) throw new Error('synthetic write failure');
        entries.set(key, response.clone());
      },
      async delete(key) {
        key = absolute(key); log.push(['delete', name, key]);
        const removed = entries.delete(key);
        await (state.afterDelete && state.afterDelete(key, removed));
        return removed;
      },
      async addAll() {}
    };
  }
  const caches = {
    async has(name) { log.push(['has', name]); return stores.has(name); },
    async open(name) { log.push(['open', name]); return storage(name); },
    async keys() { log.push(['cacheKeys']); return [...stores.keys()]; },
    async delete(name) { log.push(['deleteCache', name]); return stores.delete(name); }
  };
  const handlers = {};
  class FixedDate extends Date { static now() { return state.now; } }
  class TestResponse extends Response {
    static redirect(url, status) { return Response.redirect(new URL(url, BASE), status); }
  }
  const sw = fs.readFileSync(path.join(ROOT, 'app/sw.js'), 'utf8');
  vm.runInNewContext(sw, { caches, self: {
    location: { href: BASE + 'sw.js', origin: new URL(BASE).origin },
    addEventListener(name, callback) { handlers[name] = callback; },
    clients: { claim() {} }, skipWaiting() {}
  }, URL, Response: TestResponse, Date: FixedDate, crypto: webcrypto, Uint8Array,
    Promise, fetch() { throw new Error('unexpected network'); } });
  async function post(names) {
    const files = names.map(n => new File([n], n, {type: 'text/plain'}));
    let result;
    handlers.fetch({request: { method: 'POST', url: BASE + 'share-target',
      formData: async () => ({getAll: () => files}) },
      respondWith(value) { result = value; },
      waitUntil() {} });
    const res = await result;
    assert.equal(res.status, 303);
    return new URL(res.headers.get('location')).search;
  }
  async function seedLegacy(time, name = 'old.txt') {
    await storage(LEGACY).put('./shared-' + time + '-0', new Response('stale', {
      headers: {'x-file-name': name, 'content-type': 'text/plain'}
    }));
  }
  const app = fs.readFileSync(path.join(ROOT, 'app/app.js'), 'utf8');
  const start = app.indexOf('  function consumeSharedBooks() {');
  const stop = app.indexOf("  if (document.readyState === 'loading')", start);
  assert.ok(start >= 0 && stop > start);
  const production = app.slice(start, stop);
  async function consume(search, answers = [], options = {}) {
    const result = { navigation: 0, queues: [], confirmations: [], status: {textContent: ''} };
    const ctx = { window: { caches, location: { search }, confirm(message) {
      result.confirmations.push(message);
      log.push(['confirm', message]);
      return !!answers.shift();
    }}, caches, URL, URLSearchParams, Date: FixedDate, File, Response, Promise,
      shareViewVisit: 0, importQueue: [],
      showView(name) { result.navigation++; ctx.shareViewVisit++; result.view = name; },
      renderStories() { if (options.renderFail) throw new Error('synthetic render failed'); },
      importStatusEl: () => result.status,
      queueImportedFiles(files) {
        if (options.queueFail) throw new Error('synthetic queue failed before taking files');
        ctx.importQueue.push(...files.map(file => ({file})));
        result.queues.push(files.map(f => f.name));
        if (options.queueThrowsAfterAccept) throw new Error('synthetic post-accept render failure');
      },
      bookImport() { return options.available !== false; }, sharedRejectedNote: '' };
    if (options.context) options.context(ctx);
    const pending = vm.runInNewContext(production + '\nconsumeSharedBooks();', ctx);
    await pending;
    // The old handler didn't return its promise chain.
    for (let i = 0; i < 8; i++) await new Promise(resolve => setImmediate(resolve));
    return result;
  }
  function receipt(search) { return new URLSearchParams(search).get('shareBatch'); }
  function keys(name) { return [...(stores.get(name) || new Map()).keys()]; }
  return { state, log, stores, storage, post, consume, seedLegacy, receipt, keys, handlers };
}

async function main() {
  let f = fixture();
  await f.seedLegacy(NOW, 'abandoned.txt');
  f.log.length = 0;
  let result = await f.consume('');
  assert.deepEqual(result.queues, [], 'ordinary open must not import stale share');
  assert.equal(result.navigation, 0, 'ordinary open must not navigate to stale share');
  assert.deepEqual(f.log, [], 'ordinary open must not touch share cache');
  assert.equal(f.keys(LEGACY).length, 1);

  // Explicit capacity recovery discards one old temporary group only.
  await f.seedLegacy(NOW + 1, 'second.txt');
  const fullLegacy = await f.post(['new.txt']);
  assert.equal(new URLSearchParams(fullLegacy).get('shareFull'), '1');
  assert.equal(f.keys(LEGACY).length, 2);
  await f.consume(fullLegacy, [true]);
  assert.equal(f.keys(LEGACY).length, 1);
  assert.ok(f.keys(LEGACY)[0].includes(String(NOW + 1)));

  // Concurrent OS shares have distinct, complete markers; no overwrite.
  f = fixture();
  const [a, b] = await Promise.all([f.post(['a.txt']), f.post(['b.txt'])]);
  const aid = f.receipt(a), bid = f.receipt(b);
  assert.match(aid, /^\d+-[a-f0-9]{32}$/);
  assert.notEqual(aid, bid);
  assert.equal(f.keys(CACHE).length, 4);
  f.log.length = 0;
  result = await f.consume(a, [true]);
  assert.deepEqual(result.queues.map(x => [...x]), [['a.txt']]);
  assert.equal(result.confirmations.length, 1);
  assert.ok(f.log.findIndex(x => x[0] === 'confirm') < f.log.findIndex(x => x[0] === 'blob'));
  assert.ok(f.keys(CACHE).every(k => k.includes(bid)));

  // Wrong/replayed/legacy explicit receipt never reads any raw bytes.
  f.log.length = 0;
  assert.equal((await f.consume(a, [true])).queues.length, 0);
  assert.equal((await f.consume('?shared=1&shareBatch=' + aid.replace(/.$/, 'x'), [true])).queues.length, 0);
  assert.equal((await f.consume('?shared=1', [true])).queues.length, 0);
  assert.ok(!f.log.some(x => x[0] === 'blob'));
  assert.equal(f.keys(CACHE).length, 2);

  // Cancel means keep pending; optional explicit discard only current batch.
  f.log.length = 0;
  result = await f.consume(b, [false, false]);
  assert.ok(!f.log.some(x => x[0] === 'blob'));
  assert.equal(result.queues.length, 0);
  assert.equal(f.keys(CACHE).length, 2);
  const c = await f.post(['c.txt']);
  await f.consume(b, [false, true]);
  assert.ok(f.keys(CACHE).every(k => k.includes(f.receipt(c))));

  // Same receipt concurrently confirmed: one successful marker claim.
  const claims = await Promise.all([f.consume(c, [true]), f.consume(c, [true])]);
  assert.equal(claims.reduce((n, v) => n + v.queues.length, 0), 1);
  assert.equal(f.keys(CACHE).length, 0);

  // Explicit share URL does not bypass expiry.
  const expired = await f.post(['expired.txt']);
  f.state.now += 86400000;
  f.log.length = 0;
  result = await f.consume(expired, [false]);
  assert.equal(result.queues.length, 0);
  assert.ok(!f.log.some(x => x[0] === 'blob'));
  assert.equal(f.keys(CACHE).length, 2);
  await f.consume(expired, [true]); // explicit temporary discard
  assert.equal(f.keys(CACHE).length, 0);

  // Partial staging write never publishes marker or clears unrelated files.
  f = fixture();
  const kept = await f.post(['kept.txt']);
  f.state.failPut = key => key.endsWith('-1');
  const failed = await f.post(['x.txt', 'y.txt']);
  assert.equal(new URLSearchParams(failed).get('shared'), '0');
  assert.ok(f.keys(CACHE).every(k => k.includes(f.receipt(kept))));
  assert.equal(f.keys(CACHE).length, 2);
  f.state.failPut = null;

  // Missing file after marker: no partial import, preserve remaining staged entries.
  const incomplete = await f.post(['x.txt', 'y.txt']);
  const iid = f.receipt(incomplete);
  await f.storage(CACHE).delete('./share-batch-' + iid + '-1');
  const before = f.keys(CACHE).length;
  result = await f.consume(incomplete, [true]);
  assert.equal(result.queues.length, 0);
  assert.equal(f.keys(CACHE).length, before);

  // A failed UI render must preserve the unclaimed exact marker.
  f = fixture();
  const renderBatch = await f.post(['render.txt']);
  const renderId = f.receipt(renderBatch);
  result = await f.consume(renderBatch, [true], {renderFail: true});
  assert.equal(result.queues.length, 0);
  assert.ok(f.keys(CACHE).some(k => k.endsWith(renderId + '-receipt')));
  result = await f.consume(renderBatch, [true]);
  assert.deepEqual(result.queues.map(x => [...x]), [['render.txt']]);

  // Pre-enqueue failure after atomic claim restores the receipt; retry works.
  const queueBatch = await f.post(['queue.txt']);
  const queueId = f.receipt(queueBatch);
  result = await f.consume(queueBatch, [true], {queueFail: true});
  assert.equal(result.queues.length, 0);
  assert.ok(f.keys(CACHE).some(k => k.endsWith(queueId + '-receipt')));
  assert.match(result.status.textContent, /Nothing was queued/);
  assert.deepEqual((await f.consume(queueBatch, [true])).queues.map(x => [...x]), [['queue.txt']]);
  // Once ownership is accepted, a later render exception is not replayed.
  const acceptedBatch = await f.post(['accepted.txt']);
  result = await f.consume(acceptedBatch, [true], {queueThrowsAfterAccept: true});
  assert.equal(result.queues.length, 1);
  assert.equal((await f.consume(acceptedBatch, [true])).queues.length, 0);
  assert.ok(f.keys(CACHE).length >= 1, 'uncertain post-accept raw bytes retained');

  // Navigation during a held blob or claim must retain pending share without
  // forcing the old destination or importing into a different visit.
  f = fixture();
  const navBatch = await f.post(['nav.txt']);
  const navId = f.receipt(navBatch);
  let ctx, releaseBlob, blobStarted;
  const heldBlob = new Promise(resolve => { releaseBlob = resolve; });
  const started = new Promise(resolve => { blobStarted = resolve; });
  f.state.beforeBlob = () => { blobStarted(); return heldBlob; };
  const pending = f.consume(navBatch, [true], {context(c) { ctx = c; }});
  await started;
  ctx.showView('vocab'); releaseBlob();
  result = await pending;
  assert.equal(result.view, 'vocab');
  assert.equal(result.queues.length, 0);
  assert.ok(f.keys(CACHE).some(k => k.endsWith(navId + '-receipt')));
  f.state.beforeBlob = null;
  let releaseClaim, claimStarted;
  const heldClaim = new Promise(resolve => { releaseClaim = resolve; });
  const claimed = new Promise(resolve => { claimStarted = resolve; });
  f.state.afterDelete = (key, removed) => {
    if (removed && key.endsWith(navId + '-receipt')) { claimStarted(); return heldClaim; }
  };
  const second = f.consume(navBatch, [true], {context(c) { ctx = c; }});
  await claimed;
  ctx.showView('vocab'); releaseClaim();
  result = await second;
  assert.equal(result.view, 'vocab');
  assert.equal(result.queues.length, 0);
  assert.ok(f.keys(CACHE).some(k => k.endsWith(navId + '-receipt')));
  f.state.afterDelete = null;
  assert.deepEqual((await f.consume(navBatch, [true])).queues.map(x => [...x]), [['nav.txt']]);

  // A second tab that read the fresh marker must not discard raw parts
  // after the first tab has won the claim; the first may restore on navigation.
  f = fixture();
  const raceQuery = await f.post(['race.txt']), raceId = f.receipt(raceQuery);
  let releaseMarker, startedMarker, releaseRaceClaim, startedRaceClaim, claimCtx;
  const heldMarker = new Promise(resolve => { releaseMarker = resolve; });
  const markerRead = new Promise(resolve => { startedMarker = resolve; });
  const heldRaceClaim = new Promise(resolve => { releaseRaceClaim = resolve; });
  const raceClaimStarted = new Promise(resolve => { startedRaceClaim = resolve; });
  const raceCache = f.storage(CACHE), originalMatch = raceCache.match;
  raceCache.match = async key => {
    const obj = await originalMatch(key);
    if (obj && String(key).endsWith('-receipt')) {
      const json = obj.json;
      obj.json = async () => { startedMarker(); await heldMarker; return json(); };
    }
    return obj;
  };
  const discardRace = f.consume(raceQuery, [false, true], {context(c) {
    c.caches = c.window.caches = {has: async () => true, open: async () => raceCache};
  }});
  await markerRead;
  f.state.afterDelete = (key, removed) => {
    if (removed && key.endsWith(raceId + '-receipt')) { startedRaceClaim(); return heldRaceClaim; }
  };
  const claimedRace = f.consume(raceQuery, [true], {context(c) { claimCtx = c; }});
  await raceClaimStarted;
  releaseMarker();
  result = await discardRace;
  assert.equal(result.queues.length, 0);
  assert.match(result.status.textContent, /not discarded/);
  assert.ok(f.keys(CACHE).some(k => k.endsWith(raceId + '-0')), 'losing discard preserves raw part');
  claimCtx.showView('vocab'); releaseRaceClaim();
  result = await claimedRace;
  assert.equal(result.queues.length, 0);
  assert.ok(f.keys(CACHE).some(k => k.endsWith(raceId + '-receipt')), 'fresh stale claim restores marker with its raw parts');
  f.state.afterDelete = null;
  assert.deepEqual((await f.consume(raceQuery, [true])).queues.map(x => [...x]), [['race.txt']]);

  // A claim which expires before an await finishes must not restore a marker.
  f = fixture();
  const expiresClaim = await f.post(['expires-claim.txt']), expiresId = f.receipt(expiresClaim);
  let expireRelease, expireStarted;
  const expireGate = new Promise(resolve => { expireRelease = resolve; });
  const expireClaimed = new Promise(resolve => { expireStarted = resolve; });
  f.state.afterDelete = (key, removed) => {
    if (removed && key.endsWith(expiresId + '-receipt')) { expireStarted(); return expireGate; }
  };
  const heldExpired = f.consume(expiresClaim, [true]);
  await expireClaimed;
  f.state.now += 86400000; expireRelease();
  result = await heldExpired;
  assert.equal(result.queues.length, 0);
  assert.ok(!f.keys(CACHE).some(k => k.endsWith(expiresId + '-receipt')));
  assert.ok(f.keys(CACHE).some(k => k.endsWith(expiresId + '-0')), 'aged orphan retained until explicit discard');
  f.state.afterDelete = null;
  await f.consume(expiresClaim, [true]);
  assert.equal(f.keys(CACHE).length, 0);

  // Duplicated/contradictory/unknown result flags cannot touch cache or prompt
  // for legacy deletion, even when a real legacy temporary group exists.
  f = fixture();
  await f.seedLegacy(NOW);
  for (const search of ['?shared=0&shared=1&shareFull=1',
    '?shared=0&shareFull=1&shareFull=1', '?shared=0&shareFull=1&other=1',
    '?shared=0&shareFull=1&sharedRejected=1']) {
    f.log.length = 0;
    result = await f.consume(search, [true]);
    assert.equal(result.confirmations.length, 0);
    assert.deepEqual(f.log, []);
    assert.equal(f.keys(LEGACY).length, 1);
  }
  // External/wrong-scope POSTs aren't intercepted as share targets.
  for (const url of ['https://external.invalid/other-share-target', BASE + 'other-share-target',
    BASE + 'share-target?unexpected=1', 'https://synthetic.invalid/share-target']) {
    let intercepted = false;
    f.handlers.fetch({request: {method: 'POST', url,
      formData() { throw new Error('wrong path body read'); }},
      respondWith() { intercepted = true; } });
    assert.equal(intercepted, false);
  }

  // Aggregate count cap enforced across completed batches without removal.
  f = fixture();
  const twelve = await f.post(Array.from({length: 12}, (_, i) => i + '.txt'));
  assert.equal(new URLSearchParams(twelve).get('shared'), '1');
  const nine = await f.post(Array.from({length: 9}, (_, i) => 'other' + i + '.txt'));
  assert.equal(new URLSearchParams(nine).get('shareFull'), '1');
  assert.equal(f.keys(CACHE).length, 13);
  assert.ok(!f.log.some(x => x[0] === 'deleteCache'));

  // Aggregate byte cap uses only metadata, never reads preexisting raw data.
  f = fixture();
  const sized = await f.post(['first.txt', 'second.txt']);
  const sid = f.receipt(sized);
  const sizedCache = f.storage(CACHE);
  for (const [i, size] of [100 * 1024 * 1024, 50 * 1024 * 1024].entries()) {
    await sizedCache.put('./share-batch-' + sid + '-' + i, new Response('synthetic', {
      headers: {'x-share-size': String(size), 'x-file-name': 'synthetic.txt'}
    }));
  }
  f.log.length = 0;
  const byteFull = await f.post(['third.txt']);
  assert.equal(new URLSearchParams(byteFull).get('shareFull'), '1');
  assert.ok(!f.log.some(x => x[0] === 'blob' || x[0] === 'delete'));
  assert.equal(f.keys(CACHE).length, 3);

  // Activation keeps both legacy and new share caches and offline/PDF data.
  await f.seedLegacy(NOW);
  f.storage('anf-spanish-offline');
  f.storage('anf-spanish-pdf');
  f.storage('anf-spanish-v171');
  let activated;
  f.handlers.activate({waitUntil(p) { activated = p; }});
  await activated;
  assert.ok(f.stores.has(CACHE) && f.stores.has(LEGACY));
  assert.ok(f.stores.has('anf-spanish-offline') && f.stores.has('anf-spanish-pdf'));
  assert.ok(!f.stores.has('anf-spanish-v171'));

  // Reserved raw staging path isn't served by normal GET cache fallback.
  let response;
  f.handlers.fetch({request: {method: 'GET', url: f.keys(CACHE)[0]},
    respondWith(p) { response = p; }});
  assert.equal((await response).status, 404);
  console.log('PASS: ordinary launch, legacy recovery, concurrent shares, fresh confirmation, replay/forgery, cancellation/discard, expiry, partial staging/receipt, aggregate cap, reserved GET.');
}
main().catch(e => { console.error(e); process.exitCode = 1; });

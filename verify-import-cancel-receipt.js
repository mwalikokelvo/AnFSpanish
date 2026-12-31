#!/usr/bin/env node
/* Production import queue + on-device store tests using only original
   synthetic records, held saves and an inert DOM. No browser/profile data.
   Run directly or via verify-book-import.js. */
'use strict';
const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const BI = require('./app/book-import.js');

function deferred() {
  let resolve, reject;
  const promise = new Promise((a, b) => { resolve = a; reject = b; });
  return { promise, resolve, reject };
}
function node(tag, text) {
  return { tag, textContent: text || '', children: [], listeners: {},
    appendChild(n) { this.children.push(n); return n; },
    set innerHTML(_) { this.children = []; },
    setAttribute() {},
    addEventListener(k, fn) { this.listeners[k] = fn; }
  };
}
const pause = () => new Promise(r => setTimeout(r, 0));
async function until(fn, what) {
  for (let i = 0; i < 200; i++) {
    if (fn()) return;
    await pause();
  }
  throw new Error('timed out waiting for ' + what);
}

function setup(books, adapter, parseOverride) {
  const src = fs.readFileSync(__dirname + '/app/app.js', 'utf8');
  const start = src.indexOf('  var IMPORT_ACCEPT =');
  const end = src.indexOf('  /* Global drag-and-drop:', start);
  assert.ok(start >= 0 && end > start, 'actual production queue boundaries');
  const views = { '.imported-queue': node('div'),
    '.imported-status': node('div'), '.imported-cancel': node('button'),
    '.imported-clear': node('button') };
  const store = BI.makeStore(adapter);
  const ctx = vm.createContext({
    document: { querySelector: sel => views[sel] || null },
    el: (tag, cls, text) => node(tag, text),
    Uint8Array, setTimeout,
    bookImport: () => ({ LIMITS: BI.LIMITS,
      parseBook: (name, bytes, _, opts) => parseOverride
        ? parseOverride(name, opts) : Promise.resolve(books[name]),
      store: () => store }),
    pdfUnavailableHere: () => true, extractPdf: () => {},
    renderStories: () => {}, formatDuration: () => '00:00'
  });
  vm.runInContext(src.slice(start, end), ctx);
  return { ctx, store, views,
    add: (...names) => ctx.queueImportedFiles(names.map(name => ({ name, size: 1,
      arrayBuffer: () => Promise.resolve(new ArrayBuffer(1)) }))),
    cancel: () => ctx.cancelImportQueue(),
    rows: () => ctx.importQueue,
    status: () => views['.imported-status'].textContent,
    drained: () => until(() => !ctx.importRunning &&
      !ctx.importQueue.some(i => i.state === 'waiting'), 'queue drain')
  };
}
function book(title) {
  return { title, format: 'TXT', contentHash: 'v2-synthetic-' + title,
    chapters: [{ sentences: ['Texto sintético ' + title + '.'] }], totalSentences: 1 };
}
function archive(...items) {
  return { title: 'Bundle', format: 'ZIP', kind: 'archive',
    items: items.map(item => typeof item === 'string'
      ? { name: item + '.txt', ok: true, book: book(item) } : item) };
}
function heldAdapter(heldTitle, rejectTitle) {
  const memory = BI.memoryAdapter();
  const gate = deferred();
  const writes = [];
  let removals = 0;
  const adapter = Object.assign({}, memory, {
    put(id, meta, chapters, payload) {
      writes.push(meta.title);
      if (meta.title === heldTitle) {
        return gate.promise.then(() => memory.put(id, meta, chapters, payload));
      }
      if (meta.title === rejectTitle) {
        return Promise.reject(new Error('synthetic save refusal'));
      }
      return memory.put(id, meta, chapters, payload);
    },
    remove() { removals++; return Promise.reject(new Error('synthetic rollback refusal')); }
  });
  return { memory, gate, writes, get removals() { return removals; }, adapter };
}

async function verifyTransactionReceipt() {
  /* Execute the real IndexedDB adapter in a fresh VM, with synthetic
     transactions only. A request put is not a committed shelf receipt. */
  let writeTx, putStores = [];
  const db = {
    close() {},
    transaction(stores, mode) {
      const tx = { objectStore(name) {
        return {
          getAll() {
            const request = { result: [] };
            queueMicrotask(() => { request.onsuccess(); tx.oncomplete(); });
            return request;
          },
          put() { putStores.push(name); }
        };
      } };
      if (mode === 'readwrite') writeTx = tx;
      return tx;
    }
  };
  const context = vm.createContext({ module: { exports: {} },
    indexedDB: { open() {
      const request = { result: db };
      queueMicrotask(() => request.onsuccess());
      return request;
    } }
  });
  vm.runInContext(fs.readFileSync(__dirname + '/app/book-import.js', 'utf8'), context);
  let resolved = false;
  const save = context.module.exports.store().save(book('Synthetic transaction'))
    .then(meta => { resolved = true; return meta; });
  await until(() => putStores.length === 2, 'both IndexedDB requests');
  assert.deepStrictEqual(putStores, ['meta', 'chapters']);
  assert.equal(resolved, false, 'put request does not prove commit');
  writeTx.oncomplete();
  assert.equal((await save).title, 'Synthetic transaction');
  assert.equal(resolved, true);
}

async function verifyImportCancelReceipts() {
  // Cancel during a real makeStore save, then deliver its commit receipt.
  const held = heldAdapter('A');
  const q = setup({ 'a.txt': book('A'), 'b.txt': book('B') }, held.adapter);
  q.add('a.txt', 'b.txt');
  await until(() => held.writes.length === 1, 'held save');
  q.cancel();
  const pendingMessage = q.rows()[0].msg;
  held.gate.resolve();
  await q.drained();
  assert.deepStrictEqual((await q.store.list()).map(m => m.title), ['A']);
  assert.deepStrictEqual(held.writes, ['A'], 'unstarted save must stop');
  assert.equal(held.removals, 0, 'cancel may never attempt to delete a committed book');
  assert.doesNotMatch(pendingMessage, /nothing will be saved/i);
  assert.match(q.rows()[0].msg, /A/);
  assert.match(q.rows()[0].msg, /kept/i);
  assert.doesNotMatch(q.rows()[0].msg, /nothing was saved|no new books were saved/i);
  assert.match(q.status(), /1 book imported/);
  assert.match(q.status(), /1 .*not started/i);

  // Cancel before any save; parser yields later, no writes/unknown result.
  const parseGate = deferred();
  const before = heldAdapter();
  const qb = setup({}, before.adapter, () => parseGate.promise);
  qb.add('before.txt'); qb.cancel(); parseGate.resolve(book('Before'));
  await qb.drained();
  assert.deepStrictEqual(before.writes, []);
  assert.equal(before.removals, 0);
  assert.match(qb.rows()[0].msg, /no new books were saved|nothing was saved/i);
  assert.match(qb.status(), /0 books imported/);
  assert.match(qb.status(), /1 .*not started/i);

  // ZIP cancellation mid-save: keep pre-existing duplicate and its progress,
  // retain newly committed book, skip unstarted entry, preserve failed parser receipt.
  const mid = heldAdapter('New');
  const qm = setup({ 'bundle.zip': archive('Existing', 'New', 'Later',
    { name: 'broken.txt', ok: false, error: 'synthetic unreadable' }) }, mid.adapter);
  const existing = await qm.store.save(book('Existing'));
  await qm.store.setProgress(existing.id, { chapter: 2, sentence: 4, doneSentences: 1 });
  mid.writes.length = 0;
  qm.add('bundle.zip');
  await until(() => mid.writes.includes('New'), 'ZIP held save');
  qm.cancel(); mid.gate.resolve();
  await qm.drained();
  assert.equal(mid.removals, 0);
  assert.deepStrictEqual(mid.writes, ['New']);
  assert.deepStrictEqual((await qm.store.list()).map(m => m.title).sort(), ['Existing', 'New']);
  assert.equal((await qm.store.get(existing.id)).meta.progress.sentence, 4);
  const partial = qm.rows()[0].msg;
  assert.match(partial, /Existing.*already on your shelf/i);
  assert.match(partial, /New.*imported/i);
  assert.match(partial, /Later.*not started/i);
  assert.match(partial, /broken\.txt.*synthetic unreadable/i);
  assert.match(qm.status(), /1 book imported/);
  assert.match(qm.status(), /1 already on your shelf/);
  assert.match(qm.status(), /1 .*not started/i);
  assert.match(qm.status(), /1 .*could not be imported/i);

  // Failed second ZIP commit: earlier commit counted, failed outcome unknown,
  // remaining entries not started. Retry is possible without deleting earlier data.
  const failed = heldAdapter(null, 'Unknown');
  const qf = setup({ 'failure.zip': archive('Kept', 'Unknown', 'Unstarted'),
    'after.txt': book('After') }, failed.adapter);
  qf.add('failure.zip', 'after.txt');
  await qf.drained();
  assert.equal(failed.removals, 0);
  assert.deepStrictEqual(failed.writes, ['Kept', 'Unknown', 'After']);
  assert.deepStrictEqual((await qf.store.list()).map(m => m.title).sort(), ['After', 'Kept']);
  assert.match(qf.rows()[0].msg, /Kept.*imported/i);
  assert.match(qf.rows()[0].msg, /Unknown.*could not be confirmed/i);
  assert.match(qf.rows()[0].msg, /Unstarted.*not started/i);
  assert.match(qf.status(), /2 books imported/);
  assert.match(qf.status(), /1 .*not started/i);
  assert.match(qf.status(), /1 .*could not be confirmed/i);
  assert.doesNotMatch(qf.rows()[0].msg, /nothing was saved/i);

  // Cancel + failed current save: the result remains unknown, not zero.
  const uncertain = heldAdapter('Maybe');
  const qu = setup({ 'maybe.txt': book('Maybe') }, uncertain.adapter);
  qu.add('maybe.txt');
  await until(() => uncertain.writes.length === 1, 'uncertain save');
  qu.cancel(); uncertain.gate.reject(new Error('synthetic commit result unavailable'));
  await qu.drained();
  assert.equal(uncertain.removals, 0);
  assert.match(qu.rows()[0].msg, /could not be confirmed/i);
  assert.doesNotMatch(qu.rows()[0].msg, /nothing was saved|no new books were saved/i);
  assert.match(qu.status(), /no new imports confirmed/i);
  assert.match(qu.status(), /1 .*could not be confirmed/i);

  // Retrying a partially cancelled ZIP joins a new receipt and dedupes
  // the already committed entry; no old count/progress gets rewritten.
  const first = heldAdapter('First');
  const qr = setup({ 'retry.zip': archive('First', 'Second') }, first.adapter);
  qr.add('retry.zip');
  await until(() => first.writes.length === 1, 'held retry source');
  qr.cancel(); first.gate.resolve(); await qr.drained();
  const committed = (await qr.store.list())[0];
  await qr.store.setProgress(committed.id, { chapter: 0, sentence: 9, doneSentences: 1 });
  const retry = qr.views['.imported-queue'].children[0].children.find(n => n.tag === 'button');
  assert.equal(retry.disabled, false);
  retry.listeners.click();
  await qr.drained();
  assert.deepStrictEqual(first.writes, ['First', 'Second']);
  assert.equal(first.removals, 0);
  assert.match(qr.status(), /1 book imported/);
  assert.match(qr.status(), /1 already on your shelf/);
  assert.doesNotMatch(qr.status(), /not started/);
  assert.equal((await qr.store.get(committed.id)).meta.progress.sentence, 9);

  // Ordinary successful ZIP + duplicate counts actual member receipts,
  // not just one archive, and preserves existing progress.
  const success = heldAdapter();
  const qs = setup({ 'ok.zip': archive('One', 'Two', 'Existing') }, success.adapter);
  const dup = await qs.store.save(book('Existing'));
  await qs.store.setProgress(dup.id, { chapter: 0, sentence: 7, doneSentences: 1 });
  success.writes.length = 0;
  qs.add('ok.zip'); await qs.drained();
  assert.deepStrictEqual(success.writes, ['One', 'Two']);
  assert.equal(qs.rows()[0].state, 'done');
  assert.match(qs.status(), /2 books imported/);
  assert.match(qs.status(), /1 already on your shelf/);
  assert.equal((await qs.store.get(dup.id)).meta.progress.sentence, 7);
  assert.equal(success.removals, 0);

  await verifyTransactionReceipt();
  console.log('ok - actual import queue: committed cancel, pre-save cancel, partial ZIP, unknown save, retry/duplicate receipts and transaction completion');
}
module.exports = verifyImportCancelReceipts;
if (require.main === module) verifyImportCancelReceipts().catch(e => {
  console.error(e); process.exitCode = 1;
});

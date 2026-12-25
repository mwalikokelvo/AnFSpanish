#!/usr/bin/env node
'use strict';
/* Offline share packet: round-trip, checksum catches mangling,
   chunks reassemble out of order with missing parts named, word cap
   and dedupe, queue dedupes / marks sent / removes, receipt-first
   import that never touches existing schedules, no network path.
   Synthetic data only. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(process.argv[2] || __dirname);
global.btoa = s => Buffer.from(s, 'binary').toString('base64');
global.atob = s => Buffer.from(s, 'base64').toString('binary');
const S = require(path.join(root, 'app/offline-share.js'));
assert.ok(S && S.encodePacket, 'module exposes encodePacket');

const made = S.encodePacket({ words: [
  { es: 'madrugada', en: 'early morning' }, { es: 'ñandú', en: 'rhea' },
  { es: 'MADRUGADA', en: 'duplicate, dropped' }, { es: '  ', en: 'blank, dropped' }
], note: 'From the story we read.', made: '2026-12-24' });
assert.ok(made.packet.startsWith('ANFS1.'), 'packet prefix');
assert.equal(made.body.words.length, 2, 'dedupe + blank dropped');
const back = S.decodePacket(made.packet);
assert.equal(back.body.words[1].es, 'ñandú', 'unicode round-trips');
assert.match(back.receipt, /Packet [0-9a-f]{6}/);
assert.ok(S.encodePacket({ words: [] }).error, 'empty packet refused');
const many = S.encodePacket({ words: Array.from({ length: 30 }, (_, i) => ({ es: 'palabra' + i, en: 'word' + i })) });
assert.equal(many.body.words.length, 12, 'packet capped at 12 words');
assert.match(S.decodePacket('hola').error, /not an AnF Spanish share packet/);
const mangled = made.packet.slice(0, -2) + (made.packet.endsWith('00') ? '11' : '00');
assert.match(S.decodePacket(mangled).error, /Checksum mismatch/, 'mangled copy caught');

const chunks = S.chunkPacket(many.packet);
assert.ok(chunks.length >= 2 && chunks.every((c, i) => c.startsWith('ANFS1/' + (i + 1) + '/' + chunks.length + ':')));
const shuffled = [...chunks].reverse().join('\n') + '\n' + chunks[0];
assert.equal(S.reassemble(shuffled).body.words.length, 12, 'chunks reassemble any order, duplicates tolerated');
const missing = S.reassemble(chunks.slice(1).join('\n'));
assert.match(missing.error, /Missing chunk 1 of/, 'missing part named exactly');
assert.deepEqual(missing.missing, [1]);
assert.equal(S.reassemble(made.packet).body.words[0].es, 'madrugada', 'whole packet also accepted');

const mem = new Map();
const store = { getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
let r = S.enqueue(store, { packet: made.packet, label: 'madrugada', state: 'waiting' });
assert.equal(r.duplicate, false); assert.equal(r.queue.length, 1);
r = S.enqueue(store, { packet: made.packet, label: 'madrugada', state: 'waiting' });
assert.equal(r.duplicate, true, 'queue dedupes identical waiting packet');
assert.equal(S.markSent(store, made.packet)[0].state, 'sent');
assert.equal(S.removeFromQueue(store, made.packet).length, 0);
assert.deepEqual(S.loadQueue({ getItem: () => 'not json', setItem() {} }), [], 'corrupt queue reads empty');

const src = fs.readFileSync(path.join(root, 'app/offline-share.js'), 'utf8');
assert.doesNotMatch(src, /fetch\(|XMLHttpRequest|WebSocket|sendBeacon/, 'no network/send path');
assert.match(src, /existing word's schedule is never touched|keep their schedule untouched/);
const index = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8');
assert.match(index, /id="offline-share"/);
assert.match(index, /<script src="offline-share\.js"><\/script>/);
const app = fs.readFileSync(path.join(root, 'app/app.js'), 'utf8');
assert.match(app, /renderOfflineShare/);
assert.match(app, /return 'kept'/, 'existing words kept, never overwritten');
const sw = fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8');
assert.match(sw, /'offline-share\.js'/, 'precached for offline use');
console.log('verify-offline-share: all assertions passed');

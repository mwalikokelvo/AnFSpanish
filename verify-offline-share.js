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


/* --- #173 follow-up repairs: private session, receipt binding,
   queue reopen, selectable range, honest storage, standalone --- */
assert.equal(S.cleanWords(Array.from({length:24},(_,i)=>({es:'w'+i,en:'x'})),24).length,24,
  'all 24 listed words selectable');
assert.equal(S.cleanWords(Array.from({length:24},(_,i)=>({es:'w'+i,en:'x'}))).length,12,
  'packet cap still 12 by default');
const pktA = S.encodePacket({words:[{es:'ventana',en:'window'}],made:'2026-12-25'});
const pktB = S.encodePacket({words:[{es:'puerta',en:'door'}],made:'2026-12-25'});
assert.equal(S.reassemble(pktA.packet).packet, pktA.packet, 'checked packet carried with preview');
assert.equal(S.reassemble(S.chunkPacket(pktA.packet).join('\n')).packet, pktA.packet,
  'chunked packet reassembles to the exact checked packet');
const broken = { getItem: () => null, setItem: () => { throw new Error('full'); } };
assert.equal(S.enqueue(broken,{packet:pktA.packet,label:'x',state:'waiting'}).saved,false,
  'storage failure reported, not claimed queued');

/* Minimal DOM stub to exercise mount() for real (synthetic only). */
class El {
  constructor(tag){ this.tagName=tag; this.children=[]; this.listeners={}; this.hidden=false;
    this.value=''; this.checked=false; this._text=''; }
  set textContent(v){ this._text=String(v); this.children=[]; }
  get textContent(){ return this._text + this.children.map(c=>c.textContent||'').join(''); }
  appendChild(c){ this.children.push(c); return c; }
  replaceChildren(...cs){ this.children=cs; this._text=''; }
  setAttribute(){}
  addEventListener(ev,fn){ (this.listeners[ev] ||= []).push(fn); }
  fire(ev){ (this.listeners[ev]||[]).forEach(fn=>fn()); }
  click(){ this.fire('click'); }
  select(){}
  findAll(pred,out=[]){ if(pred(this)) out.push(this); this.children.forEach(c=>c.findAll&&c.findAll(pred,out)); return out; }
}
global.document = { createElement: t => new El(t),
  createTextNode: t => { const e=new El('#text'); e._text=t; return e; } };
/* node provides navigator; clipboard absent is fine */
function mountPanel(opts){
  const host=new El('section');
  const mem=new Map(opts.seed||[]);
  const store={ getItem:k=>mem.get(k)??null, setItem:(k,v)=>mem.set(k,v) };
  const added=[];
  S.mount(host,{ words:opts.words||[{es:'ventana',en:'window'}],
    addWord:opts.addWord||((es,en)=>{ added.push(es); return 'added'; }),
    store, shouldPersist:()=>opts.persist!==false });
  const btn=t=>host.findAll(e=>e.tagName==='button'&&e.textContent===t)[0];
  const status=()=>host.findAll(e=>e.tagName==='p').map(e=>e.textContent).join(' | ');
  return {host,mem,store,added,btn,status,
    boxes:host.findAll(e=>e.tagName==='input'&&e.type==='checkbox'),
    areas:host.findAll(e=>e.tagName==='textarea')};
}
/* Private: make+copy allowed in the moment, nothing persisted. */
let P=mountPanel({persist:false});
P.boxes[0].checked=true; P.btn('Make packet & queue it').click();
assert.equal(P.mem.size,0,'private: packet not queued/saved');
assert.match(P.status(),/Private session: nothing is saved/,'private make named honestly');
assert.ok(P.areas[0].value.startsWith('ANFS1.'),'private: packet still copyable now');
P.areas[1].value=pktB.packet; P.btn('Check packet').click();
P.btn('Confirm & add new words').click();
assert.deepEqual(P.added,[],'private: no card imported');
assert.equal(P.mem.size,0,'private: no receipt logged');
assert.match(P.status(),/Nothing was added or logged/);
/* Receipt binding: check A, paste B, confirm imports+logs A only;
   editing after check invalidates the preview. */
let Q=mountPanel({});
Q.areas[1].value=pktA.packet; Q.btn('Check packet').click();
Q.areas[1].value=pktB.packet; Q.areas[1].fire('input');
assert.match(Q.status(),/Packet changed — check it again/,'edit invalidates preview');
assert.equal(Q.btn('Confirm & add new words'),undefined,'stale confirm gone after edit');
Q.areas[1].value=pktA.packet; Q.btn('Check packet').click();
Q.areas[1].value=pktB.packet; /* no input event: handler must still use checked A */
Q.btn('Confirm & add new words').click();
assert.deepEqual(Q.added,['ventana'],'imports the checked packet, not the edited input');
assert.equal(S.loadQueue(Q.store)[0].packet,pktA.packet,'receipt bound to checked packet');
/* Queue reopen after remount + selectable 13th word + >12 refusal. */
let R=mountPanel({words:Array.from({length:24},(_,i)=>({es:'palabra'+i,en:'word'+i})),
  seed:[[S.QUEUE_KEY,JSON.stringify([{packet:pktA.packet,label:'ventana',state:'waiting',day:'2026-12-25'}])]]});
assert.equal(R.boxes.length,24,'words 13-24 selectable');
R.btn('Open packet').click();
assert.equal(R.areas[0].value,pktA.packet,'queued packet reopened exactly for copying/chunking');
R.boxes.forEach((b,i)=>b.checked=i<13); R.btn('Make packet & queue it').click();
assert.match(R.status(),/Tick at most 12/,'over-cap selection refused honestly, not truncated');
R.boxes.forEach((b,i)=>b.checked=i===23); R.btn('Make packet & queue it').click();
assert.match(R.status(),/Packet queued/,'24th word can travel in a one-word packet');
/* Private queue mutation blocked. */
let V=mountPanel({persist:false,
  seed:[[S.QUEUE_KEY,JSON.stringify([{packet:pktA.packet,label:'ventana',state:'waiting',day:'2026-12-25'}])]]});
V.btn('Mark sent').click();
assert.equal(S.loadQueue(V.store)[0].state,'waiting','private: queue not mutated');
assert.match(V.status(),/queue was not changed/);
const builder=fs.readFileSync(path.join(root,'build-single-file.py'),'utf8');
assert.match(builder,/offline-share\.js/,'standalone builder embeds offline-share');
assert.match(app,/shouldPersist/,'app wires the private-session gate into the panel');


/* Mode transition: stale packet/preview cleared, fresh explicit action
   required in the new mode (both directions). */
const mode={persist:true};
let M=mountPanel(mode);
M.boxes[0].checked=true; M.btn('Make packet & queue it').click();
assert.ok(M.areas[0].value.startsWith('ANFS1.'),'ordinary packet made');
mode.persist=false;
M.btn('Copy packet').click();
assert.equal(M.areas[0].value,'','mode change clears stale packet output');
assert.match(M.status(),/Session mode changed/);
M.boxes[0].checked=true; M.btn('Make packet & queue it').click();
assert.ok(M.areas[0].value.startsWith('ANFS1.'),'fresh private packet after explicit make');
assert.equal(S.loadQueue(M.store).length,1,'only the ordinary packet was queued');
M.areas[1].value=pktB.packet; M.btn('Check packet').click();
mode.persist=true;
M.btn('Confirm & add new words').click();
assert.deepEqual(M.added,[],'preview from private mode cannot import after toggle');
assert.match(M.status(),/Session mode changed/);
/* Partial durable failure distinguished, never claimed added. */
let F=mountPanel({addWord:es=>es==='ventana'?'added':'failed'});
F.areas[1].value=S.encodePacket({words:[{es:'ventana',en:'window'},{es:'puerta',en:'door'}],made:'2026-12-25'}).packet;
F.btn('Check packet').click(); F.btn('Confirm & add new words').click();
assert.match(F.status(),/1 new word added, 0 already yours/);
assert.match(F.status(),/1 could NOT be saved.*not added/,'partial failure named');
assert.match(builder,/safe-links\.js/,'standalone embeds the privacy helper');
console.log('verify-offline-share: all assertions passed');

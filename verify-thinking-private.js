'use strict';
/* Deterministic DOM/storage contract for the actual Thinking entry and feedback.
   Rendered browser, native device and speech behavior are separate evidence. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(process.argv[2] || __dirname);
const app = fs.readFileSync(path.join(root, 'app/app.js'), 'utf8');
const start = app.indexOf('  var thinkLesson = null;');
const end = app.indexOf('  /* ----- v6.3: frequency sentence deck', start);
assert(start >= 0 && end > start);
class Node {
  constructor(tag, cls, text) { this.tag = tag; this.className = cls || ''; this._text = text || ''; this.children = []; this.events = {}; this.hidden = false; }
  appendChild(node) { this.children.push(node); return node; }
  set innerHTML(value) { assert.equal(value, ''); this.children = []; this._text = ''; }
  get textContent() { return this._text + this.children.map(n => n.textContent).join(''); }
  set textContent(text) { this._text = text; this.children = []; }
  setAttribute() {}
  addEventListener(name, fn) { this.events[name] = fn; }
  click() { this.events.click(); }
  contains(node) { return node === this || this.children.some(n => n.contains(node)); }
  all(pred) { return [this, ...this.children.flatMap(n => n.all(() => true))].filter(pred); }
  querySelector(sel) { return this.all(n => n.className.split(' ').includes(sel.slice(1)))[0] || null; }
}
const list = new Node('div'), box = new Node('div'), store = new Map();
let privateMode = false, generation = 0, visible = true, deny = false;
const helper = { shouldPersist: () => !privateMode, privateSessionGeneration: () => generation };
const listeners = {};
const localStorage = {
  getItem: k => store.has(k) ? store.get(k) : null,
  setItem: (k, v) => { if (deny) throw new Error('synthetic quota'); store.set(k, v); }
};
const steps = [1,2,3].map(n => ({x:'idea '+n,p:'prompt '+n,m:'model '+n,w:'reason '+n}));
const window = { AnFSpanishSafe: helper, addEventListener: (type, fn) => listeners[type] = fn };
const context = vm.createContext({
  window, document:{ querySelector: () => visible ? {} : null },
  $: id => id === 'think-list' ? list : box,
  el: (tag, cls, text) => new Node(tag, cls, text), localStorage,
  storeGet: (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) || fallback; } catch { return fallback; } },
  ANF_V6:{ THINKING:[{id:'th1',title:'First',intro:'Start',steps},{id:'th2',title:'Second',intro:'Start',steps}] },
  speak: () => { throw new Error('no speech should start'); }
});
vm.runInContext(app.slice(start,end), context);
const enter = () => context.renderThink();
const button = (node, text, index=0) => { const b=node.all(n=>n.tag==='button'&&n.textContent===text)[index]; assert(b,text); return b; };
const open = (index=0, text='Start the lesson') => button(list,text,index).click();
const reveal = () => button(box,'I said it — show the answer').click();
const feedback = (text='I got it') => button(box,text).click();
const key = 'anf-spanish-thinking';
const value = () => localStorage.getItem(key);
function changeMode(on, announce=false) { privateMode=on; if(on) generation++; if(announce) listeners['anf-private-session-change'](); }

changeMode(true); enter();open();reveal();const oldPrivate=button(box,'I got it');feedback();
assert.equal(value(),null);assert.match(box.textContent,/not saved/);assert.match(box.textContent,/step 2 of 3/);
oldPrivate.click();assert.match(box.textContent,/step 2 of 3/);assert.equal(value(),null);
reveal();feedback('Close — I see it now');reveal();feedback('I missed it');assert.match(box.textContent,/done/);assert.match(box.textContent,/not saved/);assert.equal(value(),null);
const oldRestart=button(box,'Do it again from the top');changeMode(false,true);oldRestart.click();assert(box.hidden);assert.equal(value(),null);
enter();open();reveal();feedback();assert.equal(value(),'{"th1":1}');assert.match(box.textContent,/Step saved/);
reveal();const stale=button(box,'I got it');changeMode(true);changeMode(false);stale.click();assert.equal(value(),'{"th1":1}');assert(box.hidden);
enter();open(0,'Continue');reveal();const staleHidden=button(box,'I got it');visible=false;staleHidden.click();assert.equal(value(),'{"th1":1}');visible=true;
enter();open(0);reveal();const detached=button(box,'I got it');open(0,'Continue');detached.click();assert.equal(value(),'{"th1":1}');
reveal();deny=true;feedback();assert.match(box.textContent,/not saved.*Try again/);assert.equal(value(),'{"th1":1}');deny=false;feedback('Close — I see it now');assert.equal(value(),'{"th1":2}');
store.set(key,'{"th1":"2","th2":1}');enter();open();reveal();feedback();assert.equal(value(),'{"th1":1,"th2":1}');
store.set(key,'{"th1":999,"th2":1}');enter();open();reveal();feedback();assert.equal(value(),'{"th1":1,"th2":1}');
store.set(key,'corrupt');enter();open();reveal();feedback();assert.equal(value(),'corrupt');assert.match(box.textContent,/not saved/);
delete window.AnFSpanishSafe;enter();open();reveal();feedback();assert.equal(value(),'corrupt');assert.match(box.textContent,/not saved/);
console.log('Thinking privacy: active private, ephemeral completion, all feedback labels, detached/hidden/stale generation, truthful ordinary save and quota retry, malformed/missing helper PASS');

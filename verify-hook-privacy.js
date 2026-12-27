'use strict';
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const key = 'anf-hook-planned-v2', old = 'anf-hook-planned-v1';
const HP = require('./app/hook-planned.js'), backup = require('./app/progress-backup.js');
function storage(initial = {}) {
  const m = new Map(Object.entries(initial));
  return {m, getItem(k) {return m.get(k) ?? null;}, setItem(k,v) {if(this.fail) throw Error('refused');m.set(k,v);}, removeItem(k) {m.delete(k);}};
}
function node(tag, text='') { return {tag,textContent:text,children:[], events:{}, classList:{toggle(){}},setAttribute(){}, appendChild(n){this.children.push(n);return n;},addEventListener(k,f){this.events[k]=f;},dispatchEvent(e){this.lastEvent=e.type;}, focus(){this.focused=true;},scrollIntoView(){},set innerHTML(v){this.children=[];}}; }
function fixture() {
  const nodes = Object.fromEntries(['hook-planned-stage','hook-planned-chips','hook-planned-progress','hook-planned-note','selftalk-input'].map(id=>[id,node('div')]));
  const store = storage({[old]:'{"done":{"comida":6},"gotIt":{"comida":6}}'});
  const voices=[{lang:'es-MX',localService:false},{lang:'es-ES',localService:true},{lang:'es-MX',localService:true},{lang:'es-AR',localService:true}];
  let calls=[];
  const s={getVoices:()=>voices,cancel(){},speak(u){calls.push(u);}};
  const listeners={};
  const w={localStorage:store, sessionStorage:storage(), speechSynthesis:s,
    Event:function(type){this.type=type;},
    addEventListener(type,cb){(listeners[type] ||= []).push(cb);},
    dispatchEvent(e){for(const cb of listeners[e.type]||[])cb(e);}};
  vm.runInNewContext(fs.readFileSync(__dirname+'/app/safe-links.js','utf8'),{window:w});
  const context={window:w,document:{readyState:'complete',getElementById:id=>nodes[id],createElement:tag=>node(tag)},speechSynthesis:s,SpeechSynthesisUtterance:function(text){this.text=text;},Event:function(type){this.type=type;}};
  vm.runInNewContext(fs.readFileSync(__dirname+'/app/hook-planned.js','utf8'),context);
  function click(label){function find(n){if(n.tag==='button' && n.textContent===label)return n;for(const ch of n.children){let r=find(ch);if(r)return r;}} let b=find(nodes['hook-planned-stage']);assert.ok(b,label);b.events.click();}
  function finishStarted(){click('I said it — next');click('I said it — next');click('Now my planned answer');click('Reveal: Primero…');click('Reveal: También…');click('Reveal: Y otra cosa…');click('Hide the script — say it from memory');click('I said it all');}
  function finish(first=true){if(first)click('Start: La comida · Food');else click('Run it again');finishStarted();}
  return {nodes,w,store,calls,voices,click,finish,finishStarted};
}
const mixed = fixture(), safe = mixed.w.AnFSpanishSafe;
safe.setPrivateSession(true);
mixed.click('Start: La comida · Food');safe.setPrivateSession(false);
mixed.finishStarted();assert.equal(mixed.store.getItem(key),null,'private start cannot become saved');
mixed.click('Run it again');safe.setPrivateSession(true);
mixed.click('Hear');safe.setPrivateSession(false);mixed.finishStarted();
assert.equal(mixed.store.getItem(key),null,'private Hear taints normal attempt');
mixed.click('Run it again');safe.setPrivateSession(true);safe.setPrivateSession(false);
mixed.finishStarted();assert.equal(mixed.store.getItem(key),null,'private toggle entirely between drill actions taints attempt');
mixed.finish(false);assert.equal(JSON.parse(mixed.store.getItem(key)).done.comida,1,'explicit fresh normal attempt saves only itself');
const f=fixture();
f.w.AnFSpanishSafe.shouldPersist=()=>false;
f.finish();assert.equal(f.store.getItem(key),null);assert.equal(f.store.getItem(old),'{"done":{"comida":6},"gotIt":{"comida":6}}');
f.w.AnFSpanishSafe.shouldPersist=()=>true;f.finish(false);
assert.equal(JSON.parse(f.store.getItem(key)).done.comida,1);
f.w.AnFSpanishSafe.shouldPersist=()=>{throw Error('missing');};f.finish(false);assert.equal(JSON.parse(f.store.getItem(key)).done.comida,1);
delete f.w.AnFSpanishSafe;f.finish(false);assert.equal(JSON.parse(f.store.getItem(key)).done.comida,1);
f.w.AnFSpanishSafe={shouldPersist:()=>true};
const goodRead=f.store.getItem;f.store.getItem=function(k){if(k===key)throw Error('unreadable');return goodRead.call(this,k);};
f.finish(false);f.store.getItem=goodRead;assert.equal(JSON.parse(f.store.getItem(key)).done.comida,1);
f.store.fail=true;f.finish(false);assert.match(f.nodes['hook-planned-progress'].textContent,/Could not save/);f.store.fail=false;
f.nodes['selftalk-input'].value='Draft sin borrar';f.click('Put my script in Your answer above');assert.equal(f.nodes['selftalk-input'].value,'Draft sin borrar '+HP.myLines('comida'));assert.equal(f.nodes['selftalk-input'].lastEvent,'input');
f.store.setItem(key,JSON.stringify({done:{comida:4},gotIt:{comida:3}}));f.finish(false);assert.equal(JSON.parse(f.store.getItem(key)).done.comida,5);
f.click('Run it again');f.store.setItem('anf-spanish-voice','ar');f.click('Hear');assert.equal(f.calls[0].voice.lang,'es-AR');assert.equal(f.calls[0].voice.localService,true);f.voices.splice(0);f.click('Hear');assert.equal(f.calls.length,1);
const x=backup.exportProgress(f.store).file;assert.ok(x.stores[key]);assert.ok(!x.stores[old]);const parsed=backup.parseProgress(JSON.stringify(x));const dst=storage({[key]:JSON.stringify({done:{comida:3},gotIt:{comida:2}}),[old]:'legacy'});backup.applyProgress(dst,parsed,'merge');assert.deepEqual(JSON.parse(dst.getItem(key)),{done:{comida:5},gotIt:{comida:4}});assert.equal(dst.getItem(old),'legacy');
const corrupt = storage({[key]:'{"done":{"comida":"bad"},"gotIt":{}}','anf-spanish-points':'{"total":7}',[old]:'legacy'});
let beforeCorrupt = [...corrupt.m.entries()];const restore = {...parsed,stores:{...parsed.stores,'anf-spanish-points':{total:99}}};
assert.throws(()=>backup.applyProgress(corrupt,restore,'merge'),/unreadable/);
assert.deepEqual([...corrupt.m.entries()],beforeCorrupt);
assert.throws(()=>HP.validateProgress({done:{evil:1},gotIt:{}}));assert.throws(()=>HP.validateProgress({done:{comida:0},gotIt:{comida:1}}));assert.throws(()=>HP.validateProgress({done:{comida:1},gotIt:{},prose:'private'}));
console.log('actual DOM privacy, draft, local voice, backup verification PASS');

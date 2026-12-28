'use strict';
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const key = 'anf-hook-planned-v3', old = 'anf-hook-planned-v1', v2 = 'anf-hook-planned-v2';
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
  function finishStarted(){click('I said it — next');click('I said it — next');click('Now my planned answer');click('Reveal: Primero…');click('Reveal: También…');click('Reveal: Y otra cosa…');click('Hide the script — say it from memory');click('I said it all');click('I answered out loud');}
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
f.store.setItem(key,JSON.stringify({done:{comida:4},gotIt:{comida:3},due:{},streak:{},history:[]}));f.finish(false);assert.equal(JSON.parse(f.store.getItem(key)).done.comida,5);
f.click('Run it again');f.store.setItem('anf-spanish-voice','ar');f.click('Hear');assert.equal(f.calls[0].voice.lang,'es-AR');assert.equal(f.calls[0].voice.localService,true);f.voices.splice(0);f.click('Hear');assert.equal(f.calls.length,1);
const x=backup.exportProgress(f.store).file;assert.ok(x.stores[key]);assert.ok(!x.stores[old]);const parsed=backup.parseProgress(JSON.stringify(x));const dst=storage({[key]:JSON.stringify({done:{comida:3},gotIt:{comida:2},due:{},streak:{},history:[]}),[old]:'legacy'});backup.applyProgress(dst,parsed,'merge');const mergedHook=JSON.parse(dst.getItem(key));assert.equal(mergedHook.done.comida,5);assert.equal(mergedHook.gotIt.comida,4);assert.ok(Array.isArray(mergedHook.history));assert.equal(dst.getItem(old),'legacy');
const corrupt = storage({[key]:'{"done":{"comida":"bad"},"gotIt":{}}','anf-spanish-points':'{"total":7}',[old]:'legacy'});
let beforeCorrupt = [...corrupt.m.entries()];const restore = {...parsed,stores:{...parsed.stores,'anf-spanish-points':{total:99}}};
assert.throws(()=>backup.applyProgress(corrupt,restore,'merge'),/unreadable/);
assert.deepEqual([...corrupt.m.entries()],beforeCorrupt);
assert.throws(()=>HP.validateProgress({done:{evil:1},gotIt:{}}));assert.throws(()=>HP.validateProgress({done:{comida:0},gotIt:{comida:1}}));assert.throws(()=>HP.validateProgress({done:{comida:1},gotIt:{},prose:'private'}));
console.log('actual DOM privacy, draft, local voice, backup verification PASS');

// v2 counts (saved under the privacy gate) migrate/export/import as v3;
// v1 counts stay excluded everywhere.
const legacyOnly = storage({[v2]:JSON.stringify({done:{comida:2},gotIt:{comida:1}}),[old]:'{"done":{"comida":9},"gotIt":{"comida":9}}'});
const legacyFile = backup.exportProgress(legacyOnly).file;
assert.ok(legacyFile.stores[key] && !legacyFile.stores[v2] && !legacyFile.stores[old]);
assert.equal(legacyFile.stores[key].done.comida,2);
const dstV2 = storage({[v2]:JSON.stringify({done:{comida:7},gotIt:{comida:7}})});
backup.applyProgress(dstV2,backup.parseProgress(JSON.stringify(legacyFile)),'merge');
assert.equal(JSON.parse(dstV2.getItem(key)).done.comida,7,'merge keeps unmigrated v2 counts');
assert.equal(dstV2.getItem(v2),null,'merge writing v3 retires legacy v2');
assert.throws(()=>HP.validateProgress({done:{comida:1},gotIt:{},history:[{d:1,id:'comida',r:1,prose:'x'}]}));

// Legacy v2 is retired after a confirmed v3 write — in saveResult and
// in backup Replace — so stale counts cannot resurrect; a failed
// import rolls the legacy key back too.
const mig=fixture();
mig.store.setItem(v2,JSON.stringify({done:{comida:2},gotIt:{comida:1}}));
mig.finish();
assert.equal(JSON.parse(mig.store.getItem(key)).done.comida,3,'migrated v2 counts kept in v3');
assert.equal(mig.store.getItem(v2),null,'saveResult retires legacy v2 after v3 write');
assert.equal(mig.store.getItem(old),'{"done":{"comida":6},"gotIt":{"comida":6}}','v1 still untouched');
const dstReplace=storage({[v2]:JSON.stringify({done:{comida:50},gotIt:{comida:50}})});
backup.applyProgress(dstReplace,backup.parseProgress(JSON.stringify(legacyFile)),'replace');
assert.equal(JSON.parse(dstReplace.getItem(key)).done.comida,2,'replace writes file counts');
assert.equal(dstReplace.getItem(v2),null,'replace writing v3 retires legacy v2');
const dstRollback=storage({[v2]:JSON.stringify({done:{comida:50},gotIt:{comida:50}})});
dstRollback.removeItem=k=>{if(k===v2)throw Error('refused');dstRollback.m.delete(k);};
assert.throws(()=>backup.applyProgress(dstRollback,backup.parseProgress(JSON.stringify(legacyFile)),'replace'),/put back/);
assert.equal(dstRollback.getItem(key),null,'failed import rolls v3 back');
assert.equal(JSON.parse(dstRollback.getItem(v2)).done.comida,50,'failed import restores legacy v2');

// Private mode says practice is not saved (no misleading 0-of-12), and
// a stale Saved note is cleared when the next run starts.
const priv=fixture();
priv.w.AnFSpanishSafe.shouldPersist=()=>false;
priv.click('Start: La comida · Food');
assert.match(priv.nodes['hook-planned-progress'].textContent,/Practice is not saved in this session/);
assert.doesNotMatch(priv.nodes['hook-planned-progress'].textContent,/0 of 12/);
const stale=fixture();
stale.finish();
assert.match(stale.nodes['hook-planned-progress'].textContent,/Saved\. Next recall/);
stale.click('Run it again');
assert.doesNotMatch(stale.nodes['hook-planned-progress'].textContent,/Saved\. Next recall/,'stale Saved note cleared on again');
console.log('reviewer fixes: strict shape, multiset merge, v2 retirement, private copy PASS');

// Actual schema-1 export generated by pre-#195 source a5ea6b3f with
// actual v2 hook validator 7fe42364 (synthetic counts only).
const oldExport = {
  format:'anf-spanish-progress',app:'anf-spanish',schemaVersion:1,
  exportedAt:'2026-12-27T00:00:00.000Z',
  stores:{[v2]:{done:{comida:2},gotIt:{comida:1}}},
  checksum:'2bb9030896c2e957'
};
const oldParsed = backup.parseProgress(JSON.stringify(oldExport));
assert.deepEqual(oldParsed.stores[key],{done:{comida:2},gotIt:{comida:1},due:{},streak:{},history:[]});
assert.equal(oldParsed.stores[v2],undefined);
for (const mode of ['merge','replace']) {
  const previous = storage({[v2]:JSON.stringify({done:{comida:7},gotIt:{comida:3}}),[old]:'legacy v1'});
  backup.applyProgress(previous,oldParsed,mode);
  assert.equal(JSON.parse(previous.getItem(key)).done.comida,mode === 'merge' ? 7 : 2);
  assert.equal(previous.getItem(v2),null);
  assert.equal(previous.getItem(old),'legacy v1');
  assert.deepEqual(backup.parseProgress(JSON.stringify(backup.exportProgress(previous).file)).stores[key],JSON.parse(previous.getItem(key)));
}
const tampered = JSON.parse(JSON.stringify(oldExport));tampered.stores[v2].done.comida=3;
assert.throws(()=>backup.parseProgress(JSON.stringify(tampered)),/checksum/);
for (const bad of [{done:null,gotIt:{}},{done:{viaje:1},gotIt:{}},{done:{comida:2},gotIt:{},history:[]}]) {
  assert.throws(()=>HP.validateLegacyProgress(bad));
}
for (const bad of [{done:{comida:1},gotIt:{}},{done:null,gotIt:{},due:{},streak:{},history:[]},{done:{},gotIt:{},due:{},streak:{},history:null}]) {
  assert.throws(()=>HP.validateCurrentProgress(bad));
}
const both = {[v2]:JSON.stringify({done:{comida:2},gotIt:{comida:1}}),[key]:JSON.stringify({done:{comida:4},gotIt:{comida:3},due:{},streak:{},history:[]}),[old]:'historical v1 excluded'};
const noHook = backup.parseProgress(JSON.stringify(backup.exportProgress(storage()).file));
const without = storage(both);
backup.applyProgress(without,noHook,'merge');
assert.equal(without.getItem(v2),both[v2]);assert.equal(without.getItem(key),both[key]);
backup.applyProgress(without,noHook,'replace');
assert.equal(without.getItem(v2),null);assert.equal(without.getItem(key),null);
assert.equal(without.getItem(old),both[old]);
assert.equal(backup.exportProgress(without).file.stores[key],undefined);
const rollbackEmpty=storage(both);
let failed=false;rollbackEmpty.removeItem=k=>{if(k===key&&!failed){failed=true;throw Error('refused after legacy removal');}rollbackEmpty.m.delete(k);};
assert.throws(()=>backup.applyProgress(rollbackEmpty,noHook,'replace'),/put back/);
assert.deepEqual(Object.fromEntries(rollbackEmpty.m),both);
const rollbackUnconfirmed=storage(both);
rollbackUnconfirmed.removeItem=k=>{if(k===key)throw Error('refused after legacy removal');rollbackUnconfirmed.m.delete(k);};
const normalSet=rollbackUnconfirmed.setItem;rollbackUnconfirmed.setItem=function(k,v){if(k===v2)throw Error('rollback refused');normalSet.call(this,k,v);};
assert.throws(()=>backup.applyProgress(rollbackUnconfirmed,noHook,'replace'),/could not be fully confirmed restored/);
const corruptedNew=storage({...both,[key]:'{"done":{},"gotIt":{}}'});
const incomplete=backup.exportProgress(corruptedNew);
assert.ok(incomplete.skipped.includes(key));assert.equal(incomplete.file.stores[key],undefined);
assert.equal(corruptedNew.getItem(v2),both[v2]);
const localMalformed=fixture();
localMalformed.store.setItem(v2,both[v2]);localMalformed.store.setItem(key,'{"done":{},"gotIt":{}}');
localMalformed.finish();
assert.equal(localMalformed.store.getItem(key),'{"done":{},"gotIt":{}}');
assert.equal(localMalformed.store.getItem(v2),both[v2]);
assert.match(localMalformed.nodes['hook-planned-progress'].textContent,/could not be read; it was not reset/);
console.log('v2 exact export, strict v3, no resurrection and rollback confirmation PASS');

// The actual Export button must not offer an empty backup as if damaged
// current progress were a fresh profile. Use only an inert download stub.
function backupButtonFixture(store) {
  const nodes=Object.fromEntries(['progress-backup-status','progress-file','progress-preview','progress-export','progress-import','progress-merge','progress-replace','progress-cancel'].map(id=>[id,{}]));
  let downloads=0;
  const context={window:{ANF_HOOK_PLANNED:HP},document:{readyState:'complete',getElementById:id=>nodes[id],createElement:()=>({click(){downloads++;}})},localStorage:store,sessionStorage:storage(),URL:{createObjectURL:()=> 'blob:synthetic',revokeObjectURL(){}},Blob:class {},setTimeout(){}};
  vm.runInNewContext(fs.readFileSync(__dirname+'/app/progress-backup.js','utf8'),context);
  nodes['progress-export'].onclick();
  return {downloads,status:nodes['progress-backup-status'].textContent};
}
const damagedExport=backupButtonFixture(corruptedNew);
assert.equal(damagedExport.downloads,0);
assert.match(damagedExport.status,/No valid progress sections could be exported.*Keep your existing backup/);
const emptyExport=backupButtonFixture(storage());
assert.equal(emptyExport.downloads,1);assert.match(emptyExport.status,/empty backup/);
const partialExport=backupButtonFixture(storage({...both,[key]:'{bad','anf-spanish-points':'{"total":7}'}));
assert.equal(partialExport.downloads,1);assert.match(partialExport.status,/Skipped damaged sections/);
console.log('damaged-only export refuses misleading empty download; true empty and partial exports retained PASS');

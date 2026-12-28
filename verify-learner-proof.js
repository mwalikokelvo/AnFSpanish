/* Synthetic DOM/storage/URL; no learner data, network or actual download. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const src = fs.readFileSync(__dirname + '/app/learner-proof.js', 'utf8');
const {buildReceipt} = require('./app/learner-proof.js');
const poison = 'synthetic-PRIVATE';
const receipt = buildReceipt({reading:'finished', audio:poison, level_fit:'appropriate', extra:poison},
  {version:'1.3.0', platform:'web', rawUA:poison}, poison);
assert.deepStrictEqual(Object.keys(receipt), ['schema','app','version','platform','learner_report','progress_save','self_test','crash_status']);
assert.deepStrictEqual(Object.keys(receipt.learner_report), ['source','reading','audio','level_fit']);
assert.equal(receipt.learner_report.audio,'UNVERIFIED');
assert.equal(receipt.progress_save,'UNVERIFIED');
assert.equal(receipt.self_test,'UNVERIFIED');
assert.equal(receipt.crash_status,'UNVERIFIED');
assert.ok(!JSON.stringify(receipt).includes(poison));
function fixture(initialPrivate=false) {
  let priv=initialPrivate, generation=0, reads=0, clicks=0, created=0, raw=null, captured, readsFail=false, events={};
  const ids={};
  function node(){return {dataset:{}, value:'UNVERIFIED', disabled:false, textContent:'', handlers:{},
    addEventListener(name,cb){this.handlers[name]=cb;}, click(){if(this.handlers.click) this.handlers.click();},
    remove(){}};}
  for (const id of ['start','export','status','reading','audio','fit']) ids['learner-proof-'+id]=node();
  const window={AnFSpanishSafe:{shouldPersist(){return !priv;}, privateSessionGeneration(){return generation;}},
    AnFSpanishAutoUpdate:{CURRENT_VERSION:'1.3.0'}, localStorage:{getItem(key){assert.equal(key,'anf-spanish-story-progress'); reads++; if(readsFail)throw Error('blocked');return raw;}},
    Blob:class{constructor(chunks){captured=JSON.parse(chunks.join(''));}},
    URL:{createObjectURL(){created++;return 'blob:synthetic';},revokeObjectURL(){}},
    setTimeout(fn){fn();},addEventListener(name,cb){events[name]=cb;}};
  const document={readyState:'complete',getElementById(id){return ids[id];},
    createElement(tag){assert.equal(tag,'a');return {...node(),click(){clicks++;}};},body:{appendChild(){}}};
  vm.runInNewContext(src,{window, document});
  return {ids,window, setRaw(v){raw=v;},fail(){readsFail=true;}, get reads(){return reads;},get clicks(){return clicks;},get created(){return created;},get captured(){return captured;},
    switchPrivate(on){priv=on;if(on)generation++;if(events['anf-private-session-change'])events['anf-private-session-change']();}};
}
const F=fixture(); const n=(name)=>F.ids['learner-proof-'+name];
assert.equal(F.reads,0);assert.equal(F.clicks,0);
n('reading').value='finished';n('audio').value='heard';n('fit').value='appropriate';
n('export').click();assert.equal(F.reads,0);assert.equal(F.clicks,1);assert.equal(F.captured.progress_save,'UNVERIFIED');
F.setRaw(JSON.stringify({[poison]:{sentence:1, note:poison}}));n('start').click();
F.setRaw(JSON.stringify({[poison]:{sentence:2, note:poison}}));n('export').click();
assert.equal(F.captured.progress_save,'aggregate-increased');assert.ok(!JSON.stringify(F.captured).includes(poison));
F.switchPrivate(true);const previous=F.reads; n('start').click();n('export').click();
assert.equal(F.reads,previous);assert.equal(F.clicks,2);assert.equal(n('reading').value,'UNVERIFIED');
F.switchPrivate(false);n('export').click();assert.equal(F.captured.progress_save,'UNVERIFIED');
assert.equal(F.captured.learner_report.reading,'UNVERIFIED');
n('start').click();F.fail();n('export').click();assert.equal(F.captured.progress_save,'UNVERIFIED');
const P=fixture(true);P.ids['learner-proof-start'].click();P.ids['learner-proof-export'].click();assert.equal(P.reads,0);assert.equal(P.created,0);
const M=fixture();delete M.window.AnFSpanishSafe;M.ids['learner-proof-start'].click();M.ids['learner-proof-export'].click();assert.equal(M.reads,0);assert.equal(M.clicks,0);
// A privacy-generation change during a synthetic readback cannot export.
const R=fixture();R.setRaw(JSON.stringify({x:{sentence:1}}));
R.ids['learner-proof-start'].click();
R.window.localStorage.getItem=function(){R.switchPrivate(true); return '{"x":{"sentence":2}}';};
R.ids['learner-proof-export'].click();assert.equal(R.clicks,0);
const index=fs.readFileSync(__dirname+'/app/index.html','utf8');
const sw=fs.readFileSync(__dirname+'/app/sw.js','utf8');
const builder=fs.readFileSync(__dirname+'/build-single-file.py','utf8');
assert.equal(index.split('<script src="learner-proof.js"></script>').length-1,1);
assert.ok(sw.includes("'learner-proof.js'"));
assert.ok(builder.includes('learner_proof') && builder.includes('html.count(\'<script src="learner-proof.js"></script>\') == 1'));
console.log('learner proof: allowlist, explicit tap, private/fail-closed, aggregate observation and integration PASS');

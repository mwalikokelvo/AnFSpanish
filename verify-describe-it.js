'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const D=require('./app/describe-it.js');
assert.deepEqual(D.FRAMES,['Es como…','Sirve para…','Es una cosa que…']);
assert.equal(D.OBJECTS.length,8);
const targets=new Set();
for(const item of D.OBJECTS){
  assert.ok(!targets.has(item.id));targets.add(item.id);
  assert.ok(item.target&&item.en&&item.model);
  assert.ok(D.hasTarget(item.target,item),item.id+' labelled target');
  for(const banned of item.banned){
    assert.ok(D.hasTarget(banned.toUpperCase()+'.',item));
    assert.ok(D.hasTarget('El objeto: '+banned,item));
  }
  assert.equal(D.hasTarget(item.model,item),false,item.id+' model cannot use banned name');
  assert.match(item.model,/Es como|Sirve para|Es una cosa que/);
}
assert.equal(D.hasTarget('La envaso y la llevo.',D.OBJECTS[1]),false,'no substring judgment');
assert.equal(D.hasTarget('',D.OBJECTS[0]),false);
assert.equal(D.secondsLeft(30000,0),30);
assert.equal(D.secondsLeft(30000,29999),1);
assert.equal(D.secondsLeft(30000,30000),0);
assert.equal(D.secondsLeft(30000,45000),0);
assert.equal(D.nextIndex(D.OBJECTS.length-1),0);
const dir=path.join(__dirname,'app');
const src=fs.readFileSync(path.join(dir,'describe-it.js'),'utf8');
assert.doesNotMatch(src,/localStorage|sessionStorage|indexedDB|fetch\s*\(|XMLHttpRequest|speechSynthesis|SpeechRecognition|getUserMedia/);
assert.match(fs.readFileSync(path.join(dir,'index.html'),'utf8'),/<script src="describe-it\.js"><\/script>/);
assert.match(fs.readFileSync(path.join(dir,'sw.js'),'utf8'),/'describe-it\.js'/);
const build=fs.readFileSync(path.join(__dirname,'build-single-file.py'),'utf8');
assert.match(build,/describe_it = \(APP \/ "describe-it\.js"\)/);
assert.match(build,/html\.replace\('<script src="describe-it\.js"><\/script>'/);
console.log('describe-it: models, target cues, optional timer, no remote/storage, shipped wiring OK');

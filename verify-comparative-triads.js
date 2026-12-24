'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const D=require('./app/pattern-drills.js');
const expected={
  'good-quality':[['buena'],['mejor'],['la mejor']],
  'bad-quality':[['malo'],['peor'],['el peor']],
  'older-sister':[['grande'],['mayor','más grande'],['la mayor','la más grande','la más mayor']],
  'younger-brother':[['pequeño'],['menor','más pequeño'],['el menor','el más pequeño']],
  'good-taste':[['buena'],['mejor','más buena'],['la mejor','la más buena']],
  'bad-taste':[['malo'],['peor','más malo'],['el peor','el más malo']],
  'large-size':[['grande'],['más grande','mayor'],['la más grande','la mayor']],
  'small-size':[['pequeña'],['más pequeña','menor'],['la más pequeña','la menor']],
  'pretty-feminine':[['bonita'],['más bonita'],['la más bonita']],
  'pretty-masculine':[['bonito'],['más bonito'],['el más bonito']],
  'fast-feminine':[['rápida'],['más rápida'],['la más rápida']]
};
assert.deepEqual(D.TRIADS.map(x=>x.id),Object.keys(expected),'irregular and contextual forms precede regular patterns');
for(const item of D.TRIADS){
  assert.deepEqual(item.forms,expected[item.id]);
  assert.ok(item.cue&&item.noun&&item.context&&item.note);
  for(let slot=0;slot<3;slot++){
    for(const accepted of expected[item.id][slot]){
      const values=item.forms.map(x=>x[0]); values[slot]=accepted;
      assert.deepEqual(D.checkTriad(item,values),['listed','listed','listed'],item.id+' '+accepted);
    }
  }
  assert.deepEqual(D.checkTriad(item,['','','']),['blank','blank','blank']);
}
const card=id=>D.TRIADS.find(t=>t.id===id);
assert.deepEqual(D.checkTriad(card('pretty-feminine'),['bonito','más bonito','el más bonito']),['compare','compare','compare']);
assert.deepEqual(D.checkTriad(card('pretty-feminine'),['bonita','mas bonita','la la más bonita']),['listed','compare','compare']);
assert.deepEqual(D.checkTriad(card('good-quality'),['buena','más mejor','el mejor']),['listed','compare','compare']);
assert.deepEqual(D.checkTriad(card('bad-quality'),['malo','más peor','el más peor']),['listed','compare','compare']);
assert.deepEqual(D.checkTriad(card('older-sister'),['grande','más mayor','la más mayor']),['listed','compare','listed']);
assert.deepEqual(D.checkTriad(card('large-size'),['grande','más mayor','la más mayor']),['listed','compare','compare']);
assert.deepEqual(D.checkTriad(card('small-size'),['pequeño','más pequeño','el menor']),['compare','compare','compare']);
assert.deepEqual(D.checkTriad(card('fast-feminine'),['rapida','más rapida','la más rápida']),['compare','compare','listed']);
assert.deepEqual(D.checkTriad(card('fast-feminine'),[' RÁPIDA.',' MÁS   RÁPIDA ','LA MÁS RÁPIDA!']),['listed','listed','listed']);
const grammar={};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'app/data/grammar-lessons-3.js'),'utf8'),grammar);
const lessons=grammar.ANF_GRAMMAR_LESSONS['Comparatives and Superlatives'];
const quiz=lessons.find(l=>l.id==='comparatives-4').quiz.find(q=>q.q.includes('Es la chica'));
assert.equal(quiz.options[quiz.a],'más inteligente');
assert.match(quiz.why,/already has the article/);
const src=fs.readFileSync(path.join(__dirname,'app/pattern-drills.js'),'utf8');
const triad=src.slice(src.indexOf('function renderTriads()'),src.indexOf('function render(mode)'));
assert.doesNotMatch(triad,/\b(?:speak|playQueue|fetch|storeSet|localStorage|sessionStorage|indexedDB|SpeechRecognition|getUserMedia)\b/);
assert.match(src,/\['triads', 'Comparative triads'\]/);
assert.match(fs.readFileSync(path.join(__dirname,'app/sw.js'),'utf8'),/'pattern-drills\.js'/);
assert.match(fs.readFileSync(path.join(__dirname,'build-single-file.py'),'utf8'),/pattern_drills = \(APP \/ "pattern-drills\.js"\)/);
console.log('comparative triads: all listed contextual forms, rejected nonmatching variants, agreement, quiz and wiring OK');

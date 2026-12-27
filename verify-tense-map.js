#!/usr/bin/env node
/* Tense map: nine-tense accuracy and wiring, no dependencies.
   Usage: node verify-tense-map.js [repoRoot] (exit 1 on failure) */
'use strict';
const fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2] || __dirname);
const d = require(path.join(root, 'app', 'tense-map.js'));
let fails = 0;
const check = (ok, msg) => { if (!ok) { fails++; console.error('FAIL ' + msg); } };
const ids = d.TENSES.map(t => t.id);
check(d.TENSES.length === 9, 'nine learner tenses');
check(new Set(ids).size === 9, 'ids unique');
['presente','indefinido','imperfecto','perfecto','pluscuamperfecto','futuro',
 'futuro-compuesto','condicional','condicional-compuesto']
 .forEach(id => check(ids.includes(id), 'has ' + id));
d.TENSES.forEach((t, i) => {
  ['es','en','recipe','signal','example','gloss'].forEach(k =>
    check(typeof t[k] === 'string' && t[k].length > 2, t.id + ' has ' + k));
  const ch = d.choicesFor(i);
  check(ch.length === 3 && new Set(ch.map(c => c.id)).size === 3, t.id + ' three distinct choices');
  check(ch.filter(c => c.id === t.id).length === 1, t.id + ' answer present once');
  check((d.CONFUSE[t.id] || []).every(id => d.byId(id)), t.id + ' confusables exist');
});
/* Compound tenses must teach haber + participle; simple future/conditional
   must teach infinitive + ending (the "will/would lives in the verb" point). */
['perfecto','pluscuamperfecto','futuro-compuesto','condicional-compuesto']
 .forEach(id => check(/\+ -ado, -ido/.test(d.byId(id).recipe), id + ' haber recipe'));
['futuro','condicional'].forEach(id =>
  check(d.byId(id).recipe.startsWith('infinitive +'), id + ' infinitive recipe'));
check(d.NOTES.some(n => n.includes('not “further past”')), 'imperfecto correction present');
check(d.NOTES.some(n => n.includes('Latin America')), 'perfecto regional note present');
check(d.NOTES.some(n => n.includes('subjunctive is a mood')), 'mood signpost present');
check(new Set(d.TENSES.map((_, i) => d.choicesFor(i).findIndex(c => c.id === d.TENSES[i].id))).size === 3,
  'answer slot rotates, never fixed');
check(fs.readFileSync(path.join(root, 'app/index.html'), 'utf8').includes('tense-map.js'), 'wired into index.html');
check(fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8').includes("'tense-map.js'"), 'in SW shell');
/* The optional mood layer must preserve all nine indicative rows. */
const assert = require('node:assert/strict'), vm = require('node:vm');
try {
  assert.deepEqual(d.MOOD_FORMS.map(f => f.id),
    ['subj-presente','subj-perfecto','subj-imperfecto','subj-pluscuamperfecto']);
  assert.deepEqual(d.MOOD_FORMS.map(f => f.anchor), ['presente','perfecto','imperfecto','pluscuamperfecto']);
  d.MOOD_FORMS.forEach(f => {
    assert.ok(d.byId(f.anchor));
    for (const k of ['es','relation','recipe','indicative','example','gloss']) assert.ok(f[k]?.length > 2);
    assert.notEqual(f.indicative,f.example);
  });
  assert.match(d.MOOD_FORMS[1].recipe,/haya.*participio/);
  assert.match(d.MOOD_FORMS[3].recipe,/hubiera \/ hubiese.*participio/);
  assert.equal(d.MOOD_FORMS[2].alternate,'entendiese');
  assert.equal(d.MOOD_FORMS[3].alternate,'hubiesen cerrado');
  const answerKeys = {
    desire:'envíe', 'completed-doubt':'hayan recibido', 'future-cuando':'llegue',
    'habitual-cuando':'llega', 'past-desire':'habláramos / hablásemos',
    'past-earlier':'hubiera preparado / hubiese preparado',
    'hypothetical-past':'hubiera guardado / hubiese guardado', 'present-evaluation':'beban'
  };
  assert.equal(d.MOOD_PRACTICE.length,Object.keys(answerKeys).length);
  assert.equal(new Set(d.MOOD_PRACTICE.map(q=>q.id)).size,d.MOOD_PRACTICE.length);
  d.MOOD_PRACTICE.forEach(q=>{
    assert.equal(new Set(q.options).size,3);
    assert.equal(q.options[q.answer],answerKeys[q.id]);
    assert.match(q.hint,/\?$/);
    assert.ok(q.why.length>20);
  });
  assert.equal(d.MOOD_PRACTICE.find(q=>q.id==='past-desire').prompt,
    'Durante la reunión de ayer, la directora quería que nosotros ___ más despacio, pero seguimos hablando rápido.');
  assert.equal(d.MOOD_PRACTICE.find(q=>q.id==='past-earlier').prompt,
    'La reunión terminó ayer. Nos sorprendió que el equipo ya ___ la sala antes de empezar.');
  assert.match(d.MOOD_PRACTICE.find(q=>q.id==='habitual-cuando').why,/indicativo/);
  assert.match(d.MOOD_PRACTICE.find(q=>q.id==='hypothetical-past').why,/not the conditional/);
  assert.ok(Number(fs.readFileSync(path.join(root,'app/sw.js'),'utf8').match(/anf-spanish-v(\d+)/)?.[1]) >= 166);

  // Execute actual self-mounting module in an inert DOM, never real learner or audio.
  class Node {
    constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.textContent='';this.disabled=false;this.events={};}
    appendChild(n){this.children.push(n);return n;}
    replaceChildren(){this.children=[];}
    setAttribute(k,v){this.attrs[k]=v;}
    addEventListener(k,fn){this.events[k]=fn;}
    click(){if(!this.disabled)this.events.click?.();}
    find(fn){if(fn(this))return this;for(const n of this.children){const r=n.find(fn);if(r)return r;}return null;}
    all(fn){return (fn(this)?[this]:[]).concat(this.children.flatMap(n=>n.all(fn)));}
  }
  const grammar=new Node('div');grammar.id='view-grammar';
  let speechCalls=0, networkCalls=0, storageCalls=0;
  const context={
    document:{readyState:'complete',createElement:t=>new Node(t),getElementById:id=>grammar.find(n=>n.id===id)},
    SpeechSynthesisUtterance:function(){speechCalls++;},
    speechSynthesis:{cancel(){speechCalls++;},speak(){speechCalls++;}},
    fetch(){networkCalls++;throw Error('unexpected network');},
    localStorage:{getItem(){storageCalls++;},setItem(){storageCalls++;}}
  };
  const code=fs.readFileSync(path.join(root,'app/tense-map.js'),'utf8');
  vm.runInNewContext(code,context);
  const layer=grammar.find(n=>n.id==='subjunctive-mood');
  assert.ok(layer && layer.tag==='details','optional mood layer mounted in tense map');
  const map=grammar.find(n=>n.id==='tense-map');
  assert.equal(map.all(n=>n.className==='tense-row').length,13);
  assert.ok(map.find(n=>n.textContent==='Name that tense'));
  assert.equal(layer.all(n=>n.className==='tense-row').length,4);
  const practice=layer.find(n=>n.id==='subjunctive-practice');
  const button=label=>practice.find(n=>n.tag==='button'&&n.textContent===label);
  const status=()=>practice.find(n=>n.attrs.role==='status');
  const first=d.MOOD_PRACTICE[0];
  const wrong=button(first.options[0]), right=button(first.options[first.answer]);
  assert.equal(button('Next context'),null);
  wrong.click();assert.equal(status().textContent,first.hint);
  right.click();assert.equal(status().textContent,first.why);
  assert.ok(wrong.disabled&&right.disabled);
  right.events.click(); // retained callback, not another point or Next
  assert.equal(practice.all(n=>n.textContent==='Next context').length,1);
  const oldNext=button('Next context');oldNext.click();oldNext.events.click();
  assert.ok(practice.find(n=>n.textContent==='Context 2 of 8'));
  for(const q of d.MOOD_PRACTICE.slice(1)){
    assert.ok(practice.find(n=>n.textContent===q.prompt));
    button(q.options[q.answer]).click();
    assert.equal(status().textContent,q.why);
    button('Next context').click();
  }
  assert.ok(practice.find(n=>n.textContent==='Practice complete: 7 of 8 correct on the first try.'));
  button('Practise again').click();
  assert.ok(practice.find(n=>n.textContent==='Context 1 of 8'));
  for(const q of d.MOOD_PRACTICE){button(q.options[q.answer]).click();button('Next context').click();}
  assert.ok(practice.find(n=>n.textContent==='Practice complete: 8 of 8 correct on the first try.'));
  assert.deepEqual([speechCalls, networkCalls, storageCalls],[0,0,0]);
} catch (err) { check(false,'subjunctive mood layer: '+err.message); }
if (fails) { console.error(fails + ' failures'); process.exit(1); }
console.log('PASS: nine indicative tenses, optional four-form mood layer, contrast practice and inert DOM');

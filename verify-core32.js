'use strict';
const assert=require('node:assert/strict');
const {CORE32,speakCoreModel}=require('./app/pattern-drills.js');
assert.equal(CORE32.length,4);
assert.deepEqual(CORE32.map(g=>g.items.length),[8,8,8,8]);
const forms='hablar:hablo,trabajar:trabajo,estudiar:estudio,comprar:compro,comer:como,beber:bebo,vivir:vivo,escribir:escribo,pensar:pienso,querer:quiero,preferir:prefiero,volver:vuelvo,dormir:duermo,pedir:pido,servir:sirvo,jugar:juego,levantarse:me levanto,lavarse:me lavo,ducharse:me ducho,vestirse:me visto,sentarse:me siento,acostarse:me acuesto,llamarse:me llamo,acordarse:me acuerdo,ser:soy,estar:estoy,ir:voy,tener:tengo,hacer:hago,decir:digo,poner:pongo,salir:salgo';
const entries=CORE32.flatMap(g=>g.items);
assert.equal(new Set(entries.map(x=>x.verb)).size,32);
assert.equal(entries.map(x=>x.verb+':'+x.form).join(','),forms);
for(const x of entries){assert.ok(x.model.toLowerCase().startsWith(x.form+' '));assert.match(x.prompt,/¿.+\?/);}
assert.equal(new Set(entries.map(x=>x.model)).size,32);
assert.equal(new Set(entries.map(x=>x.prompt)).size,32);
assert.equal(speakCoreModel('test'),false);
console.log('Core32: 4×8 unique forms, models, prompts; no voice refuses.');

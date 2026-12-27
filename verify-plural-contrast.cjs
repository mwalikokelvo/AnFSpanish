'use strict';
const a=require('./app/pattern-drills.js'),s=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
s.equal(a.PLURAL_CONTRAST.length,6);const corpus=fs.readdirSync('app/data').filter(f=>/\.(js|json)$/.test(f)).map(f=>fs.readFileSync(path.join('app/data',f),'utf8')).join('\n');
a.PLURAL_CONTRAST.forEach((q,i)=>{s.equal(q.options.length,2);for(let j=0;j<2;j++)s.equal(a.pluralAnswer(i,j).matches,j===q.answer);s.ok(q.why);s.ok(!corpus.includes(q.prompt.replace('___',q.options[q.answer]).split(' (Spain')[0]));});
s.deepEqual(a.PLURAL_CONTRAST.map(q=>q.options[q.answer]),['somos','estamos','sois','estáis','son','están']);s.equal(a.pluralAnswer(-1,0),null);s.equal(a.pluralAnswer(0,2),null);s.equal(a.pluralAnswer(0,'1'),null);console.log('six original cases all 12 choices, invalid, source forms PASS');

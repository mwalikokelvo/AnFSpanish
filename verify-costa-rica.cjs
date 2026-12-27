'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {items,check}=require('./app/costa-rica.js');
assert.equal(items.length,4);assert.equal(new Set(items.map(x=>x.id)).size,4);
const corpus=fs.readdirSync('app/data').filter(f=>/\.(js|json)$/.test(f)).map(f=>fs.readFileSync(path.join('app/data',f),'utf8')).join('\n');
for(const q of items){assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert(q.source.includes('https://'));assert(q.why);assert(!corpus.includes(q.prompt));for(let j=0;j<3;j++)assert.equal(check(q.id,j).matches,j===q.answer);assert.equal(check(q.id,-1),null);assert.equal(check(q.id,3),null);assert.equal(check(q.id,'1'),null);}
assert.equal(check('unknown',0),null);assert.equal(items[0].options[items[0].answer],'tenés');assert.equal(items[1].options[items[1].answer],'puede');assert.equal(items[2].options[items[2].answer],'¡Pura vida!');assert.equal(items[3].options[items[3].answer],'A local general store');
assert(fs.readFileSync('app/sw.js','utf8').includes("'costa-rica.js'"));assert(fs.readFileSync('app/index.html','utf8').includes('<script src="costa-rica.js"></script>'));console.log('four source-tagged regional examples, all 12 choices, invalid inputs, originality, entry/cache PASS');

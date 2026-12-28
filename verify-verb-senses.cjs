'use strict';
const assert = require('node:assert/strict'), fs=require('node:fs'),path=require('node:path');
const {senses,packs,check}=require('./app/verb-senses.js');
assert.equal(senses.length,3); assert.equal(new Set(senses.map(s=>s.id)).size,3);
for (const s of senses) {
  assert(s.story.includes(s.phrase)); assert(s.gloss); assert(s.explanation);
  for (const c of senses) assert.equal(check(s.id,c.id).matches,c.id===s.id);
  assert.equal(check(s.id,'invalid'),null);
}
assert.equal(check('invalid','meet'),null);
const corpus=fs.readdirSync('app/data').filter(f=>/\.(js|json)$/.test(f)).map(f=>fs.readFileSync(path.join('app/data',f),'utf8')).join('\n');
for(const s of senses) for(const text of [s.story,s.prompt]) assert(!corpus.includes(text),'Original sentence duplicated: '+text);
assert(fs.readFileSync('app/sw.js','utf8').includes("'verb-senses.js'"));
assert(fs.readFileSync('app/index.html','utf8').includes('<script src="verb-senses.js"></script>'));
assert.equal(packs.quedar.senses,senses);
assert.equal(packs.dejar.senses.length,3);
assert.equal(new Set(packs.dejar.senses.map(s=>s.id)).size,3);
for (const s of packs.dejar.senses) {
  assert(s.story.includes(s.phrase)); assert(s.gloss && s.explanation);
  for(const c of packs.dejar.senses) assert.equal(check(s.id,c.id,'dejar').matches,c.id===s.id);
  assert.equal(check(s.id,'meet','dejar'),null);
  for (const line of [s.story,s.prompt]) assert(!corpus.includes(line),'Original dejar sentence duplicated: '+line);
}
assert.equal(check('meet','meet','__proto__'),null);
assert.equal(check('place','place'),null);
assert.equal(check('meet','meet').matches,true);
console.log('Both verbs: six unique senses, scoped choices, invalid inputs, original examples, web entry/cache PASS');

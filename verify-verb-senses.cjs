'use strict';
const assert = require('node:assert/strict'), fs=require('node:fs'),path=require('node:path');
const {senses,check}=require('./app/verb-senses.js');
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
console.log('3 unique senses, all 9 choices, invalid input, original examples, web entry/cache PASS');

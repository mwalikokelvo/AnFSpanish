'use strict';
const assert = require('node:assert/strict');
const BI = require('./app/book-import.js');
(async () => {
  let current = { id:'synthetic', progress:{doneSentences:1} }, called = 0;
  let allow = true, continuation;
  const store=BI.makeStore({updateMeta(id,fn){called++;return new Promise(resolve=>{continuation=()=>{const m=fn(current);if(m)current=m;resolve(m);};});}});
  const pending=store.setProgress('synthetic',{doneSentences:3},()=>allow);
  allow=false; continuation(); assert.equal(await pending,null);assert.equal(current.progress.doneSentences,1);
  assert.equal(await store.setProgress('synthetic',{doneSentences:4},()=>false),null);assert.equal(called,1);
  allow=true; const normal=store.setProgress('synthetic',{doneSentences:4},()=>allow); continuation();await normal;assert.equal(current.progress.doneSentences,4);
  console.log('Imported position guard: refuses before transaction and at delayed read, ordinary writes preserved.');
})().catch(e=>{console.error(e);process.exitCode=1});

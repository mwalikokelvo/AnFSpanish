#!/usr/bin/env node
'use strict';
/* Third-student cognate builder: content shape, scheduler, wiring,
   no fluency claims. Original sentences only. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(process.argv[2] || __dirname);
const ts = require(path.join(root, 'app/third-student.js'));

assert.equal(ts.ITEMS.length, 12, '12 prompts');
const ids = new Set(ts.ITEMS.map(i => i.id));
assert.equal(ids.size, 12, 'ids unique');
for (const fam of ['-ción', '-ible', '-mente']) {
  const items = ts.ITEMS.filter(i => i.family === fam);
  assert.equal(items.length, 4, fam + ' has 4');
  assert.deepEqual(items.map(i => i.stage), ['word', 'phrase', 'phrase', 'sentence'], fam + ' word->phrase->recombined');
}
for (const it of ts.ITEMS) {
  assert.ok(it.en && it.peer && it.fix && it.model, 'fields: ' + it.id);
  assert.notEqual(it.peer, it.model, 'peer mistake differs from model: ' + it.id);
  const stem = it.family.replace('-', '');
  assert.ok(it.model.toLowerCase().includes(stem), 'model carries family suffix: ' + it.id);
}
/* Scheduler: miss returns in ~10min; correct stretches 1d->3d->7d;
   early correct never stretches. */
const now = 1700000000000;
let s = ts.grade({}, 'cion-1', false, now);
assert.equal(s['cion-1'].due, now + ts.RETRY_MS);
assert.equal(s['cion-1'].box, 0);
s = ts.grade(s, 'cion-1', true, now);
assert.equal(s['cion-1'].due, now + ts.RETRY_MS, 'early correct keeps due');
let t = now + ts.RETRY_MS;
s = ts.grade(s, 'cion-1', true, t);
assert.equal(s['cion-1'].due, t + 86400000, 'first correct 1d');
t = s['cion-1'].due; s = ts.grade(s, 'cion-1', true, t);
assert.equal(s['cion-1'].due, t + 3 * 86400000, 'second correct 3d');
t = s['cion-1'].due; s = ts.grade(s, 'cion-1', true, t);
assert.equal(s['cion-1'].due, t + 7 * 86400000, 'third correct 7d');
assert.ok(ts.dueItems({}, now).length === 12, 'new items all due');
assert.ok(ts.dueItems(s, now).length === 11, 'scheduled item not due');
/* Wiring + honesty. */
const index = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8');
const src = fs.readFileSync(path.join(root, 'app/third-student.js'), 'utf8');
assert.ok(index.includes('third-student.js'), 'index loads module');
assert.ok(sw.includes("'third-student.js'"), 'sw precaches module');
const shellVersion = Number(sw.match(/var CACHE = 'anf-spanish-v(\d+)'/)?.[1]);
assert.ok(shellVersion > 99, 'shell cache must not reuse either v99 layout');
assert.ok(src.includes('view-grammar'), 'mounts in grammar view');
assert.ok(src.includes('practice cue'), 'device voice labelled');
assert.ok(!/fluent in|guarantee|perfect Spanish/i.test(src), 'no fluency claims');
assert.ok(!/michel thomas/i.test(src), 'no copied course branding');
console.log('verify-third-student: PASS (12 items, scheduler, wiring)');

'use strict';
const assert = require('assert');
const { ITEMS, createSession } = require('../app/confusion-pairs.js');

assert.strictEqual(ITEMS.length, 24);
const pairs = {};
for (const item of ITEMS) {
  pairs[item.pair] = (pairs[item.pair] || 0) + 1;
  assert.ok(item.prompt.includes('___'), item.id);
  assert.ok(item.answer && item.why, item.id);
}
assert.deepStrictEqual(pairs, { 'por/para': 8, 'ser/estar': 8, 'preterite/imperfect': 8 });
assert.strictEqual(new Set(ITEMS.map((i) => i.id)).size, 24);

const s = createSession();
const first = s.current();
assert.ok(!('answer' in first) && !('why' in first), 'no reveal in current()');
assert.strictEqual(s.reveal(), null, 'no reveal before attempt');
assert.strictEqual(s.attempt('para').correct, false);
assert.strictEqual(s.reveal().answer, 'por');
s.next();
assert.strictEqual(s.attempt(' PARA ').correct, true, 'trim/case tolerant');
s.next();
// Accents matter: esta is not está
const se = createSession(ITEMS.filter((i) => i.id === 'se2'));
assert.strictEqual(se.attempt('esta').correct, false);
assert.strictEqual(se.attempt('está').correct, true);

const empty = createSession();
assert.strictEqual(empty.attempt(''), null);
assert.strictEqual(empty.attempt('   '), null);
assert.strictEqual(empty.reveal(), null, 'empty attempt must not unlock reveal');

console.log('verify-confusion-pairs: all checks passed (24 items)');

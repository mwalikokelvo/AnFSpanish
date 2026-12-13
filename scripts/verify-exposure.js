const assert = require('assert');
const x = require('../app/exposure.js');
let s = {};
x.addMinutes(s, 'reading', 30, new Date('2026-12-14T10:00:00'));
x.addMinutes(s, 'listening', 45, new Date('2026-12-15T10:00:00'));
x.addMinutes(s, 'reading', 999, new Date('2026-12-15T10:00:00')); // idle cap rejects
const t = x.weekTotal(s, new Date('2026-12-16T10:00:00'));
assert.strictEqual(t.total, 75); assert.strictEqual(t.goal, 720);
assert.strictEqual(x.nextStep('A2').minutes, 30);
assert.strictEqual(x.nextStep('ZZ').level, 'A1');
assert.ok(x.resurface(['casa'], 0)[0].sentence.includes('casa'));
console.log('exposure ok', t);

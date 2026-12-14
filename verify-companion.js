/* Verify Luz daily companion pure logic. Run: node verify-companion.js */
'use strict';
const assert = require('assert');
const c = require('./app/companion.js');

// Pronunciation score: exact, partial, empty, ñ guard
assert.strictEqual(c.pronScore('Hoy camino con calma', 'Hoy camino con calma'), 100);
assert.strictEqual(c.pronScore('hoy camino', 'Hoy camino con calma'), 67);
assert.strictEqual(c.pronScore('', 'Hoy camino'), 0);
assert.strictEqual(c.pronScore('el ano nuevo', 'El año nuevo'), 49, 'ñ must cap score');
assert.strictEqual(c.pronScore('el año nuevo', 'El año nuevo'), 100);
assert.ok(c.pronScore('¡Escucho, repito!', 'Escucho repito') === 100, 'punctuation/accents forgiven');
// Duplicates cannot farm score
assert.ok(c.pronScore('pan pan pan', 'pan fruta queso') <= 40, 'duplicates cannot farm');
assert.ok(c.pronScore('contar para historias trae nuevo año el blah blah blah',
  'El año nuevo trae historias para contar') < 100, 'extra words cost');
assert.strictEqual(c.pronScore('ano año el nuevo trae historias para contar',
  'El año nuevo trae historias para contar'), 49, 'saying both forms still caps');

// Daily goal
assert.deepStrictEqual(c.goalState(25, 50), { goal: 50, points: 25, pct: 50, done: false });
assert.strictEqual(c.goalState(90, 80).done, true);
assert.strictEqual(c.goalState(-5, 999).goal, 50, 'invalid goal falls back');
assert.strictEqual(c.goalState(undefined, 30).points, 0);

// Line of the day is stable within a day, original set only
const d = new Date(2026, 11, 13);
assert.strictEqual(c.dayLine(d), c.dayLine(new Date(2026, 11, 13, 23, 59)));
assert.ok(c.LINES.includes(c.dayLine(d)));

console.log('verify-companion: all checks passed');

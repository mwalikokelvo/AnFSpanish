// Street market pack + SRS fillers + accent reminder (idea rescue).
// Original content; native-speaker read UNVERIFIED. Usage: node verify-street-srs.js
const assert = require('assert');
const fs = require('fs');
const api = require('./app/street-srs.js');
const { PACK, FILLERS, ACCENTS, accentForDay, schedule, dueFillers } = api;

assert.strictEqual(PACK.items.length, 10);
assert.ok(PACK.intro.includes('UNVERIFIED'));
for (const it of PACK.items) { assert.ok(it.es && it.en && it.note, 'pack item complete'); }
for (const q of PACK.quiz) {
  assert.ok(q.o.length >= 3 && q.a >= 0 && q.a < q.o.length, 'quiz answer in range');
  assert.strictEqual(new Set(q.o).size, q.o.length, 'quiz options distinct');
}
assert.strictEqual(FILLERS.length, 8);
assert.strictEqual(new Set(FILLERS.map(f => f.id)).size, 8);
for (const f of FILLERS) assert.ok(f.prompt.includes('___') && f.answer && f.note);
// SRS scheduling: again soon, good grows, easy grows faster, reps counted.
const now = 1700000000000, DAY = 86400000;
let c = schedule(null, 'good', now);
assert.strictEqual(c.interval, 1); assert.strictEqual(c.due, now + DAY); assert.strictEqual(c.reps, 1);
c = schedule(c, 'good', now); assert.strictEqual(c.interval, 2);
c = schedule(c, 'easy', now); assert.strictEqual(c.interval, 7);
c = schedule(c, 'again', now); assert.strictEqual(c.interval, 0); assert.strictEqual(c.due, now + 600000);
assert.strictEqual(dueFillers({}, now).length, FILLERS.length);
assert.strictEqual(dueFillers({ pues: { due: now + DAY } }, now).length, FILLERS.length - 1);
// Accent reminder: deterministic per local day, accent really present.
const a1 = accentForDay(now), a2 = accentForDay(now + 3600000);
assert.strictEqual(a1.accented, a2.accented);
for (const a of ACCENTS) {
  assert.ok(/[áéíóú]/.test(a.accented), a.accented + ' carries an accent');
  assert.strictEqual(a.accented.normalize('NFD').replace(/[\u0300-\u036f]/g, ''), a.plain,
    a.plain + '/' + a.accented + ' differ only by accent');
}
// Wiring: page + service worker load it; no network calls in module.
assert.ok(fs.readFileSync('app/index.html', 'utf8').includes('street-srs.js'));
assert.ok(fs.readFileSync('app/sw.js', 'utf8').includes('street-srs.js'));
assert.ok(!/fetch\s*\(|XMLHttpRequest|innerHTML/.test(fs.readFileSync('app/street-srs.js', 'utf8')));
console.log('verify-street-srs: all checks passed');

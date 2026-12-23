#!/usr/bin/env node
'use strict';
/* Cloze-in-context SRS: graded sentences become cloze items, missed
   items return in minutes, correct items stretch out, batches are
   due-first and never capped. Runs the shipped module against the
   shipped graded-story data. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(process.argv[2] || __dirname);
const cloze = require(path.join(root, 'app/cloze-srs.js'));

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'app/data/graded-stories.js'), 'utf8'), ctx);
const stories = ctx.ANF_GRADED;
assert.ok(Array.isArray(stories) && stories.length >= 6, 'graded stories present');

const items = cloze.itemsFromGraded(stories, ['A1', 'A2', 'B1']);
assert.ok(items.length > 100, `expected 100+ graded cloze items, got ${items.length}`);
const ids = new Set(items.map(i => i.id));
assert.equal(ids.size, items.length, 'item ids unique');
for (const item of items) {
  assert.ok(item.s.includes('___'), 'blank present: ' + item.id);
  assert.ok(!item.s.includes('___ ___'), 'single blank: ' + item.id);
  assert.ok(item.a.length >= 4, 'answer is a content word: ' + item.id);
  assert.ok(['A1', 'A2', 'B1'].includes(item.band), 'band set: ' + item.id);
  assert.ok(item.note.includes(item.band), 'note names level: ' + item.id);
}
/* Deterministic: rebuilding yields identical ids/blanks (schedule survives). */
assert.deepEqual(cloze.itemsFromGraded(stories, ['A1', 'A2', 'B1']).map(i => i.id + i.s),
  items.map(i => i.id + i.s));
/* ñ is never folded to n (año must not grade as ano). */
assert.equal(cloze.fold('Año'), 'año');
assert.equal(cloze.fold('camión'), 'camion');

/* Scheduling: miss -> retry in 10 minutes, box resets; correct -> ladder. */
const now = 1700000000000;
let state = {};
state = cloze.grade(state, items[0].id, false, now);
assert.equal(state[items[0].id].due, now + cloze.RETRY_MS);
assert.equal(state[items[0].id].box, 0);
assert.equal(state[items[0].id].lapses, 1);
/* Early correct recall must not stretch the ladder (unlimited fill
   serves not-yet-due items; massed practice is not spacing). */
const early = cloze.grade(state, items[0].id, true, now);
assert.equal(early[items[0].id].box, 0, 'early correct keeps box');
assert.equal(early[items[0].id].due, now + cloze.RETRY_MS, 'early correct keeps due');
let t = now + cloze.RETRY_MS;
state = cloze.grade(state, items[0].id, true, t);
assert.equal(state[items[0].id].box, 1);
assert.equal(state[items[0].id].due, t + 86400000);
for (let i = 0; i < 10; i++) { t = state[items[0].id].due; state = cloze.grade(state, items[0].id, true, t); }
assert.equal(state[items[0].id].box, cloze.INTERVALS_DAYS.length - 1, 'box caps at ladder top');
assert.equal(state[items[0].id].due, t + 75 * 86400000);

/* Batches: due first (most overdue first), then new A1 before B1,
   unlimited — future items fill the batch rather than capping it. */
const pool = items.slice(0, 30);
let s2 = {};
s2 = cloze.grade(s2, pool[5].id, false, now - 3600000);      /* due 50 min ago */
s2 = cloze.grade(s2, pool[9].id, false, now - 7200000);      /* due earlier */
assert.equal(cloze.dueCount(pool, s2, now), 2);
const batch = cloze.pickBatch(pool, s2, now, 5, [], () => 0.5);
assert.equal(batch.length, 5);
assert.equal(batch[0].id, pool[9].id, 'most overdue first');
assert.equal(batch[1].id, pool[5].id);
const bands = batch.slice(2).map(i => i.band);
assert.ok(bands.every(b => b === 'A1'), 'new items start at A1 band: ' + bands);

/* Everything scheduled in the future still yields a full batch (no cap). */
let s3 = {};
for (const item of pool) s3 = cloze.grade(s3, item.id, true, now);
assert.equal(cloze.pickBatch(pool, s3, now, 5, [], () => 0.5).length, 5,
  'unlimited: future items fill instead of stopping practice');
/* Just-finished round does not immediately repeat when alternatives exist. */
const first = cloze.pickBatch(pool, {}, now, 5, [], () => 0.5);
const second = cloze.pickBatch(pool, {}, now, 5, first.map(i => i.id), () => 0.5);
assert.ok(second.every(i => !first.some(f => f.id === i.id)), 'no immediate repeat');

/* Legacy story/example items get stable ids and join the schedule. */
const legacy = cloze.withId({ s: 'Yo ___ café.', a: 'tomo', note: 'n', tense: 'present' });
assert.ok(legacy.id.startsWith('story:'));
assert.equal(cloze.withId({ s: 'Yo ___ café.', a: 'tomo' }).id, legacy.id);
assert.equal(cloze.withId(null), null);
assert.equal(cloze.withId({ s: 1, a: 'x' }), null);

/* Character names are never the blank, even sentence-initial;
   sentence-initial common words stay eligible. */
const names = ['Marcos', 'Simón', 'Diego', 'Tomás', 'Lucía', 'Ana'];
assert.ok(!items.some(i => names.includes(i.a)),
  'no name answers: ' + items.filter(i => names.includes(i.a)).map(i => i.s + '=>' + i.a));
assert.ok(items.some(i => i.a === 'Primero' || i.a === 'Después'),
  'sentence-initial common words still blanked');

/* Duplicate ids: one slot, one due count, one advance. */
const dup = { id: 'story:dup', s: 'Las máquinas ___ todo el día.', a: 'trabajan' };
let s4 = cloze.grade({}, dup.id, false, now - 3600000);
assert.equal(cloze.dueCount([dup, dup], s4, now), 1, 'dup counts once as due');
const dupBatch = cloze.pickBatch([dup, dup, ...pool], s4, now, 5, [], () => 0.5);
assert.equal(dupBatch.filter(i => i.id === dup.id).length, 1, 'dup occupies one slot');

/* Scheduled example content survives pool rotation. */
const ex = { s: 'Yo ___ café.', a: 'tomo', note: 'n', tense: 'example', src: 'example' };
let s5 = cloze.grade({}, 'example:abc', true, now, ex);
assert.deepEqual(cloze.scheduledItems(s5), [{ id: 'example:abc', ...ex }]);
s5 = cloze.grade(s5, 'example:abc', false, now + 86400000);
assert.deepEqual(cloze.scheduledItems(s5), [{ id: 'example:abc', ...ex }],
  'content preserved across later grades');

console.log(`PASS cloze SRS: ${items.length} graded items (${stories.length} stories x A1/A2/B1), ` +
  'deterministic blanks, miss-retry 10min, ladder to 75d, due-first unlimited batches, no immediate repeat.');

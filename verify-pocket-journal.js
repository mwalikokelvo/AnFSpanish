/* verify-pocket-journal.js — five lists, dated entries, yesterday +
   prompt, repeated phrases from the learner's own entries only with
   confirm/dismiss, gentle streak, done ticks + carry-over,
   today coverage, weekly flip-back, plain-text export, empty install,
   no network, index/sw/build wiring.
   Run: node verify-pocket-journal.js */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const J = require(path.join(root, 'app', 'pocket-journal.js'));

/* Five standing lists, titled in Spanish, each with prompts. */
assert.strictEqual(J.LISTS.length, 5);
assert.deepStrictEqual(J.LISTS.map(l => l.id),
  ['hoy', 'frases', 'gustos', 'resumen', 'opiniones']);
J.LISTS.forEach(l => {
  assert.ok(l.title && l.gloss, l.id + ' has Spanish title + gloss');
  assert.ok(l.prompts.length >= 3, l.id + ' has rotating prompts');
  assert.ok(J.promptFor(l.id, '2026-12-23'), l.id + ' prompt today');
});
assert.notStrictEqual(J.promptFor('hoy', '2026-12-23'),
  J.promptFor('hoy', '2026-12-24'), 'prompt rotates by day');

/* Empty install: nothing seeded, corrupt storage falls back empty. */
assert.deepStrictEqual(J.emptyState(),
  { entries: [], confirmedPhrases: [], dismissedPhrases: [] });
assert.deepStrictEqual(J.normalizeState(null).entries, []);
assert.deepStrictEqual(J.normalizeState('junk').entries, []);
assert.deepStrictEqual(J.normalizeState({ entries: [{ listId: 'nope', date: '2026-12-23', text: 'x' }] }).entries, [],
  'unknown list dropped');
assert.deepStrictEqual(J.findRepeatedPhrases(J.emptyState()), [],
  'no suggestions on a fresh install');

/* Dated entries + yesterday opens the list. */
let s = J.emptyState();
assert.strictEqual(J.addEntry(s, 'hoy', '   ', '2026-12-23'), null, 'blank entry refused');
assert.strictEqual(J.addEntry(s, 'nope', 'Hola', '2026-12-23'), null, 'unknown list refused');
J.addEntry(s, 'resumen', 'Me desperté tarde.', '2026-12-22', 'a1');
J.addEntry(s, 'resumen', 'Caminé mucho hoy.', '2026-12-23', 'a2');
assert.deepStrictEqual(J.yesterdayEntries(s, 'resumen', '2026-12-23').map(e => e.id), ['a1']);
assert.deepStrictEqual(J.entriesFor(s, 'resumen', '2026-12-23').map(e => e.id), ['a2']);
assert.strictEqual(J.shiftDateKey('2026-01-01', -1), '2025-12-31', 'year boundary');
assert.strictEqual(J.shiftDateKey('2026-03-01', -1), '2026-02-28', 'month boundary');

/* Gentle streak: today or yesterday anchors it, a gap resets it. */
assert.strictEqual(J.streakDays(s, '2026-12-23'), 2);
assert.strictEqual(J.streakDays(s, '2026-12-24'), 2, 'yesterday still counts');
assert.strictEqual(J.streakDays(s, '2026-12-26'), 0, 'gap resets, no scolding state');

/* Repeated phrases come ONLY from the learner's own entries. */
let t = J.emptyState();
J.addEntry(t, 'hoy', 'Hoy tengo que estudiar español en casa.', '2026-12-21', 'b1');
J.addEntry(t, 'resumen', 'Ayer tuve que… no: tengo que estudiar español cada día.', '2026-12-22', 'b2');
J.addEntry(t, 'gustos', 'Me gusta el café con leche.', '2026-12-22', 'b3');
let found = J.findRepeatedPhrases(t);
assert.ok(found.length >= 1, 'a repeat is surfaced: ' + JSON.stringify(found));
assert.strictEqual(found[0].phrase, 'tengo que estudiar español',
  'longest repeated chunk first, subsumed fragments dropped');
assert.strictEqual(found[0].count, 2, 'counted across two different entries');
assert.ok(!found.some(c => c.phrase.includes('café')),
  'a phrase written once is never suggested');
assert.ok(!found.some(c => c.phrase.includes('buenos días')),
  'nothing from a phrase bank — only own entries');
assert.ok(!found.some(c => /\b(que|de|la|en|a|con|para|por)$/.test(c.phrase)),
  'no fragment candidate ending on a stopword');

/* Same entry repeating itself is not evidence. */
let u = J.emptyState();
J.addEntry(u, 'hoy', 'Tengo que salir, tengo que salir, tengo que salir.', '2026-12-23', 'c1');
assert.deepStrictEqual(J.findRepeatedPhrases(u), [],
  'one entry alone never suggests a phrase');

/* Confirm joins the phrases list dated today and stops resurfacing;
   dismiss also stops resurfacing without adding anything. */
let added = J.confirmPhrase(t, 'tengo que estudiar español', '2026-12-23', 'f1');
assert.strictEqual(added.listId, 'frases');
assert.strictEqual(added.date, '2026-12-23');
assert.ok(!J.findRepeatedPhrases(t).some(c => c.phrase === 'tengo que estudiar español'),
  'confirmed phrase does not resurface');
assert.strictEqual(J.confirmPhrase(t, 'tengo que estudiar español', '2026-12-23', 'f2'), null,
  'confirming twice adds no duplicate');
assert.strictEqual(J.entriesFor(t, 'frases').length, 1);
let v = J.emptyState();
J.addEntry(v, 'hoy', 'Necesito practicar más cada semana.', '2026-12-21', 'd1');
J.addEntry(v, 'opiniones', 'Pienso que necesito practicar más, sí.', '2026-12-22', 'd2');
assert.ok(J.findRepeatedPhrases(v).some(c => c.phrase === 'necesito practicar más'));
J.dismissPhrase(v, 'necesito practicar más');
assert.ok(!J.findRepeatedPhrases(v).some(c => c.phrase === 'necesito practicar más'),
  'dismissed phrase does not resurface');
assert.strictEqual(J.entriesFor(v, 'frases').length, 0, 'dismiss adds nothing');

/* The phrases list itself is the result, not the evidence. */
let w = J.emptyState();
J.addEntry(w, 'frases', 'tengo que estudiar español', '2026-12-21', 'e1');
J.addEntry(w, 'frases', 'tengo que estudiar español', '2026-12-22', 'e2');
assert.deepStrictEqual(J.findRepeatedPhrases(w), [],
  'phrases-list entries never feed suggestions');

/* Export: plain text, every list, dates and entries present. */
const text = J.exportText(t);
J.LISTS.forEach(l => assert.ok(text.includes(l.title), 'export has ' + l.title));
assert.ok(text.includes('2026-12-21  [ ] Hoy tengo que estudiar español en casa.'),
  'export marks an undone to-do [ ]');
assert.ok(text.includes('2026-12-23  tengo que estudiar español'));
assert.ok(J.exportText(J.emptyState()).includes('(sin entradas todavía)'),
  'empty export still names every list');

/* Delete removes exactly one entry. */
assert.strictEqual(J.removeEntry(t, 'b3'), true);
assert.strictEqual(J.removeEntry(t, 'missing'), false);

/* No network, no seeded entries in the shipped file. */
const src = fs.readFileSync(path.join(root, 'app', 'pocket-journal.js'), 'utf8');
assert.ok(!/fetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon/.test(src),
  'pocket journal makes no network calls');
assert.ok(src.includes("anf-spanish-pocket-journal-v1"), 'own localStorage key');

/* Wiring: index loads it, sw precaches it, single-file build embeds it. */
const index = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
assert.ok(index.includes('<script src="pocket-journal.js"></script>'), 'index loads journal');
const sw = fs.readFileSync(path.join(root, 'app', 'sw.js'), 'utf8');
assert.ok(sw.includes("'pocket-journal.js'"), 'sw precaches journal');
const build = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
assert.ok(build.includes('pocket-journal.js'), 'single-file build embeds journal');

/* Done ticks, carry-over, coverage, weekly flip-back (Dec 25 delta). */
let d = J.emptyState();
J.addEntry(d, 'hoy', 'Estudiar español.', '2026-12-24', 'h1');
J.addEntry(d, 'hoy', 'Comprar café.', '2026-12-24', 'h2');
assert.strictEqual(J.toggleDone(d, 'h1'), true, 'tick done');
assert.strictEqual(J.toggleDone(d, 'h1'), false, 'undo done');
assert.strictEqual(J.toggleDone(d, 'h1'), true);
assert.strictEqual(J.toggleDone(d, 'missing'), null, 'unknown id refused');
assert.deepStrictEqual(J.pendingYesterday(d, '2026-12-25').map(e => e.id), ['h2'],
  'only unfinished yesterday to-dos are pending');
let moved = J.carryOver(d, '2026-12-25', 'carry-test');
assert.strictEqual(moved.length, 1, 'one pending to-do carried');
assert.strictEqual(moved[0].date, '2026-12-25');
assert.strictEqual(moved[0].done, false, 'carried copy starts undone');
assert.strictEqual(J.carryOver(d, '2026-12-25', 'carry-test-2').length, 0,
  'carrying twice never duplicates');
let acc = J.emptyState();
J.addEntry(acc, 'hoy', 'Comprar café.', '2026-12-24', 'acc1');
J.addEntry(acc, 'hoy', 'comprar café', '2026-12-25', 'acc2');
assert.deepStrictEqual(J.pendingYesterday(acc, '2026-12-25'), [],
  'case/punctuation twin already written today is not offered again');
let tu = J.emptyState();
J.addEntry(tu, 'hoy', 'Practicar tú.', '2026-12-24', 'tu1');
J.addEntry(tu, 'hoy', 'Practicar tu.', '2026-12-25', 'tu2');
assert.strictEqual(J.pendingYesterday(tu, '2026-12-25').length, 1,
  'accent distinguishes a learning target: tú is not tu');
let chap = J.emptyState();
J.addEntry(chap, 'hoy', 'Leer el capítulo 3.', '2026-12-24', 'ch1');
J.addEntry(chap, 'hoy', 'Leer el capítulo 4.', '2026-12-25', 'ch2');
assert.strictEqual(J.carryOver(chap, '2026-12-25', 'chap').length, 1,
  'digits distinguish to-dos: chapter 3 is not chapter 4');
let twin = J.emptyState();
J.addEntry(twin, 'hoy', 'Comprar pan.', '2026-12-24', 'tw1');
J.addEntry(twin, 'hoy', 'Comprar pan.', '2026-12-24', 'tw2');
assert.strictEqual(J.carryOver(twin, '2026-12-25', 'twin').length, 1,
  'two identical yesterday rows carry once, not twice');
/* Multi-day carry: each copy is its own entry. */
let multi = J.emptyState();
J.addEntry(multi, 'hoy', 'Repasar verbos.', '2026-12-23', 'm0');
let day1 = J.carryOver(multi, '2026-12-24', 'carry');
let day2 = J.carryOver(multi, '2026-12-25', 'carry');
assert.strictEqual(day1.length + day2.length, 2, 'carries across days');
assert.notStrictEqual(day1[0].id, 'm0', 'copy id distinct from source');
assert.notStrictEqual(day1[0].id, day2[0].id, 'each day copy id unique');
J.toggleDone(multi, day2[0].id);
assert.strictEqual(multi.entries.find(e => e.id === 'm0').done, false,
  'ticking today copy never ticks the source');
assert.strictEqual(multi.entries.find(e => e.id === day1[0].id).done, false,
  'ticking today copy never ticks yesterday copy');
assert.strictEqual(J.entriesFor(d, 'hoy', '2026-12-24').length, 2,
  'yesterday stays as it was');
assert.strictEqual(J.normalizeState(JSON.parse(JSON.stringify(d)))
  .entries.find(e => e.id === 'h1').done, true, 'done survives storage round-trip');
assert.ok(J.exportText(d).includes('[x] Estudiar español.'), 'export marks done');
assert.ok(J.exportText(d).includes('[ ] Comprar café.'), 'export marks pending');

let cov = J.todayCoverage(d, '2026-12-25');
assert.deepStrictEqual(cov.touched, ['hoy']);
assert.strictEqual(cov.count, 1);
assert.deepStrictEqual(cov.missing, ['frases', 'gustos', 'resumen', 'opiniones'],
  'coverage names the blank lists');
J.LISTS.forEach((l, i) => J.addEntry(d, l.id, 'Línea ' + i + '.', '2026-12-25', 'cov' + i));
assert.strictEqual(J.todayCoverage(d, '2026-12-25').count, 5, 'full day coverage');

let wk = J.weekReview(d, '2026-12-25');
assert.strictEqual(wk.days.length, 7, 'seven days inclusive');
assert.strictEqual(wk.days[0].date, '2026-12-19');
assert.strictEqual(wk.days[6].date, '2026-12-25');
assert.strictEqual(wk.daysWritten, 2, 'only days with a line count');
assert.strictEqual(wk.perList.hoy, 2 + 1 + 1, 'per-list lines across the week');
assert.strictEqual(wk.total, wk.days.reduce((n, x) => n + x.count, 0));
let emptyWk = J.weekReview(J.emptyState(), '2026-12-25');
assert.strictEqual(emptyWk.total, 0);
assert.strictEqual(emptyWk.daysWritten, 0, 'blank week is zero, not an error');
J.addEntry(d, 'resumen', 'Fuera de la semana.', '2026-12-18', 'old1');
assert.strictEqual(J.weekReview(d, '2026-12-25').total, wk.total,
  'entries older than seven days stay out of the week');

/* Review loop: oldest non-to-do line of the week, stable, own words. */
let rv = J.emptyState();
assert.strictEqual(J.reviewPick(rv, '2026-12-25'), null, 'blank week, no pick');
J.addEntry(rv, 'hoy', 'Comprar pan.', '2026-12-20', 'rv0');
assert.strictEqual(J.reviewPick(rv, '2026-12-25'), null,
  'to-dos are not review picks');
J.addEntry(rv, 'frases', 'Tengo que salir temprano.', '2026-12-22', 'rv1');
J.addEntry(rv, 'resumen', 'Ayer cociné en casa.', '2026-12-21', 'rv2');
J.addEntry(rv, 'gustos', 'Quiero visitar el río.', '2026-12-25', 'rv3');
J.addEntry(rv, 'opiniones', 'Fuera de la semana.', '2026-12-18', 'rv4');
let pick = J.reviewPick(rv, '2026-12-25');
assert.strictEqual(pick.id, 'rv2', 'oldest in-window line is the pick');
assert.strictEqual(J.reviewPick(rv, '2026-12-25').id, 'rv2',
  'pick is deterministic within the day');

/* Private-session gate: diary neither read nor written nor exported
   while private, and fail-closed when the gate is missing. */
assert.ok(src.includes('AnFSpanishSafe'), 'journal consults the private gate');
assert.ok(src.includes('anf-private-session-change'),
  'journal reacts to privacy transitions');
assert.ok(src.includes('function canPersist()') &&
  src.includes('function commit(') && src.includes('function allowed('),
  'every mutating path goes through the gated commit');


/* Review loop moves on once the pick is rewritten today. */
let rv2 = J.emptyState();
J.addEntry(rv2, 'resumen', 'Ayer cociné en casa.', '2026-12-21', 'r2a');
J.addEntry(rv2, 'gustos', 'Quiero visitar el río.', '2026-12-22', 'r2b');
assert.strictEqual(J.reviewPick(rv2, '2026-12-25').id, 'r2a');
J.addEntry(rv2, 'resumen', 'ayer cociné en casa', '2026-12-25', 'r2c');
assert.strictEqual(J.reviewPick(rv2, '2026-12-25').id, 'r2b',
  'rewritten pick is skipped, next oldest offered');
J.addEntry(rv2, 'gustos', 'Quiero visitar el río.', '2026-12-25', 'r2d');
assert.strictEqual(J.reviewPick(rv2, '2026-12-25'), null,
  'all rewritten: no pick, no nagging');

/* Duplicate stored ids are made individually addressable. */
let dup = J.normalizeState({ entries: [
  { id: 'x', listId: 'hoy', date: '2026-12-24', text: 'Uno.' },
  { id: 'x', listId: 'hoy', date: '2026-12-24', text: 'Dos.' } ] });
assert.notStrictEqual(dup.entries[0].id, dup.entries[1].id,
  'duplicate ids suffixed on load');
J.toggleDone(dup, dup.entries[1].id);
assert.strictEqual(dup.entries[0].done, false, 'tick hits only its line');
assert.strictEqual(dup.entries[1].done, true);

console.log('verify-pocket-journal: all checks passed');

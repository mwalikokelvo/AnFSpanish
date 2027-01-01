#!/usr/bin/env node
'use strict';
/* Frequency 20: own graded set, 20 new/day, misses return 1/3/7 days,
   no coverage claim, licence-clean (no copied list), wired into the
   shell, single-file build, service worker and CI. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(process.argv[2] || __dirname);
const rd = f => fs.readFileSync(path.join(root, f), 'utf8');
const m = require(path.join(root, 'app/frequency-20.js'));

assert.equal(m.NEW_PER_DAY, 20);
assert.deepEqual(m.MISS_LADDER_DAYS, [1, 3, 7]);
assert.equal(m.WORDS.length, 120, 'graded set size');
const seen = new Set();
for (const w of m.WORDS) {
  assert.ok(!seen.has(w.es), 'unique word: ' + w.es); seen.add(w.es);
  assert.ok(w.en && w.sentence && w.sentenceEn, 'complete entry: ' + w.es);
  assert.equal(w.band, w.rank <= 40 ? 'A1' : w.rank <= 80 ? 'A2' : 'B1');
  const blank = m.blankSentence(w);
  assert.ok(blank.includes('___'), 'sentence contains the word: ' + w.es);
  assert.ok(!blank.toLowerCase().includes(w.es.toLowerCase()) ||
    w.sentence.toLowerCase().split(w.es.toLowerCase()).length > 2,
    'blank hides the word: ' + w.es);
}
assert.deepEqual(m.WORDS.map(w => w.rank), m.WORDS.map((_, i) => i + 1),
  'ranks are a clean 1..N order');

/* 20 new a day, due returns first and never capped. */
const now = 1700000000000, DAY = 86400000;
let plan = m.planDay({}, now);
assert.equal(plan.fresh.length, 20);
assert.equal(plan.fresh[0].rank, 1);
assert.equal(plan.session.length, 20);
let state = {};
for (const w of plan.fresh) state = m.grade(state, w.id, true, now);
/* Date allocation: the same calendar day never unlocks another 20. */
plan = m.planDay(state, now);
assert.equal(plan.introducedToday, 20);
assert.equal(plan.allowance, 0);
assert.equal(plan.fresh.length, 0, 'no second twenty the same day');
assert.equal(plan.due.length, 0, 'known words are not due same day');
plan = m.planDay(state, now + DAY);
assert.equal(plan.fresh.length, 20, 'tomorrow is a fresh twenty');
assert.equal(plan.fresh[0].rank, 21, 'next day starts at rank 21');
/* Partial day: 5 started leaves 15, and they are the next unseen. */
let partial = {};
for (const w of m.planDay({}, now).fresh.slice(0, 5)) partial = m.grade(partial, w.id, false, now);
plan = m.planDay(partial, now);
assert.equal(plan.allowance, 15);
assert.equal(plan.fresh.length, 15);
assert.equal(plan.fresh[0].rank, 6);
assert.equal(plan.due.length, 0, 'missed today returns tomorrow, not same day');
assert.equal(m.planDay(partial, now + DAY).due.length, 5, 'misses due next day');

/* Miss ladder: miss -> +1d, then correct -> +3d, then +7d, then out. */
let s = m.grade({}, 'f20-1', false, now);
assert.equal(s['f20-1'].due, now + 1 * DAY);
assert.equal(s['f20-1'].lapses, 1);
s = m.grade(s, 'f20-1', true, now + 1 * DAY);
assert.equal(s['f20-1'].due, now + 1 * DAY + 3 * DAY);
s = m.grade(s, 'f20-1', true, now + 4 * DAY);
assert.equal(s['f20-1'].due, now + 4 * DAY + 7 * DAY);
s = m.grade(s, 'f20-1', true, now + 11 * DAY);
assert.equal(s['f20-1'].due, now + 11 * DAY + 21 * DAY, 'ladder finished, stretches');
/* A fresh miss at any rung restarts at 1 day. */
s = m.grade(s, 'f20-1', false, now + 32 * DAY);
assert.equal(s['f20-1'].due, now + 32 * DAY + 1 * DAY);
assert.equal(s['f20-1'].lapses, 2);
/* Due returns lead the session, most overdue first. */
const dueState = {
  'f20-5': { due: now - 2 * DAY, stage: 1, lapses: 1, seen: 1 },
  'f20-3': { due: now - 5 * DAY, stage: 1, lapses: 1, seen: 1 },
};
plan = m.planDay(dueState, now);
assert.deepEqual(plan.due.map(w => w.id), ['f20-3', 'f20-5']);
assert.equal(plan.session.length, 22, 'due returns plus 20 new, uncapped');
/* grade() does not mutate the previous state. */
const before = { 'f20-1': { due: 1, stage: 1, lapses: 1, seen: 1 } };
m.grade(before, 'f20-1', true, now);
assert.equal(before['f20-1'].due, 1);

/* Honesty: no coverage claim anywhere in the new surface, and the
   old unverified claims in the frequency view are gone. */
const mod = rd('app/frequency-20.js');
assert.ok(mod.includes('UNVERIFIED'), 'coverage labelled UNVERIFIED');
assert.ok(!/cover(s|ing)? (about|around|roughly)? ?\d|% of (everyday|spoken|daily)/i.test(mod),
  'no coverage percentage claimed');
const html = rd('app/index.html');
assert.ok(html.includes('<script src="frequency-20.js"></script>'), 'script wired');
assert.ok(!html.includes('cover about half'), 'index coverage claim removed');
const app = rd('app/app.js');
assert.ok(!app.includes('cover about half'), 'app.js coverage claim removed');
assert.ok(rd('app/sw.js').includes("'frequency-20.js'"), 'precached for offline');
assert.ok(rd('build-single-file.py').includes('"frequency-20.js"'),
  'inlined in the single-file build');
/* Honest CI label: the workflow file is deliberately unchanged, so
   this verify script is NOT run by CI — it is run manually. Wiring it
   needs a workflows-permission push (one step in ci.yml:
   node --check app/frequency-20.js && node verify-frequency-20.js). */
assert.ok(!rd('.github/workflows/ci.yml').includes('verify-frequency-20'),
  'workflow unchanged: verify is not CI-wired, and must not claim to be');
assert.ok(rd('app/progress-backup.js').includes("'anf-frequency-20-v1': 'object'"),
  'progress store in backup allowlist');
assert.ok(rd('app/account-sync.js').includes("'anf-frequency-20-v1': 'object'"),
  'progress store in account-sync allowlist');
/* Voice follows the app voice switch, Mexico default. */
assert.equal(m.voiceLangFor('mx'), 'es-MX');
assert.equal(m.voiceLangFor('es'), 'es-ES');
assert.equal(m.voiceLangFor('ar'), 'es-AR');
assert.equal(m.voiceLangFor(null), 'es-MX');
assert.ok(mod.includes("localStorage.getItem('anf-spanish-voice')"),
  'voice region read from the app switch');
assert.ok(!mod.includes("u.lang = 'es-ES'"), 'no hardcoded voice region');
/* Private-toggle leak guard: reload on toggle, never carry state
   across privacy modes. */
assert.ok(mod.includes("addEventListener('anf-private-session-change'"),
  'listens for private toggle');
assert.ok(mod.includes('function syncPrivacyMode()'), 'privacy sync guard present');
assert.ok((mod.match(/syncPrivacyMode\(\);/g) || []).length >= 4,
  'guard runs on toggle, render and both grade paths');
const banned = ['kev'+'o','kel'+'vin','mwa'+'liko'];
assert.ok(!banned.some(b => mod.toLowerCase().includes(b)), 'name scrub: zero traces');
console.log('verify-frequency-20: all checks passed (' + m.WORDS.length + ' words)');

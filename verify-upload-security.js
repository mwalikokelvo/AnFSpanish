/* Upload/import security — functional verifier (Dec 17, 2026 audit).
   Usage: node verify-upload-security.js .
   A backup file can come from someone else, so its field types are
   untrusted even when its checksum is valid. This runs the REAL
   progress-backup import and the REAL companion render (in a VM with
   a stub DOM) on a crafted backup whose streak/score fields are
   markup strings, and the REAL validateBackup() lifted from app.js
   on oversized vocabulary backups. No blobs: every fixture is built
   here. Device behaviour stays UNVERIFIED until used there. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.resolve(process.argv[2] || '.');
const P = require(path.join(root, 'app/progress-backup.js'));
let fails = 0, total = 0;
function ok(cond, msg) { total++; if (!cond) { fails++; console.error('FAIL:', msg); } }
function storage(seed) {
  const m = Object.assign({}, seed || {});
  return { m, getItem: k => (k in m ? m[k] : null),
    setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; } };
}
const J = JSON.stringify;
const d = new Date();
const today = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' +
  String(d.getDate()).padStart(2, '0');

/* Render app/companion.js for real against a given storage and return
   the HTML it assigns to the card — the sink under test. */
const companionSrc = fs.readFileSync(path.join(root, 'app/companion.js'), 'utf8');
function renderCompanion(store) {
  const card = { id: 'companion-card', innerHTML: '', querySelector: () => null };
  const stub = () => ({ addEventListener: () => {}, textContent: '', value: '' });
  const els = { 'companion-card': card, 'companion-goal': stub(),
    'companion-listen': stub(), 'companion-speak': stub(), 'companion-result': stub() };
  const sandbox = {
    console, setInterval: () => 0, localStorage: store,
    document: { readyState: 'complete', body: {}, querySelector: () => null,
      getElementById: id => els[id] || null, createElement: () => stub(),
      addEventListener: () => {} },
    window: {}
  };
  vm.createContext(sandbox);
  vm.runInContext(companionSrc, sandbox, { filename: 'companion.js' });
  return card.innerHTML;
}

/* --- GAP 1: crafted progress backup -> companion innerHTML ---
   Export a profile whose numeric fields are markup strings (the
   backup checksum is not a signature, so this file is "valid"),
   import it into a fresh profile through the real parse/apply, then
   render. The payload must not reach the card HTML in any form. */
const payload = '<img src=x onerror="window.__pwned=localStorage.getItem(\'anf-spanish-explain\')">';
const evil = storage({
  'anf-spanish-streaks': J({ lastVisit: today, attend: payload, lastRetrieval: today, retrieval: payload }),
  'anf-spanish-companion-v1': J({ goal: 50, best: { date: today, score: payload } }),
  'anf-spanish-points': J({ total: payload, today: payload, date: today })
});
const file = J(P.exportProgress(evil, Date.now()).file);
ok(file.includes('onerror'), 'fixture really carries the payload through a valid backup');
const victim = storage({ 'anf-spanish-explain': J({ keys: { x: 'not-in-the-backup' } }) });
P.applyProgress(victim, P.parseProgress(file), 'replace');
const html = renderCompanion(victim);
ok(!html.includes('<img'), 'no injected element in companion card');
ok(!html.includes('onerror'), 'no injected event handler in companion card');
ok(!html.includes('__pwned'), 'no payload text at all in companion card');
ok(html.includes('streak 0d · retrieval 0d'), 'string streaks render as 0d, got: ' + html.slice(0, 300));
ok(html.includes('Best today: 0/100.'), 'string best score renders as 0/100');

/* Other untrusted shapes: numeric strings, negatives, floats,
   objects, an out-of-range score. Numbers only, floored, clamped. */
const odd = storage({
  'anf-spanish-streaks': J({ attend: '7', retrieval: -3 }),
  'anf-spanish-companion-v1': J({ best: { date: today, score: 150 } })
});
const oddHtml = renderCompanion(odd);
ok(oddHtml.includes('streak 0d · retrieval 0d'), 'numeric string and negative streak render as 0d');
ok(oddHtml.includes('Best today: 100/100.'), 'best score clamped to 100');
const floaty = renderCompanion(storage({
  'anf-spanish-streaks': J({ attend: 5.9, retrieval: [payload] }),
  'anf-spanish-companion-v1': J({ best: { date: today, score: 87.6 } })
}));
ok(floaty.includes('streak 5d · retrieval 0d'), 'float streak floored, array streak 0d');
ok(!floaty.includes('onerror'), 'array payload does not stringify into the card');
ok(floaty.includes('Best today: 87/100.'), 'float best floored');

/* A real profile is untouched: ordinary numbers display as before. */
const real = renderCompanion(storage({
  'anf-spanish-streaks': J({ lastVisit: today, attend: 12, lastRetrieval: today, retrieval: 4 }),
  'anf-spanish-companion-v1': J({ goal: 50, best: { date: today, score: 92 } }),
  'anf-spanish-points': J({ total: 340, today: 20, date: today })
}));
ok(real.includes('streak 12d · retrieval 4d'), 'real streaks still display');
ok(real.includes('Best today: 92/100.'), 'real best still displays');
ok(real.includes('20 / 50 points'), 'real points still display');

/* Static backstop: no store value is interpolated into the card
   without the numeric coercion (the daily line goes through esc()). */
ok(!/\(streaks\.(attend|retrieval) \|\| 0\)/.test(companionSrc),
  'companion.js has no uncoerced streak interpolation');
ok(/Math\.min\(100, num\(mine\.best\.score\)\)/.test(companionSrc),
  'best is coerced before interpolation');

/* --- GAP 2: vocabulary backup count/length caps ---
   Lift the real norm() + validateBackup() out of app.js. */
const app = fs.readFileSync(path.join(root, 'app/app.js'), 'utf8');
function fnBody(name) {
  const start = app.indexOf('function ' + name + '(');
  if (start < 0) return null;
  let depth = 0, seen = false;
  for (let i = start; i < app.length; i++) {
    if (app[i] === '{') { depth++; seen = true; }
    else if (app[i] === '}') { depth--; if (seen && depth === 0) return app.slice(start, i + 1); }
  }
  return null;
}
const normSrc = fnBody('norm'), validateSrc = fnBody('validateBackup');
ok(!!normSrc && !!validateSrc, 'norm and validateBackup found in app.js');
const validateBackup = new Function(normSrc + '\n' + validateSrc + '\nreturn validateBackup;')();

function card(lemma, en) {
  return { lemma, en: en == null ? 'hello' : en, state: 'new', stability: 0,
    difficulty: 5, due: 1, reps: 0, lapses: 0, added: 1 };
}
function backup(cards) { return { format: 'anf-spanish-vocabulary', version: 1, cards }; }
function rejected(cards, msg) {
  let threw = false;
  try { validateBackup(backup(cards)); } catch (e) { threw = true; }
  ok(threw, msg);
}
function accepted(cards, msg) {
  try { ok(Object.keys(validateBackup(backup(cards))).length === cards.length, msg); }
  catch (e) { ok(false, msg + ' — threw ' + e.message); }
}

/* One card must not carry a multi-megabyte translation, a huge
   lemma, or arrive in an unbounded deck. */
rejected([['hola', card('hola', 'x'.repeat(2001))]], 'en over 2000 chars rejected');
rejected([['hola', card('hola', 'x'.repeat(10 * 1024 * 1024))]], '10 MB en rejected');
const longLemma = 'a'.repeat(501);
rejected([[longLemma, card(longLemma)]], 'id/lemma over 500 chars rejected');
const many = [];
for (let i = 0; i < 20001; i++) many.push(['w' + i, card('w' + i)]);
rejected(many, 'more than 20000 cards rejected');

/* Boundaries and real decks still pass, including a long typed
   phrase and a review-history card; export re-validates, so a
   legitimate deck must never be refused by the caps. */
accepted([['hola', card('hola', 'x'.repeat(2000))]], 'en at 2000 chars accepted');
const lemma500 = 'b'.repeat(500);
accepted([[lemma500, card(lemma500)]], 'lemma at 500 chars accepted');
accepted(many.slice(0, 20000), '20000 cards accepted');
accepted([
  ['hola', card('hola')],
  ['buenos dias', Object.assign(card('buenos días', 'good morning'),
    { state: 'review', stability: 3.2, reps: 2, lastGrade: 3, lastReviewed: 2 })],
  ['quisiera pedir la cuenta por favor', card('quisiera pedir la cuenta por favor', 'I would like the bill, please')]
], 'ordinary deck with phrases and history round-trips');
rejected([['__proto__', card('__proto__')]], 'prototype id still rejected');
rejected([['hola', Object.assign(card('hola'), { extra: 1 })]], 'unknown field still rejected');

/* Shell changed, so the service-worker cache must have moved. */
const sw = fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8');
const m = sw.match(/anf-spanish-v(\d+)/);
ok(m && Number(m[1]) >= 86, 'service worker cache bumped past v85');

if (fails) { console.error(fails + '/' + total + ' failure(s)'); process.exit(1); }
console.log('PASS upload security: ' + total + ' checks — crafted backup cannot reach companion HTML, vocabulary caps hold, real decks pass');

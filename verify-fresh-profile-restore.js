/* Fresh-profile restore repair — static verifier.
   Usage: node verify-fresh-profile-restore.js .
   The real-browser proof is tools/test-vocabulary-backup.py (fresh
   profile writes no deck, one-card restore is exact, a second restore
   is refused with no change). This file pins the code shape so the
   auto-seed cannot quietly come back in a render path. */
'use strict';
const fs = require('fs');
const path = require('path');
const root = process.argv[2] || '.';
const app = fs.readFileSync(path.join(root, 'app/app.js'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8');
let fails = 0;
function ok(cond, msg) { if (!cond) { fails++; console.error('FAIL:', msg); } }

/* No starter auto-seed anywhere: no seeder, no starter marker write,
   no glossary-to-deck slice. (Reading the legacy marker to label
   cards an older build already wrote is fine — existing cards are
   never removed.) */
ok(!/ensureStarterDeck/.test(app), 'ensureStarterDeck is gone');
ok(!/storeSet\(\s*'anf-spanish-starter'/.test(app), 'nothing writes the starter marker');
ok(!/glossary\.slice\(0,\s*8\)/.test(app), 'no first-8-glossary deck seed');

/* Render paths a fresh profile hits must not add cards. Review may
   fold in words the reader themselves marked learned
   (fsrsSeedFromLearned) — that is the reader's own data, and the
   restore guard below covers it. */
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
['renderHomeLoop', 'renderAnalytics', 'renderReview', 'renderCardsSplit', 'cardsTiles'].forEach((name) => {
  const body = fnBody(name);
  ok(body !== null, name + ' exists');
  if (body) {
    ok(!/fsrsAdd\(/.test(body), name + ' never adds a card');
    ok(!/localStorage\.setItem\(\s*'anf-spanish-fsrs'/.test(body), name + ' never writes the deck');
  }
});
/* Home still welcomes a fresh reader with a suggested story. */
const home = fnBody('renderHomeLoop') || '';
ok(/Start here: /.test(home) && /Start reading/.test(home), 'fresh home still suggests a story');

/* Restore: validate first, refuse a nonempty deck and stray learned
   words honestly, and only then write — exactly the backup deck. */
const bind = fnBody('bindReviewBackup') || '';
ok(bind.length > 0, 'bindReviewBackup exists');
const iValidate = bind.indexOf('validateBackup(JSON.parse');
const iExisting = bind.indexOf('Object.keys(readBackupDeck()).length');
const iStray = bind.indexOf('strayLearned.length');
const iWrite = bind.indexOf("localStorage.setItem('anf-spanish-fsrs', JSON.stringify(deck))");
ok(iValidate >= 0 && iValidate < iExisting, 'backup validated before the empty-deck check');
ok(iExisting >= 0 && iExisting < iWrite, 'nonempty deck refused before any write');
ok(iStray >= 0 && iStray < iWrite, 'stray learned words refused before any write');
ok(/already has ' \+/.test(bind) && /so nothing was changed/.test(bind),
  'nonempty refusal names the count and says nothing was changed');
ok(/would be added back, so nothing was changed/.test(bind),
  'learned-word refusal explains why and says nothing was changed');
ok(!/removeItem\(\s*'anf-spanish-fsrs'/.test(app), 'nothing deletes the deck');

/* Shell changed, so the service-worker cache must have moved past the
   auto-seeding build (v70). */
const m = sw.match(/anf-spanish-v(\d+)/);
ok(m && Number(m[1]) >= 71, 'service worker cache bumped past v70');

if (fails) { console.error(fails + ' failure(s)'); process.exit(1); }
console.log('PASS fresh-profile restore: no auto-seed in any render path, honest refusals before any write');

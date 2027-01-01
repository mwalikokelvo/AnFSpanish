#!/usr/bin/env node
/* Study table gate (docs/STUDY.md): audience lines, assessed ladder
   + final gate + badge honesty, handoff continuity, upload
   allowlist, session/reset expiry. Pure logic + source checks;
   device rendering/voice UNVERIFIED until a device run. */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const T = require('./app/study-table.js');
const S = require('./app/account-sync.js');
const root = __dirname;
let n = 0;
const ok = (c, m) => { assert(c, m); n++; };

/* Audience mode data: bilingual, graded, operator EN / audience ES. */
ok(T.LINES.length === 12, '12 lines');
T.LEVELS.forEach(l => ok(T.LINES.filter(x => x.level === l).length === 3, l + ' has 3 lines'));
T.LINES.forEach(x => ok(x.es.length > 10 && x.en.length > 10 && x.es !== x.en, 'bilingual line'));
const st = T.blank();
ok(T.move(st, -1) === 0 && T.move(st, 99) === 11 && T.move(st, -99) === 0, 'next/back clamp');

/* Ladder: locked until rung below passes; assessed scoring. */
ok(T.unlocked({}, 'A1') && !T.unlocked({}, 'A2') && !T.unlocked({ A1: 1 }, 'A2'), 'locked rungs');
ok(T.unlocked({ A1: 2 }, 'A2'), 'pass unlocks next');
let r = T.recordScore(st, 'B2', [1, 1, 0], 1000);
ok(!r.ok && r.why === 'locked' && !st.scores.B2, 'final gate refuses while locked');
r = T.recordScore(st, 'A1', [0, 0, 0], 1000);
ok(r.ok && r.score === 0 && !r.passed && !T.badgeEarned(st.scores), 'fail is scored, no badge');
const right = l => T.QUIZ[l].map(q => q[2]);
['A1', 'A2', 'B1'].forEach(l => { r = T.recordScore(st, l, right(l), 2000); ok(r.passed, l + ' passes'); });
ok(!T.badgeEarned(st.scores) && !st.badgeAt, 'no badge before final gate');
r = T.recordScore(st, 'B2', [0, 0, 0], 3000);
ok(r.ok && !r.passed && !T.badgeEarned(st.scores), 'failed final gate, still no badge');
r = T.recordScore(st, 'B2', right('B2'), 4000);
ok(r.passed && r.badge && st.badgeAt === 4000, 'badge only after final gate pass');
r = T.recordScore(st, 'B2', [0, 0, 0], 5000);
ok(st.scores.B2 === 3 && T.badgeEarned(st.scores), 'worse retake never erases a pass');
ok(T.scoreAnswers('A1', 'nope') === -1, 'bad answers rejected');

/* Badge honesty: forged storage / handoff cannot mint it. */
const forged = T.sanitize({ line: 3, scores: { A1: 3 }, badgeAt: 123 });
ok(!forged.badgeAt && !T.badgeEarned(forged.scores), 'stored badge without passes dropped');
ok(T.sanitize({ line: 999, scores: { A1: 99, A2: -1 } }).line === 11, 'ranges clamped');
ok(!('A1' in T.sanitize({ scores: { A1: 99 } }).scores), 'out-of-range score dropped');

/* Handoff continuity: round-trip, tamper and garbage rejected. */
const code = T.handoffEncode(st);
const back = T.handoffDecode(code);
ok(back && back.scores.B2 === 3 && back.badgeAt === 4000, 'handoff restores place+scores+badge');
ok(T.handoffDecode(code.slice(0, -2) + 'xx') === null, 'tampered code rejected');
ok(T.handoffDecode('hello') === null && T.handoffDecode('') === null &&
   T.handoffDecode(null) === null, 'garbage rejected');

/* Upload allowlist: study key in, private keys out, both surfaces. */
ok(S.STORES[T.KEY] === 'object', 'study key allowlisted for account sync upload');
S.NEVER_SYNC.forEach(k => ok(!(k in S.STORES), 'never uploads: ' + k));
const backup = fs.readFileSync(path.join(root, 'app/progress-backup.js'), 'utf8');
ok(backup.includes("'" + T.KEY + "': 'object'"), 'study key allowlisted for progress backup');

/* Session / reset expiry: 30-day cap, expired cleared, fresh on adopt
   (login/register/passkey/password-reset all adopt through one path). */
ok(S.SESSION_TTL_MS === 30 * 24 * 60 * 60 * 1000, '30-day session TTL');
ok(S.sessionExpired({ token: 't', expiresAt: 100 }, 100), 'expiry boundary');
ok(!S.sessionExpired({ token: 't', expiresAt: 101 }, 100), 'not yet expired');
ok(S.sessionExpired({ token: 't' }, 100), 'unstamped session not honoured forever');
ok(S.sessionExpired(null, 100), 'no session is expired');
const src = fs.readFileSync(path.join(root, 'app/account-sync.js'), 'utf8');
ok((src.match(/adoptSession\(email, data/g) || []).length >= 2, 'reset+login share adopt/expiry path');
ok(src.includes('Session expired (30 days)'), 'expired request fails honestly, sends nothing');

/* Declutter primary + wiring: collapsed secondary card, script+sw. */
const html = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8');
const js = fs.readFileSync(path.join(root, 'app/study-table.js'), 'utf8');
ok(html.includes('<script src="study-table.js"></script>'), 'script wired');
ok(js.includes("el('details', 'card declutter-group')") && !js.includes("setAttribute('open'"),
  'collapsed declutter card, primary journey leads');
ok(js.includes('not a CEFR certificate'), 'badge honesty label in UI');
ok(js.includes('No verified local Spanish voice'), 'voice honesty, no network substitute');
ok(fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8').includes("'study-table.js'"), 'precached offline');

console.log('study-table check passed: ' + n + ' assertions (device UNVERIFIED)');

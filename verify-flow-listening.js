#!/usr/bin/env node
/* Flow listening + quick notes: continuous session (no prompt until
   done), pause/stop invalidation, note store guards, quiz scoring,
   and wiring pins (index tag, SW precache, single-file embed). */
'use strict';
const fs = require('fs');
const path = require('path');
const root = __dirname;
const FL = require(path.join(root, 'app/flow-listening.js'));
let n = 0, fails = 0;
function check(ok, msg) { n++; if (!ok) { fails++; console.log('FAIL', msg); } }
function eq(a, b, msg) { check(JSON.stringify(a) === JSON.stringify(b),
  msg + ' — got ' + JSON.stringify(a) + ' want ' + JSON.stringify(b)); }

/* passages: original, complete, answerable */
check(FL.PASSAGES.length >= 3, 'at least three passages');
FL.PASSAGES.forEach(p => {
  check(p.lines.length >= 4, p.id + ' has a whole passage');
  p.questions.forEach(q => check(q.options[q.answer] !== undefined,
    p.id + ' answer index valid'));
});
eq(FL.scoreAnswers(FL.PASSAGES[0], [0, 1]), { right: 2, total: 2 }, 'score all right');
eq(FL.scoreAnswers(FL.PASSAGES[0], [-1, -1]).right, 0, 'unanswered scores zero');
eq(FL.clampRate(9), 1.25, 'rate capped'); eq(FL.clampRate('x'), 1, 'rate fallback');

/* notes */
let r = FL.addNote([], '  a segunda vida  ', 'El taller · line 3', 1000);
check(r.added && r.notes[0].text === 'a segunda vida', 'note trimmed + context kept');
check(!FL.addNote(r.notes, 'a segunda vida', '', 2000).added, 'double-tap duplicate collapsed');
check(!FL.addNote([], '   ', '', 0).added, 'blank note dropped');
eq(FL.cleanNotes('junk'), [], 'junk store cleaned');
eq(FL.cleanNotes([{ text: ' hola ' }, { text: '' }, null]).length, 1, 'clean keeps real notes');

/* continuous flow: every line, then done, questions only after */
const spoken = [], timers = [];
let done = 0; const seen = [];
const flow = FL.createFlow({
  lines: ['uno', 'dos', 'tres'],
  speak: (line, cb) => { spoken.push(line); flow._cb = cb; },
  schedule: (ms, fn) => { timers.push(fn); return () => {}; },
  onLine: i => seen.push(i),
  onDone: () => { done++; }
});
flow.play();
eq(spoken, ['uno'], 'starts at first line');
flow._cb(); timers.shift()();
eq(spoken, ['uno', 'dos'], 'continues without prompting');
flow._cb(); timers.shift()();
flow._cb(); timers.shift()();
eq(spoken, ['uno', 'dos', 'tres'], 'whole passage spoken');
eq(done, 1, 'done fires once, after the end');
eq(seen, [0, 1, 2], 'line progress reported');

/* pause invalidates a late callback */
const spoken2 = [];
const f2 = FL.createFlow({
  lines: ['a', 'b'],
  speak: (line, cb) => { spoken2.push(line); f2._cb = cb; },
  schedule: (ms, fn) => { f2._t = fn; return () => {}; },
  onDone: () => check(false, 'paused flow must not finish')
});
f2.play(); f2.pause(); f2._cb();
eq(spoken2, ['a'], 'late callback after pause advances nothing');
eq(f2.state, 'paused', 'paused state held');

/* wiring pins */
const index = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8');
check(index.split('<script src="flow-listening.js"></script>').length === 2,
  'index loads flow-listening once');
const sw = fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8');
check(sw.includes("'flow-listening.js'"), 'service worker precaches flow-listening');
const build = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
check(build.includes('flow-listening.js'), 'single-file build embeds flow-listening');

const mod = fs.readFileSync(path.join(root, 'app/flow-listening.js'), 'utf8');
check(mod.includes('AnFSpanishSafe.shouldPersist'), 'private gate via shouldPersist (correction->check)');
check(!mod.includes("getItem('anf-spanish-private')"), 'wrong private key never returns');
check(!/speechSynthesis\.cancel/.test(mod.split('mountNotes')[1].split('mountFlow')[0]),
  'quick-note handlers never touch speech');
console.log(fails ? `FAIL ${fails}/${n}` : `OK ${n} checks`);
process.exit(fails ? 1 : 0);

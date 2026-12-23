/* verify-same-story.js — Same story, three times shorter.
   Run: node verify-same-story.js .   (owner hand step; CI workflow
   files are never edited by agents per AGENTS.md) */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || '.');
const S = require(path.join(root, 'app', 'same-story.js'));
let fail = 0;
function ok(cond, msg) { if (!cond) { fail++; console.error('FAIL', msg); } else console.log('ok', msg); }

ok(JSON.stringify(S.ROUNDS) === '[80,60,40]', 'rounds shrink 80/60/40 (4/3/2 scaled)');
ok(S.TOPICS.length >= 8, 'at least 8 original topics');
ok(new Set(S.TOPICS.map(t => t.id)).size === S.TOPICS.length, 'topic ids unique');
S.TOPICS.forEach(t => {
  ok(t.es.length > 10 && t.en.length > 10, 'topic bilingual: ' + t.id);
  ok(Array.isArray(t.starters) && t.starters.length === 3, 'three starters: ' + t.id);
});
ok(S.RESCUE.length >= 4 && S.RESCUE.every(r => r.es && r.en), 'rescue chunks bilingual');
ok(S.topicForDay(0).id === S.topicForDay(S.TOPICS.length).id, 'daily topic wraps deterministically');
ok(S.topicForDay(3).id === S.topicForDay(3).id, 'same day, same topic');

let s = S.startState('ayer');
ok(s.phase === 'ready' && S.phaseSeconds(s) === 0, 'fresh card is un-started (ready)');
s = S.advance(s);
ok(s.phase === 'think' && S.phaseSeconds(s) === 20, 'first Start enters think time, never skips it');
s = S.advance(s); ok(s.phase === 'round' && s.round === 0 && S.phaseSeconds(s) === 80, 'round 1 = 80s');
s = S.advance(s, 'finished'); ok(s.phase === 'rest' && S.phaseSeconds(s) === 5, 'rest after round 1');
s = S.advance(s); ok(s.phase === 'round' && s.round === 1 && S.phaseSeconds(s) === 60, 'round 2 = 60s, same topic');
ok(s.topicId === 'ayer', 'topic never changes mid-sitting (repetition is the point)');
s = S.advance(s, 'stuck'); s = S.advance(s);
ok(s.round === 2 && S.phaseSeconds(s) === 40, 'round 3 = 40s');
s = S.advance(s, 'finished');
ok(s.phase === 'done', 'done after round 3, no fourth round');
const sum = S.summary(s);
ok(sum.finished === 2 && sum.stuck === 1 && sum.done, 'summary counts finished/stuck honestly');
ok(S.advance(s).phase === 'done', 'advance past done stays done');
ok(S.startState('nope').topicId === S.TOPICS[0].id, 'unknown topic falls back, never crashes');

const src = fs.readFileSync(path.join(root, 'app', 'same-story.js'), 'utf8');
ok(!/getUserMedia|MediaRecorder|fetch\(|XMLHttpRequest/.test(src), 'no mic, no network, no upload');
ok(!/fluent in|fluency in \d|guarantee/i.test(src), 'no fluency promise');
const index = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
ok(index.includes('<script src="same-story.js"></script>'), 'index loads same-story.js');
ok(index.indexOf('same-story.js') < index.indexOf('<script src="app.js"></script>'), 'loads before app.js');
const sw = fs.readFileSync(path.join(root, 'app', 'sw.js'), 'utf8');
ok(sw.includes("'same-story.js'"), 'service worker precaches same-story.js');

if (fail) { console.error(fail + ' failure(s)'); process.exit(1); }
console.log('verify-same-story: all checks passed');

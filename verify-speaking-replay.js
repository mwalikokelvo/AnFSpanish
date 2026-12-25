/* verify-speaking-replay.js — Speaking replay timeline.
   Run: node verify-speaking-replay.js . */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || '.');
const R = require(path.join(root, 'app', 'speaking-replay.js'));
let fail = 0;
function ok(cond, msg) { if (!cond) { fail++; console.error('FAIL', msg); } else console.log('ok', msg); }

/* Scalars */
ok(R.wordScore('mesa', 'mesa') === 1, 'exact word scores 1');
ok(R.wordScore('está', 'esta') === 0.9, 'accent-only difference scores 0.9, not 1 or 0');
ok(R.wordScore('año', 'ano') < 0.9, 'ñ is never folded to n (año != ano)');
ok(R.wordScore('fui', 'fue') > 0.5 && R.wordScore('fui', 'fue') < 1, 'near word scores between');
ok(JSON.stringify(R.soundChunks('llave')) === '["ll","a","v","e"]', 'll stays one sound chunk');
ok(JSON.stringify(R.soundChunks('queso')) === '["qu","e","s","o"]', 'qu stays one sound chunk');
ok(JSON.stringify(R.soundChunks('guitarra')) === '["gu","i","t","a","rr","a"]', 'gu+rr chunks');
ok(R.chunkScore('llave', 'llave') === 1 && R.chunkScore('llave', 'lave') < 1,
  'sound-chunk scalar drops when a chunk is lost');

/* Alignment + shared link ids */
const tl = R.buildTimeline({ target: 'La llave está encima de la mesa.',
  heard: 'La llave esta encima de mesa' });
const tIds = tl.targetSpans.map(s => s.linkId);
const uIds = tl.userSpans.map(s => s.linkId);
ok(tIds.length === 7 && uIds.length === 6, 'missing word: 7 target spans, 6 user spans');
ok(uIds.every(id => tIds.includes(id)), 'every user span shares its link id with a target span');
const missing = tl.targetSpans.find(s => s.status === 'missing');
ok(missing && missing.text === 'la' && !uIds.includes(missing.linkId),
  'the second "la" is the missing span, with no user partner');
ok(tl.targetSpans.every(s => s.endMs > s.startMs), 'target spans have positive duration');
ok(tl.targetSpans.every((s, i, a) => i === 0 || s.startMs >= a[i - 1].endMs - 1),
  'target spans run in time order without overlap');
const close = tl.targetSpans.find(s => s.text === 'está');
ok(close.status === 'close' && close.score === 0.9, 'accent-only pair is close, scalar kept');
ok(tl.scalars.score > 70 && tl.scalars.score < 100, 'overall score scalar is honest, not 100');
ok(tl.scalars.coverage === Math.round(100 * 6 / 7), 'coverage scalar counts linked words');
ok(tl.durationEstimated === true, 'no measured duration = estimated, flagged');

const extra = R.buildTimeline({ target: 'Quiero agua.', heard: 'Quiero mucha agua hoy' });
ok(extra.userSpans.filter(s => s.status === 'extra').length === 2,
  'extra words stay visible as extra spans');
ok(extra.userSpans.filter(s => s.status === 'extra')
  .every(s => /^x\d+$/.test(s.linkId)), 'extra spans get x-ids, never steal a target link');
const measured = R.buildTimeline({ target: 'Quiero agua por favor',
  heard: 'Quiero agua por favor', durationMs: 4000 });
ok(measured.durationEstimated === false && measured.scalars.paceWpm === 60,
  'measured duration drives pace scalar (4 words / 4s = 60 wpm)');
ok(measured.scalars.score === 100, 'perfect attempt scores 100');
const empty = R.buildTimeline({ target: '', heard: '' });
ok(empty.targetSpans.length === 0 && empty.scalars.score === 0, 'empty attempt does not crash');

/* Feedback layer over base: annotations separate, base unmutated */
const before = JSON.stringify(tl);
const notes = R.feedbackLayer(tl);
ok(JSON.stringify(tl) === before, 'feedback layer never mutates the base timeline');
ok(notes.some(n => n.severity === 'missing' && n.linkId === missing.linkId),
  'missing word gets a feedback note on its link id');
ok(notes.some(n => n.severity === 'close'), 'close word gets a feedback note');
ok(R.feedbackLayer(measured).length === 0, 'perfect attempt needs no feedback notes');

/* Catalog properties + filters */
const entries = R.SEED.map(R.catalogEntry);
ok(entries.length >= 6, 'seed catalog has attempts to explore');
ok(entries.every(e => e.properties.level && e.properties.lesson &&
  typeof e.properties.score === 'number' && typeof e.properties.phonemeScore === 'number'),
  'every catalog entry carries level/lesson/score properties');
ok(new Set(entries.map(e => e.id)).size === entries.length, 'catalog ids unique');
const a1 = R.filterCatalog(entries, { level: 'A1' });
ok(a1.length >= 1 && a1.every(e => e.properties.level === 'A1'), 'level filter');
const lesson = R.filterCatalog(entries, { lesson: 'En casa' });
ok(lesson.length === 1 && lesson[0].id === 'seed-llave', 'lesson filter');
const high = R.filterCatalog(entries, { minScore: 90 });
ok(high.every(e => e.properties.score >= 90), 'score filter keeps only >= threshold');
ok(R.filterCatalog(entries, { level: 'all', lesson: 'all', minScore: 0 }).length === entries.length,
  'all/any filter returns whole catalog');
ok(R.filterCatalog(entries, { level: 'C2' }).length === 0, 'impossible filter returns empty, no crash');

/* Honesty + wiring */
const src = fs.readFileSync(path.join(root, 'app', 'speaking-replay.js'), 'utf8');
ok(/practice cue/.test(src) && /not a native recording/.test(src),
  'device voice labelled practice cue, not a native recording');
ok(/not a ' \+\s*'pronunciation measurement|not a pronunciation measurement/.test(src) ||
   /practice signals/.test(src), 'scores labelled practice signals, not measurement');
ok(!/fetch\(|XMLHttpRequest/.test(src), 'no network: attempts stay on device');
ok(!/rerun/i.test(src), 'no borrowed product name in code or text');
const index = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
ok(index.includes('<script src="speaking-replay.js"></script>'), 'index loads speaking-replay.js');
ok(index.indexOf('speaking-replay.js') < index.indexOf('<script src="app.js"></script>'),
  'loads before app.js');
const sw = fs.readFileSync(path.join(root, 'app', 'sw.js'), 'utf8');
ok(sw.includes("'speaking-replay.js'"), 'service worker precaches speaking-replay.js');

const swapped = R.buildTimeline({target:'Hola mundo', heard:'mundo adiós'});
ok(swapped.targetSpans[1].status === 'match' && swapped.userSpans[0].linkId === swapped.targetSpans[1].linkId, 'preserves exact match across missing and extra words');
ok(R.feedbackLayer(R.buildTimeline({target:'manzanas', heard:'manzana'})).every(n => !n.note.includes('stressed')), 'plural difference gets neutral feedback');
if (fail) { console.error(fail + ' failure(s)'); process.exit(1); }
console.log('verify-speaking-replay: all checks passed');

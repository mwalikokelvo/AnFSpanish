/* Recommendation Frames checks: strength ladder, frame +
   infinitive parsing, the a/que traps, drill scoring, wiring.
   Correction->check: a recommendation frame followed by "a" or
   a stray "que" is a banned pattern here — replacement is the
   bare infinitive (que only inside tienes que), and this test
   fails if any shipped example breaks it. Run:
   node verify-recommendation-frames.js */
'use strict';
const fs = require('fs');
const R = require('./app/recommendation-frames.js');
let fail = 0;
function check(name, ok) { console.log((ok ? 'ok   ' : 'FAIL ') + name); if (!ok) fail++; }

check('five frames', R.FRAMES.length === 5);
check('ladder order tienes que > necesitas > deberías > podrías > puedes',
  R.FRAMES.map(f => f.es).join('|') === 'tienes que|necesitas|deberías|podrías|puedes' &&
  R.FRAMES.every((f, i) => f.strength === 5 - i));
check('every phrase starts with a bare infinitive',
  R.PHRASES.length >= 10 && R.PHRASES.every(p => R.isInfinitive(p.es.split(' ')[0])));
check('contexts cover travel/food/study/community',
  ['travel', 'food', 'study', 'community'].every(c => R.PHRASES.some(p => p.context === c)));
check('build obligation', R.build('tienes-que', 'salir').es === 'Tienes que salir con tiempo.');
check('build advice', R.build('deberias', 'probar').es === 'Deberías probar la sopa de la casa.');
check('build option en', R.build('puedes', 'visitar').en === 'You can visit the market on Saturday.');
check('unknown frame/phrase null', R.build('nope', 'salir') === null && R.build('puedes', 'nope') === null);
check('ladder: 5 rungs, strongest first, same infinitive', (() => {
  const l = R.buildLadder('repasar');
  return l.length === 5 && l[0].es.startsWith('Tienes que repasar') &&
    l[4].es.startsWith('Puedes repasar') &&
    l.every(x => x.es.includes('repasar diez minutos'));
})());
/* check_to_add: every shipped example parses as frame +
   infinitive, with no a/que trap, through the same checker the
   learner's typed sentences go through. */
check('every frame x phrase example parses clean', R.FRAMES.every(f =>
  R.PHRASES.every(p => {
    const r = R.checkSentence(R.build(f.id, p.id).es);
    return r.ok && r.frame === f.id && r.infinitive === p.es.split(' ')[0];
  })));
check('trap: deberías a salir flagged + fixed', (() => {
  const r = R.checkSentence('Deberías a salir temprano.');
  return !r.ok && r.error === 'trap' && r.fix === 'Deberías salir temprano.';
})());
check('trap: puedes que salir flagged + fixed', (() => {
  const r = R.checkSentence('puedes que salir');
  return !r.ok && r.fix === 'Puedes salir.';
})());
check('trap: tienes salir (missing que) flagged + fixed', (() => {
  const r = R.checkSentence('Tienes salir ahora.');
  return !r.ok && r.fix === 'Tienes que salir ahora.';
})());
check('trap: tienes que a salir flagged + fixed', (() => {
  const r = R.checkSentence('tienes que a salir');
  return !r.ok && r.fix === 'Tienes que salir.';
})());
check('accent-free typing still parses', R.checkSentence('deberias repasar hoy').ok);
check('conjugated verb after frame rejected', (() => {
  const r = R.checkSentence('Puedes sales ahora.');
  return !r.ok && r.error === 'not-infinitive';
})());
check('no frame rejected with the five named', (() => {
  const r = R.checkSentence('Sal temprano.');
  return !r.ok && r.error === 'no-frame' && r.note.includes('tienes que');
})());
check('drill: 10 items, two per frame', R.DRILL.length === 10 &&
  R.FRAMES.every(f => R.DRILL.filter(d => d.answer === f.id).length === 2));
check('drill answer right/wrong/near', (() => {
  const right = R.checkAnswer('d5', 'deberias');
  const near = R.checkAnswer('d5', 'podrias');
  const far = R.checkAnswer('d5', 'tienes-que');
  return right.ok && !near.ok && near.near && !far.ok && !far.near;
})());
check('drill scoring counts only right answers', (() => {
  const all = {}; R.DRILL.forEach(d => { all[d.id] = d.answer; });
  const none = R.scoreDrill({});
  const mixed = R.scoreDrill({ d1: 'tienes-que', d2: 'puedes' });
  return R.scoreDrill(all).score === 10 && none.score === 0 &&
    mixed.score === 1 && mixed.total === 10;
})());
const html = fs.readFileSync('app/index.html', 'utf8');
const sw = fs.readFileSync('app/sw.js', 'utf8');
const single = fs.readFileSync('build-single-file.py', 'utf8');
const app = fs.readFileSync('app/app.js', 'utf8');
const ci = fs.readFileSync('.github/workflows/ci.yml', 'utf8');
check('script tag after cognate-frames',
  html.indexOf('cognate-frames.js') < html.indexOf('recommendation-frames.js'));
check('precached', sw.includes("'recommendation-frames.js'"));
check('single-file inlined', single.includes('recommendation_frames'));
check('UI card wired into Frames view with scoring drill',
  app.includes('ANF_RECOMMENDATION_FRAMES') &&
  app.includes('Recommendation Frames') && app.includes('scoreDrill'));
check('CI runs this verify', ci.includes('verify-recommendation-frames.js'));
console.log(fail ? fail + ' FAILED' : 'all recommendation-frames checks passed');
process.exit(fail ? 1 : 0);

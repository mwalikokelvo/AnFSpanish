/* Verifier: node verify-micro-lessons.js [repo-root] */
'use strict';
const fs = require('fs'), path = require('path');
const root = process.argv[2] || '.';
const m = require(path.resolve(root, 'app/micro-lessons.js'));
let fail = 0;
const ok = (c, msg) => { if (!c) { fail++; console.error('FAIL', msg); } };
ok(m.CHEATS.length === 15, '15 cheat sheets');
for (const c of m.CHEATS) {
  ok(c.trap.wrong !== c.trap.right && c.rules.length >= 4 && c.recap, c.id + ' shape');
  ok(c.quiz.a >= 0 && c.quiz.a < c.quiz.options.length, c.id + ' quiz answer in range');
  ok(new Set(c.quiz.options).size === c.quiz.options.length, c.id + ' quiz options unique');
  ok(/A1|A2|B1/.test(c.level) && c.regions, c.id + ' level+region');
}
ok(m.SAY.length === 9 && m.SAY.every(s => s.items.length === 8), '9 sets x 8 ways');
ok(Object.keys(m.PRODUCTION).length === m.CHEATS.length, 'one production ladder per cheat sheet');
for (const c of m.CHEATS) {
  const ladder = m.PRODUCTION[c.id];
  ok(ladder && ladder.steps.length === 3 && ladder.steps.every(step => step.length === 2 && step.every(Boolean)), c.id + ' three distinct cues and models');
  ok(ladder && new Set(ladder.steps.map(step => step[0])).size === 3, c.id + ' distinct prompts');
  ok(ladder && ladder.recap.length === 2 && ladder.recap.every(Boolean), c.id + ' topic recap');
}
ok(m.SAY.every(s => s.items.every(i => i.es && i.en && i.tag)), 'every phrase has register tag');
ok(m.GRIDS.length === 12 && m.GRIDS.every(g => g.words.length === 9), '12 grids x 9 words');
ok(m.GRIDS.every(g => new Set(g.words.map(w => w.en)).size === 9), 'grid cues unique');
ok(m.LADDERS.length === 4 && m.LADDERS.every(l => l.rungs.length === 4), '4 ladders x 4 rungs');
const ids = [...m.CHEATS, ...m.SAY, ...m.GRIDS, ...m.LADDERS, ...m.SCENES].map(x => x.id);
ok(new Set(ids).size === ids.length, 'ids unique');
const src = fs.readFileSync(path.join(root, 'app/micro-lessons.js'), 'utf8');
ok(!/subyz|2minspanish/i.test(src), 'no source branding in app code');
// Honesty pins: the oversplit rules must stay corrected.
ok(src.includes('¿Dónde vamos? is also correct'), 'donde-with-movement honesty note');
ok(src.includes('a caballo'), 'a caballo exception kept');
ok(src.includes('approximate'), 'CEFR labelled approximate');
for (const [f, needle] of [['app/index.html', 'micro-lessons.js'], ['app/sw.js', 'micro-lessons.js']]) {
  const p = path.join(root, f);
  if (fs.existsSync(p)) ok(fs.readFileSync(p, 'utf8').includes(needle), f + ' wired');
}
// Leave trio: three jobs, one-place contrast, six-question chooser.
const L = m.LEAVE;
ok(L && L.verbs.map(v => v.verb).join(',') === 'salir,irse,dejar', 'leave trio verbs in order');
ok(L.verbs.every(v => v.job && v.examples.length === 3 &&
  v.examples.every(e => e.es && e.en && e.tag)), 'leave trio examples complete');
ok(L.contrast.length === 3 && L.contrast.every(e => /escuela/.test(e.es)),
  'one place, three verbs contrast');
ok(L.hook.a >= 0 && L.hook.a < L.hook.options.length && L.hook.why, 'leave hook guess');
ok(L.quiz.length === 6, 'leave quiz has 6 items');
for (const q of L.quiz) {
  ok(q.options.length === 3 && new Set(q.options).size === 3, 'leave quiz options: ' + q.q);
  ok(q.a >= 0 && q.a < 3 && q.why, 'leave quiz answer+reason: ' + q.q);
}
ok(new Set(L.quiz.map(q => q.a)).size === 3, 'leave quiz covers all three verbs');
ok(/overlap/.test(L.rule) && /dejar de/i.test(src), 'leave overlap + dejar de honesty kept');
ok(src.includes("'leave', 'Leave ×3'"), 'leave mode wired into tabs');
ok(m.SCENES.length === 8 && m.SCENES.every(s => s.items.length === 6), '8 scenes x 6 lines');
ok(m.SCENES.every(s => s.items.every(i => i.es && i.en && i.tag)), 'scene lines glossed+tagged');
for (const id of ['bank','train','car-rental','supermarket','airport','pharmacy','bill','hotel-scene'])
  ok(m.SCENES.some(s => s.id === id), 'scene present: ' + id);
for (const id of ['ya-todavia','tambien-tampoco','quedar','habia','negatives','you-five','gender','esperar','ene'])
  ok(m.CHEATS.some(c => c.id === id), 'cheat present: ' + id);
ok(src.includes("'scenes', 'Scenes'"), 'scenes mode wired into tabs');
ok(src.includes('AnFSpanishSafe') && src.includes('shouldPersist'), 'saved recaps respect privacy switch');
ok(JSON.stringify(m.toggleSaved(['a'],'b')) === '["a","b"]', 'toggleSaved adds');
ok(JSON.stringify(m.toggleSaved(['a','b'],'a')) === '["b"]', 'toggleSaved removes');
ok(JSON.stringify(m.toggleSaved(null,'x')) === '["x"]', 'toggleSaved tolerates junk');
console.log(fail ? fail + ' FAILURES' : 'micro-lessons OK: 15 cheats, leave trio, 72 ways phrases, 108 grid words, 16 ladder rungs, 48 scene lines');
process.exit(fail ? 1 : 0);

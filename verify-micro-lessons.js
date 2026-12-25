/* Verifier: node verify-micro-lessons.js [repo-root] */
'use strict';
const fs = require('fs'), path = require('path');
const root = process.argv[2] || '.';
const m = require(path.resolve(root, 'app/micro-lessons.js'));
let fail = 0;
const ok = (c, msg) => { if (!c) { fail++; console.error('FAIL', msg); } };
ok(m.CHEATS.length === 6, '6 cheat sheets');
for (const c of m.CHEATS) {
  ok(c.trap.wrong !== c.trap.right && c.rules.length >= 4 && c.recap, c.id + ' shape');
  ok(c.quiz.a >= 0 && c.quiz.a < c.quiz.options.length, c.id + ' quiz answer in range');
  ok(new Set(c.quiz.options).size === c.quiz.options.length, c.id + ' quiz options unique');
  ok(/A1|A2|B1/.test(c.level) && c.regions, c.id + ' level+region');
}
ok(Object.keys(m.PRODUCTION).length === m.CHEATS.length, 'one production ladder per cheat sheet');
for (const c of m.CHEATS) {
  const ladder = m.PRODUCTION[c.id];
  ok(ladder && ladder.steps.length === 3 && ladder.steps.every(step => step.length === 2 && step.every(Boolean)), c.id + ' three distinct cues and models');
  ok(ladder && new Set(ladder.steps.map(step => step[0])).size === 3, c.id + ' distinct prompts');
  ok(ladder && ladder.recap.length === 2 && ladder.recap.every(Boolean), c.id + ' topic recap');
}
ok(m.SAY.length === 4 && m.SAY.every(s => s.items.length === 8), '4 sets x 8 ways');
ok(m.SAY.every(s => s.items.every(i => i.es && i.en && i.tag)), 'every phrase has register tag');
ok(m.GRIDS.length === 4 && m.GRIDS.every(g => g.words.length === 9), '4 grids x 9 words');
ok(m.GRIDS.every(g => new Set(g.words.map(w => w.en)).size === 9), 'grid cues unique');
ok(m.LADDERS.length === 2 && m.LADDERS.every(l => l.rungs.length === 4), '2 ladders x 4 rungs');
const ids = [...m.CHEATS, ...m.SAY, ...m.GRIDS, ...m.LADDERS].map(x => x.id);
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
console.log(fail ? fail + ' FAILURES' : 'micro-lessons OK: 6 cheats, 32 phrases, 36 grid words, 8 ladder rungs');
process.exit(fail ? 1 : 0);

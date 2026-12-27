/* Existing Thinking lesson th2: preserve progress-compatible IDs and five steps.
   Run: node verify-ser-estar-thinking.js */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = rel => fs.readFileSync(path.join(__dirname, rel), 'utf8');
const context = vm.createContext({});
vm.runInContext(read('app/data/v6-content.js'), context);
const lessons = context.ANF_V6.THINKING;
assert.deepEqual(Array.from(lessons, l => [l.id, l.steps.length]), [['th1',5],['th2',5],['th3',5],['th4',5],['th5',5],['th6',5]]);
const lesson = lessons.find(l => l.id === 'th2');
assert.deepEqual(Array.from(lesson.steps, s => s.m), ['Soy Carlos.','Estoy cansado.','La sopa está fría.','Soy de Kenia y estoy en Madrid ahora.','La reunión es en el patio y las sillas están en el patio.']);
for (const s of lesson.steps) assert.ok(s.x && s.p && s.m && s.w, 'each step supports prompt, model and explanation');
const words = lesson.steps.map(s => [s.x,s.w].join(' ')).join(' ');
assert.doesNotMatch(words, /always estar|can it change in an hour|is it permanent\?|always cold soup|identity does not change/i);
assert.match(lesson.steps[0].x, /who or what/);
assert.match(lesson.steps[1].x, /state or the physical location/);
assert.match(lesson.steps[2].x, /boring.*bored/);
assert.match(lesson.steps[3].x, /where an event takes place, use ser: La reunión es en el patio/);
assert.match(lesson.steps[4].x, /El vaso está roto.*even if it stays broken.*La charla es hoy/);
assert.match(lesson.steps[4].w, /Es locates the meeting as an event.*Están locates the chairs as physical objects/);
for (const file of ['graded-stories.js','series-valdeluz.js','reading-practice.js']) {
  assert.ok(!read('app/data/'+file).includes(lesson.steps[4].m), 'new comparison is not reproduced from a story: '+file);
}
assert.match(read('app/index.html'), /data\/v6-content\.js/);
assert.match(read('app/sw.js'), /['"]data\/v6-content\.js['"]/);
console.log('Thinking ser/estar: identity, state, event location/time, progress-compatible IDs and new model — PASS');

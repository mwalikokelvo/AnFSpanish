// verify-round54-aun.js — checks the new aún/aun usage-doubts lesson
const fs = require('fs');
const path = require('path');
// usage-doubts-15 was merged into aun-aun (Dec 13); follow the alias.
const f = require(path.join(__dirname, 'tools/lesson-lookup.js')).findLesson(__dirname, 'usage-doubts-15');
if (!f || !f.lesson.examples.some(e => e.es === 'Aún está lloviendo.')) {
  console.error('FAIL: usage-doubts-15 missing');
  process.exit(1);
}
if (!f.lesson.body.includes('todavía')) {
  console.error('FAIL: explanation missing');
  process.exit(1);
}
console.log('PASS: aún/aun usage-doubts lesson present');
process.exit(0);

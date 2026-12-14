// verify-round56c.js — check the sino usage-doubts lesson
const fs = require('fs');
// usage-doubts-17 was merged into usage-doubts-7 (Dec 13); follow the alias.
const ROOT = process.argv[2] || '.';
const f = require(require('path').resolve(ROOT, 'tools/lesson-lookup.js')).findLesson(ROOT, 'usage-doubts-17');
if (!f || !f.lesson.examples.some(e => e.es === 'No es un parque, sino una plaza.')) { console.error('FAIL: lesson missing'); process.exit(1); }
if (!/sino or si no/i.test(f.lesson.title.replace(/[«»]/g, ''))) { console.error('FAIL: title missing'); process.exit(1); }
console.log('PASS: sino usage-doubts lesson present');

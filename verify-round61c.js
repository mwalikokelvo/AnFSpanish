// Round 61c: usage-doubts-22.
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
// usage-doubts-22 was merged into asimismo (Dec 13); follow the alias.
const F = require(require('path').resolve(ROOT, 'tools/lesson-lookup.js')).findLesson(ROOT, 'usage-doubts-22');
check(!!F && /Asimismo/.test(F.lesson.title) && F.lesson.examples.some(e => e.es === 'Revisaron el motor y, asimismo, los frenos.'), 'lesson present');
check(/anf-spanish-v(\d+)/.test(rd('app/sw.js')) && +RegExp.$1 >= 74, 'SW v74+');
check(rd('CHANGELOG.md').includes('usage-doubts-22'), 'changelog');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

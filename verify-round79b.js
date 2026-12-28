// Round 79b: usage-doubts-28 quizá/quizás
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/grammar-lessons-3.js'));
const L = ANF_GRAMMAR.filter(l => l.id === 'usage-doubts-28')[0];
check(!!L && L.quiz && L.quiz.length === 3, '3-question quiz');
check(L && L.examples.length === 3, '3 examples');
check(rd('CHANGELOG.md').includes('usage-doubts-28'), 'changelog');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

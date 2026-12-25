// Por or para short lesson
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/grammar-lessons-3.js'));
const arr = ANF_GRAMMAR_LESSONS['Por or para — quick reminder'];
const L = arr && arr[0];
check(!!L && L.examples.length >= 3, '3 examples');
check(!!L && L.quiz.length >= 2, '2 quiz');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

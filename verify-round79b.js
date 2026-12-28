// Round 79b: usage-doubts-28 quizá/quizás
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const text = rd('app/data/grammar-lessons-3.js');
check(text.includes('usage-doubts-28'), 'id present');
check(text.includes('Quizá llueva mañana'), 'example present');
check((text.match(/usage-doubts-28/g) || []).length === 1, 'unique id');
check(rd('CHANGELOG.md').includes('usage-doubts-28'), 'changelog');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

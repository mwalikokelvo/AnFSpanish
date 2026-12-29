// Verify usage-doubts-29 aún vs aun
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const text = rd('app/data/grammar-lessons-3.js');
check(text.includes('usage-doubts-29'), 'id present');
check(text.includes('Aún no he desayunado'), 'example present');
check((text.match(/usage-doubts-29/g) || []).length === 1, 'unique id');
check(rd('CHANGELOG.md').includes('usage-doubts-29'), 'changelog');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);
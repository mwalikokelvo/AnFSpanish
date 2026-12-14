// Round 64c.
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const g = rd('app/data/grammar-lessons-3.js');
check(g.includes('usage-doubts-25') && g.includes('«Vaya», «valla» and «baya»'), 'lesson present');
check(/anf-spanish-v(\d+)/.test(rd('app/sw.js')) && +RegExp.$1 >= 77, 'SW v77+');
check(rd('CHANGELOG.md').includes('usage-doubts-25'), 'changelog');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

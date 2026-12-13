// Round 60c: usage-doubts-21.
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const g = rd('app/data/grammar-lessons-3.js');
check(g.includes("usage-doubts-21") && g.includes('«Deprisa» or «de prisa»?'), 'lesson present');
check(+(rd('app/sw.js').match(/anf-spanish-v(\d+)/)||[])[1] >= 73, 'SW v73');
check(rd('CHANGELOG.md').includes('usage-doubts-21'), 'changelog');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

// Round 73c: usage-doubts-27 lesson
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const text = rd('app/data/grammar-lessons-3.js');
check(text.includes('usage-doubts-27'), 'lesson id present');
check(text.includes('A través de'), 'title present');
check(text.includes('Pasamos a través del parque'), 'example present');
check(new Set((text.match(/id: ['"]usage-doubts-/g) || []).map(s => s)).size > 0, 'has usage lessons');
check(rd('CHANGELOG.md').includes('usage-doubts-27'), 'changelog');
check(rd('app/sw.js').includes('anf-spanish-v101'), 'sw cache');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

// Round 63c: usage-doubts-24 sendos.
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const text = rd('app/data/grammar-lessons-3.js');
check(text.includes("id: 'usage-doubts-24'"), 'lesson present');
check(text.includes('sendos'), 'mentions sendos');
check((text.match(/usage-doubts-24/g) || []).length === 1, 'unique id');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

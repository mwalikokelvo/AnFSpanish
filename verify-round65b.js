// Round 65b: park dictation
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/dictation-sets.js'));
const D = ANF_DICTATION.filter(d => d.id === 'park')[0];
check(!!D && D.sentences.length === 12, '12 sentences');
if (D) D.sentences.forEach((s, i) => check(s.es && s.en && s.r, 'sent ' + i));
check(rd('app/index.html').includes('value="park"'), 'radio');
check(rd('CHANGELOG.md').includes('id park'), 'changelog');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

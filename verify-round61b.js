// Round 61b: laundry dictation.
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
const D = ANF_DICTATION.filter(d => d.id === 'laundry')[0];
check(!!D && D.sentences.length === 12 && D.sentences.every(s => ['all','es','la'].includes(s.r) && s.es && s.en), 'dictation 12 sentences');
check(ANF_DICTATION.filter(d => d.id === 'laundry').length === 1, 'id unique');
check(rd('app/index.html').includes('value="laundry"'), 'listen radio');
check(rd('CHANGELOG.md').includes('id laundry'), 'changelog');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

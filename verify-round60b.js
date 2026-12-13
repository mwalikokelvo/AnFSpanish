// Round 60b: cooking-home dictation.
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const D = ANF_DICTATION.filter(d => d.id === 'cooking-home')[0];
check(!!D && D.sentences.length === 12 && D.sentences.every(s => ['all','es','la'].includes(s.r) && s.es && s.en), 'dictation 12 sentences');
check(ANF_DICTATION.filter(d => d.id === 'cooking-home').length === 1, 'id unique');
check(rd('app/index.html').includes('value="cooking-home"'), 'listen radio');
check(rd('CHANGELOG.md').includes('cooking-home'), 'changelog');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

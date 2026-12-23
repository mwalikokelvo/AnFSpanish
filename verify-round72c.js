// Round 72c: bueno-filler cloze
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/filler-cloze.js'));
const C = ANF_FILLER_CLOZE.filter(c => c.id === 'bueno-filler')[0];
check(!!C && C.prompt && C.answer === 'Bueno pues', 'has prompt and answer');
check(new Set(ANF_FILLER_CLOZE.map(c => c.id)).size === ANF_FILLER_CLOZE.length, 'unique ids');
check(rd('CHANGELOG.md').includes('bueno-filler cloze'), 'changelog');
check(rd('app/sw.js').includes('anf-spanish-v104'), 'sw cache');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

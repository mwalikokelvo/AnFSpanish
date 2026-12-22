// Round 72: greetings cloze + numbers dictation
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/filler-cloze.js'));
const cloze = ANF_FILLER_CLOZE.filter(c => c.id === 'buenos-dias' || c.id === 'hola' || c.id === 'adios');
check(cloze.length === 3, 'three greeting cloze items');
cloze.forEach(c => check(c.prompt && c.answer && c.note, 'cloze ' + c.id + ' complete'));
eval(rd('app/data/dictation-sets.js'));
const dset = ANF_DICTATION.filter(d => d.id === 'numbers-1-20')[0];
check(!!dset && dset.sentences.length === 10, 'numbers dictation 8 sentences');
if (dset) dset.sentences.forEach((s, i) => check(s.es && s.en && s.r, 'sentence ' + i));
check(rd('CHANGELOG.md').includes('numbers 1-20'), 'changelog');
check(rd('app/sw.js').includes('anf-spanish-v101'), 'sw cache');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

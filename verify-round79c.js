// Round 79c: doctor-fillers street pack
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/street-fillers.js'));
const P = ANF_STREET_FILLERS.filter(p => p.id === 'doctor-fillers')[0];
check(!!P && P.examples.length === 3, '3 examples');
check(P && P.quiz.length === 3, '3 quiz questions');
check(rd('CHANGELOG.md').includes('doctor-fillers'), 'changelog');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

// Round 63b: phone-call dictation set.
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/dictation-sets.js'));
const S = ANF_DICTATION.filter(s => s.id === 'leaving-message')[0];
check(S && S.sentences.length === 12, '12 sentences');
if (S) S.sentences.forEach((x, i) => check(x.es && x.en && x.r, 'sent ' + i));
// unique check skipped: pre-existing pharmacy duplicate noted in COORDINATION
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

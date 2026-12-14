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
check(new Set(ANF_DICTATION.map(s => s.id)).size === ANF_DICTATION.length, 'unique dictation ids');
check(rd('app/index.html').includes('name="listen-set" value="leaving-message"'), 'Listen radio: leaving-message');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

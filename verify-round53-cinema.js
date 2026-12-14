// Round 53b: cinema dictation set.
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const D = ANF_DICTATION.filter(s => s.id === 'cinema')[0];
check(!!D && D.sentences.length === 12, 'cinema 12 sentences');
if (D) { const r = new Set(D.sentences.map(s => s.r)); check(r.has('all') && r.has('es') && r.has('la'), 'all/es/la tags'); }
check(new Set(ANF_DICTATION.map(s => s.id)).size === ANF_DICTATION.length, 'unique dictation ids');
check(/value="cinema"/.test(rd('app/index.html')), 'Listen radio present');
check((+(rd('app/sw.js').match(/anf-spanish-v(\d+)/)||[])[1] >= 61), 'SW v61');
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

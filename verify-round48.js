// Round 48: street pack dentist + dictation set restaurant.
// Usage: node verify-round48.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };

const P = ANF_V6.STREET.filter(p => p.id === 'dentist')[0];
check(!!P, 'dentist pack exists');
check(P && P.items.length === 10, 'dentist has 10 items');
check(P && P.quiz.length === 5, 'dentist has 5 quiz questions');
if (P) P.quiz.forEach((q, i) => check(q.a >= 0 && q.a < q.o.length, 'dentist quiz ' + i + ' answer in range'));
check(ANF_V6.STREET.length === 33, '33 street packs total');

const D = ANF_DICTATION.filter(s => s.id === 'restaurant')[0];
check(!!D, 'restaurant dictation exists');
check(D && D.sentences.length === 12, 'restaurant has 12 sentences');
if (D) {
  const r = new Set(D.sentences.map(s => s.r));
  check(r.has('all') && r.has('es') && r.has('la'), 'restaurant has all/es/la tags');
}
check(/value="restaurant"/.test(rd('app/index.html')), 'restaurant Listen radio present');
check(rd('app/sw.js').includes('anf-spanish-v53'), 'SW cache bumped to v53');

console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

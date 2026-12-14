// Round 48: street pack dentist + dictation set restaurant + usage-doubts porque.
// Usage: node verify-round48.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
eval(rd('app/data/usage-doubts.js').replace('var ANF_USAGE_DOUBTS', 'global.ANF_USAGE_DOUBTS'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };

const P = ANF_V6.STREET.filter(p => p.id === 'dentist')[0];
check(!!P, 'dentist pack exists');
check(P && P.items.length === 10, 'dentist has 10 items');
check(P && P.quiz.length === 5, 'dentist has 5 quiz questions');
if (P) P.quiz.forEach((q, i) => check(q.a >= 0 && q.a < q.o.length, 'dentist quiz ' + i + ' answer in range'));
check(ANF_V6.STREET.length >= 34, '33 street packs total');

const D = ANF_DICTATION.filter(s => s.id === 'restaurant')[0];
check(!!D, 'restaurant-order dictation exists');
check(D && D.sentences.length === 12, 'restaurant-order has 12 sentences');
if (D) {
  const r = new Set(D.sentences.map(s => s.r));
  check(r.has('all') && r.has('es') && r.has('la'), 'restaurant-order has all/es/la tags');
}
check(/value="restaurant-order"/.test(rd('app/index.html')), 'restaurant-order Listen radio present');

const U = ANF_USAGE_DOUBTS.filter(d => d.id === 'porque')[0];
check(!!U, 'porque lesson exists');
check(U && U.quiz.length === 3 && U.quiz.every(q => q.o.length === 4 && q.a < 4 && q.w), 'porque quiz ok');
check((+(rd('app/sw.js').match(/anf-spanish-v(\d+)/)||[])[1] >= 59), 'SW cache bumped to v54');

console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

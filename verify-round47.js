// Round 47: street pack car-rental, dictation set petrol-station, usage-doubts lesson asimismo.
// Usage: node verify-round47.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
eval(rd('app/data/usage-doubts.js').replace('var ANF_USAGE_DOUBTS', 'global.ANF_USAGE_DOUBTS'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };

const P = ANF_V6.STREET.filter(p => p.id === 'car-rental')[0];
check(!!P, 'car-rental pack exists');
check(P && P.items.length === 10, 'car-rental has 10 items');
check(P && P.quiz.length === 5, 'car-rental has 5 quiz questions');
if (P) P.quiz.forEach((q, i) => check(q.a >= 0 && q.a < q.o.length, 'car-rental quiz ' + i + ' answer in range'));

const D = ANF_DICTATION.filter(s => s.id === 'petrol-station')[0];
check(!!D, 'petrol-station dictation exists');
check(D && D.sentences.length === 12, 'petrol-station has 12 sentences');
if (D) {
  const r = new Set(D.sentences.map(s => s.r));
  check(r.has('all') && r.has('es') && r.has('la'), 'petrol-station has all/es/la tags');
}
check(/value="petrol-station"/.test(rd('app/index.html')), 'petrol-station Listen radio present');

const U = ANF_USAGE_DOUBTS.filter(d => d.id === 'asimismo')[0];
check(!!U, 'asimismo lesson exists');
check(U && U.quiz.length === 3 && U.quiz.every(q => q.o.length === 4 && q.a < 4 && q.w), 'asimismo quiz ok');

console.log(n + ' checks, ' + fail + ' failed');
if (fail) process.exit(1);

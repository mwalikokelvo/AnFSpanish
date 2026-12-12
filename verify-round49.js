// Round 49: street pack laundry, dictation set hairdresser-visit, usage-doubts lesson sobre-todo.
// Usage: node verify-round49.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
eval(rd('app/data/usage-doubts.js').replace('var ANF_USAGE_DOUBTS', 'global.ANF_USAGE_DOUBTS'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };

const P = ANF_V6.STREET.filter(p => p.id === 'laundry')[0];
check(!!P, 'laundry pack exists');
check(P && P.items.length === 10, 'laundry has 10 items');
check(P && P.quiz.length === 5, 'laundry has 5 quiz questions');
if (P) P.quiz.forEach((q, i) => check(q.a >= 0 && q.a < q.o.length, 'laundry quiz ' + i + ' answer in range'));

const D = ANF_DICTATION.filter(s => s.id === 'hairdresser-visit')[0];
check(!!D, 'hairdresser-visit dictation exists');
check(D && D.sentences.length === 12, 'hairdresser-visit has 12 sentences');
if (D) {
  const r = new Set(D.sentences.map(s => s.r));
  check(r.has('all') && r.has('es') && r.has('la'), 'hairdresser-visit has all/es/la tags');
}
check(/value="hairdresser-visit"/.test(rd('app/index.html')), 'hairdresser-visit Listen radio present');

const U = ANF_USAGE_DOUBTS.filter(d => d.id === 'sobre-todo')[0];
check(!!U, 'sobre-todo lesson exists');
check(U && U.quiz.length === 3 && U.quiz.every(q => q.o.length === 4 && q.a < 4 && q.w), 'sobre-todo quiz ok');

console.log(n + ' checks, ' + fail + ' failed');
if (fail) process.exit(1);

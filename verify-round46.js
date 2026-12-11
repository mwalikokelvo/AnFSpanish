// Round 46: street pack hotel, dictation set hotel-checkin, usage-doubts lesson a-bordo.
// Usage: node verify-round46.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
eval(rd('app/data/usage-doubts.js').replace('var ANF_USAGE_DOUBTS', 'global.ANF_USAGE_DOUBTS'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };

const P = ANF_V6.STREET.filter(p => p.id === 'hotel')[0];
check(!!P, 'hotel pack exists');
check(P && P.items && P.items.length === 10, 'hotel has 10 items');
check(P && P.quiz && P.quiz.length === 5, 'hotel has 5 quiz questions');
if (P) {
  P.quiz.forEach((q, i) => check(q.a >= 0 && q.a < q.o.length, 'hotel quiz ' + i + ' answer in range'));
}

const D = ANF_DICTATION.filter(s => s.id === 'hotel-checkin')[0];
check(!!D, 'hotel-checkin dictation exists');
check(D && D.sentences && D.sentences.length === 12, 'hotel-checkin has 12 sentences');
if (D) {
  const regions = new Set(D.sentences.map(s => s.r));
  check(regions.has('all') && regions.has('es') && regions.has('la'), 'hotel-checkin has all/es/la tags');
}

const U = ANF_USAGE_DOUBTS.filter(d => d.id === 'a-bordo')[0];
check(!!U, 'a-bordo lesson exists');
check(U && U.quiz && U.quiz.length === 3, 'a-bordo has 3 quiz questions');

console.log(n + ' checks, ' + fail + ' failed');
if (fail) process.exit(1);

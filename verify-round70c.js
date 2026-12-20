// Round 70c: a-pesar-de usage lesson
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/usage-doubts.js'));
const L = ANF_USAGE_DOUBTS.filter(l => l.id === 'a-pesar-de')[0];
check(!!L && L.quiz.length === 3 && L.examples.length === 3, '3 examples + 3 quiz');
if (L) {
  L.quiz.forEach((q, i) => check(q.a >= 0 && q.a < q.o.length && new Set(q.o).size === q.o.length, 'quiz ' + i));
  check(L.body && L.title, 'has body and title');
}
check(new Set(ANF_USAGE_DOUBTS.map(l => l.id)).size === ANF_USAGE_DOUBTS.length, 'unique lesson ids');
check(rd('CHANGELOG.md').includes('id a-pesar-de'), 'changelog');
check(rd('app/sw.js').includes('anf-spanish-v100'), 'sw cache');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

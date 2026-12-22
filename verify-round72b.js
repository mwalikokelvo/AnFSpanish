// Round 72b: post-office fillers
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/street-fillers.js'));
const F = ANF_STREET_FILLERS.filter(f => f.id === 'post-office-fillers')[0];
check(!!F && F.examples.length === 3 && F.quiz.length === 2, '3 examples + 2 quiz');
if (F) {
  F.quiz.forEach((q, i) => check(q.a >= 0 && q.a < q.o.length, 'quiz ' + i));
  check(F.body && F.title, 'has body and title');
}
check(new Set(ANF_STREET_FILLERS.map(f => f.id)).size === ANF_STREET_FILLERS.length, 'unique ids');
check(rd('CHANGELOG.md').includes('post-office-fillers'), 'changelog');
check(rd('app/sw.js').includes('anf-spanish-v101'), 'sw cache');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

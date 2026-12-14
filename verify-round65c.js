// Round 65c: porque usage
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/grammar-lessons-3.js'));
let L;
for (const k in ANF_GRAMMAR_LESSONS) {
  const arr = ANF_GRAMMAR_LESSONS[k];
  if (Array.isArray(arr)) {
    const f = arr.filter(x => x.id === 'usage-doubts-26')[0];
    if (f) L = f;
  }
}
check(!!L && L.quiz.length === 3, '3-question quiz');
if (L) L.quiz.forEach((q, i) => check(q.a >= 0 && q.a < q.options.length && new Set(q.options).size === q.options.length, 'quiz ' + i));
check(rd('CHANGELOG.md').includes('usage-doubts-26'), 'changelog');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

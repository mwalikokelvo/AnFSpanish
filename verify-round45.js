// Round 45: street pack pharmacy, dictation set doctor, usage-doubts lesson sino/si no.
// Usage: node verify-round45.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
eval(rd('app/data/usage-doubts.js').replace('var ANF_USAGE_DOUBTS', 'global.ANF_USAGE_DOUBTS'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };

const P = ANF_V6.STREET.filter(p => p.id === 'pharmacy')[0];
check(!!P, 'pharmacy pack exists');
check(P && P.items && P.items.length === 10, 'pharmacy has 10 items');
check(P && P.quiz && P.quiz.length === 5, 'pharmacy has 5 quiz questions');
if (P) {
  P.quiz.forEach((q, i) => check(q.a >= 0 && q.a < q.o.length, 'pharmacy quiz ' + i + ' answer in range'));
}

const D = ANF_DICTATION.filter(s => s.id === 'doctor-checkup')[0];
check(!!D, 'doctor dictation exists');
check(D && D.sentences && D.sentences.length === 12, 'doctor has 12 sentences');
if (D) {
  const regions = new Set(D.sentences.map(s => s.r));
  check(regions.has('all') && regions.has('es') && regions.has('la'), 'doctor has all/es/la tags');
}

// sino-si-no was merged into usage-doubts-7 (Dec 13); follow the alias.
const U = (() => { const f = require(ROOT + '/tools/lesson-lookup.js').findLesson(ROOT, 'sino-si-no'); return f && { quiz: f.quiz }; })();
check(!!U, 'sino-si-no lesson exists (directly or through its alias)');
check(U && U.quiz && U.quiz.length >= 3, 'sino-si-no has 3 or more quiz questions');
if (U) {
  U.quiz.forEach((q, i) => check(q.a >= 0 && q.a < q.o.length, 'sino quiz ' + i + ' answer in range'));
}

console.log(fail ? `FAIL ${fail}/${n}` : `PASS ${n}`);
process.exit(fail ? 1 : 0);

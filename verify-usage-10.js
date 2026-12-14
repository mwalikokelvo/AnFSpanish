// Round 41 part 3: usage-doubts lesson 10 (ser or estar).
// Usage: node verify-usage-10.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
global.ANF_GRAMMAR_LESSONS = {};
eval(rd('app/data/grammar-lessons-3.js'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const L = ANF_GRAMMAR_LESSONS['Dudas de Uso: Usage Doubts'];
const l10 = L && L.filter(l => l.id === 'usage-doubts-10')[0];
check(L && L.length >= 14 && l10, 'usage-doubts-10 present, 10 lessons');
check(l10 && l10.examples.length >= 4 && l10.quiz.length === 5, 'lesson shape');
check(l10 && /ser/i.test(l10.body) && /estar/i.test(l10.body), 'lesson covers ser and estar');
(l10 ? l10.quiz : []).forEach(q => check(q.options.length === 4 && q.a >= 0 && q.a < 4 && q.why, 'lesson quiz: ' + q.q));
check(((m) => !!m && !!L && +m[1] === L.length)(rd('app/app.js').match(/Dudas de Uso: Usage Doubts', lessons: (\d+)/)), 'app.js declares 10 lessons');
check((+(rd('app/sw.js').match(/anf-spanish-v(\d+)/)||[])[1] >= 59), 'cache v46');
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

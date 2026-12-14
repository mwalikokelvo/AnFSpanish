// Round 37: street pack 18 "bank" (ES/MX/AR).
// Usage: node verify-round37.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2];
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const P = ANF_V6.STREET.filter(p => p.id === 'bank')[0];
check(P && P.items.length === 10 && P.quiz.length === 5, 'bank 10 items + 5 quiz');
(P ? P.items : []).forEach(i => check(i.es && i.en && i.note, 'item: ' + i.es));
(P ? P.quiz : []).forEach(q => check(q.o.length === 4 && q.a >= 0 && q.a < 4 && q.w, 'quiz: ' + q.q));
check(ANF_V6.STREET.length >= 34 && new Set(ANF_V6.STREET.map(p => p.id)).size === ANF_V6.STREET.length, '24 unique street packs');
check((+(rd('app/sw.js').match(/anf-spanish-v(\d+)/)||[])[1] >= 59), 'cache v44');
console.log(n + ' checks, ' + fail + ' failed'); process.exit(fail ? 1 : 0);

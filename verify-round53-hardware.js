// Round 53: hardware street pack.
// Usage: node verify-round53-hardware.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const P = ANF_V6.STREET.filter(p => p.id === 'hardware')[0];
check(!!P && P.items.length === 10 && P.quiz.length === 5, 'hardware pack 10 items + 5 quiz');
if (P) { P.quiz.forEach((q, i) => check(q.a >= 0 && q.a < q.o.length && new Set(q.o).size === q.o.length, 'quiz ' + i)); P.items.forEach((x, i) => check(x.es && x.en && x.note, 'item ' + i)); }
check(ANF_V6.STREET.length >= 38 && new Set(ANF_V6.STREET.map(p => p.id)).size === ANF_V6.STREET.length, '>= 38 unique street packs');
check((+(rd('app/sw.js').match(/anf-spanish-v(\d+)/)||[])[1] >= 60), 'SW v60');
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

// Verify street pack "supermarket".
// Usage: node verify-street-supermarket.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js').replace('var ANF_V6', 'global.ANF_V6'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const pack = ANF_V6.STREET.filter(p => p.id === 'supermarket')[0];
check(pack && pack.items.length >= 8, 'supermarket pack has items');
check(pack && pack.quiz && pack.quiz.length >= 3, 'supermarket has quiz');
(pack ? pack.items : []).forEach(it => check(it.es && it.en && it.note, 'item complete: ' + it.es));
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

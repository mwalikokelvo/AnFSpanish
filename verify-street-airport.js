// Verify street pack "airport".
// Usage: node verify-street-airport.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/v6-content.js'));
const P = ANF_V6.STREET.filter(p => p.id === 'airport-phrases')[0];
check(!!P && P.items.length >= 10, '10 items');
if (P) P.items.forEach((x, i) => check(x.es && x.en && x.note, 'item ' + i));
check(P && P.quiz && P.quiz.length >= 5, 'quiz');
check(new Set(ANF_V6.STREET.map(p => p.id)).size === ANF_V6.STREET.length, 'unique packs');
check(rd('CHANGELOG.md').includes('airport'), 'changelog');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);
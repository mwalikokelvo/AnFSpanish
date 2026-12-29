// Verify street pack "train-station-phrases".
// Usage: node verify-street-train-station-phrases.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js').replace('var ANF_V6', 'global.ANF_V6'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const pack = ANF_V6.STREET.filter(p => p.id === 'train-station-phrases')[0];
check(pack && pack.items.length >= 10, 'train-station-phrases has at least 10 items');
check(pack && pack.quiz && pack.quiz.length >= 5, 'train-station-phrases has quiz');
check(pack && pack.title.includes('Spain, Mexico, Argentina'), 'title has regional note');
(pack ? pack.items : []).forEach(it => check(it.es && it.en && it.note, 'item complete: ' + it.es));
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

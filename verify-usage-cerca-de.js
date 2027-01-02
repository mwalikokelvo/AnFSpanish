// Verify usage-doubts lesson "cerca-de".
// Usage: node verify-usage-cerca-de.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/usage-doubts.js').replace('var ANF_USAGE_DOUBTS', 'global.ANF_USAGE_DOUBTS'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const L = ANF_USAGE_DOUBTS.filter(l => l.id === 'cerca-de')[0];
check(L && L.body && L.examples && L.quiz, 'cerca-de lesson complete');
check(L && L.quiz.length >= 2, 'cerca-de has quiz');
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

// Verify personal statistics card.
// Usage: node verify-personal-stats.js
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const html = rd('app/index.html');
check(/personal-stats/.test(html), 'stats container in html');
const js = rd('app/app.js');
check(/renderPersonalStats/.test(js), 'renderer present');
check(/Review cards/.test(js), 'shows review count');
console.log(n + ' checks, ' + fail + ' failed');
process.exit(fail ? 1 : 0);

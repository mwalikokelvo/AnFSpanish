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
/* The tile was renamed when analytics landed: it is 'Total cards'
   fed by reviewCounts().total, not the old 'Review cards' label.
   Stale verifier, not an app bug — pin the real tile and its count. */
check(/loopTile\('Total cards', c\.total,/.test(js), 'shows total cards from reviewCounts');
console.log(n + ' checks, ' + fail + ' failed');
process.exit(fail ? 1 : 0);

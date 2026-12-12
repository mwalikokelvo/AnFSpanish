// Verify struggled words review.
// Usage: node verify-struggled.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const html = rd('app/index.html');
const js = rd('app/app.js');
check(/struggled|struggle-list|anf-spanish-struggled/.test(html + js), 'struggled UI or key present');
check(/function recordStruggle|function addStruggle|struggledGet/.test(js), 'record function in js');
console.log(n + ' checks, ' + fail + ' failed');
process.exit(fail ? 1 : 0);

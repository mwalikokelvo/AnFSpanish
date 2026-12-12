// Verify street fillers.
// Usage: node verify-street-fillers.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/street-fillers.js'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
check(Array.isArray(ANF_STREET_FILLERS) && ANF_STREET_FILLERS.length >= 2, 'at least 2 fillers packs');
ANF_STREET_FILLERS.forEach(d => {
  check(d.id && d.title && d.body && d.examples && d.quiz, 'well-formed: ' + d.id);
  check(d.quiz.every(q => q.o && q.o.length === 4 && q.a >= 0 && q.a < 4 && q.w), 'quiz ok: ' + d.id);
});
const html = rd('app/index.html');
check(/street-fillers\.js/.test(html), 'script included');
check(/street-fillers-list/.test(html), 'list container');
const js = rd('app/app.js');
check(/renderStreetFillers/.test(js), 'renderer present');
console.log(n + ' checks, ' + fail + ' failed');
process.exit(fail ? 1 : 0);

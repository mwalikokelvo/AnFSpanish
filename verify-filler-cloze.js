// Verify filler cloze drills.
// Usage: node verify-filler-cloze.js
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/filler-cloze.js'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
check(Array.isArray(ANF_FILLER_CLOZE) && ANF_FILLER_CLOZE.length >= 3, 'at least 3 cloze');
ANF_FILLER_CLOZE.forEach(c => {
  check(c.id && c.prompt && c.answer && c.note, 'well-formed: ' + c.id);
});
const html = rd('app/index.html');
check(/filler-cloze\.js/.test(html), 'script included');
check(/filler-cloze-list/.test(html), 'list container');
const js = rd('app/app.js');
check(/renderFillerCloze/.test(js), 'renderer present');
console.log(n + ' checks, ' + fail + ' failed');
process.exit(fail ? 1 : 0);

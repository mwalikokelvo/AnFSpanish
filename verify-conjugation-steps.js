// Verify step-by-step conjugation explanations.
// Usage: node verify-conjugation-steps.js
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/conjugation-steps.js'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
check(Array.isArray(ANF_CONJUGATION_STEPS) && ANF_CONJUGATION_STEPS.length >= 3, 'at least 3 steps');
ANF_CONJUGATION_STEPS.forEach(d => {
  check(d.id && d.title && d.verb && d.tense && Array.isArray(d.steps) && d.steps.length >= 2 && d.example, 'well-formed: ' + d.id);
});
const html = rd('app/index.html');
check(/conjugation-steps\.js/.test(html), 'script included');
check(/conjugation-steps-list/.test(html), 'list container in html');
const js = rd('app/app.js');
check(/renderConjugationSteps/.test(js), 'renderer present');
console.log(n + ' checks, ' + fail + ' failed');
process.exit(fail ? 1 : 0);

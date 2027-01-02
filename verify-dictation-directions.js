// Verify dictation set "directions".
// Usage: node verify-dictation-directions.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const D = ANF_DICTATION.filter(s => s.id === 'directions')[0];
check(D && D.sentences.length >= 10, 'directions has at least 10 sentences');
(D ? D.sentences : []).forEach(s => check(/^(all|es|la)$/.test(s.r) && s.es && s.en, 'sentence ok: ' + s.es));
const html = rd('app/index.html');
check(html.includes('value="directions"'), 'directions option present');
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

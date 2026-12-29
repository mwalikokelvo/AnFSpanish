// Verify dictation set "bus-stop-wait".
// Usage: node verify-dictation-bus-stop-wait.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const D = ANF_DICTATION.filter(s => s.id === 'bus-stop-wait')[0];
check(D && D.sentences.length >= 10, 'bus-stop-wait has at least 10 sentences');
(D ? D.sentences : []).forEach(s => check(/^(all|es|la)$/.test(s.r) && s.es && s.en, 'sentence ok: ' + s.es));
const html = rd('app/index.html');
check(html.includes('name="listen-set" value="bus-stop-wait"') || html.includes('bus-stop-wait'), 'bus-stop-wait option present');
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

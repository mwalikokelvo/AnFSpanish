// Round 41 part 2: dictation set "At the beach".
// Usage: node verify-dictation-beach.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const D = ANF_DICTATION.filter(s => s.id === 'beach')[0];
check(D && D.sentences.length === 12, 'beach has 12 sentences');
(D ? D.sentences : []).forEach(s => check(/^(all|es|la)$/.test(s.r) && s.es && s.en, 'sentence ok: ' + s.es));
['all', 'es', 'la'].forEach(r => check(D && D.sentences.some(s => s.r === r), 'tag used: ' + r));
const html = rd('app/index.html');
check(html.includes('name="listen-set" value="beach"'), 'beach has a radio');
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

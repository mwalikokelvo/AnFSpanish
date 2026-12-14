// Round 64b.
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/dictation-sets.js'));
const name = ['ANF_DICTATION_SETS','DICTATION_SETS','ANF_DICTATION'].find(k => { try { return !!eval(k); } catch (e) { return false; } });
const sets = name ? eval(name) : [];
const S = (Array.isArray(sets) ? sets : Object.values(sets)).filter(s => s.id === 'barbecue')[0];
check(!!S && S.sentences.length === 12, '12 sentences');
if (S) S.sentences.forEach((x, i) => check(['all','es','la'].includes(x.r) && x.es && x.en, 'sentence ' + i));
check(rd('app/index.html').includes('value="barbecue"'), 'radio');
check(rd('CHANGELOG.md').includes('id barbecue'), 'changelog');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

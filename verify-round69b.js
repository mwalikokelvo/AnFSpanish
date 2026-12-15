// Round 69b: flowers dictation set
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/dictation-sets.js'));
const S = ANF_DICTATION.filter(s => s.id === 'flowers')[0];
check(!!S && S.sentences.length === 12, '12 sentences');
if (S) {
  const tags = new Set(S.sentences.map(x => x.r));
  check(tags.has('all') && tags.has('es') && tags.has('la'), 'all/es/la tags');
  S.sentences.forEach((x, i) => check(x.es && x.en && x.r, 'sentence ' + i));
}
check(rd('app/index.html').includes('value="flowers"'), 'Listen radio');
check(rd('CHANGELOG.md').includes('id flowers'), 'changelog');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

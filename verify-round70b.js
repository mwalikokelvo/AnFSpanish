// Round 70b: library-book dictation set
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/dictation-sets.js'));
const S = ANF_DICTATION.filter(s => s.id === 'library-book')[0];
check(!!S && S.sentences.length === 12, '12 sentences');
if (S) {
  const regions = new Set(S.sentences.map(x => x.r));
  check(regions.has('all') && (regions.has('es') || regions.has('la')), 'has regional tags');
  S.sentences.forEach((x, i) => check(x.es && x.en && x.r, 'sentence ' + i));
}
check(new Set(ANF_DICTATION.map(s => s.id)).size === ANF_DICTATION.length, 'unique dictation ids');
check(rd('CHANGELOG.md').includes('id library-book'), 'changelog');
check(rd('app/sw.js').includes('anf-spanish-v100'), 'sw cache');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

// Round 71c: tailor-shop dictation set
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
eval(rd('app/data/dictation-sets.js'));
const S = ANF_DICTATION.filter(s => s.id === 'tailor-shop')[0];
check(!!S && S.sentences.length === 12, '12 sentences');
if (S) {
  const rs = new Set(S.sentences.map(x => x.r));
  check(rs.has('all') && rs.has('es') && rs.has('la'), 'has all/es/la');
  check(S.title, 'has title');
}
check(new Set(ANF_DICTATION.map(s => s.id)).size === ANF_DICTATION.length, 'unique set ids');
check(rd('CHANGELOG.md').includes('id tailor-shop'), 'changelog');
check(rd('app/sw.js').includes('anf-spanish-v101'), 'sw cache');
check(rd('app/index.html').includes('value="tailor-shop"'), 'listen radio');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

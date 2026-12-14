// Round 34: street packs "eating-out" and "messaging", restaurant dictation set.
// Usage: node verify-round34.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2];
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
['eating-out', 'messaging'].forEach(id => {
  const P = ANF_V6.STREET.filter(p => p.id === id)[0];
  check(P && P.items.length === 10 && P.quiz.length === 5, id + ' 10 items + 5 quiz');
  (P ? P.items : []).forEach(i => check(i.es && i.en && i.note, id + ' item: ' + i.es));
  (P ? P.quiz : []).forEach(q => check(q.o.length === 4 && q.a >= 0 && q.a < 4 && q.w, id + ' quiz: ' + q.q));
});
check(new Set(ANF_V6.STREET.map(p => p.id)).size === ANF_V6.STREET.length, 'unique pack ids');
const D = ANF_DICTATION.filter(s => s.id === 'restaurant')[0];
check(D && D.sentences.length === 12, 'restaurant set has 12 sentences');
(D ? D.sentences : []).forEach(s => check(/^(all|es|la)$/.test(s.r) && s.es && s.en, 'sentence ok: ' + s.es));
check((+(rd('app/sw.js').match(/anf-spanish-v(\d+)/)||[])[1] >= 59), 'cache v44');
console.log(n + ' checks, ' + fail + ' failed'); process.exit(fail ? 1 : 0);

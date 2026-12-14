// Round 51: neighbours street pack, vet-visit dictation, demas / de mas usage lesson.
// Usage: node verify-round51.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
eval(rd('app/data/usage-doubts.js').replace('var ANF_USAGE_DOUBTS', 'global.ANF_USAGE_DOUBTS'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const P = ANF_V6.STREET.filter(p => p.id === 'neighbours')[0];
check(!!P && P.items.length === 10 && P.quiz.length === 5, 'neighbours pack 10 items + 5 quiz');
if (P) { P.quiz.forEach((q, i) => check(q.a >= 0 && q.a < q.o.length, 'quiz ' + i + ' range')); P.items.forEach((x, i) => check(x.es && x.en && x.note, 'item ' + i + ' complete')); }
check(ANF_V6.STREET.length >= 36 && new Set(ANF_V6.STREET.map(p => p.id)).size === ANF_V6.STREET.length, '>= 36 unique street packs');
const D = ANF_DICTATION.filter(s => s.id === 'vet-visit')[0];
check(!!D && D.sentences.length === 12, 'vet-visit 12 sentences');
if (D) { const r = new Set(D.sentences.map(s => s.r)); check(r.has('all') && r.has('es') && r.has('la'), 'all/es/la tags'); }
check(new Set(ANF_DICTATION.map(s => s.id)).size === ANF_DICTATION.length, 'unique dictation ids');
check(/value="vet-visit"/.test(rd('app/index.html')), 'Listen radio present');
const U = ANF_USAGE_DOUBTS.filter(d => d.id === 'demas')[0];
check(!!U && U.quiz.length === 3 && U.quiz.every(q => q.o.length === 4 && q.a < 4 && q.w), 'demas lesson quiz ok');
check(new Set(ANF_USAGE_DOUBTS.map(d => d.id)).size === ANF_USAGE_DOUBTS.length, 'unique usage ids');
check((+(rd('app/sw.js').match(/anf-spanish-v(\d+)/)||[])[1] >= 59), 'SW v58');
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

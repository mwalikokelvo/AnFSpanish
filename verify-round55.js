// Round 55: football street pack, football-weekend dictation, usage-doubts-16 adonde lesson.
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const P = ANF_V6.STREET.filter(p => p.id === 'football')[0];
check(!!P && P.items.length === 10 && P.quiz.length === 5, 'football pack 10 items + 5 quiz');
if (P) { P.quiz.forEach((q, i) => check(q.a >= 0 && q.a < q.o.length && new Set(q.o).size === q.o.length, 'quiz ' + i)); P.items.forEach((x, i) => check(x.es && x.en && x.note, 'item ' + i)); }
check(new Set(ANF_V6.STREET.map(p => p.id)).size === ANF_V6.STREET.length, 'unique street packs');
const D = ANF_DICTATION.filter(s => s.id === 'football-weekend')[0];
check(!!D && D.sentences.length === 12, 'football-weekend 12 sentences');
if (D) { const r = new Set(D.sentences.map(s => s.r)); check(r.has('all') && r.has('es') && r.has('la'), 'all/es/la tags'); }
check(new Set(ANF_DICTATION.map(s => s.id)).size === ANF_DICTATION.length, 'unique dictation ids');
check(/value="football-weekend"/.test(rd('app/index.html')), 'Listen radio present');
const g = rd('app/data/grammar-lessons-3.js');
check(g.includes("id: 'usage-doubts-16'") && (g.match(/id: 'usage-doubts-16'/g) || []).length === 1, 'usage-doubts-16 once');
check((+(rd('app/sw.js').match(/anf-spanish-v(\d+)/)||[])[1] >= 66), 'SW v66');
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

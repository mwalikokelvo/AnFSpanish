// Round 58: festive-season pack, weekend-plans dictation, usage-doubts-19.
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
eval(rd('app/data/dictation-sets.js').replace('var ANF_DICTATION', 'global.ANF_DICTATION'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const P = ANF_V6.STREET.filter(p => p.id === 'festive-season')[0];
check(!!P && P.items.length === 10 && P.quiz.length === 5, 'pack 10 items + 5 quiz');
if (P) { P.quiz.forEach((q, i) => check(q.a >= 0 && q.a < q.o.length && new Set(q.o).size === q.o.length, 'quiz ' + i)); P.items.forEach((x, i) => check(x.es && x.en && x.note, 'item ' + i)); }
check(new Set(ANF_V6.STREET.map(p => p.id)).size === ANF_V6.STREET.length, 'unique street packs');
const D = ANF_DICTATION.filter(d => d.id === 'weekend-plans')[0];
check(!!D && D.sentences.length === 12 && D.sentences.every(s => ['all','es','la'].includes(s.r) && s.es && s.en), 'dictation 12 sentences');
check(ANF_DICTATION.filter(d => d.id === 'weekend-plans').length === 1, 'weekend-plans id unique');
check(rd('app/index.html').includes('value="weekend-plans"'), 'listen radio');
// usage-doubts-19 was merged into sobre-todo (Dec 13); follow the alias.
const F = require(require('path').resolve(ROOT, 'tools/lesson-lookup.js')).findLesson(ROOT, 'usage-doubts-19');
check(!!F && F.lesson.title.includes('«Sobre todo» or «sobretodo»?') && F.lesson.examples.some(e => e.es === 'A veces cenamos tarde los fines de semana.'), 'lesson present');
check((+(rd('app/sw.js').match(/anf-spanish-v(\d+)/)||[])[1] >= 71), 'SW v71+');
console.log(fail ? fail + ' of ' + n + ' FAILED' : 'PASS ' + n + ' checks');
process.exit(fail ? 1 : 0);

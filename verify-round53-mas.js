// Round 53c: más/mas usage lesson.
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/usage-doubts.js').replace('var ANF_USAGE_DOUBTS', 'global.ANF_USAGE_DOUBTS'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const U = ANF_USAGE_DOUBTS.filter(d => d.id === 'mas-mas')[0];
check(!!U && U.quiz.length === 3 && U.quiz.every(q => q.o.length === 4 && q.a < 4 && q.w), 'mas-mas quiz ok');
check(new Set(ANF_USAGE_DOUBTS.map(d => d.id)).size === ANF_USAGE_DOUBTS.length, 'unique usage ids');
check((+(rd('app/sw.js').match(/anf-spanish-v(\d+)/)||[])[1] >= 62), 'SW v62');
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

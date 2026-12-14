// Round 33: "Same thing, three countries" street pack + in-app feedback links.
// Usage: node verify-round33.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2];
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/v6-content.js'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const P = ANF_V6.STREET.filter(p => p.id === 'same-thing')[0];
check(P && P.items.length === 10 && P.quiz.length === 5, 'pack has 10 items + 5 quiz');
(P ? P.items : []).forEach(i => check(i.es && i.en && i.note, 'item well-formed: ' + i.es));
(P ? P.quiz : []).forEach(q => check(q.o.length === 4 && q.a >= 0 && q.a < 4 && q.w, 'quiz ok: ' + q.q));
check(new Set(ANF_V6.STREET.map(p => p.id)).size === ANF_V6.STREET.length, 'unique pack ids');
const html = rd('app/index.html');
check(/issues\/new\?template=bug\.md/.test(html) && /issues\/new\?template=suggestion\.md/.test(html), 'feedback links');
check(fs.existsSync(ROOT + '/.github/ISSUE_TEMPLATE/bug.md') && fs.existsSync(ROOT + '/.github/ISSUE_TEMPLATE/suggestion.md'), 'issue templates');
check(!fs.existsSync(ROOT + '/.github/workflows') || fs.readdirSync(ROOT + '/.github/workflows').every(f => ['ci.yml', 'native.yml', 'release.yml', 'staging-verify.yml'].includes(f)), 'no workflow files other than CI (#41) and native/release packaging (#49)');
console.log(n + ' checks, ' + fail + ' failed'); process.exit(fail ? 1 : 0);

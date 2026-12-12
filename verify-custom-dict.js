// Verify custom user dictionary (feed the brain).
// Usage: node verify-custom-dict.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
const html = rd('app/index.html');
const js = rd('app/app.js');
check(/user-dict|custom-word|add-word-form/.test(html), 'UI present in html');
check(/anf-spanish-user-dict/.test(js), 'localStorage key in js');
check(/function addUserWord|function saveUserWord|userDict/.test(js), 'add function in js');
check(/lookupSpanish|lookupWithForm/.test(js) && /user.?dict|userDict/.test(js), 'lookup considers user words');
console.log(n + ' checks, ' + fail + ' failed');
process.exit(fail ? 1 : 0);

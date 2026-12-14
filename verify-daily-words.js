// Verify daily words.
// Usage: node verify-daily-words.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/daily-words.js'));
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };
check(Array.isArray(ANF_DAILY_WORDS) && ANF_DAILY_WORDS.length >= 10, 'at least 10 words');
ANF_DAILY_WORDS.forEach(w => {
  check(w.es && w.en && w.example && w.exEn, 'well-formed: ' + w.es);
});
const html = rd('app/index.html');
check(/daily-words\.js/.test(html), 'script included');
check(/daily-word-body/.test(html) || /id="wotd-word"/.test(html), 'card container (daily-word-body, or the single word-of-the-day card since 2b490d6)');
const js = rd('app/app.js');
check(/renderDailyWord/.test(js), 'renderer present');
console.log(n + ' checks, ' + fail + ' failed');
process.exit(fail ? 1 : 0);

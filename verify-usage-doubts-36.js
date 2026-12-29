// Verify usage-doubts-36 lesson.
// Usage: node verify-usage-doubts-36.js <repo-root>
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8');
eval(rd('app/data/grammar-lessons-3.js').replace('var ANF_GRAMMAR3', 'global.ANF_GRAMMAR3') || rd('app/data/grammar-lessons-3.js'));
// Assume the array is ANF_LESSONS or similar; adjust if needed
let lessons;
try { lessons = ANF_GRAMMAR3 || ANF_LESSONS || eval('(' + rd('app/data/grammar-lessons-3.js').split('=')[1] + ')'); } catch(e) {}
const fs2 = require('fs');
const text = fs2.readFileSync(ROOT + '/app/data/grammar-lessons-3.js', 'utf8');
const has = text.includes('usage-doubts-36') && text.includes('Haiga is not a word');
let fail = 0, n = 1;
if (!has) { fail++; console.log('FAIL lesson not found'); }
console.log(n + ' checks, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

// verify-round54-aun.js — checks the new aún/aun usage-doubts lesson
const fs = require('fs');
const path = require('path');
const content = fs.readFileSync(path.join(__dirname, 'app/data/grammar-lessons-3.js'), 'utf8');
if (!content.includes("id: 'usage-doubts-15'")) {
  console.error('FAIL: usage-doubts-15 missing');
  process.exit(1);
}
if (!content.includes('todavía')) {
  console.error('FAIL: explanation missing');
  process.exit(1);
}
console.log('PASS: aún/aun usage-doubts lesson present');
process.exit(0);

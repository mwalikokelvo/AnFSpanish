// verify-round56c.js — check the sino usage-doubts lesson
const fs = require('fs');
const g = fs.readFileSync('app/data/grammar-lessons-3.js', 'utf8');
if (!g.includes("usage-doubts-17")) { console.error('FAIL: lesson missing'); process.exit(1); }
if (!g.includes('«Sino» or «si no»?')) { console.error('FAIL: title missing'); process.exit(1); }
console.log('PASS: sino usage-doubts lesson present');

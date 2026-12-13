// verify-round56b.js — check the park dictation set
const fs = require('fs');
const d = fs.readFileSync('app/data/dictation-sets.js', 'utf8');
if (!d.includes('"id": "park-walk"')) { console.error('FAIL: park-walk missing'); process.exit(1); }
if (!d.includes('A walk in the park')) { console.error('FAIL: title missing'); process.exit(1); }
const html = fs.readFileSync('app/index.html', 'utf8');
if (!html.includes('value="park-walk"')) { console.error('FAIL: radio missing'); process.exit(1); }
console.log('PASS: park dictation set present');

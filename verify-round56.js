// verify-round56.js — check the park street pack exists
const fs = require('fs');
const v6 = fs.readFileSync('app/data/v6-content.js', 'utf8');
if (!v6.includes('"id": "park"')) { console.error('FAIL: park pack missing'); process.exit(1); }
if (!v6.includes('At the park')) { console.error('FAIL: title missing'); process.exit(1); }
console.log('PASS: park street pack present');

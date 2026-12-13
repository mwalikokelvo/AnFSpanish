// verify-round54-petrol.js — checks the new petrol-station street pack
const fs = require('fs');
const path = require('path');
const content = fs.readFileSync(path.join(__dirname, 'app/data/v6-content.js'), 'utf8');
if (!content.includes('id: "petrol-station"')) {
  console.error('FAIL: petrol-station pack missing');
  process.exit(1);
}
if (!content.includes('nafta')) {
  console.error('FAIL: regional note missing');
  process.exit(1);
}
console.log('PASS: petrol-station street pack present with regional notes');
process.exit(0);

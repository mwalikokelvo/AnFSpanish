// verify-round54-weather.js — checks the new weather dictation set
const fs = require('fs');
const path = require('path');
const content = fs.readFileSync(path.join(__dirname, 'app/data/dictation-sets.js'), 'utf8');
if (!content.includes("id: 'weather'")) {
  console.error('FAIL: weather dictation set missing');
  process.exit(1);
}
if (!content.includes('lloviendo a cántaros')) {
  console.error('FAIL: Spain variant missing');
  process.exit(1);
}
console.log('PASS: weather dictation set present with regional variants');
process.exit(0);

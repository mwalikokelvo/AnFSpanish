// Verify that the conjugation drill accepts both RAE forms for predecir future/conditional
const fs = require('fs');
const path = require('path');
const appJs = fs.readFileSync(path.join(__dirname, 'app/app.js'), 'utf8');
if (!appJs.includes("q.verb === 'predecir'") || !appJs.includes("predeciré': 'prediré'")) {
  console.error('FAIL: predecir dual form acceptance not found in app.js');
  process.exit(1);
}
console.log('PASS: predecir dual forms accepted in drill');

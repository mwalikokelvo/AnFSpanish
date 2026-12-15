// Accept both standard forms of predecir in the conjugation drill
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const app = fs.readFileSync(ROOT + '/app/app.js', 'utf8');
if (!app.includes("q.verb === 'predecir' && (q.tense === 'future' || q.tense === 'conditional')")) {
  throw new Error('predecir dual acceptance missing');
}
if (!app.includes("'predeciría': 'prediría'")) {
  throw new Error('predeciría/prediría pair missing');
}
if (!app.includes("'predecirá': 'predirá'")) {
  throw new Error('predecirá/predirá pair missing');
}
console.log('PASS: predecir dual forms');

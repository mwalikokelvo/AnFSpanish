// Accent hints in Listen dictation
const fs = require('fs');
const ROOT = process.argv[2] || '.';
const app = fs.readFileSync(ROOT + '/app/app.js', 'utf8');
var document = { addEventListener() {}, querySelectorAll() { return []; }, getElementById() { return null; } };
var window = {};
eval(app.slice(app.indexOf('  function norm(s) {'), app.indexOf('  /* Builds the check UI')));
eval(app.slice(app.indexOf('  function listenClean'), app.indexOf('  /* Every sentence of every story')));

function hasAccentHint(typed, expected) {
  var res = gradeListenTyped(typed, expected);
  return res.words.some(w => w.hint === 'accent');
}

if (hasAccentHint('hablo', 'hablo')) throw new Error('exact no hint');
if (!hasAccentHint('hablo', 'habló')) throw new Error('hablo/habló shows accent hint');
if (hasAccentHint('Ano', 'año')) throw new Error('ano/año stays wrong, no accent hint (ñ)');
if (hasAccentHint('hablo.', 'hablo')) throw new Error('punctuation alone no');
if (hasAccentHint('hablo extra', 'hablo')) throw new Error('insertion no misleading');

console.log('PASS: accent hints');

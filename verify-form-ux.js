/* verify-form-ux.js — mobile form rules: persistent labels (Spanish
   stays Spanish), DOB number-pad mask + age echo (never a calendar),
   and the checker itself must fail on a planted violation.
   Run: node verify-form-ux.js */
'use strict';
const assert = require('assert');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const root = __dirname;
const ux = require(path.join(root, 'app', 'form-ux.js'));

/* Persistent label text: placeholder is never the only name, and a
   Spanish placeholder keeps a plain Spanish label. */
assert.strictEqual(ux.labelTextFor('search-input', 'Search Spanish or English', 'Search Spanish or English'),
  'Search Spanish or English');
assert.strictEqual(ux.labelTextFor('es-journal', 'Journal entry', 'Escribe aquí… cinco minutos bastan.'),
  'Tu diario de hoy', 'Spanish UI gets a plain Spanish label, not the English aria-label');
assert.strictEqual(ux.labelTextFor(null, null, 'Escribe una palabra en español…'),
  'Escribe una palabra en español', 'Spanish placeholder becomes the persistent label');
assert.strictEqual(ux.labelTextFor(null, 'Minutes already read', 'Minutes'), 'Minutes already read');
assert.strictEqual(ux.labelTextFor(null, null, 'e.g. Portuguese'), 'Portuguese');

/* Which controls get a label: text entry with a placeholder only.
   Inline blanks, crossword cells, radios and checkboxes keep their
   prompt/pill and are not given a stacked label. */
assert.strictEqual(ux.needsLabel('input', 'text', 'Title', 120), true);
assert.strictEqual(ux.needsLabel('textarea', '', 'Escribe…', -1), true);
assert.strictEqual(ux.needsLabel('input', 'text', null, -1), false, 'cloze blank keeps its sentence prompt');
assert.strictEqual(ux.needsLabel('input', 'text', 'x', 1), false, 'crossword cell excluded');
assert.strictEqual(ux.needsLabel('input', 'radio', 'x', -1), false);
assert.strictEqual(ux.needsLabel('input', 'checkbox', 'x', -1), false);
assert.strictEqual(ux.needsLabel('input', 'file', 'x', -1), false);

/* DOB: mask as you type on the number pad, age echoed back in plain
   Spanish, impossible/future dates refused in plain Spanish. */
assert.strictEqual(ux.maskDob(''), '');
assert.strictEqual(ux.maskDob('04'), '04');
assert.strictEqual(ux.maskDob('0405'), '04/05');
assert.strictEqual(ux.maskDob('04051990'), '04/05/1990');
assert.strictEqual(ux.maskDob('04/05/1990extra9'), '04/05/1990', 'extra digits dropped');
const today = new Date(2026, 11, 27);
assert.deepStrictEqual(ux.ageEcho('04/05/1990', today), { ok: true, age: 36, text: '36 años' });
assert.strictEqual(ux.ageEcho('28/12/2025', today).text, '0 años', 'birthday not reached yet');
assert.strictEqual(ux.ageEcho('27/12/2025', today).text, '1 año', 'singular año');
assert.strictEqual(ux.ageEcho('31/02/1990', today).ok, false, '31 February refused');
assert.strictEqual(ux.ageEcho('01/01/2999', today).ok, false, 'future date refused');
assert.match(ux.ageEcho('1990', today).error, /Escribe la fecha así/, 'plain Spanish error');

/* The checker passes on this repo and prints the census. */
const out = execFileSync('node', [path.join(root, 'tools', 'check-form-ux.js'), root], { encoding: 'utf8' });
assert.match(out, /Form census/);
assert.match(out, /Form UX check passed/);
console.log(out.trim());

/* Hostile: plant a calendar DOB + a 12px input in a fixture copy;
   the checker must fail loudly on both, or it is decoration. */
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'form-ux-'));
try {
  fs.mkdirSync(path.join(tmp, 'app'));
  for (const f of ['index.html', 'style.css', 'form-ux.js', 'sw.js']) {
    fs.copyFileSync(path.join(root, 'app', f), path.join(tmp, 'app', f));
  }
  fs.copyFileSync(path.join(root, 'build-single-file.py'), path.join(tmp, 'build-single-file.py'));
  const html = fs.readFileSync(path.join(tmp, 'app', 'index.html'), 'utf8')
    .replace('</body>', '<label>Date of birth <input type="date" id="dob"></label></body>');
  fs.writeFileSync(path.join(tmp, 'app', 'index.html'), html);
  fs.appendFileSync(path.join(tmp, 'app', 'style.css'), '\ninput[type="text"] { font-size: 12px; }\n');
  let failed = '';
  try {
    execFileSync('node', [path.join(root, 'tools', 'check-form-ux.js'), tmp], { encoding: 'utf8' });
  } catch (e) { failed = String(e.stderr || e.stdout || ''); }
  assert.match(failed, /calendar input/, 'checker catches a planted calendar DOB');
  assert.match(failed, /12px \(<16px/, 'checker catches a planted 12px input');
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}

console.log('verify-form-ux: all assertions passed (labels, DOB mask/age, checker + hostile fixture).');

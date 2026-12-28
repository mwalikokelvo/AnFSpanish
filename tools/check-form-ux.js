#!/usr/bin/env node
/* Mobile form UX checker — the rules, enforced as text + counts.
 * Rules: persistent labels never removed (no placeholder-only field),
 * date of birth is a number-pad mask with an age echo, never a
 * calendar; segmented toggles, not tiny radios; input text at least
 * 16px; Save pinned thumb-bottom on mobile; plain errors under the
 * box, not alerts or native bubbles.
 * Usage: node tools/check-form-ux.js [repoRoot]
 * Prints the full form/input census and exits 1 on any violation.
 * Runtime label insertion itself is proved in a real browser
 * (screenshots / DOM probe), not by this text scan. */
'use strict';
const fs = require('fs');
const path = require('path');
const root = process.argv[2] || path.join(__dirname, '..');
const read = (p) => { try { return fs.readFileSync(path.join(root, p), 'utf8'); } catch { return ''; } };

const failures = [];
const fail = (msg) => failures.push(msg);

/* ---- census: every form/control the source can create ---- */
const appDir = path.join(root, 'app');
const files = ['app/index.html'];
if (fs.existsSync(appDir)) {
  for (const f of fs.readdirSync(appDir).sort()) if (f.endsWith('.js')) files.push('app/' + f);
}
const counts = { form: 0, input: 0, textarea: 0, select: 0, created: 0 };
const types = {};
let placeholderOnly = 0, radios = 0, checkboxes = 0, alerts = 0;
for (const file of files) {
  const src = read(file);
  for (const m of src.matchAll(/<(input|textarea|select|form)\b([^>]*)>/gi)) {
    const tag = m[1].toLowerCase(), attrs = m[2];
    counts[tag]++;
    const type = (attrs.match(/type\s*=\s*["']?([\w-]+)/i) || [])[1] || (tag === 'input' ? 'text' : tag);
    if (tag === 'input') {
      types[type] = (types[type] || 0) + 1;
      if (type === 'radio') radios++;
      if (type === 'checkbox') checkboxes++;
      if (/^(date|datetime-local|month|week)$/.test(type)) {
        fail(`${file}: calendar input type="${type}" — date of birth is a number-pad mask + age echo, never a calendar`);
      }
      if (/\b(dob|birth|nacimiento)\b/i.test(attrs) &&
          !(/data-dob-mask/.test(attrs) && /inputmode\s*=\s*["']numeric/.test(attrs))) {
        fail(`${file}: DOB-like field without data-dob-mask + inputmode="numeric": <input${attrs.slice(0, 80)}>`);
      }
    }
    if (/placeholder\s*=/.test(attrs) && !/aria-label\s*=/.test(attrs)) placeholderOnly++;
    if (/\brequired\b/.test(attrs) && file !== 'app/index.html') {
      fail(`${file}: required attribute outside the novalidate add-word form (native bubble, not an inline error)`);
    }
  }
  counts.created += (src.match(/(?:createElement|el)\(['"](?:input|textarea|select)['"]\)/g) || []).length;
  alerts += (src.match(/\balert\(/g) || []).length;
  if (/\.type\s*=\s*['"](?:date|datetime-local|month|week)['"]/.test(src)) {
    fail(`${file}: JS creates a calendar input — use the DOB mask + age echo instead`);
  }
}
console.log('Form census (static + innerHTML tags, JS creation sites):');
console.log(`  forms ${counts.form} · inputs ${counts.input} · textareas ${counts.textarea} · selects ${counts.select} · JS creation sites ${counts.created}`);
console.log(`  input types ${JSON.stringify(types)} · radios ${radios} · checkboxes ${checkboxes}`);
console.log(`  placeholder-without-aria-label tags ${placeholderOnly} (runtime label insertion covers these; proved in browser)`);
console.log(`  alert() calls ${alerts} (book-open notices only; form errors must be inline)`);
if (alerts > 2) fail(`alert() count grew to ${alerts} — form errors belong under the box, not in an alert`);

/* ---- the shared fix must stay wired ---- */
const html = read('app/index.html'), css = read('app/style.css').replace(/\/\*[\s\S]*?\*\//g, ''),
      ux = read('app/form-ux.js'), sw = read('app/sw.js'),
      build = read('build-single-file.py'), app = read('app/app.js');
if (!html.includes('<script src="form-ux.js"></script>')) fail('index.html does not load form-ux.js (persistent labels would vanish)');
if (html.indexOf('form-ux.js') < html.indexOf('account-sync.js')) fail('form-ux.js must load last so it sees every rendered control');
if (!sw.includes("'form-ux.js'")) fail('sw.js does not precache form-ux.js');
if (!/var CACHE = 'anf-spanish-v\d+';/.test(sw)) fail('sw.js CACHE version missing');
if (build && !build.includes('form_ux')) fail('build-single-file.py does not inline form-ux.js (single file would lose labels)');
if (!ux.includes("querySelectorAll('input, textarea, select')")) fail('form-ux.js no longer scans all controls for labels');
if (!ux.includes('MutationObserver')) fail('form-ux.js lost its MutationObserver (JS-rendered fields would go unlabelled)');
if (!ux.includes('maskDob') || !ux.includes('ageEcho') || !ux.includes("inputmode', 'numeric'")) {
  fail('form-ux.js DOB mask + age echo pattern is gone');
}
if (!html.includes('<form id="add-word-form" novalidate>')) fail('add-word form lost novalidate (native required bubble returns)');
if (app && !app.includes('ux.inlineError(esInput')) fail('add-word errors are no longer inline under the box');

/* ---- CSS rules ---- */
const cssNeed = [
  [/\.form-label\s*\{/, 'persistent .form-label style'],
  [/\.form-error\s*\{/, 'inline .form-error style under the box'],
  [/input\[type="email"\][\s\S]{0,200}input\[type="number"\]/, '16px floor covering email/password/url/number'],
  [/body textarea, body select\s*\{\s*font-size: 16px/, '16px floor for textarea/select'],
  [/\.fr-field select[\s\S]{0,160}font-size: 16px/, '16px restated over the font:inherit select trap'],
  [/\.check:has\(> input\[type="radio"\]:checked\)/, 'segmented radio pill, checked state filled'],
  [/input\[type="checkbox"\], body input\[type="radio"\]\s*\{\s*width: 24px/, 'checkbox/radio at least 24px, never tiny'],
  [/@media \(max-width: 640px\)\s*\{\s*\.form-save\s*\{[^}]*position: sticky;[^}]*bottom:/, 'Save pinned thumb-bottom on mobile'],
];
for (const [re, what] of cssNeed) if (!re.test(css)) fail('style.css missing: ' + what);
/* An unclosed @media once swallowed every rule after it on screens
   wider than 480px (frost, privacy, imported media, this block). */
{
  const opens = (css.match(/\{/g) || []).length, closes = (css.match(/\}/g) || []).length;
  if (opens !== closes) fail(`style.css braces unbalanced: ${opens} open vs ${closes} close — rules after the gap only apply inside the unclosed block`);
}
/* No control selector may set text under 16px. */
for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const sel = m[1], body = m[2];
  if (!/(^|[\s,>+~.])(input|textarea|select)\b/.test(sel)) continue;
  const size = body.match(/font-size:\s*([\d.]+)px/);
  if (size && parseFloat(size[1]) < 16) fail(`style.css: ${sel.trim().slice(0, 60)} sets font-size ${size[1]}px (<16px, phone auto-zoom)`);
}

if (failures.length) {
  console.error('\nFORM UX FAILURES (' + failures.length + '):');
  failures.forEach((f) => console.error('  - ' + f));
  process.exit(1);
}
console.log('\nForm UX check passed: labels persistent, no calendar DOB, segmented radios, 16px floor, pinned Save, inline errors.');

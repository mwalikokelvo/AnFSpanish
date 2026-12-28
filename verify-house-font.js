#!/usr/bin/env node
'use strict';
/* House type: Always Forever Sans/Display/Serif ship self-hosted,
   body + headings use them with the system stack as fallback only,
   no external font request anywhere in the shell, and the service
   worker precaches every face under a bumped cache version so an
   installed PWA actually receives the font. Static checks only. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(process.argv[2] || __dirname);
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const css = read('app/style.css');
const html = read('app/index.html');
const sw = read('app/sw.js');

const FACES = [
  'AlwaysForeverSans-Regular.woff2',
  'AlwaysForeverSans-Bold.woff2',
  'AlwaysForeverSans-Italic.woff2',
  'AlwaysForeverSans-BoldItalic.woff2',
  'AlwaysForeverSans-Display.woff2',
  'AlwaysForeverSerif-Bold.woff2',
];

for (const face of FACES) {
  const file = path.join(root, 'app/fonts', face);
  assert.ok(fs.existsSync(file), `bundled face missing: app/fonts/${face}`);
  const buf = fs.readFileSync(file);
  assert.ok(buf.length > 5000, `${face} suspiciously small (${buf.length} bytes)`);
  assert.equal(buf.toString('ascii', 0, 4), 'wOF2', `${face} is not WOFF2`);
  assert.ok(css.includes(`url("fonts/${face}") format("woff2")`),
    `@font-face for ${face} missing or not a local relative URL`);
  assert.ok(sw.includes(`'fonts/${face}'`), `${face} not in SW precache`);
}
assert.match(read('app/fonts/OFL.txt'), /SIL Open Font License/,
  'OFL licence must ship beside the fonts');

/* No external font requests: no font CDN, no remote @import/@font-face. */
for (const [name, text] of [['style.css', css], ['index.html', html], ['sw.js', sw]]) {
  assert.ok(!/fonts\.googleapis|fonts\.gstatic|use\.typekit|fonts\.adobe/i.test(text),
    `${name} references an external font service`);
  assert.ok(!/@import\s+url\(\s*['"]?https?:/i.test(text),
    `${name} has a remote @import`);
}
assert.ok(!/@font-face[^}]*url\(\s*['"]?https?:/i.test(css),
  '@font-face src must be self-hosted, never remote');

/* Body and headings: house type first, system stack fallback retained. */
assert.match(css,
  /body \{[^}]*font-family: "Always Forever Sans", -apple-system/,
  'body must lead with Always Forever Sans, system fallback after');
assert.match(css,
  /h1, h2 \{ font-family: "Always Forever Sans Display", "Always Forever Sans", -apple-system/,
  'h1/h2 must lead with Display, then Sans, then system fallback');
assert.match(css, /h3, h4 \{ font-family: "Always Forever Sans", -apple-system/,
  'h3/h4 must lead with Always Forever Sans');
assert.match(css, /\.graded-cover-title \{ font-family: "Always Forever Serif", Georgia/,
  'graded cover title must lead with house Serif, Georgia fallback');
assert.equal((css.match(/font-display: swap/g) || []).length, FACES.length,
  'every face uses font-display: swap (no invisible text while loading)');

/* Critical faces preloaded locally; preloads must not point off-origin. */
for (const face of FACES.slice(0, 2).concat(FACES[4])) {
  assert.ok(html.includes(
    `<link rel="preload" href="fonts/${face}" as="font" type="font/woff2" crossorigin>`),
    `${face} preload missing`);
}
assert.ok(!/<link[^>]+rel="preload"[^>]+href="https?:/i.test(html),
  'font preload must be same-origin');

/* Cache bump: v191 was the pre-font shell; anything <= 191 strands
   installed PWAs on the old shell without the font files. */
const cache = sw.match(/var CACHE = 'anf-spanish-v(\d+)'/);
assert.ok(cache, 'SW cache version not found');
assert.ok(Number(cache[1]) > 191,
  `SW cache v${cache[1]} not bumped past pre-font v191`);

console.log('verify-house-font: OK — 6 self-hosted faces, body/headings ' +
  'house-first with system fallback, 0 external font requests, ' +
  `SW precache + cache v${cache[1]}`);

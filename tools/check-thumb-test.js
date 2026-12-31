#!/usr/bin/env node
/* Thumb-test checker — hit areas, enforced as text + counts.
 * The rule (user video, Dec 28 2026): a thumb pad is ~7mm; a 24px icon
 * alone fails. WCAG 2.2 floor is 24 CSS px, Apple asks 44pt, Material
 * 48dp (~9mm). House rule: every tappable presents >=48x48px of hit
 * area (icon/glyph stays small, padding/min-size grows the target);
 * 44px is a labelled floor only where 48 breaks the layout.
 *
 * This static gate complements the rendered audit in
 * tools/screenshot-proof.js (real rects, real browser): it fails on
 * any <44px hit-area declaration that can escape the 48px layer in
 * app/style.css (inline styles and JS-injected styles beat or bypass
 * the stylesheet), and reports every 44-47px declaration with its
 * allowlist reason. Declarations inside style.css before the thumb
 * layer are overridden by it; anything after the layer that shrinks a
 * target fails.
 *
 * Usage: node tools/check-thumb-test.js [repoRoot] [--self-test]
 * Exit 1 on any violation. --self-test seeds a 20px button and a
 * missing layer into synthetic sources and fails itself if the scan
 * does not catch both (a gate that cannot fail is decoration). */
'use strict';
const fs = require('fs');
const path = require('path');

/* Labelled exceptions: selector fragment -> why 48 (or 44) breaks.
 * Anything <48 not matching one of these is a failure, not a shrug. */
const ALLOWLIST = [
  [/\.xw-table/, 'crossword cells: 44px+ cells push the grid off a phone; 30px density floor, clues stay >=48px, typing advances cell to cell'],
  [/\.story-word|\.sentence-block \.w/, 'tappable reading words inside a sentence: hit area is the line-height; 48px would tear the paragraph apart'],
  [/\.linklike/, 'inline link inside a sentence (WCAG inline exception); standalone linklike buttons get the 48px layer'],
  [/\.replay-span/, 'speaking-replay timeline span: width encodes duration, 48px min-width would overlap neighbours; height is 48px'],
  [/\.navbtn/, 'bottom nav: 8 tabs cannot be 48px wide at 320px (8x48=384); height >=48px, width is the labelled floor there'],
  [/\.imported-file|\.bs-select-hidden/, 'visually-hidden input/select behind its real >=48px button'],
  [/input\[type="checkbox"\]|input\[type="radio"\]|\.check input|\.fs-check input|loop-skip input|replay-filter input/, 'checkbox/radio glyph stays 24px; the wrapping label/pill is the >=48px target'],
  [/\.topchip/, 'topbar status chip: not tappable (no handler, no button role)'],
  [/underline dotted|Meaning of/, 'tappable reading word: 48px height, 44px width floor — 48px per word tears the sentence apart'], 
  [/\.eyes-free-meaning|\.brand-mark|svg|\.level \.num|\.progress|\.confetti|\.analytics-|\.win-banner|\.r2-sec|\.r2-hero-motif|\.r2-empty-mark|\.circles-said|\.graded-offline|\.imported-status|exposure-card progress/, 'non-tappable glyph/decoration/status, not a hit area'],
];
const allowReason = sel => {
  for (const [re, why] of ALLOWLIST) if (re.test(sel)) return why;
  return null;
};

/* The 48px layer must stay in style.css, after every rule it overrides. */
const LAYER_MARKER = 'thumb test 48';
const LAYER_REQUIRED = [
  [/button:not\(\.story-word\):not\(\.linklike\):not\(\.replay-span\)[^{]*\{[^}]*min-height:\s*48px/, 'buttons get 48px min-height'],
  [/min-width:\s*48px/, 'icon buttons get 48px min-width (glyph stays small)'],
  [/input\[type="range"\][^{]*\{[^}]*min-height:\s*48px/, 'sliders get a 48px-tall hit area'],
  [/label\.check[^{]*\{[^}]*min-height:\s*48px/, 'checkbox/radio/segmented labels get 48px min-height'],
  [/summary[^{]*\{[^}]*min-height:\s*48px/, 'summary/close rows get 48px min-height'],
  [/select[^{]*\{[^}]*min-height:\s*48px/, 'selects get 48px min-height'],
];

function scan(css, jsFiles) {
  const failures = [], reports = [];
  const fail = m => failures.push(m);
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const markerAt = clean.indexOf(LAYER_MARKER);
  /* The marker lives in a comment, so search the raw css for position
   * and the cleaned css for rules after it. */
  const rawMarkerAt = css.indexOf(LAYER_MARKER);
  if (rawMarkerAt < 0) fail('app/style.css: 48px thumb layer missing (marker "' + LAYER_MARKER + '")');
  const layer = rawMarkerAt >= 0 ? css.slice(rawMarkerAt).replace(/\/\*[\s\S]*?\*\//g, '') : '';
  for (const [re, what] of LAYER_REQUIRED)
    if (!re.test(layer)) fail('app/style.css thumb layer: missing rule — ' + what);

  /* Rules after the layer must not shrink a target back under 48. */
  const decl = /(min-height|min-width|height|width)\s*:\s*(\d+(?:\.\d+)?)px/g;
  const scanRules = (text, where, afterLayerOnly) => {
    for (const m of text.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const sel = m[1].trim().replace(/\s+/g, ' ').slice(-90), body = m[2];
      for (const d of body.matchAll(decl)) {
        const px = parseFloat(d[2]);
        if (px >= 48) continue;
        const why = allowReason(sel);
        if (why) { reports.push(`${where}: ${sel} { ${d[1]}: ${px}px } — allowlisted: ${why}`); continue; }
        if (px < 44) fail(`${where}: ${sel} { ${d[1]}: ${px}px } — under the 44px floor, no allowlist reason`);
        else if (afterLayerOnly) fail(`${where}: ${sel} { ${d[1]}: ${px}px } — shrinks a target under 48px after the thumb layer`);
        else reports.push(`${where}: ${sel} { ${d[1]}: ${px}px } — overridden by the 48px thumb layer`);
      }
    }
  };
  if (layer) scanRules(layer, 'app/style.css (after thumb layer)', true);

  /* JS: inline styles beat the stylesheet, injected <style> rules can
   * out-specify it — every hit-area size in JS must itself be >=48
   * or allowlisted. */
  let jsDecls = 0;
  for (const [file, src] of jsFiles) {
    for (const d of src.matchAll(/(min-height|min-width)\s*:\s*(\d+(?:\.\d+)?)px|style\.min(Height|Width)\s*=\s*'(\d+(?:\.\d+)?)px'/g)) {
      jsDecls++;
      const px = parseFloat(d[2] || d[4]);
      if (px >= 48) continue;
      const around = src.slice(Math.max(0, d.index - 200), d.index + 200);
      const why = allowReason(around);
      if (why) { reports.push(`${file}: ${d[1] || 'min' + d[3]}: ${px}px — allowlisted: ${why}`); continue; }
      fail(`${file}: inline/injected ${d[1] || 'min' + d[3]}: ${px}px escapes the 48px thumb layer (inline styles win) — grow it to 48px or allowlist it with a reason`);
    }
  }
  return { failures, reports, jsDecls };
}

function selfTest() {
  const goodLayer = '/* ' + LAYER_MARKER + ' */\n' +
    'body button:not(.story-word):not(.linklike):not(.replay-span), body summary, body select { min-height: 48px; }\n' +
    'body button { min-width: 48px; }\n' +
    'body input[type="range"] { min-height: 48px; }\n' +
    'body label.check { min-height: 48px; }\n';
  const seeded = scan(goodLayer, [['app/seeded.js',
    "b.style.cssText = 'min-height:20px;min-width:20px'; c.style.cssText='min-height:44px';"]]);
  const missing = scan('.btn { min-height: 44px; }', []);
  const ok = seeded.failures.length >= 2 && missing.failures.length >= 1;
  console.log(`thumb-test self-test: seeded 20px/44px inline buttons caught (${seeded.failures.length} failures), ` +
    `missing layer caught (${missing.failures.length} failures) — ${ok ? 'gate can fail' : 'GATE CANNOT FAIL'}`);
  return ok;
}

function main() {
  const args = process.argv.slice(2);
  if (!selfTest()) process.exit(1);
  if (args.includes('--self-test') && args.length === 1) return;
  const root = path.resolve(args.find(a => !a.startsWith('--')) || path.join(__dirname, '..'));
  const read = p => { try { return fs.readFileSync(path.join(root, p), 'utf8'); } catch { return ''; } };
  const css = read('app/style.css');
  if (!css) { console.error('thumb-test: no app/style.css under ' + root); process.exit(1); }
  const jsFiles = [];
  const appDir = path.join(root, 'app');
  if (fs.existsSync(appDir))
    for (const f of fs.readdirSync(appDir).sort())
      if (f.endsWith('.js')) jsFiles.push(['app/' + f, read('app/' + f)]);
  const sw = read('app/sw.js');
  const { failures, reports, jsDecls } = scan(css, jsFiles);
  if (!/var CACHE = 'anf-spanish-v\d+';/.test(sw)) failures.push('app/sw.js CACHE version missing (asset changes would not reach installed apps)');
  console.log(`Thumb census: style.css ${css.split('\n').length} lines · ${jsFiles.length} app JS files · ${jsDecls} JS hit-area declarations scanned`);
  console.log(`Allowlisted / overridden <48 declarations (${reports.length}):`);
  const seen = new Set();
  for (const r of reports) { const k = r.replace(/: [^{]*\{/, ': {'); if (!seen.has(k)) { seen.add(k); console.log('  ' + r); } }
  if (failures.length) {
    console.error(`thumb-test: ${failures.length} failure(s)`);
    failures.forEach(f => console.error('  FAIL ' + f));
    process.exit(1);
  }
  console.log('thumb-test: pass — 48px layer present, no <44px hit area escapes it, every <48 declaration above is allowlisted with a reason. Rendered rects: tools/screenshot-proof.js. Device verdict still owed.');
}
main();

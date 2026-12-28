#!/usr/bin/env node
/* Verify: bottom sheet / bottom menu / grouped list / consistency
 * budget. Static checks over the app files (text only) plus fixture
 * tests of tools/consistency-check.js exit codes. Run from repo root:
 *   node verify-bottom-sheet.js
 */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

let failures = 0;
function check(name, ok, extra) {
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + (extra ? ' — ' + extra : ''));
  if (!ok) failures += 1;
}
const read = (p) => fs.readFileSync(path.join(__dirname, p), 'utf8');

const html = read('app/index.html');
const css = read('app/style.css');
const js = read('app/bottom-sheet.js');
const sw = read('app/sw.js');

// Real dropdown surfaces enhanced, select kept as source of truth.
for (const id of ['loop-n', 'loop-speed', 'loop-pitch', 'drill-length']) {
  const re = new RegExp('<select id="' + id + '"[^>]*data-bottom-menu[^>]*data-menu-title="[^"]+"');
  check('select #' + id + ' opens a bottom menu', re.test(html));
}
check('bottom-sheet.js loaded by index.html', html.includes('<script src="bottom-sheet.js"></script>'));
check('enhancement keeps select value + fires change',
  js.includes('select.value = String(value)') && js.includes("new Event('change'"));
check('sheet is a labelled modal dialog',
  js.includes("setAttribute('role', 'dialog')") && js.includes("setAttribute('aria-modal', 'true')"));
check('visible Spanish close control', js.includes("'Cerrar'"));
check('back gesture closes sheet via history entry',
  js.includes('pushState') && js.includes("addEventListener('popstate'"));
check('Escape + scrim + drag-down dismiss',
  js.includes("'Escape'") && js.includes('ev.target === scrim') && js.includes('dy > 80'));
check('no network / tracking in bottom-sheet.js',
  !/fetch\(|XMLHttpRequest|sendBeacon|https?:\/\//.test(js));
check('original icons only (inline SVG, no library import)',
  js.includes('<svg') && !/require\(|import\s/.test(js));

// 48px targets + existing tokens only in the new CSS block.
const block = css.slice(css.indexOf('Bottom sheet + bottom menu'));
check('48px targets in sheet/menu CSS',
  block.includes('min-height: 48px') && block.includes('width: 48px; height: 48px'));
check('new CSS uses house tokens', block.includes('var(--card)') && block.includes('var(--radius-btn)'));

// Grouped list applied to the real More menu: 3 headings, 12 items.
const more = html.slice(html.indexOf('id="view-more"'), html.indexOf('id="view-drill"') > 0 ? html.indexOf('id="view-drill"') : undefined);
check('More menu grouped under 3 headings',
  (more.match(/grouped-list-heading/g) || []).length >= 3,
  'headings=' + (more.match(/grouped-list-heading/g) || []).length);

// Service worker: precached + cache bumped past v196.
check('SW precaches bottom-sheet.js', sw.includes("'bottom-sheet.js'"));
const cacheV = sw.match(/anf-spanish-v(\d+)/);
check('SW cache bumped', !!cacheV && Number(cacheV[1]) > 196, cacheV && cacheV[0]);

// Checker: app within ratchet budget.
const appRun = spawnSync(process.execPath,
  ['tools/consistency-check.js', '--budget', 'tools/consistency-budget.json'],
  { cwd: __dirname, encoding: 'utf8' });
check('consistency-check passes on app within budget', appRun.status === 0,
  (appRun.stdout || '').trim().split('\n').pop());

// Checker fixtures: tidy input passes, bloated input exits nonzero.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'anf-consistency-'));
function fixture(name, cssText, htmlText, budget) {
  const cssPath = path.join(tmp, name + '.css');
  const htmlPath = path.join(tmp, name + '.html');
  const budgetPath = path.join(tmp, name + '.json');
  fs.writeFileSync(cssPath, cssText);
  fs.writeFileSync(htmlPath, htmlText);
  fs.writeFileSync(budgetPath, JSON.stringify(budget));
  return spawnSync(process.execPath,
    ['tools/consistency-check.js', '--css', cssPath, '--html', htmlPath, '--budget', budgetPath],
    { cwd: __dirname, encoding: 'utf8' });
}
const tidy = fixture('tidy',
  '.a{border-radius:var(--radius);color:var(--ink)} .b{border-radius:var(--radius-btn)}',
  '<section id="view-x"><button class="btn">Uno</button></section>' +
  '<nav class="bottomnav"><button class="navbtn">A</button></nav>',
  { radii: 2, colors: 0, buttonStyles: 2, navChoices: 5, maxScreenChoices: 5, maxMenuGroup: 4 });
check('checker fixture: tidy input exits 0', tidy.status === 0, (tidy.stdout || '').trim().split('\n').pop());

const bloated = fixture('bloated',
  '.a{border-radius:3px;color:#111111}.b{border-radius:7px;color:#222222}' +
  '.c{border-radius:9px;color:#333333}.d{border-radius:13px;color:#444444}',
  '<section id="view-x">' +
  Array.from({ length: 9 }, (_, i) => '<button class="menu-item">Opción ' + i + '</button>').join('') +
  '</section><nav class="bottomnav">' + '<button class="navbtn">A</button>'.repeat(8) + '</nav>',
  { radii: 2, colors: 1, buttonStyles: 2, navChoices: 5, maxScreenChoices: 5, maxMenuGroup: 4 });
check('checker fixture: bloated input exits nonzero', bloated.status === 1,
  (bloated.stdout || '').trim().split('\n').pop());

const missing = spawnSync(process.execPath,
  ['tools/consistency-check.js', '--css', path.join(tmp, 'nope.css')],
  { cwd: __dirname, encoding: 'utf8' });
check('checker fixture: missing input exits 2', missing.status === 2);

console.log(failures ? failures + ' FAILURE(S)' : 'ALL PASS');
process.exit(failures ? 1 : 0);

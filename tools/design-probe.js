#!/usr/bin/env node
/* Always&Forever design probe v1 — static, deterministic, no dependencies.
 *
 * Honest scope: this reads app/style.css, app/app.js and the nav in app/index.html as TEXT. It does not
 * render the app, so it cannot see layout, real rects, overflow at 320px,
 * 200% text, or taste. Those still need screenshots and a device verdict.
 * What it does catch, every PR, is the class of regression we actually had:
 * a target shrunk under 48px, a colour pairing that fails WCAG AA in one
 * theme, a smooth scroll that ignores reduced motion, a clickable card the
 * keyboard cannot reach, essential type under 12px.
 *
 * Exceptions are explicit below, with reasons. Do not tune a threshold
 * until it cannot fail; add a named exception or fix the screen.
 *
 * Usage: node tools/design-probe.js [repoRoot]   (exit 1 on any failure)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const css = fs.readFileSync(path.join(root, 'app/style.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'app/app.js'), 'utf8');
const fails = [];
const notes = [];
function check(ok, msg) { if (!ok) fails.push(msg); return ok; }

/* ---------- tiny CSS reading (rules, not a full cascade) ---------- */
const bare = css.replace(/\/\*[\s\S]*?\*\//g, '');
const rules = [];
for (const m of bare.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const sel = m[1].trim().replace(/\s+/g, ' ');
  if (sel.startsWith('@')) continue;
  const decls = {};
  for (const d of m[2].split(';')) {
    const i = d.indexOf(':');
    if (i > 0) decls[d.slice(0, i).trim()] = d.slice(i + 1).trim();
  }
  rules.push({ sel, decls });
}
/* Last declaration wins, matching this file's append-a-round habit. */
function decl(selector, prop) {
  let v;
  for (const r of rules) {
    if (r.sel.split(',').map(s => s.trim()).includes(selector) && prop in r.decls) v = r.decls[prop];
  }
  return v;
}
const px = v => { const m = /^(-?[\d.]+)px$/.exec((v || '').trim()); return m ? parseFloat(m[1]) : null; };

/* ---------- touch targets: >=48px thumb test, named exceptions only ---------- */
const TARGETS_48 = [
  '.btn', '.chip', '.tab', '.novel-chapter-head', '.word-list .listen',
  '.voice-btn', '.navbtn', '.clue-list li', '.level', 'summary',
  '.explain-provider', '.explain-key', '.linklike.standalone',
  '.suggestions button', '.letter-grid button', '.check',
  '.imported-chapter-select', '.word-list li'
];
for (const sel of TARGETS_48) {
  const h = px(decl(sel, 'min-height'));
  check(h !== null && h >= 48, `target ${sel}: min-height ${h === null ? 'missing' : h + 'px'} < 48px thumb target`);
}
/* Exception 1 — crossword cells. 44px cells push most grids off a phone;
 * floor 30px, clues stay 48px, typing advances cell to cell. */
{
  const w = px(decl('.xw-table td', 'width'));
  check(w !== null && w >= 30, `crossword cell ${w}px < 30px exception floor`);
  notes.push('exception: crossword cells >=30px (density), not 48px; clues 48px');
}
/* Exception 2 — tappable reading words. 48px words destroy the page;
 * they must keep vertical padding inside the line-height, stay real
 * <button>s, and keep a visible focus outline. */
{
  const p = decl('.story-word', 'padding') || '';
  const v = parseFloat(p);
  check(v >= 6, `.story-word vertical padding "${p}" < 6px hit-area floor`);
  check(!/\.story-word[^{}]*\{[^}]*outline:\s*none/.test(bare),
    '.story-word must never remove its focus outline');
  notes.push('exception: reading words padded hit area, not 48px');
}
/* Exception 3 — .linklike inside a sentence (WCAG inline exception).
 * Standalone uses must carry .standalone (checked at 48px above). */
notes.push('exception: inline .linklike in a sentence; standalone = 48px');

/* ---------- type: nothing under 12px except the crossword number ---------- */
for (const r of rules) {
  const s = px(r.decls['font-size']);
  if (s === null) continue;
  if (r.sel.includes('.xw-num')) { check(s >= 11, `.xw-num ${s}px < 11px floor`); continue; }
  check(s >= 12, `type ${r.sel}: ${s}px < 12px`);
}

/* ---------- contrast: real pairings, every theme scope ---------- */
/* The file has :root (light), a dark media :root, and data-theme overrides.
 * Media queries are flattened by the rule reader, so scope by order instead:
 * re-read token blocks in source order and label them by their selector. */
function tokenBlocks() {
  const blocks = [];
  for (const m of bare.matchAll(/(:root|html\[data-theme="(?:dark|light)"\] body)\s*\{([^{}]*)\}/g)) {
    const t = {};
    for (const d of m[2].split(';')) {
      const i = d.indexOf(':');
      if (i > 0 && d.slice(0, i).trim().startsWith('--')) t[d.slice(0, i).trim()] = d.slice(i + 1).trim();
    }
    blocks.push({ sel: m[1], t });
  }
  return blocks;
}
const blocks = tokenBlocks();
const scopes = {};
{
  const roots = blocks.filter(b => b.sel === ':root');
  scopes.light = { ...roots[0].t };
  if (roots[1]) scopes['dark (media)'] = { ...roots[0].t, ...roots[1].t };
  for (const b of blocks) {
    const m = /data-theme="(\w+)"/.exec(b.sel);
    if (m) {
      const key = `${m[1]} (chosen)`;
      scopes[key] = { ...(scopes[key] || roots[0].t), ...b.t };
    }
  }
}
function rgb(v, over) {
  v = (v || '').trim();
  let m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v);
  if (m) {
    let h = m[1];
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
  }
  m = /^rgba?\(([^)]+)\)$/.exec(v);
  if (m) {
    const p = m[1].split(',').map(Number);
    const a = p.length > 3 ? p[3] : 1;
    const bg = over || [255, 255, 255];
    return [0, 1, 2].map(i => Math.round(p[i] * a + bg[i] * (1 - a)));
  }
  return null;
}
function contrast(fg, bg) {
  const lum = c => {
    const f = c.map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
    return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2];
  };
  const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}
/* [foreground, background, minimum, what it is] — tokens or literal hex. */
const PAIRS = [
  ['#FFFFFF', '--accent-fill', 4.5, 'primary button / chip / level number'],
  ['#FFFFFF', '--good-fill', 4.5, 'white check on green'],
  ['--amber-ink', '--card', 4.5, 'amber "close" verdict text'],
  ['--amber-ink', '--bg', 4.5, 'amber text on page'],
  ['--accent', '--card', 4.5, 'accent text'],
  ['--ink', '--card', 4.5, 'body text'],
  ['--ink-3', '--card', 4.5, 'tertiary text'],
  ['--ink-3', '--fill', 4.5, 'tertiary on fill (locked level number)'],
  ['--good-ink', '--card', 4.5, 'green text'],
  ['--bad-ink', '--card', 4.5, 'red text'],
  ['--accent-fill', '--card', 3, 'primary fill against card (non-text)'],
  ['--good-fill', '--card', 3, 'green disc against card (non-text)']
];
for (const [name, t] of Object.entries(scopes)) {
  for (const [f, b, min, what] of PAIRS) {
    const bg = rgb(b.startsWith('--') ? t[b] : b);
    const fg = rgb(f.startsWith('--') ? t[f] : f, bg);
    if (!check(fg && bg, `${name}: cannot resolve ${f} on ${b} (${what})`)) continue;
    const c = contrast(fg, bg);
    check(c >= min, `${name}: ${what} ${f} on ${b} = ${c.toFixed(2)}:1 < ${min}:1`);
  }
}
/* The pairings above only protect us if the CSS actually uses them. */
check(decl('.btn.primary', 'background') === 'var(--accent-fill)',
  '.btn.primary must fill with --accent-fill, not --accent (dark text colour)');
/* Roadmap number discs: white text, so proven fills only. --sec (dark
 * learn #BF5AF2, 3.52:1) and --good (2.22/2.02:1) both failed here, and
 * the later .open rule masked .done at equal specificity — hence the
 * explicit .open.done rule, which wins by specificity wherever it sits. */
check(decl('.level .num', 'background') === 'var(--accent-fill)',
  '.level .num must fill with --accent-fill (white number)');
check(decl('.level.open .num', 'background') === 'var(--accent-fill)',
  '.level.open .num must fill with --accent-fill, not --sec (3.52:1 in dark)');
check(decl('.level.done .num', 'background') === 'var(--good-fill)',
  '.level.done .num must fill with --good-fill, not --good (2.22/2.02:1)');
check(decl('.level.open.done .num', 'background') === 'var(--good-fill)',
  '.level.open.done .num must exist and use --good-fill so done wins over open');
check(decl('.speak-check-result.close', 'color') === 'var(--amber-ink)',
  'amber verdict must use --amber-ink, never the flame colour as text');
check(!/\.analytics-future\s*\{[^}]*opacity/.test(bare),
  '.analytics-future must mute by token, not opacity');

/* ---------- motion ---------- */
check(/prefers-reduced-motion:\s*reduce/.test(css), 'CSS reduced-motion block missing');
check(!/transition:[^;}]*\b(width|height|top|left|margin|padding)\b/.test(bare),
  'a transition animates a layout property (use transform/opacity, or instant)');
{
  /* Exactly one smooth-scroll decision, inside scrollToEl, gated on the
   * setting. A bare scrollIntoView() is instant and allowed. */
  const smooth = [...js.matchAll(/behavior:\s*[^,}]*(['"])smooth\1/g)];
  check(smooth.length === 1, `expected 1 gated smooth scroll, found ${smooth.length}`);
  check(/reducedMotion\(\) \? (['"])auto\1 : (['"])smooth\2/.test(js),
    'scrollToEl must choose auto under reduced motion');
  const direct = [...js.matchAll(/\.scrollIntoView\(\{[^}]*\}\)/g)];
  check(direct.length === 1, `scrollIntoView with options outside the helper: ${direct.length}`);
  notes.push(`scroll sites through scrollToEl: ${(js.match(/scrollToEl\(/g) || []).length - 1}`);
}

/* ---------- keyboard: clickable cards owe Enter/Space ---------- */
check(/function onActivate\(/.test(js) && /ev\.key === 'Enter'/.test(js) && /tabIndex = 0/.test(js),
  'onActivate helper (tabindex + Enter/Space) missing');
for (const [what, re] of [
  ['level rows', /onActivate\(row, function \(\) \{\s*renderLevelLessons/],
  ['story cards', /onActivate\(card, function \(\) \{ openStory/],
  ['pronunciation cards', /onActivate\(card, function \(\) \{ showPronunSection/],
  ['crossword clues', /onActivate\(li, function \(\) \{ xwSelectPlacement/],
  ['vocab rows', /onActivate\((left|li), function \(\) \{ openSheet/],
  ['topic cards', /onActivate\(card, function \(\) \{ body\.hidden/]
]) check(re.test(js), `${what} are not keyboard-activatable`);
check(!/card\.addEventListener\((['"])click\1, function \(\) \{ body\.hidden/.test(js),
  'a topic card still listens for click only');
{ /* A toggle that only sets aria-expanded on first tap announces no
     state until then: every toggle site owes an initial "false". */
  const toggles = (js.match(/setAttribute\((['"])aria-expanded\1, String\(!body\.hidden\)\)/g) || []).length;
  const initials = (js.match(/setAttribute\((['"])aria-expanded\1, (['"])false\2\)/g) || []).length;
  check(toggles > 0 && initials >= toggles,
    `aria-expanded: ${toggles} toggle site(s), only ${initials} initial false`);
}
check(/:focus-visible/.test(css), 'visible focus style missing');

/* ---------- bottom nav: icons-only on phones, name never lost ----------
   Rendered collisions are screenshot-proof.js's job (manual); CI can at
   least refuse the ways this regresses in text: the 560px icons-only
   block deleted, the label display:none'd (that drops the accessible
   name), a tab shipped without label text or title, aria-current lost. */
{
  const html = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8');
  const phone = /@media \(max-width: 560px\) \{([\s\S]*?)\n\}/g;
  const blocks = [...css.matchAll(phone)].map(m => m[1]).filter(b => b.includes('.navbtn span'));
  check(blocks.length === 1 && /clip-path:\s*inset\(50%\)/.test(blocks[0]),
    '560px icons-only nav block with visually-hidden label missing');
  check(!/\.navbtn span[^{}]*\{[^}]*display:\s*none/.test(bare),
    '.navbtn span display:none would drop the tab accessible name');
  const tabs = [...html.matchAll(/<button class="navbtn[^"]*" data-view="(\w+)"([^>]*)>[\s\S]*?<span>([^<]+)<\/span><\/button>/g)];
  check(tabs.length === 8, `bottom nav has ${tabs.length} labelled tabs, expected 8`);
  for (const [, view, attrs, label] of tabs)
    check(label.trim().length > 0 && /title="[^"]+"/.test(attrs),
      `nav tab ${view}: label text and title both required (icons-only phones)`);
  check(/setAttribute\('aria-current', 'page'\)/.test(js) && /removeAttribute\('aria-current'\)/.test(js),
    'showView must move aria-current with the active tab');
}

/* ---------- dark frost (material, not a render claim) ---------- */
{
  const marker = '/* Always&Forever dark frost:';
  const frostStart = css.indexOf(marker);
  const frostEnd = css.indexOf('\n/* Original body-region', frostStart);
  const frost = css.slice(frostStart, frostEnd > 0 ? frostEnd : undefined);
  check(css.includes(marker), 'dark frost material missing');
  const take = name => new RegExp('--frost-' + name + ':\\s*([^;]+);', 'g');
  const panels = [...frost.matchAll(take('panel'))].map(m => m[1].trim());
  const floats = [...frost.matchAll(take('floating'))].map(m => m[1].trim());
  const solid = '#10261b', panel = 'rgba(6, 32, 26, .58)', floating = 'rgba(6, 32, 26, .70)';
  check(panels.includes(solid) && panels.includes(panel), 'panel .58 frost or solid fallback missing');
  check(floats.includes(solid) && floats.includes(floating), 'floating .70 frost or solid fallback missing');
  check(/@supports[^{}]*backdrop-filter/.test(frost) &&
    /--frost-filter:\s*blur\(18px\) brightness\(\.30\)/.test(frost),
    'filter capability gate or dark backdrop brightness bound missing');
  check(/@media \(prefers-reduced-transparency: reduce\)[\s\S]*?--frost-filter:\s*none/.test(frost) &&
    /@media \(forced-colors: active\)[\s\S]*?--frost-panel:\s*Canvas/.test(frost),
    'reduced transparency or system forced-color fallback missing');
  check(!/(?:^|[;{])\s*(?:min-|max-)?(?:width|height)|(?:^|[;{])\s*font-size\s*:/.test(frost),
    'frost may not change targets or type');
  check(!/transition\s*:|animation\s*:/.test(frost), 'frost must be static');
  // Both surface recipes must stay dark against even a white backdrop,
  // bounded by the actual filter. Compare opaque ink and the scoped muted labels.
  for (const surface of [panel, floating]) {
    const bg = rgb(surface, [77, 77, 77]);
    for (const [color, min] of [['#fff', 6], ['#d0ddd7', 4.5], ['#b8cac0', 4.5]])
      check(contrast(rgb(color), bg) >= min, `frost contrast below ${min}:1 for ${color} on ${surface}`);
  }
  check(/html\[data-theme="dark"\][\s\S]*?--frost-panel/.test(frost) &&
    /@media \(prefers-color-scheme: dark\)\s*\{\s*html:not\(\[data-theme="light"\]\)/.test(frost),
    'manual dark / OS dark explicit light exclusion missing');
  const worker = fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8');
  const version = /var CACHE = 'anf-spanish-v(\d+)'/.exec(worker);
  check(version && Number(version[1]) >= 116 && /'style\.css'/.test(worker) &&
    /'app\.js'/.test(worker) && /'index\.html'/.test(worker),
    'frost stylesheet requires bumped cached app shell');
  notes.push('dark frost: static opacity, contrast bound, fallback and shell cache gate');
}

/* ---------- report ---------- */
notes.forEach(n => console.log('  note: ' + n));
if (fails.length) {
  console.error(`design probe: ${fails.length} failure(s)`);
  fails.forEach(f => console.error('  FAIL ' + f));
  process.exit(1);
}
console.log(`design probe: pass (${TARGETS_48.length} targets >=48px, ` +
  `${PAIRS.length} contrast pairings x ${Object.keys(scopes).length} themes, ` +
  'type >=12px, reduced-motion scroll gate, keyboard cards). ' +
  'Static only — screenshots and device verdict still owed.');

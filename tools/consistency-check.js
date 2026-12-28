#!/usr/bin/env node
/* Consistency + Hick budget checker (original, no dependencies).
 *
 * Why: decision time grows with the number of choices (Hick 1952;
 * Hyman 1953), and a screen that invents new radii, colours and button
 * styles on every view reads as many unrelated apps. This script is a
 * ratchet, not a redesign: it counts what the app already uses and
 * fails when a change adds MORE distinct values or more simultaneous
 * choices than the budget allows. Lower the budget as things improve;
 * never raise it silently to make a red run green.
 *
 * Counts:
 *   radii        distinct border-radius values in CSS (var() tokens
 *                count once by token name, so using a token is free)
 *   colors       distinct raw hex / rgb() / rgba() literals in CSS
 *                (var() tokens are the sanctioned palette, not counted)
 *   buttonStyles distinct class combinations on <button> in the HTML
 *   navChoices   buttons in the bottom navigation (Material 3 and the
 *                Apple HIG both put primary destinations at 3-5)
 *   maxScreenChoices  most interactive elements in one view section
 *   maxMenuGroup most consecutive menu items with no group heading
 *                between them (grouping is the Hick fix: choose a
 *                group of ~4, then an item, not 1 of 12)
 *
 * Usage:
 *   node tools/consistency-check.js [--css app/style.css]
 *     [--html app/index.html] [--budget tools/consistency-budget.json]
 *     [--json]
 * Exit 0 within budget, 1 over budget, 2 on usage/read errors.
 */
'use strict';
const fs = require('fs');
const path = require('path');

function parseArgs(argv) {
  const opts = { css: 'app/style.css', html: 'app/index.html', budget: null, json: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') opts.json = true;
    else if (a === '--css') opts.css = argv[++i];
    else if (a === '--html') opts.html = argv[++i];
    else if (a === '--budget') opts.budget = argv[++i];
    else throw new Error('unknown argument: ' + a);
    if ((a === '--css' || a === '--html' || a === '--budget') && !argv[i]) {
      throw new Error(a + ' needs a path');
    }
  }
  return opts;
}

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function countRadii(css) {
  const values = new Set();
  const re = /border(?:-(?:top|bottom)-(?:left|right))?-radius\s*:\s*([^;}]+)/g;
  let m;
  while ((m = re.exec(css)) !== null) {
    // A shorthand like "18px 18px 0 0" is one shape; count each part so
    // a new corner size cannot hide inside a shorthand.
    const value = m[1].trim().replace(/var\(\s*(--[a-z0-9-]+)[^)]*\)/gi, 'var($1)');
    for (const part of value.split(/\s+/)) {
      if (part) values.add(part.toLowerCase());
    }
  }
  return values;
}

function countColors(css) {
  const values = new Set();
  const re = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g;
  let m;
  while ((m = re.exec(css)) !== null) {
    values.add(m[0].toLowerCase().replace(/\s+/g, ''));
  }
  return values;
}

function buttonStyles(html) {
  const styles = new Set();
  const re = /<button\b[^>]*\bclass="([^"]*)"/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const classes = m[1].trim().split(/\s+/).filter(Boolean).sort().join(' ');
    if (classes) styles.add(classes);
  }
  return styles;
}

function navChoices(html) {
  const nav = html.match(/<nav\b[^>]*class="[^"]*bottomnav[^"]*"[^>]*>([\s\S]*?)<\/nav>/);
  if (!nav) return 0;
  return (nav[1].match(/<button\b/g) || []).length;
}

function screenChoices(html) {
  // One "screen" = one top-level view section. Interactive elements a
  // person must scan/choose among on that screen.
  const screens = {};
  const re = /<section\b[^>]*\bid="(view-[^"]+)"[^>]*>([\s\S]*?)(?=<section\b[^>]*\bid="view-|<\/main>)/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const body = m[2];
    const n = (body.match(/<button\b|<select\b|<input\b|<summary\b|<a\b[^>]*href=/g) || []).length;
    screens[m[1]] = n;
  }
  return screens;
}

function maxMenuGroup(html) {
  // Longest run of menu-item buttons with no grouped-list heading (or
  // view boundary) between them.
  let best = 0;
  let run = 0;
  const re = /class="[^"]*grouped-list-heading[^"]*"|class="[^"]*menu-item[^"]*"|id="view-/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    if (m[0].includes('menu-item')) {
      run += 1;
      if (run > best) best = run;
    } else {
      run = 0;
    }
  }
  return best;
}

function analyse(cssText, htmlText) {
  const css = stripCssComments(cssText);
  const radii = countRadii(css);
  const colors = countColors(css);
  const buttons = buttonStyles(htmlText);
  const screens = screenChoices(htmlText);
  const screenValues = Object.values(screens);
  return {
    counts: {
      radii: radii.size,
      colors: colors.size,
      buttonStyles: buttons.size,
      navChoices: navChoices(htmlText),
      maxScreenChoices: screenValues.length ? Math.max(...screenValues) : 0,
      maxMenuGroup: maxMenuGroup(htmlText),
    },
    detail: {
      radii: [...radii].sort(),
      colors: [...colors].sort(),
      buttonStyles: [...buttons].sort(),
      screens,
    },
  };
}

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (e) {
    console.error('consistency-check: ' + e.message);
    process.exit(2);
  }
  let cssText, htmlText, budget = null;
  try {
    cssText = fs.readFileSync(opts.css, 'utf8');
    htmlText = fs.readFileSync(opts.html, 'utf8');
    if (opts.budget) budget = JSON.parse(fs.readFileSync(opts.budget, 'utf8'));
  } catch (e) {
    console.error('consistency-check: cannot read input: ' + e.message);
    process.exit(2);
  }

  const { counts, detail } = analyse(cssText, htmlText);
  const over = [];
  if (budget) {
    for (const key of Object.keys(counts)) {
      if (typeof budget[key] === 'number' && counts[key] > budget[key]) {
        over.push({ key, count: counts[key], budget: budget[key] });
      }
    }
  }

  if (opts.json) {
    console.log(JSON.stringify({ counts, detail, budget, over }, null, 2));
  } else {
    console.log('Consistency + Hick counts (' + path.basename(opts.css) + ', ' + path.basename(opts.html) + ')');
    for (const key of Object.keys(counts)) {
      const b = budget && typeof budget[key] === 'number' ? ' / budget ' + budget[key] : '';
      const flag = over.some((o) => o.key === key) ? '  OVER' : '';
      console.log('  ' + key.padEnd(18) + counts[key] + b + flag);
    }
    const worst = Object.entries(detail.screens).sort((a, b) => b[1] - a[1]).slice(0, 5);
    if (worst.length) {
      console.log('  busiest screens: ' + worst.map(([k, v]) => k + '=' + v).join(', '));
    }
    if (over.length) {
      console.log('FAIL: over budget: ' + over.map((o) => o.key + ' ' + o.count + '>' + o.budget).join(', '));
    } else if (budget) {
      console.log('OK: within budget.');
    }
  }
  process.exit(over.length ? 1 : 0);
}

if (require.main === module) main();
module.exports = { analyse, countRadii, countColors, maxMenuGroup };

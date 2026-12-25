#!/usr/bin/env node
/* Numbers and prices: number-word accuracy and wiring, no dependencies.
   Usage: node verify-numbers-prices.js [repoRoot] (exit 1 on failure) */
'use strict';
const fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2] || __dirname);
const d = require(path.join(root, 'app', 'numbers-prices.js'));
let fails = 0;
const check = (ok, msg) => { if (!ok) { fails++; console.error('FAIL ' + msg); } };
const eq = (a, b, msg) => check(a === b, msg + ': got ' + JSON.stringify(a) + ' want ' + JSON.stringify(b));
[[0,'cero'],[16,'dieciséis'],[21,'veintiuno'],[22,'veintidós'],[31,'treinta y uno'],
 [99,'noventa y nueve'],[100,'cien'],[101,'ciento uno'],[215,'doscientos quince'],
 [500,'quinientos'],[700,'setecientos'],[899,'ochocientos noventa y nueve'],[999,'novecientos noventa y nueve']]
 .forEach(([n, w]) => eq(d.numberWords(n), w, 'numberWords ' + n));
eq(d.priceWords(1, 0), 'un euro', 'one euro');
eq(d.priceWords(2, 50), 'dos euros con cincuenta', 'cents after con');
check(d.ITEMS.length >= 8, 'at least 8 prices');
d.ITEMS.forEach((item, i) => {
  const ch = d.choicesFor(i);
  check(ch.length === 3 && new Set(ch).size === 3, item.thing + ' three distinct figures');
  check(ch.filter(x => x === d.figure(item)).length === 1, item.thing + ' answer present once');
  check(d.priceWords(item.euros, item.cents).length > 3, item.thing + ' has spoken form');
});
check(new Set(d.ITEMS.map((_, i) => d.choicesFor(i).indexOf(d.figure(d.ITEMS[i])))).size === 3,
  'answer slot rotates, never fixed');
check(fs.readFileSync(path.join(root, 'app/index.html'), 'utf8').includes('numbers-prices.js'), 'wired into index.html');
check(fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8').includes("'numbers-prices.js'"), 'in SW shell');
if (fails) { console.error(fails + ' failures'); process.exit(1); }
console.log('PASS: numbers and prices words, choices, wiring');

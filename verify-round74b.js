#!/usr/bin/env node
// verify-round74b.js — dictation set "At the bank"
const fs = require('fs');
const path = require('path');
const root = process.argv[2] || '.';
const data = fs.readFileSync(path.join(root, 'app/data/dictation-sets.js'), 'utf8');
let pass = 0, fail = 0;
function check(cond, msg) { if (cond) pass++; else { fail++; console.log('FAIL:', msg); } }
check(data.includes('id: "bank-dictation"'), 'id present');
check(data.includes('title: "At the bank"'), 'title present');
check((data.match(/id: "bank-dictation"/g) || []).length === 1, 'unique id');
const sentences = (data.match(/es: ".*banco|es: ".*cuenta|es: ".*cajero|es: ".*comisión/g) || []).length;
check(sentences >= 4, 'several bank sentences');
console.log(`PASS: ${pass}  FAIL: ${fail}`);
process.exit(fail ? 1 : 0);
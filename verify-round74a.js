#!/usr/bin/env node
// verify-round74a.js — street pack "At the bank"
const fs = require('fs');
const path = require('path');
const root = process.argv[2] || '.';
const v6 = fs.readFileSync(path.join(root, 'app/data/v6-content.js'), 'utf8');
let pass = 0, fail = 0;
function check(cond, msg) { if (cond) { pass++; } else { fail++; console.log('FAIL:', msg); } }
check(v6.includes('id: "bank-visit"'), 'bank pack id present');
check(v6.includes('At the bank — Spain, Mexico, Argentina'), 'title present');
check((v6.match(/id: "bank-visit"/g) || []).length === 1, 'unique id');
const items = (v6.match(/es: ".*banco|es: ".*cuenta|es: ".*cajero/g) || []).length;
check(items >= 5, 'several bank-related items');
check(v6.includes('quiz: [') && v6.includes('sacar dinero'), 'quiz present');
console.log(`PASS: ${pass}  FAIL: ${fail}`);
process.exit(fail ? 1 : 0);
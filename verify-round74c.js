#!/usr/bin/env node
// verify-round74c.js — usage-doubts lesson enfrente-de
const fs = require('fs');
const path = require('path');
const root = process.argv[2] || '.';
const data = fs.readFileSync(path.join(root, 'app/data/usage-doubts.js'), 'utf8');
let pass = 0, fail = 0;
function check(cond, msg) { if (cond) pass++; else { fail++; console.log('FAIL:', msg); } }
check(data.includes('id: "enfrente-de"'), 'id present');
check(data.includes('Enfrente de, not enfrente a'), 'title present');
check((data.match(/id: "enfrente-de"/g) || []).length === 1, 'unique id');
check(data.includes('enfrente de la plaza'), 'example present');
check(data.includes('quiz: [') && data.includes('enfrente de'), 'quiz present');
console.log(`PASS: ${pass}  FAIL: ${fail}`);
process.exit(fail ? 1 : 0);
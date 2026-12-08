// Cycle 25: diff conj-before.json vs conj-after.json; only the new tense
// may differ. Usage: node diff-conj.js conj-before.json conj-after.json
const fs = require('fs');
const before = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const after = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
let diffs = 0, impNew = 0, unexpected = 0;
for (const v of Object.keys(before)) {
  for (const t of Object.keys(before[v].drill)) {
    const b = JSON.stringify(before[v].drill[t]), a = JSON.stringify(after[v].drill[t]);
    if (b !== a) {
      diffs++;
      if (t === 'impSubjunctive') impNew++;
      else { unexpected++; console.log('UNEXPECTED DRILL DIFF', v, t, b, '->', a); }
    }
  }
  const bc = before[v].conjugate, ac = after[v].conjugate;
  if (bc === null || ac === null) {
    if (JSON.stringify(bc) !== JSON.stringify(ac)) { unexpected++; console.log('UNEXPECTED CONJ NULL DIFF', v); }
    continue;
  }
  const bk = Object.keys(bc), ak = Object.keys(ac);
  const newKeys = ak.filter(k => !bk.includes(k));
  if (JSON.stringify(newKeys) !== JSON.stringify(['impSubjunctive'])) { unexpected++; console.log('UNEXPECTED CONJ KEYS', v, newKeys); }
  for (const k of bk) {
    if (JSON.stringify(bc[k]) !== JSON.stringify(ac[k])) { unexpected++; console.log('UNEXPECTED CONJ DIFF', v, k); }
  }
}
console.log(`drill tense diffs: ${diffs} (impSubjunctive: ${impNew}), unexpected: ${unexpected}`);
process.exit(unexpected ? 1 : 0);

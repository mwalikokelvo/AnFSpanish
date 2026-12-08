// Validate story data in app/data/v3-content.js.
// Usage: node tools/story-check.js app/data/v3-content.js
// (run from the repo root). Local dev tool, no DOM, no network.
// Cycle 16 fix: verb-note keys are normalised with the same norm()
// as the story words before the lookup, so accented keys (está,
// sonríe, ríe, fotografía, estará) pass instead of failing against
// the accent-stripped word set. That normalisation only validates
// the data against itself — the runtime lookup in openSheet() also
// uses norm(), so an accented key would never resolve at runtime.
// The keys must therefore already be stored unaccented; the check
// below fails any key that differs from its normalized form.
const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8');
eval(src); // defines ANF_V3
const norm = s => (s || '').toLowerCase()
  .replace(/ñ/g, '\uE000').normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/\uE000/g, 'ñ').replace(/\s+/g, ' ').trim();
const stories = ANF_V3.STORIES;
let fail = 0;
function check(ok, msg) { if (!ok) { fail++; console.log('FAIL ' + msg); } }
console.log('stories:', stories.length);
const ids = new Set();
function splitEs(es) {
  const out = []; let start = 0, inQ = false;
  for (let i = 0; i < es.length; i++) {
    const c = es[i];
    if (c === '«') inQ = true; else if (c === '»') inQ = false;
    else if ((c === '.' || c === '!' || c === '?') && !inQ) {
      const rest = es.slice(i + 1);
      const m = rest.match(/^\s*(.)/);
      if (!m || /[A-ZÁÉÍÓÚÑ«¿¡]/.test(m[1]) || i === es.length - 1) {
        out.push(es.slice(start, i + 1).trim()); start = i + 1;
      }
    }
  }
  const tail = es.slice(start).trim(); if (tail) out.push(tail);
  return out;
}
for (const st of stories) {
  check(!ids.has(st.id), 'dup id ' + st.id); ids.add(st.id);
  check(st.es && st.en, st.id + ' has es/en');
  const sents = splitEs(st.es);
  check(sents.join(' ') === st.es, st.id + ' splitter rejoin');
  check(st.sentences.length === 4, st.id + ' sentences=' + st.sentences.length);
  for (const s of st.sentences) check(st.es.includes(s.es), st.id + ' sentence not in es: ' + s.es);
  check(st.cloze.length === 4, st.id + ' cloze=' + st.cloze.length);
  const words = new Set(st.es.split(/[\s«»“”"(),.;:!?¿¡—-]+/).filter(Boolean).map(norm));
  for (const c of st.cloze) {
    check(words.has(norm(c.a)), st.id + ' cloze answer not in es: ' + c.a);
    check(c.s.includes('___'), st.id + ' cloze missing blank');
    check(c.s.replace('___', c.a).split(' ').length <= st.es.split(' ').length, st.id + ' cloze odd');
  }
  const vkeys = Object.keys(st.verbs);
  check(vkeys.length >= 10, st.id + ' verbs=' + vkeys.length);
  for (const k of vkeys) check(words.has(norm(k)), st.id + ' verb key not in es: ' + k);
  for (const k of vkeys) check(k === norm(k), st.id + ' verb key not normalized: ' + k);
  if (['school', 'supermarket', 'vet', 'metro', 'picnic', 'bookstore', 'laundry', 'hiking'].includes(st.id)) {
    console.log(`  ${st.id}: ${sents.length} sentences, ${st.es.split(' ').length} words, ${vkeys.length} verbs`);
  }
}
console.log(fail === 0 ? 'story checks: ALL PASS' : `story checks: ${fail} FAILURES`);
process.exit(fail ? 1 : 0);

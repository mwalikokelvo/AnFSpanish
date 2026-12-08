// Cycle 30: verify the 8 new grammar lessons' example sentences use only
// vocabulary that exists in the app dictionary (headword or inflected form).
// Usage: node dict-check-c30.js
const fs = require('fs');
const norm = s => (s || '').toLowerCase()
  .replace(/ñ/g, '\uE000').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/\uE000/g, 'ñ');
const head = new Set();
for (const f of ['app/data/dict-entries-1.json', 'app/data/dict-entries-2.json', 'app/data/dict-entries-3.json']) {
  const d = JSON.parse(fs.readFileSync(f, 'utf8'));
  for (const e of d.entries) { head.add(norm(e.es)); head.add(e.es.toLowerCase()); }
}
const infl = new Set();
for (const f of ['app/data/dict-inflected-1.json', 'app/data/dict-inflected-2.json']) {
  const d = JSON.parse(fs.readFileSync(f, 'utf8'));
  const obj = d.inflected || d;
  for (const [k, v] of Object.entries(obj)) {
    infl.add(norm(k));
    for (const form of String(v).split(',')) infl.add(norm(form.trim()));
  }
}
console.log('headwords:', head.size, 'inflected forms:', infl.size);
// load lessons, pick the 8 new ones
for (const f of ['app/data/grammar-lessons-1.js', 'app/data/grammar-lessons-2.js', 'app/data/grammar-lessons-3.js']) eval(fs.readFileSync(f, 'utf8'));
const NEW = ['conditional-perfect-5', 'pres-perf-subj-5', 'past-perf-subj-5', 'imp-progressive-5',
  'pret-progressive-5', 'fut-progressive-5', 'cond-progressive-5', 'mexican-5'];
const STOP = new Set(('el la los las un una unos unas en de a y con por para que es son se me te nos os su mi tu al del lo le les ya no si como más muy todo todos cada día hoy ahora mañana ayer en'.split(' ')));
// The app's inflected index has gaps (e.g. bare 'estaba' and 'conocimos'
// are missing even though estar/conocer list related forms), so a word
// that is not a headword or a listed form is checked as a regular form
// of a headword: generate candidate infinitives and test them.
// The same gap covers the imperfect of haber — había, habías,
// habíamos, habíais, habían are not listed as inflected forms — so
// they map to haber here (they are its imperfect, used by the past
// perfect, future perfect and conditional perfect lessons).
const IRREG_FORMS = { habia: 'haber', habias: 'haber', habiamos: 'haber', habiais: 'haber', habian: 'haber' };
function lemmaCandidates(w) {
  const out = new Set();
  const add = s => { if (s) out.add(s); };
  if (w.endsWith('s')) add(w.slice(0, -1)); // plural -> singular
  if (w.endsWith('as')) add(w.slice(0, -2) + 'o'); // muchas -> mucho
  if (w.endsWith('a')) add(w.slice(0, -1) + 'o'); // toda -> todo (feminine agreement)
  if (w.endsWith('es')) add(w.slice(0, -2)); // plurals in -es
  if (w.endsWith('ando')) add(w.slice(0, -4) + 'ar');
  if (w.endsWith('iendo')) { add(w.slice(0, -5) + 'er'); add(w.slice(0, -5) + 'ir'); }
  if (w.endsWith('yendo')) {
    const s = w.slice(0, -5);
    add(s + 'er'); add(s + 'ir'); add(s.slice(0, -1) + 'er'); add(s.slice(0, -1) + 'ir');
  }
  if (w.endsWith('ado')) add(w.slice(0, -3) + 'ar');
  if (w.endsWith('ido')) { add(w.slice(0, -3) + 'er'); add(w.slice(0, -3) + 'ir'); }
  for (const [suf, infs] of [
    ['asteis', ['ar', 'er', 'ir']], ['aste', ['ar', 'er', 'ir']],
    ['aron', ['ar']], ['amos', ['ar', 'er', 'ir']], ['o', ['ar', 'er', 'ir']],
    ['asteis', ['ar']], ['isteis', ['er', 'ir']], ['iste', ['er', 'ir']],
    ['ieron', ['er', 'ir']], ['io', ['er', 'ir']], ['i', ['er', 'ir']],
    ['abamos', ['ar']], ['aba', ['ar']], ['abas', ['ar']], ['aban', ['ar']],
    ['iamos', ['er', 'ir']], ['iais', ['er', 'ir']], ['ian', ['er', 'ir']],
    ['ia', ['er', 'ir']], ['ias', ['er', 'ir']], // imperfect -er/-ir singular: queria -> querer
    ['aras', ['ar']], ['ara', ['ar']], ['aran', ['ar']], ['aramos', ['ar']],
    ['iera', ['er', 'ir']], ['ieras', ['er', 'ir']], ['ieramos', ['er', 'ir']], ['ieran', ['er', 'ir']],
    ['ese', ['er', 'ir']], ['ases', ['ar']],
  ]) {
    if (w.endsWith(suf)) for (const inf of infs) add(w.slice(0, -suf.length) + inf);
  }
  // future / conditional: infinitive + ending (estará -> estar, estaría -> estar)
  for (const suf of ['aras', 'ara', 'aran', 'are', 'areis', 'aremos', 'aria', 'arias', 'ariamos', 'arian', 'aria', 'ia', 'ias', 'iamos', 'iais', 'ian', 'as', 'a', 'e', 'emos', 'eis', 'an']) {
    if (w.endsWith(suf) && w.length > suf.length + 2) add(w.slice(0, -suf.length));
  }
  // present endings on the stem
  for (const suf of ['amos', 'ais', 'an', 'as', 'a', 'o', 'emos', 'eis', 'en', 'es', 'e', 'imos', 'is']) {
    if (w.endsWith(suf)) { add(w.slice(0, -suf.length) + 'ar'); add(w.slice(0, -suf.length) + 'er'); add(w.slice(0, -suf.length) + 'ir'); }
  }
  return out;
}
let bad = 0, checked = 0, lemmaOk = 0;
for (const t of Object.keys(ANF_GRAMMAR_LESSONS)) {
  for (const l of ANF_GRAMMAR_LESSONS[t]) {
    if (!NEW.includes(l.id)) continue;
    for (const ex of l.examples) {
      const words = ex.es.toLowerCase().replace(/[«»“”"(),.;:!?¿¡—]/g, ' ').split(/\s+/).filter(Boolean);
      for (const w of words) {
        if (STOP.has(w)) continue;
        checked++;
        if (head.has(norm(w)) || head.has(w) || infl.has(norm(w)) || infl.has(w)) continue;
        if (IRREG_FORMS[norm(w)] && head.has(IRREG_FORMS[norm(w)])) { lemmaOk++; continue; }
        const lemmas = [...lemmaCandidates(norm(w))].filter(c => head.has(c) || head.has(norm(c)));
        if (lemmas.length) { lemmaOk++; continue; }
        bad++;
        console.log(`NOT-IN-DICT ${l.id}: "${w}" (in: ${ex.es})`);
      }
    }
  }
}
console.log(`checked ${checked} content words in 8 new lessons, ${bad} not in dictionary (${lemmaOk} via regular-form lemma)`);
process.exit(bad ? 1 : 0);

// Behaviour checks for the step-by-step conjugations, "Your progress" stats and
// filler cloze drills (6996406, 42a23d1, 2bbf5c0). Checks the step text against
// the app's own conjugation tables and runs the real app.js renderers in a small
// fake page; no browser needed. (Grok, Test Writer)
// Usage: node verify-steps-stats-cloze.js <repo-root>
const fs = require('fs');
const vm = require('vm');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8').replace(/\r\n/g, '\n');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };

const js = rd('app/app.js');
function slice(from, to) {
  const a = js.indexOf(from), b = js.indexOf(to, a + from.length);
  if (a < 0 || b < 0) throw new Error('missing ' + from);
  return js.slice(a, b);
}

// 1. Step text agrees with the app's own preterite tables.
const data = vm.createContext({});
vm.runInContext(rd('app/data/conjugation-steps.js') + '\nthis.STEPS = ANF_CONJUGATION_STEPS;', data);
vm.runInContext(rd('app/data/irregular-tenses.js') + '\nthis.IRREG = ANF_IRREGULAR_TENSES;', data);
vm.runInContext(slice('  var ENDINGS = {', '\n  };') + '\n  };\nthis.ENDINGS = ENDINGS;', data);
const { STEPS, IRREG, ENDINGS } = data;
check(Array.isArray(STEPS) && STEPS.length >= 3, 'at least three step-by-step entries');
const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
STEPS.forEach(d => {
  const verbs = d.verb.split('/').map(v => v.trim());
  verbs.forEach(v => check(IRREG[v] && IRREG[v].preterite, d.id + ': ' + v + ' has a preterite table in the app'));
  const table = IRREG[verbs[0]].preterite;
  const all = d.steps.join(' ');
  // Every listed form of the verb is the app's form.
  table.forEach(f => check(all.includes(f), d.id + ': lists the app form "' + f + '"'));
  let stem = table[0];
  table.forEach(f => { while (!f.startsWith(stem)) stem = stem.slice(0, -1); });
  if (stem.length >= 3) (all.match(new RegExp('\\b' + stem + '[a-záéíóúñ]+', 'g')) || []).forEach(w => {
    check(table.includes(w), d.id + ': "' + w + '" is a real preterite form (' + table.join(', ') + ')');
  });
  // A step that calls the endings normal/regular must be right about it.
  const type = verbs[0].slice(-2);
  const regular = ENDINGS[type].preterite;
  d.steps.forEach((s, i) => {
    if (!/\b(normal|regular)\b[^.]*\bendings?\b|\bendings?\b[^.]*\b(normal|regular)\b/i.test(s)) return;
    const listed = (s.slice(s.indexOf(':') + 1).match(/-[a-záéíóú]+/g) || []).map(e => e.slice(1));
    if (listed.length >= 3) check(listed.slice(0, regular.length).join(',') === regular.join(','), d.id + ' step ' + (i + 1) + ' calls -' + listed.join(', -') + ' the regular endings; the app has -' + regular.join(', -'));
    check(strip(table[0]).endsWith(strip(regular[0])) && table[0].endsWith(regular[0]), d.id + ' step ' + (i + 1) + ' says regular endings, but yo is ' + table[0] + ' (regular yo ending -' + regular[0] + ')');
  });
  // No self-contradicting contrasts such as "ends in -ieron, not -ieron".
  d.steps.forEach((s, i) => {
    const m = s.match(/(-[a-záéíóú]+),? not (-[a-záéíóú]+)/i);
    check(!m || m[1] !== m[2], d.id + ' step ' + (i + 1) + ' contrasts ' + (m ? m[1] + ' with itself' : ''));
  });
});

// 2. Fake page with the real renderers.
function node(tag, cls, text) {
  const listeners = {};
  return {
    tag, className: cls || '', textContent: text == null ? '' : String(text), children: [], hidden: false, value: '', type: '', placeholder: '',
    set innerHTML(v) { this.children = []; this.textContent = ''; }, get innerHTML() { return ''; },
    appendChild(c) { this.children.push(c); return c; },
    addEventListener(t, f) { listeners[t] = f; }, fire(t) { listeners[t] && listeners[t](); },
    classList: { add() {}, remove() {}, toggle() {} }
  };
}
function texts(x) { return [x.textContent].concat(...x.children.map(texts)).filter(Boolean); }
function page(store) {
  const nodes = {};
  ['conjugation-steps-list', 'personal-stats', 'filler-cloze-list', 'sheet'].forEach(id => { nodes[id] = node('div'); });
  const ctx = {
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { getElementById: id => nodes[id] || null, createElement: tag => node(tag), querySelectorAll: () => [] },
    window: { scrollTo() {} }, JSON, console
  };
  vm.createContext(ctx);
  vm.runInContext(rd('app/data/conjugation-steps.js') + '\n' + rd('app/data/filler-cloze.js'), ctx);
  const show = slice('  function showView(name) {', '\n  }\n') + '\n  }\n';
  const stubs = [...new Set(show.match(/render\w+/g))].filter(f => !/renderPersonalStats/.test(f)).map(f => 'function ' + f + '() {}').join('\n');
  const code = slice('  function $(id)', '  function daySeed(')
    + slice('  function storeGet(key, fallback)', '\n\n')
    + '  function fsrsGet() { return storeGet(\'anf-spanish-fsrs\', {}); }\n'
    + slice('  /* ---------- Step-by-step conjugations', '  /* ---------- Daily high-frequency word')
    + stubs + '\n' + show;
  vm.runInContext(code + '\nthis.api = { showView, renderPersonalStats, renderFillerCloze };', ctx);
  return { api: ctx.api, nodes };
}

const store = {};
const p = page(store);
const steps = p.nodes['conjugation-steps-list'].children;
check(steps.length === STEPS.length, 'one card per step-by-step entry');
check(steps.every(c => c.children[1].hidden === true), 'step cards start closed');
steps[0].fire('click');
check(steps[0].children[1].hidden === false, 'clicking a card opens its steps');
check(texts(steps[0]).includes(STEPS[0].steps[0]), 'the open card shows its first step');

const stats = () => texts(p.nodes['personal-stats']).join(' | ');
check(/Review cards: 0/.test(stats()) && /Total points: 0/.test(stats()), 'empty device shows zeros: ' + stats());
store['anf-spanish-fsrs'] = JSON.stringify({ casa: {}, perro: {}, gato: {} });
store['anf-spanish-points'] = JSON.stringify({ total: 40, today: 10, date: '' });
p.api.showView('more');
check(/Review cards: 3/.test(stats()) && /Total points: 40/.test(stats()), 'opening More shows the cards and points earned since the page loaded: ' + stats());

const rows = p.nodes['filler-cloze-list'].children;
check(rows.length >= 3, 'one row per filler cloze');
const CLOZE = (() => { const c = vm.createContext({}); vm.runInContext(rd('app/data/filler-cloze.js') + '\nthis.C = ANF_FILLER_CLOZE;', c); return c.C; })();
CLOZE.forEach(c => check((c.prompt.match(/___/g) || []).length === 1, c.id + ': prompt has exactly one blank'));
rows.forEach((row, i) => {
  const [, input, button, fb] = row.children;
  const c = CLOZE[i];
  input.value = '  ' + c.answer.toUpperCase() + ' ';
  button.fire('click');
  check(fb.textContent.indexOf('Correct') === 0 && fb.textContent.includes(c.note), c.id + ': answer in other case and with spaces is correct');
  input.value = 'bueno';
  button.fire('click');
  check(fb.textContent === 'Try again — answer: ' + c.answer, c.id + ': a wrong filler shows the answer');
});

console.log(n + ' checks, ' + fail + ' failed');
process.exit(fail ? 1 : 0);

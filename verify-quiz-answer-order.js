// Behaviour checks for content round 51 (7bc230f: neighbours street pack, vet-visit
// dictation, demás / de más lesson) and for how the street-pack and usage-doubt
// quizzes show their options. Every street pack from 15 on and the usage lessons
// from 5 on store the right answer first (a: 0), so the quiz must not show the
// options in stored order. Runs the real app.js renderers in a small fake page
// with a seeded Math.random; no browser needed. (Grok, Test Writer)
// Usage: node verify-quiz-answer-order.js <repo-root>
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

// 1. Round 51 content: nothing copied from another set, pack or lesson.
const data = vm.createContext({});
vm.runInContext(rd('app/data/v6-content.js') + '\n' + rd('app/data/dictation-sets.js') + '\n' + rd('app/data/usage-doubts.js')
  + '\nthis.V6 = ANF_V6; this.DICT = ANF_DICTATION; this.USAGE = ANF_USAGE_DOUBTS;', data);
const { V6, DICT, USAGE } = data;
const key = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zñ0-9 ]/g, '').replace(/\s+/g, ' ').trim();
const dictSeen = {};
DICT.forEach(set => set.sentences.forEach(s => { (dictSeen[key(s.es)] = dictSeen[key(s.es)] || []).push(set.id); }));
Object.keys(dictSeen).forEach(k => check(dictSeen[k].length === 1, 'dictation sentence "' + k + '" appears in ' + dictSeen[k].join(', ')));
const vet = DICT.filter(s => s.id === 'vet-visit')[0];
check(vet && new Set(vet.sentences.map(s => key(s.en))).size === vet.sentences.length, 'vet-visit: no two sentences share an English line');
const pack = V6.STREET.filter(p => p.id === 'neighbours')[0];
const others = new Set();
V6.STREET.filter(p => p.id !== 'neighbours').forEach(p => p.items.forEach(x => x.es.split(' / ').forEach(e => others.add(key(e)))));
pack.items.forEach((x, i) => x.es.split(' / ').forEach(e => check(!others.has(key(e)), 'neighbours item ' + i + ' "' + e + '" is already in another pack')));
check(V6.STREET.filter(p => key(p.title) === key(pack.title)).length === 1, 'neighbours pack title is unique');
pack.quiz.forEach((q, i) => check(new Set(q.o).size === q.o.length, 'neighbours quiz ' + i + ': options are distinct'));
const demas = USAGE.filter(d => d.id === 'demas')[0];
demas.quiz.forEach((q, i) => check(new Set(q.o).size === q.o.length, 'demas quiz ' + i + ': options are distinct'));
// Every example in the lesson uses the form it teaches, with the accent.
demas.examples.forEach(ex => check(/\bdemás\b|\bde más\b/.test(ex.es) && !/\bdemas\b|\bde mas\b/.test(ex.es), 'demas example "' + ex.es + '" uses demás / de más with the accent'));

// 2. Fake page with the real street-pack and usage-doubt renderers.
function node(tag, cls, text) {
  const listeners = {};
  const self = {
    tag, className: cls || '', textContent: text == null ? '' : String(text), children: [], hidden: false, disabled: false, type: '',
    set innerHTML(v) { this.children = []; this.textContent = ''; }, get innerHTML() { return ''; },
    appendChild(c) { this.children.push(c); return c; },
    addEventListener(t, f) { listeners[t] = f; }, fire(t) { listeners[t] && listeners[t]({ stopPropagation() {} }); },
    querySelector(sel) { return all(self).filter(x => sel === '.' + x.className)[0] || null; },
    querySelectorAll(sel) { return all(self).filter(x => x.tag === sel); },
    focus() {},
    classList: { add(c) { self.marks.push(c); }, remove() {}, toggle() {} }, marks: []
  };
  return self;
}
function all(x) { return [x].concat(...x.children.map(all)); }
function seeded(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function page(seed) {
  const nodes = {};
  ['street-list', 'street-detail', 'usage-doubts-list'].forEach(id => { nodes[id] = node('div'); });
  const M = Object.create(Math); M.random = seeded(seed);
  const ctx = { document: { getElementById: id => nodes[id] || null, createElement: tag => node(tag) }, Math: M, console };
  vm.createContext(ctx);
  vm.runInContext(rd('app/data/v6-content.js') + '\n' + rd('app/data/usage-doubts.js'), ctx);
  const code = slice('  function $(id)', '  function daySeed(')
    + '  function scriptListenBtn() { return el("button", "btn", "Listen"); }\n'
    + slice('  /* ----- v6.8: street-Spanish packs ----- */', '  /* ----- v6.9:')
    + slice('  var USAGE = (typeof ANF_USAGE_DOUBTS', '  renderUsageDoubts();');
  vm.runInContext(code + '\nthis.api = { renderStreet, renderUsageDoubts };', ctx);
  return { api: ctx.api, nodes, V6: ctx.ANF_V6, USAGE: ctx.ANF_USAGE_DOUBTS };
}
const find = (root, pred) => all(root).filter(pred);

// Street packs: open every pack, take its quiz answering right every time.
let firstRight = 0, total = 0;
[1, 2].forEach(seed => {
  const p = page(seed);
  p.api.renderStreet();
  p.V6.STREET.forEach((pk, pi) => {
    p.api.renderStreet();
    const open = find(p.nodes['street-list'], x => x.textContent === 'Open the pack')[pi];
    open.fire('click');
    find(p.nodes['street-detail'], x => x.textContent === 'Quiz me on this pack')[0].fire('click');
    pk.quiz.forEach((q, qi) => {
      const box = p.nodes['street-detail'];
      const grid = find(box, x => x.className === 'quiz-opts')[0];
      const shown = grid.children.map(b => b.textContent);
      check(shown.slice().sort().join('|') === q.o.slice().sort().join('|'), pk.id + ' quiz ' + qi + ': shows each option once');
      const right = shown.indexOf(q.o[q.a]);
      total++; if (right === 0) firstRight++;
      grid.children[right].fire('click');
      check(find(box, x => x.textContent.indexOf('Yes. ') === 0).length === 1, pk.id + ' quiz ' + qi + ': the right option is marked right');
      find(box, x => x.textContent === 'Next' || x.textContent === 'See score')[0].fire('click');
    });
    check(find(p.nodes['street-detail'], x => x.textContent === 'Pack quiz complete — ' + pk.quiz.length + ' of ' + pk.quiz.length + ' right').length === 1, pk.id + ': all right gives a full score');
    find(p.nodes['street-detail'], x => x.textContent === '← All packs')[0].fire('click');
  });
});
check(firstRight / total < 0.5, 'street quizzes: the right answer is the first button in ' + firstRight + ' of ' + total + ' questions');

// Usage-doubt lessons: open each quiz; a wrong pick is marked wrong, the right one right.
let uFirst = 0, uTotal = 0;
[3, 4].forEach(seed => {
  const p = page(seed);
  p.api.renderUsageDoubts();
  p.nodes['usage-doubts-list'].children.forEach((card, di) => {
    const d = p.USAGE[di];
    find(card, x => x.textContent === 'Quiz')[0].fire('click');
    const qs = find(card, x => x.className === 'quiz-q');
    check(qs.length === d.quiz.length, d.id + ': one block per question');
    qs.forEach((qEl, qi) => {
      const q = d.quiz[qi];
      const btns = qEl.children.filter(x => x.tag === 'button');
      const shown = btns.map(b => b.textContent);
      check(shown.slice().sort().join('|') === q.o.slice().sort().join('|'), d.id + ' quiz ' + qi + ': shows each option once');
      const right = shown.indexOf(q.o[q.a]);
      uTotal++; if (right === 0) uFirst++;
      btns[right].fire('click');
      check(btns[right].marks.includes('correct'), d.id + ' quiz ' + qi + ': the right option is marked correct');
      const wrong = btns.filter((b, i) => i !== right)[0];
      wrong.fire('click');
      check(wrong.marks.includes('wrong'), d.id + ' quiz ' + qi + ': a wrong option is marked wrong');
    });
  });
});
check(uFirst / uTotal < 0.5, 'usage quizzes: the right answer is the first button in ' + uFirst + ' of ' + uTotal + ' questions');

console.log(n + ' checks, ' + fail + ' failed');
process.exit(fail ? 1 : 0);

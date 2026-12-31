#!/usr/bin/env node
/* Pattern drills: content accuracy and wiring, no dependencies.
 * Usage: node verify-pattern-drills.js [repoRoot]  (exit 1 on failure)
 * Checks the Spanish claims the UI makes, not just that data exists:
 * fused commands carry the accent the rule promises, every verb form
 * appears in its own sentence, ser/ir really share fui, every glossary
 * word is in the story exactly as listed, recall choices contain the
 * answer once, and the module is wired into index.html + the SW shell. */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || __dirname);
const d = require(path.join(root, 'app', 'pattern-drills.js'));
let fails = 0;
function check(ok, msg) { if (!ok) { fails++; console.error('FAIL ' + msg); } }
const lower = s => s.toLowerCase();

// Que/qué: original examples cover all four functions; punctuation is not the rule.
const queExpected = [
  ['interrogative','qué'], ['interrogative','qué'],
  ['comparative','que'], ['comparative','que'],
  ['conjunction','que'], ['conjunction','que'],
  ['exclamative','qué'], ['exclamative','qué']
];
check(d.QUE_CONTRAST.length === queExpected.length, 'eight que/qué contexts');
check(new Set(d.QUE_CONTRAST.map(q => q.prompt)).size === queExpected.length, 'unique que/qué prompts');
d.QUE_CONTRAST.forEach((q, i) => {
  const [kind, answer] = queExpected[i];
  check(q.kind === kind && q.answer === answer, 'que/qué function and accent ' + i);
  check(q.prompt.split('___').length === 2 && q.why.length > 0, 'one blank and explanation ' + i);
  const correct = d.queAnswer(i, answer), wrong = d.queAnswer(i, answer === 'qué' ? 'que' : 'qué');
  check(correct.matches && !wrong.matches && wrong.correct === answer && correct.kind === kind, 'both choices return honest feedback ' + i);
});
check(!/[¿?]/.test(d.QUE_CONTRAST[1].prompt) && d.QUE_CONTRAST[1].answer === 'qué', 'indirect question needs accent without punctuation');
check(/[¿?]/.test(d.QUE_CONTRAST[4].prompt) && d.QUE_CONTRAST[4].answer === 'que', 'conjunction has no accent inside a yes/no question');
check(/flores/.test(d.QUE_CONTRAST[6].prompt) && d.QUE_CONTRAST[6].answer === 'qué', 'noun exclamation');
check(d.queAnswer(-1,'que') === null && d.queAnswer(0,'other') === null, 'invalid choices rejected');
check(d.QUE_RULE.includes('without question marks'), 'punctuation alone is not the accent rule');

check(d.COMMANDS.length >= 12, 'at least 12 commands');
const byFused = {};
d.COMMANDS.forEach((c, i) => {
  byFused[c.fused] = c;
  check(lower(c.scene).includes(lower(c.fused)), c.fused + ' appears in its scene');
  check(/^No /.test(c.neg), c.fused + ' negative starts with No');
  check(!lower(c.neg).includes(lower(c.fused)), c.fused + ' negative is not the fused form');
  check(c.en && c.sceneEn && c.base && c.clitic, c.fused + ' complete');
  const ch = d.choicesFor(i);
  check(ch.length === 3 && new Set(ch).size === 3, c.fused + ' three distinct choices');
  check(ch.filter(x => x === c.fused).length === 1, c.fused + ' answer present once');
});
/* The accent rule, pinned: short dime/dame take none, dimelo does,
   and every longer fused form carries a written accent. */
check(byFused['dime'] && byFused['dame'] && byFused['dímelo'], 'dime/dame/dímelo present');
d.COMMANDS.forEach(c => {
  if (c.fused === 'dime' || c.fused === 'dame') return;
  check(/[áéíóú]/.test(c.fused), c.fused + ' carries the stress accent');
});
check(new Set(d.COMMANDS.map((c, i) => d.choicesFor(i).indexOf(c.fused))).size === 3,
  'recall answer slot rotates, never fixed');

check(d.BUILDERS.length >= 6, 'at least 6 sentence builders');
d.BUILDERS.forEach(b => {
  check(b.chunks.length >= 3, b.id + ' at least 3 chunks');
  b.chunks.forEach(c => check(c[0] && c[1].length > 30, b.id + ' chunk explains why: ' + c[0]));
  /* Exact reconstruction, as the UI joins chunks (single spaces, no
     normalising): case, accents, commas and connectors all count, so a
     dropped ', y' fails. Chunks carry no terminal period; full does. */
  const built = b.chunks.map(c => c[0]).join(' ');
  check(built + '.' === b.full,
    b.id + ' chunks reconstruct the stated sentence exactly: built "' +
    built + '." vs full "' + b.full + '"');
  check(b.pair && b.pair !== b.full && b.pairEn, b.id + ' has a distinct minimal pair');
});


/* Existential haber in the same frame: original four time cues, no
   plural agreement in the standard model and no new lesson engine. */
{
  const rows = ['hay-habia', 'habra-habria'].map(id => d.BUILDERS.find(b => b.id === id));
  const expected = [
    ['A2', 'Hoy hay cuatro mesas libres en el patio.', 'Ayer a esta hora había cuatro mesas libres en el patio.'],
    ['B2', 'Mañana habrá cuatro mesas libres en el patio.', 'Habría cuatro mesas libres en el patio si no lloviera.']
  ];
  rows.forEach((b, i) => {
    check(!!b, 'existential haber builder ' + i + ' exists');
    if (!b) return;
    check(b.level === expected[i][0], b.id + ' level');
    check(b.full === expected[i][1] && b.pair === expected[i][2], b.id + ' exact singular time models');
    check(b.chunks.map(c => c[0]).join(' ') + '.' === b.full, b.id + ' exact chunk reconstruction');
    check(/singular/.test(b.pairEn), b.id + ' explains invariant singular');
  });
}

/* Test each English-intent/agreement trap with a separate expectation;
   the shuffler must carry every prompt exactly once, preserving its answer. */
const quantityCases = [
  ['examen', 'mucho', ['mucha', 'demasiado', 'muy']],
  ['niebla', 'mucha', ['mucho', 'muchas', 'muy']],
  ['abrigos', 'muchos', ['mucho', 'muchas', 'demasiados']],
  ['frío', 'muy', ['mucho', 'tan', 'demasiado']],
  ['despacio', 'muy', ['mucho', 'tan', 'demasiado']],
  ['pimienta', 'demasiada', ['demasiado', 'demasiadas', 'mucha']],
  ['copias', 'demasiadas', ['demasiado', 'demasiada', 'muchas']],
  ['ensayamos', 'demasiado', ['demasiada', 'mucho', 'tanto']],
  ['bajo que', 'tan', ['tanto', 'muy', 'demasiado']],
  ['preguntas', 'tantas', ['tanto', 'tanta', 'muchas']],
  ['ruido', 'tanto', ['tan', 'tanta', 'mucho']]
];
check(d.QUANTIFIERS.length === quantityCases.length, 'every quantity prompt has an independent test case');
quantityCases.forEach(([cue, right, wrong]) => {
  const items = d.QUANTIFIERS.filter(item => item[0].includes(cue));
  check(items.length === 1, cue + ' has one independent fixture');
  if (items.length !== 1) return;
  const item = items[0];
  check(item[0].split('___').length === 2 && item[1] && item[3], cue + ' has a blank, cue and explanation');
  check(d.quantifierMatches(item, ' ' + right.toUpperCase() + ' '), cue + ' accepts intended word, trimmed and case-insensitive');
  wrong.concat(['', ' ']).forEach(value => check(!d.quantifierMatches(item, value), cue + ' rejects ' + JSON.stringify(value)));
});
const firstQuantityRound = d.quantifierRound(() => 0);
const secondQuantityRound = d.quantifierRound(() => 0.99);
const originalQuantityOrder = d.QUANTIFIERS.map(item => item[0]);
for (const round of [firstQuantityRound, secondQuantityRound]) {
  check(new Set(round).size === quantityCases.length && round.every(item => d.QUANTIFIERS.includes(item)),
    'shuffled quantity round includes each intact fixture once');
}
check(firstQuantityRound[0] !== secondQuantityRound[0], 'quantity order responds to shuffle');
check(JSON.stringify(d.QUANTIFIERS.map(item => item[0])) === JSON.stringify(originalQuantityOrder),
  'shuffle leaves base quantity order intact');

const TENSES = ['present', 'preterite', 'imperfect', 'near future', 'future', 'conditional', 'present perfect'];
check(d.VERBS.length === 5, 'five verbs');
d.VERBS.forEach(v => {
  check(JSON.stringify(v.forms.map(f => f.tense)) === JSON.stringify(TENSES),
    v.verb + ' seven times in order');
  v.forms.forEach(f => check(lower(f.es).includes(lower(f.form)),
    v.verb + ' ' + f.tense + ' form "' + f.form + '" in its sentence'));
  check(v.note.length > 40, v.verb + ' names its trap');
});
const form = (verb, tense) => d.VERBS.find(v => v.verb === verb).forms.find(f => f.tense === tense).form;
check(form('ser', 'preterite') === 'fui' && form('ir', 'preterite') === 'fui', 'ser/ir share fui');
check(form('tener', 'future') === 'tendré' && form('hacer', 'present perfect') === 'he hecho' &&
      form('poder', 'preterite') === 'pude' && form('ir', 'imperfect') === 'iba',
  'irregular stems pinned (tendré, hecho, pude, iba)');

/* Verb timeline: exact yo forms on the colour line, in stop order.
   Pasado is preterite only; era/iba (imperfect) must not appear. */
check(JSON.stringify(d.TIMELINE_STOPS.map(s => s.label)) ===
  JSON.stringify(['PASADO', 'PRESENTE', 'CONDICIONAL', 'FUTURO']),
  'timeline stops in order');
check(new Set(d.TIMELINE_STOPS.map(s => s.color)).size === 4, 'four distinct stop colours');
const TIMELINE = {
  ser: ['fui', 'soy', 'sería', 'seré'],
  tener: ['tuve', 'tengo', 'tendría', 'tendré'],
  hacer: ['hice', 'hago', 'haría', 'haré'],
  poder: ['pude', 'puedo', 'podría', 'podré'],
  ir: ['fui', 'voy', 'iría', 'iré']
};
d.VERBS.forEach((v, vi) => {
  const stops = d.timelineFor(v);
  check(JSON.stringify(stops.map(s => s.form)) === JSON.stringify(TIMELINE[v.verb]),
    v.verb + ' timeline forms exact: ' + stops.map(s => s.form).join(', '));
  stops.forEach((s, si) => {
    check(lower(s.es).includes(lower(s.form)), v.verb + ' ' + s.label + ' form in its sentence');
    const ch = d.timelineChoices(vi, si);
    check(ch.length === 3 && new Set(ch).size === 3,
      v.verb + ' ' + s.label + ' three distinct predict choices (fui collision deduped)');
    check(ch.filter(x => x === s.form).length === 1,
      v.verb + ' ' + s.label + ' predict answer present once');
  });
  check(d.chantText(v) === TIMELINE[v.verb].join(', ') + '.', v.verb + ' chant text exact');
});
check(d.timelineFor(d.VERBS.find(v => v.verb === 'ser'))[0].form ===
      d.timelineFor(d.VERBS.find(v => v.verb === 'ir'))[0].form,
  'timeline teaches the ser/ir fui collision, same first stop');

const text = lower(d.STORY.sentences.map(s => s.es).join(' '));
check(d.STORY.sentences.length >= 8 && d.STORY.sentences.every(s => s.es && s.en), 'finishable story with English');
check(d.STORY.glossary.length >= 14, 'complete-looking glossary');
d.STORY.glossary.forEach(w =>
  check(text.includes(lower(w[0])), 'glossary word in story exactly: ' + w[0]));
check(d.RATES.slow < d.RATES.normal && d.RATES.slow >= 0.5, 'slow is slower but still speech');

/* Production: check both slots and preserve Spanish accents. -se is valid;
 * the exercise illustrates -ra without treating -se as an error. */
const expectedHypotheticals = [
  ['yo','tuviera','tuviese','viajaría'],
  ['tú','comieras','comieses','tendrías'],
  ['ella','fuera','fuese','compraría'],
  ['nosotros','habláramos','hablásemos','evitaríamos'],
  ['vosotros (Spain)','quisierais','quisieseis','apagaríais'],
  ['ellos','dijeran','dijesen','encontrarían'],
];
const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
check(same(d.HYPOTHETICALS.map(r=>[r.person,r.condition,r.alternate,r.result]), expectedHypotheticals),
      'six persons: regular -er, accented nosotros and irregular preterite stems');
d.HYPOTHETICALS.forEach((row, i)=>{
  const [,condition,alternate,result] = expectedHypotheticals[i];
  check(same(d.checkHypothetical(row,' '+condition.toUpperCase().normalize('NFD')+' ',result),
      {condition:true,result:true,alternate:false}), row.person+' accepts written forms with canonical accents');
  check(same(d.checkHypothetical(row,alternate,result), {condition:true,result:true,alternate:true}),
      row.person+' recognizes valid -se without calling it wrong');
  check(!d.checkHypothetical(row,condition,'').result, row.person+' requires the result');
});
const firstHypo = d.HYPOTHETICALS[0];
check(!d.checkHypothetical(firstHypo,'tuve','viajaría').condition, 'rejects preterite in the imagined if clause');
check(!d.checkHypothetical(firstHypo,'tuvieras','viajaría').condition, 'rejects subjunctive in the wrong person');
check(!d.checkHypothetical(firstHypo,'tuviera','viajaria').result, 'result accent is not swallowed');
check(!d.checkHypothetical(d.HYPOTHETICALS[3],'hablaramos','evitaríamos').condition, 'nosotros accent counts');
check(same(d.checkHypothetical(firstHypo,undefined,undefined), {condition:false,result:false,alternate:false}),
      'empty submission gets no credit');

const index = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'app', 'sw.js'), 'utf8');
check(index.includes('<script src="pattern-drills.js"></script>'), 'index loads pattern-drills.js');
check(sw.includes("'pattern-drills.js'"), 'service worker precaches pattern-drills.js');
/* Shell changed (Argentina voice button + app.js/pattern-drills.js),
   so the cache name must move past v89 or an installed PWA keeps
   serving the cached shell without the Argentina button. */
{
  const m = sw.match(/var CACHE = 'anf-spanish-v(\d+)';/);
  check(!!m && Number(m[1]) >= 93,
    'service worker CACHE bumped to anf-spanish-v93 or later (found ' +
    (m ? 'v' + m[1] : 'none') + '), not the pre-timeline v92');
}
/* Leave, ask, describe: salir/dejar, intonation questions, cosa rescue */
check(Array.isArray(d.LEAVE_ASK) && d.LEAVE_ASK.length===12,'leave-ask 12 items');
check(d.LEAVE_ASK.filter(x=>x.kind==='leave').length===6 && d.LEAVE_ASK.filter(x=>x.kind==='ask').length===3 && d.LEAVE_ASK.filter(x=>x.kind==='describe').length===3,'leave 6 ask 3 describe 3');
d.LEAVE_ASK.forEach(x=>{check(x.prompt&&x.answer&&x.wrong&&x.answer!==x.wrong&&x.why,'leave-ask item complete: '+x.prompt);});
check(d.LEAVE_ASK.some(x=>x.answer==='Déjame pensar un momento.'),'dejame fused accent pinned');
check(d.LEAVE_ASK.filter(x=>x.kind==='ask').every(x=>x.answer.startsWith('¿')&&x.answer.endsWith('?')),'ask items open with inverted mark');
check(!d.LEAVE_ASK.some(x=>/salgo las|salió su bolsa/i.test(x.answer)),'no salir-with-object answer');
check(fs.readFileSync(path.join(root,'app','pattern-drills.js'),'utf8').includes("'leaveask', 'Leave, ask, describe'")&&fs.readFileSync(path.join(root,'app','pattern-drills.js'),'utf8').includes('renderLeaveAsk'),'leave-ask tab wired');
const src = fs.readFileSync(path.join(root, 'app', 'pattern-drills.js'), 'utf8');
const queRender = src.slice(src.indexOf('function renderQueContrast()'), src.indexOf('function render(mode)'));
check(queRender.includes("var reset = btn('Reset answers', function()") &&
  queRender.includes("if (activeMode === 'quecontrast' && host.classList.contains('active') && !document.hidden && reset.isConnected && body.contains(reset)) renderQueContrast();"),
  'que/qué reset is limited to the current visible connected drill');

check(!/https?:\/\//.test(src), 'no network calls or bundled URLs');
check(src.includes("getElementById('view-grammar')"), 'mounts in Grammar, self-contained');
check(/Array\.isArray\(v\)/.test(src), 'savedWords guards non-array storage');
check(src.includes("'timeline', 'Verb timeline'") && src.includes('renderTimeline'),
  'verb timeline tab wired');
check(src.includes('Yo only') && src.includes('imperfect') && src.includes('era, iba'),
  'timeline names its limits inside: yo only, preterite only, imperfect named');
check(src.includes('ser and ir share fui'), 'timeline teaches the fui collision out loud');

/* Drive the actual mounted Builder > hypothetical activity with a minimal
 * offline DOM. It has no fetch, speech, storage or framework dependency. */
{
  class Node {
    constructor(tag, text = '') {
      this.tag = tag; this.textContent = text; this.children = []; this.attrs = {};
      this.listeners = {}; this.className = ''; this.value = '';
      this.classList = {remove: c => { this.className = this.className.split(' ').filter(x=>x!==c).join(' '); },
        add: c => { this.className += ' '+c; }};
    }
    set innerHTML(value) { this.children = []; this.textContent = value; }
    get firstChild() { return this.children[0]; }
    appendChild(n) { this.children.push(n); return n; }
    insertBefore(n, ref) { this.children.splice(this.children.indexOf(ref),0,n); }
    setAttribute(a,b) { this.attrs[a]=b; }
    addEventListener(name,fn) { this.listeners[name]=fn; }
    click() { this.listeners.click?.(); }
    focus() {}
    get all() { return this.children.flatMap(x=>[x,...x.all]); }
    querySelectorAll(s) { return this.all.filter(x=>x.className.split(' ').includes(s.slice(1))); }
    querySelector(s) { return this.querySelectorAll(s.split(' ')[0])[0]?.all.find(x=>x.tag==='button'); }
  }
  const host = new Node('main');
  const document = {readyState:'complete',createElement:t=>new Node(t),
    createTextNode:t=>new Node('#text',t),getElementById:id=>id==='view-grammar'?host:null};
  require('vm').runInNewContext(src,{window:{},document});
  const button = label=>host.all.find(x=>x.tag==='button' && x.textContent===label);
  const status = ()=>host.all.find(x=>x.attrs.role==='status').textContent;
  button('Sentence builder').click();
  button('Build a hypothetical if sentence (B2)').click();
  const [condition, result] = host.all.filter(x=>x.tag==='input');
  const submit = ()=>host.all.find(x=>x.tag==='form').listeners.submit({preventDefault(){}});
  check(!!condition.attrs['aria-label'] && !!result.attrs['aria-label'], 'both slots have labels');
  check(host.all.some(x=>x.textContent==='Real condition: Si tengo tiempo, viajo.'), 'main contrast is visible');
  check(!host.all.some(x=>x.tag==='p' && x.hidden===false && x.className==='gloss' &&
      x.children.some(y=>y.textContent.includes('Si tuviera tiempo, viajaría.'))), 'model starts hidden');
  condition.value='tuve'; result.value='viajaría'; submit();
  check(/^If clause:/.test(status()) && condition.attrs['aria-invalid']==='true' &&
      result.attrs['aria-invalid']==='false', 'wrong preterite flags only the if clause');
  condition.value='tuviera'; result.value='viajó'; submit();
  check(/^Result clause:/.test(status()), 'wrong result flags only the result clause');
  condition.value='tuviese'; result.value='viajaría'; submit();
  check(status().includes('Your -se form is valid'), 'accepted -se gets truthful feedback');
  check(host.all.some(x=>x.tag==='p' && x.hidden===false && x.className==='gloss' &&
      x.children.some(y=>y.textContent.includes('Si tuviera tiempo, viajaría.'))), 'show the -ra model after success');
  button('Next sentence').click();
  check(host.all.some(x=>x.textContent.includes('2 / 6')) && host.all.filter(x=>x.tag==='input').every(x=>!x.value),
      'next exercise progresses and starts with empty input');
  button('Back to sentence builder').click();
  check(!!button('Build a hypothetical if sentence (B2)'), 'return to existing Builder');
}

/* ---- Tab isolation (the blocker): drill tabs wear .tab for the shared
   styling and load before app.js, so app.js must wire Vocabulary by
   [data-list] alone. The real wiring snippet is lifted out of app.js
   and run against a tiny DOM, so this fails on the actual handler,
   not on a copy of it. ---- */
const appSrc = fs.readFileSync(path.join(root, 'app', 'app.js'), 'utf8');
check(!/querySelectorAll\('\.tab'\)/.test(appSrc), 'app.js never wires a bare .tab');
check(!src.includes('data-list'), 'drill tabs carry no data-list');
check((index.match(/data-list=/g) || []).length === 3, 'exactly the three Vocabulary tabs carry data-list');
{
  /* Found by what it does, not by the selector it should use, so a
     regression to a bare .tab is run and caught, not just missed. */
  const sets = appSrc.indexOf('vocabState.list = t.getAttribute');
  const listens = sets < 0 ? -1 : appSrc.lastIndexOf('addEventListener(', sets);
  const from = listens < 0 ? -1 : appSrc.lastIndexOf('document.querySelectorAll(', listens);
  const to = appSrc.indexOf("$('vocab-filter')", from);
  check(from >= 0 && to > from, 'vocabulary tab wiring found in app.js');
  const snippet = appSrc.slice(from, to);
  const mk = (classes, attrs) => {
    const e = { classes: new Set(classes), attrs: attrs || {}, listeners: [],
      getAttribute: k => (k in e.attrs ? e.attrs[k] : null),
      addEventListener: (t, fn) => e.listeners.push(fn),
      click: () => e.listeners.slice().forEach(fn => fn()),
      classList: { add: c => e.classes.add(c), remove: c => e.classes.delete(c),
                   contains: c => e.classes.has(c) } };
    return e;
  };
  const vocab = ['beginner', 'intermediate', 'advanced'].map((l, i) =>
    mk(i ? ['tab'] : ['tab', 'active'], { 'data-list': l }));
  const drill = mk(['tab', 'active']);                       /* pattern-drill tab */
  const others = [drill, mk(['tab', 'active'], { 'data-review-mode': 'cards' }),
                  mk(['tab', 'active'], { 'data-speak-mode': 'scripts' })];
  const all = vocab.concat(others);
  /* Selector matcher for what the snippet may ask: .class and [attr]. */
  const fakeDoc = { querySelectorAll: sel => all.filter(e =>
    (sel.match(/\.[\w-]+/g) || []).every(c => e.classes.has(c.slice(1))) &&
    (sel.match(/\[[\w-]+\]/g) || []).every(a => a.slice(1, -1) in e.attrs)) };
  const vocabState = { list: 'beginner' };
  let renders = 0;
  const box = { hidden: false };
  new Function('document', 'vocabState', '$', 'renderVocab', snippet)(
    fakeDoc, vocabState, () => box, () => { renders++; });
  others.forEach(e => e.click());
  check(vocabState.list === 'beginner', 'drill/review/speak tab tap leaves the Vocabulary list alone');
  check(renders === 0 && box.hidden === false, 'foreign tab tap neither re-renders nor hides the quiz');
  check(vocab[0].classList.contains('active'), 'foreign tab tap keeps Vocabulary active mark');
  vocab[1].click();
  check(vocabState.list === 'intermediate' && renders === 1, 'Vocabulary tab still switches its own list');
  check(vocab[1].classList.contains('active') && !vocab[0].classList.contains('active'),
    'active mark moves within Vocabulary');
  check(others.every(e => e.classList.contains('active')),
    'Vocabulary tap strips no foreign tab active mark');
}

/* ---- Single file: the builder must inline the drills, under the exact
   tag index.html carries (a mismatched tag is a silent no-op replace). ---- */
{
  const build = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
  const tag = '<script src="pattern-drills.js"></script>';
  check(build.includes('(APP / "pattern-drills.js")'), 'single-file build reads pattern-drills.js');
  check(build.includes("html.replace('" + tag + "'"), 'single-file build inlines the exact pattern-drills tag');
  check(!src.includes('</' + 'script'), 'pattern-drills.js is safe to inline (no closing script tag)');
  const inlined = index.replace(tag, '<script>\n' + src + '\n</' + 'script>');
  check(!inlined.includes(tag) && inlined.includes('ANF_PATTERN_DRILLS') &&
        inlined.indexOf('ANF_PATTERN_DRILLS') < inlined.indexOf('<script src="app.js"></script>'),
    'inlined drills replace the tag and still load before app.js');
}

/* ---- Backup: saved drill words ride the progress file, both ways. ---- */
{
  const backup = require(path.join(root, 'app', 'progress-backup.js'));
  const KEY = 'anf-pattern-drills-saved-v1';
  check(backup.STORES[KEY] === 'array', 'saved drill words are on the backup allowlist');
  const store = init => { const m = Object.assign({}, init); return {
    getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); },
    removeItem: k => { delete m[k]; }, dump: () => m }; };
  const words = [['espérame', 'wait for me'], ['llave', 'key']];
  const from = store({ [KEY]: JSON.stringify(words), 'anf-spanish-explain': '{"key":"never"}' });
  const made = backup.exportProgress(from);
  check(JSON.stringify(made.file.stores[KEY]) === JSON.stringify(words), 'export carries the saved drill words');
  check(!JSON.stringify(made.file).includes('never'), 'export still leaves keys out');
  const parsed = backup.parseProgress(JSON.stringify(made.file));
  check(backup.summary(parsed).lines.some(l => l.includes('pattern-drill words')),
    'backup preview counts the drill words');
  const fresh = store({});
  backup.applyProgress(fresh, parsed, 'replace');
  check(fresh.getItem(KEY) === JSON.stringify(words), 'replace round-trip restores the words exactly');
  const here = store({ [KEY]: JSON.stringify([['llave', 'key'], ['despacio', 'slowly']]) });
  backup.applyProgress(here, parsed, 'merge');
  const merged = JSON.parse(here.getItem(KEY));
  check(merged.length === 3 && merged.some(w => w[0] === 'espérame') &&
        merged.some(w => w[0] === 'despacio'), 'merge keeps this device words, adds the file, no duplicates');
}

/* ---- Voice and queue lifecycle, on a mocked device voice. ---- */
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function audioChecks() {
  const spoken = [];
  global.SpeechSynthesisUtterance = function (text) { this.text = text; };
  global.speechSynthesis = { speak: u => spoken.push(u), cancel: () => {} };
  const prefs = {};
  global.localStorage = { getItem: k => (k in prefs ? prefs[k] : null) };
  const q = n => Array.from({ length: n }, (_, i) => ({ text: 'line ' + i, pauseAfter: 5 }));

  prefs['anf-spanish-voice'] = 'mx';
  check(d.playQueue([{ text: 'Llámame.', pauseAfter: 5 },
                     { text: 'call me', lang: 'en-US', pauseAfter: 5 }]), 'queue starts');
  check(spoken.at(-1).lang === 'es-MX', 'Mexico choice speaks es-MX');
  spoken.at(-1).onend(); await sleep(40);
  check(spoken.at(-1).text === 'call me' && spoken.at(-1).lang === 'en-US',
    'a finished line advances (control) and the English cue keeps its lang');

  prefs['anf-spanish-voice'] = 'es';
  d.playQueue(q(1));
  check(spoken.at(-1).lang === 'es-ES', 'Spain choice speaks es-ES, not the old es-MX default');
  prefs['anf-spanish-voice'] = 'ar';
  d.playQueue(q(1));
  check(spoken.at(-1).lang === 'es-AR', 'Argentina choice speaks es-AR, not the old es-MX default');
  check(d.voiceLang() === 'es-AR', 'voiceLang maps the Argentina choice to es-AR');
  delete prefs['anf-spanish-voice'];
  d.playQueue(q(1));
  check(spoken.at(-1).lang === 'es-MX', 'no choice yet = Mexico, as in app.js');

  /* Cancellation never resumes: the browser reports a cancel as an
     error, and that error used to advance the hands-free run. */
  for (const err of ['canceled', 'cancelled', 'interrupted']) {
    const before = spoken.length;
    d.playQueue(q(3));
    spoken.at(-1).onerror({ error: err });
    await sleep(60);
    check(spoken.length === before + 1, err + ' line does not advance the queue');
  }
  /* One genuinely failed line must not kill a driving run. */
  {
    const before = spoken.length;
    d.playQueue(q(2));
    spoken.at(-1).onerror({ error: 'synthesis-failed' });
    await sleep(60);
    check(spoken.length === before + 2, 'a failed line is skipped, the run carries on');
  }
  /* External stop (app.js stopAudio calls this): the cancelled line may
     still report onend, and a pause already counting down must not
     speak into whatever stopped us. */
  {
    const before = spoken.length;
    d.playQueue(q(3));
    const line = spoken.at(-1);
    d.stopAudio();
    line.onend();
    await sleep(60);
    check(spoken.length === before + 1, 'stopped queue ignores a late onend');
  }
  {
    const before = spoken.length;
    d.playQueue([{ text: 'a', pauseAfter: 30 }, { text: 'b', pauseAfter: 5 }]);
    spoken.at(-1).onend();          /* silence now counting down */
    d.stopAudio();
    await sleep(90);
    check(spoken.length === before + 1, 'stop during the answer silence speaks nothing more');
  }
  /* The real lesson surface offers all three dialects, and app.js
     maps Argentina to es-AR with no recorded-clip manifest, so the
     drill choice above is selectable, not just a stored value. */
  check(index.includes('id="voice-ar"') && index.includes('id="voice-mx"') &&
        index.includes('id="voice-es"'), 'voice switch offers Mexico, Spain and Argentina');
  /* Behavioral, not string-matching: lift the real voice functions
     out of app.js and run them against a fake localStorage/DOM, so
     mutating currentVoice()/setVoice() to reject 'ar' fails here
     even if every Argentina string stays in the file. */
  {
    const from = appSrc.indexOf('function currentVoice()');
    const to = appSrc.indexOf('var currentAudio', from);
    check(from >= 0 && to > from, 'app.js voice functions found for behavioral check');
    const snippet = appSrc.slice(from, to);
    const store = {};
    const fakeStorage = {
      getItem: k => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
    };
    const mkBtn = () => {
      const e = { classes: new Set(), listeners: [], textContent: '',
        addEventListener: (t, fn) => e.listeners.push(fn),
        click: () => e.listeners.slice().forEach(fn => fn()),
        classList: { toggle: (c, force) => { if (force) e.classes.add(c); else e.classes.delete(c); },
                     contains: c => e.classes.has(c) } };
      return e;
    };
    const els = { 'voice-mx': mkBtn(), 'voice-es': mkBtn(), 'voice-ar': mkBtn(),
                  'voice-current': mkBtn() };
    let stops = 0;
    const api = new Function('localStorage', '$', 'stopListenAll',
      'AUDIO_ES', 'AUDIO_MX', 'AUDIO_MX_EXT',
      snippet + '\nreturn { currentVoice, voiceLang, voiceName, audioManifests, setVoice, initVoiceSwitch };')(
      fakeStorage, id => els[id] || null, () => { stops++; },
      'ES_MANIFEST', 'MX_MANIFEST', 'MX_EXT_MANIFEST');
    check(api.currentVoice() === 'mx' && api.voiceLang() === 'es-MX',
      'app.js: no stored voice defaults to Mexico/es-MX');
    store['anf-spanish-voice'] = 'ar';
    check(api.currentVoice() === 'ar',
      "app.js currentVoice() accepts a stored 'ar' (not rejected to Mexico)");
    check(api.voiceLang() === 'es-AR' && api.voiceName() === 'Argentina',
      'app.js maps Argentina to es-AR / Argentina');
    check(Array.isArray(api.audioManifests()) && api.audioManifests().length === 0,
      'Argentina is device-voice only (no other-region clips relabelled)');
    store['anf-spanish-voice'] = 'es';
    check(api.currentVoice() === 'es' && api.voiceLang() === 'es-ES' &&
          JSON.stringify(api.audioManifests()) === JSON.stringify(['ES_MANIFEST']),
      'app.js Spain still es-ES with its recorded manifest');
    store['anf-spanish-voice'] = 'mx';
    check(api.currentVoice() === 'mx' &&
          JSON.stringify(api.audioManifests()) === JSON.stringify(['MX_MANIFEST', 'MX_EXT_MANIFEST']),
      'app.js Mexico still uses its recorded manifests');
    store['anf-spanish-voice'] = 'xx';
    check(api.currentVoice() === 'mx', 'app.js unknown stored voice falls back to Mexico');
    /* setVoice + the real button wiring, end to end. */
    delete store['anf-spanish-voice'];
    api.initVoiceSwitch();
    els['voice-ar'].click();
    check(store['anf-spanish-voice'] === 'ar',
      "clicking the Argentina button stores 'ar' via setVoice");
    check(api.currentVoice() === 'ar' && els['voice-ar'].classList.contains('active') &&
          !els['voice-mx'].classList.contains('active') &&
          els['voice-current'].textContent === 'Argentina',
      'Argentina button shows selected and the label reads Argentina');
    check(stops >= 1, 'voice switch stops any listen-all sequence');
    api.setVoice('xx');
    check(store['anf-spanish-voice'] === 'ar', 'setVoice still rejects an unknown voice');
  }
  /* And app.js really makes that call, inside its own stopAudio, so a
     new app line, a voice switch or leaving the view all end drills. */
  const stop = appSrc.slice(appSrc.indexOf('function stopAudio()'));
  check(stop.slice(0, stop.indexOf('\n  }')).includes('ANF_PATTERN_DRILLS.stopAudio()'),
    'app.js stopAudio ends the drill queue');
}

/* Communication: exact mounted Pattern drills picker, the existing word
 * store and actual Safe Links, in a synthetic DOM with no real learner data. */
{
  const assert = require('node:assert/strict'), vm = require('node:vm');
  try {
    assert.deepEqual(d.COMMUNICATION.map(x=>x.level),['A2','B1','B2','A1','A2','A2','A2']);
    assert.deepEqual(d.COMMUNICATION.map(x=>x.id),['clear-request','kind-boundary','read-advert','affection-context','affection-endearments','affection-missing','affection-requests']);
    d.COMMUNICATION.forEach(lesson=>{
      const spanish=lesson.lines.map(l=>l[1]).join(' ').toLowerCase();
      assert.ok(lesson.lines.every(l=>l.length===3&&l.every(Boolean)));
      assert.ok(lesson.glossary.every(p=>p[1]&&spanish.includes(p[0].replace(/^(la|el|las|los) /,'').toLowerCase())));
      assert.equal(new Set(lesson.options).size,3);
      assert.ok(lesson.options[lesson.answer]&&lesson.hint&&lesson.why&&lesson.transfer);
    });
    assert.equal(d.COMMUNICATION[1].lines.slice(0,3).map(x=>x[1]).join(' '),
      'Cuando cambias la hora sin avisar, me cuesta organizarme. ¿Podrías avisarme con tiempo?');
    assert.match(d.COMMUNICATION[2].why,/real limit.*artificial pressure/);
    // Affection context, not a rigid emotion ranking or exclusive dialect rule.
    const affection = d.COMMUNICATION.slice(3);
    assert.deepEqual(affection.map(x=>x.options[x.answer]),[
      'Te quiero mucho, tía. Gracias por venir.',
      '¿Te guardo un poco de sopa?',
      'Te extraño / Te echo de menos',
      'Abrázame / Bésame'
    ]);
    assert.match(affection[0].why,/overlap.*None is reserved for romantic partners/);
    assert.match(affection[1].why,/not gender labels/);
    assert.match(affection[2].why,/Latin America.*Spain.*Both are valid/);
    assert.match(affection[3].why,/pronoun is separate.*Ask or accept no/);
    assert.deepEqual(affection[2].lines[2].slice(1),['Me extraña este silencio.','This silence surprises me.']);
    assert.deepEqual(affection[3].lines[1].slice(1),['Abrázame si quieres.','Hug me if you want to.']);
    assert.match(affection[3].why,/vos, common in Argentina, abrazame and besame are also correct.*question asks for tú/);
    assert.equal(new Set(d.COMMUNICATION.map(x=>x.id)).size,d.COMMUNICATION.length);

    assert.ok(Number(sw.match(/anf-spanish-v(\d+)/)?.[1])>=167);
    class Node {
      constructor(tag,text=''){this.tag=tag;this.textContent=text;this.children=[];this.parent=null;this.attrs={};this.listeners={};this.style={};this.className='';this.value='';
        this.classList={remove:c=>{this.className=this.className.split(' ').filter(x=>x!==c).join(' ');},add:c=>{this.className+=' '+c;},contains:c=>this.className.split(' ').includes(c)};}
      set innerHTML(value){this.replaceChildren();this.textContent=value;}
      get firstChild(){return this.children[0];}
      get isConnected(){return this.root===true||!!this.parent?.isConnected;}
      appendChild(n){n.parent=this;this.children.push(n);return n;}
      append(...nodes){nodes.forEach(n=>this.appendChild(n));}
      replaceChildren(...nodes){this.children.forEach(n=>{n.parent=null;});this.children=[];this.append(...nodes);}
      insertBefore(n,ref){n.parent=this;this.children.splice(this.children.indexOf(ref),0,n);}
      setAttribute(a,b){this.attrs[a]=b;}
      addEventListener(name,fn){this.listeners[name]=fn;}
      click(){this.listeners.click?.call(this);}
      focus(){}
      get all(){return this.children.flatMap(x=>[x,...x.all]);}
      contains(n){return n===this||this.all.includes(n);}
      closest(){return this.hidden||this.attrs.inert!==undefined||this.attrs['aria-hidden']==='true'?this:this.parent?.closest?.()||null;}
      getClientRects(){return this.isConnected&&!this.closest()?[{}]:[];}
      querySelectorAll(s){return this.all.filter(x=>x.className.split(' ').includes(s.slice(1)));}
      querySelector(s){return this.querySelectorAll(s.split(' ')[0])[0]?.all.find(x=>x.tag==='button');}
    }
    const host=new Node('main');host.root=true;host.className='view active';
    const document={readyState:'complete',hidden:false,createElement:t=>new Node(t),createTextNode:t=>new Node('#text',t),
      getElementById:id=>id==='view-grammar'?host:[...host.all].find(n=>n.id===id),addEventListener(){}};
    const KEY='anf-pattern-drills-saved-v1', store={[KEY]:JSON.stringify([['prueba','test']])}, session={};
    let reads=0,writes=0,readFail=false,writeFail=false,noWrite=false,sessionFail=false,speech=0,network=0;
    const events={};
    const window={
      addEventListener:(name,fn)=>(events[name] ||= []).push(fn),
      dispatchEvent:e=>{(events[e.type]||[]).forEach(f=>f(e));},Event:class{constructor(type){this.type=type;}},
      getComputedStyle:n=>({visibility:n.style.visibility||'visible'}),
      localStorage:{
        getItem(k){reads++;if(readFail)throw Error('read');return store[k]??null;},
        setItem(k,v){writes++;if(writeFail)throw Error('write');if(!noWrite)store[k]=v;}
      },
      sessionStorage:{
        getItem(k){if(sessionFail)throw Error('session');return session[k]??null;},
        setItem(k,v){session[k]=v;},removeItem(k){delete session[k];}
      }
    };
    const ctx={window,document,SpeechSynthesisUtterance:function(){speech++;},fetch(){network++;}};
    vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(root,'app/safe-links.js'),'utf8'),ctx);vm.runInContext(src,ctx);
    const btn=label=>host.all.find(x=>x.tag==='button'&&x.textContent===label);
    const save=pair=>host.all.find(x=>x.attrs['aria-label']==='Save '+pair);
    const status=()=>host.all.find(x=>x.attrs.role==='status')?.textContent;
    function open(label){btn('Communication').click();if(label)btn(label).click();}
    assert.ok(btn('Communication'),'communication mode mounted in shipped pattern card');
    reads=0;writes=0;open();
    assert.equal(reads,0);assert.equal(writes,0);
    const line=btn('La música está muy alta.');const translation=host.all.find(x=>x.textContent==='The music is very loud.');
    assert.ok(translation.hidden);line.click();assert.equal(translation.hidden,false);
    const gloss=host.all.find(x=>x.textContent==='it is hard for me');assert.ok(gloss.hidden);
    btn('me cuesta').click();assert.equal(gloss.hidden,false);assert.equal(reads,0);
    btn('Todo está mal.').click();
    assert.ok(host.all.some(x=>x.textContent===d.COMMUNICATION[0].hint));
    host.all.filter(x=>x.tag==='button'&&x.textContent===d.COMMUNICATION[0].options[1]).slice(-1)[0].click();assert.ok(host.all.some(x=>x.textContent===d.COMMUNICATION[0].why));
    save('me cuesta').click();assert.match(status(),/is in your pattern-drills list/);
    assert.deepEqual(JSON.parse(store[KEY]),[['prueba','test'],['me cuesta','it is hard for me']]);
    const w=writes;save('me cuesta').click();assert.equal(writes,w);
    const old=save('oírte');btn('B1 · A kind boundary').click();
    const counts=[reads,writes];old.click();assert.deepEqual([reads,writes],counts);
    assert.ok(host.all.some(x=>x.textContent==='¿Podrías avisarme con tiempo?'));
    const safe=window.AnFSpanishSafe;safe.setPrivateSession(true);safe.setPrivateSession(false);
    save('con tiempo').click();assert.deepEqual([reads,writes],counts,'enter/exit invalidates retained save callback');
    assert.match(status(),/unavailable/);
    safe.setPrivateSession(true);open('B2 · Spot persuasion in an advert');save('la escasez').click();
    assert.deepEqual([reads,writes],counts,'private session reads and writes zero deck data');
    safe.setPrivateSession(false);open('B2 · Spot persuasion in an advert');
    const stale=save('la escasez'), hw=[reads,writes];host.classList.remove('active');stale.click();assert.deepEqual([reads,writes],hw);
    host.classList.add('active');document.hidden=true;stale.click();assert.deepEqual([reads,writes],hw);document.hidden=false;
    host.hidden=true;stale.click();assert.deepEqual([reads,writes],hw);host.hidden=false;
    host.setAttribute('aria-hidden','true');stale.click();assert.deepEqual([reads,writes],hw);host.setAttribute('aria-hidden','false');
    stale.hidden=true;stale.click();assert.deepEqual([reads,writes],hw);stale.hidden=false;
    stale.disabled=true;stale.click();assert.deepEqual([reads,writes],hw);stale.disabled=false;
    stale.setAttribute('aria-hidden','true');stale.click();assert.deepEqual([reads,writes],hw);stale.setAttribute('aria-hidden','false');
    stale.style.visibility='hidden';stale.click();assert.deepEqual([reads,writes],hw);stale.style.visibility='visible';
    readFail=true;stale.click();assert.match(status(),/not confirmed/);assert.equal(writes,hw[1]);readFail=false;
    const original=store[KEY];store[KEY]='{broken';stale.click();assert.match(status(),/not confirmed/);assert.equal(writes,hw[1]);assert.equal(store[KEY],'{broken');store[KEY]=original;
    store[KEY]='';stale.click();assert.match(status(),/not confirmed/);assert.equal(writes,hw[1]);assert.equal(store[KEY],'');store[KEY]=original;
    writeFail=true;stale.click();assert.match(status(),/not confirmed/);writeFail=false;
    noWrite=true;stale.click();assert.match(status(),/not confirmed/);noWrite=false;
    stale.click();assert.match(status(),/is in your pattern-drills list/);
    assert.ok(JSON.parse(store[KEY]).some(p=>p[0]==='la escasez'));
    const before=[reads,writes];sessionFail=true;save('urgencia artificial').click();
    assert.deepEqual([reads,writes],before,'privacy lookup failure closes before deck access');
    assert.deepEqual([speech,network],[0,0]);
  } catch(err) { check(false,'communication chunks: '+err.message); }
}

audioChecks().then(() => {
  if (fails) { console.error(fails + ' pattern-drill failures'); process.exit(1); }
  console.log('pattern drills ok: ' + d.COMMANDS.length + ' commands, ' + d.BUILDERS.length +
    ' builders, ' + d.QUANTIFIERS.length + ' typed quantity prompts, ' + d.VERBS.length + ' verbs x7, story ' + d.STORY.sentences.length +
    ' sentences / ' + d.STORY.glossary.length + ' glossary words; tab isolation, ' +
    'Mexico/Spain/Argentina voice, cancellation, single-file and backup checked');
}, e => { console.error(e); process.exit(1); });

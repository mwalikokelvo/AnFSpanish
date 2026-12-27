/* verify-query-fanout.js — Pregunta en abanico: preset fan-outs,
   own-question templates, synthesis coverage, saved-on-device marks, review queue, own answers,
   and wiring (index tag, SW precache, single-file build).
   Run: node verify-query-fanout.js [repoRoot] */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || __dirname);
const M = require(path.join(root, 'app', 'query-fanout.js'));

/* Presets: 3 broad prompts, 4 facets each, complete and unique. */
assert.strictEqual(M.PROMPTS.length, 3);
const facetIds = new Set();
M.PROMPTS.forEach(p => {
  assert.ok(p.prompt.includes('¿'), p.id + ' prompt is a question');
  assert.strictEqual(p.facets.length, 4, p.id + ' fans into four facets');
  p.facets.forEach(f => {
    assert.ok(f.label && f.subQuery.includes('¿'), p.id + '/' + f.id + ' sub-question');
    assert.ok(f.passage.length > 60, p.id + '/' + f.id + ' passage is a real passage');
    assert.ok(f.keywords.length >= 2, p.id + '/' + f.id + ' keywords');
    facetIds.add(p.id + ':' + f.id);
  });
});
assert.strictEqual(facetIds.size, 12, 'facet ids unique per prompt');

/* Own question: templates fill the topic, marks stripped, capped. */
let fan = M.fanOutOwn('¿por y para?');
assert.strictEqual(fan.topic, 'por y para');
assert.strictEqual(fan.facets.length, 5);
assert.ok(fan.facets.every(f => f.subQuery.includes('por y para')));
assert.deepStrictEqual(fan.facets.map(f => f.id),
  ['significado', 'ejemplos', 'patron', 'error', 'decirlo']);
assert.strictEqual(M.fanOutOwn('«ser y estar»').topic, 'ser y estar');
assert.strictEqual(M.fanOutOwn(''), null);
assert.strictEqual(M.fanOutOwn('   ¿?  '), null);
assert.strictEqual(M.fanOutOwn(null), null);
assert.ok(M.fanOutOwn('x'.repeat(500)).topic.length <= M.MAX_PROMPT);

/* Coverage: keyword presence per facet, accents folded, honest. */
let cov = M.coverage('restaurante',
  'Buenas tardes, ¿tienen una mesa para dos, por favor? Me gustaría la sopa. ' +
  '¿Qué lleva? ¿Pica mucho? La cuenta, por favor. Muchas gracias, estaba rico.');
assert.deepStrictEqual(cov.missing, [], JSON.stringify(cov));
assert.strictEqual(cov.covered.length, 4);
cov = M.coverage('restaurante', 'Buenas tardes, una mesa por favor.');
assert.deepStrictEqual(cov.covered, ['saludar']);
assert.strictEqual(cov.missing.length, 3);
cov = M.coverage('farmacia', 'Me duele la cabeza desde ayer. ¿Tiene algo para el dolor de cabeza? ¿Cada cuántas horas lo tomo, con comida?');
assert.deepStrictEqual(cov.missing, [], 'accent-folded keywords match');
assert.deepStrictEqual(M.coverage('nope', 'hola'), { covered: [], missing: [], total: 0 });
assert.strictEqual(M.coverage('tarde', '').covered.length, 0);

/* Marks: toggle on, toggle off, switch, unknown ids are no-ops,
   and the input state is never mutated. */
let s = {};
s = M.toggleMark(s, 'restaurante', 'pedir', 'can');
assert.deepStrictEqual(M.markSummary(s, 'restaurante'),
  { can: 1, yet: 0, unmarked: 3, total: 4 });
const before = Object.assign({}, s);
s = M.toggleMark(s, 'restaurante', 'pedir', 'yet');
assert.deepStrictEqual(before, { 'restaurante:pedir': 'can' }, 'no mutation');
assert.strictEqual(M.markSummary(s, 'restaurante').yet, 1);
s = M.toggleMark(s, 'restaurante', 'pedir', 'yet');
assert.strictEqual(M.markSummary(s, 'restaurante').unmarked, 4, 'toggle clears');
assert.deepStrictEqual(M.toggleMark(s, 'restaurante', 'nope', 'can'), s);
assert.deepStrictEqual(M.toggleMark(s, 'nope', 'pedir', 'can'), s);
assert.deepStrictEqual(M.toggleMark(s, 'restaurante', 'pedir', 'maybe'), s);
assert.deepStrictEqual(M.markSummary({}, 'nope'),
  { can: 0, yet: 0, unmarked: 0, total: 0 });

/* Review queue, saved-shape validation, own-answer progress. */
assert.deepStrictEqual(M.reviewQueue({'tarde:razon':'yet','restaurante:pedir':'can'}),
  [{promptId:'tarde',facetId:'razon',promptTitle:'Llego tarde',label:'Dar la razón breve',
    subQuery:'¿Cómo doy la razón sin contar toda la historia?'}]);
assert.deepStrictEqual(M.reviewQueue({}), []);
assert.deepStrictEqual(M.sanitizeSaved({marks:{'tarde:razon':'yet','x:y':'can','tarde:avisar':'maybe'},
  synth:{tarde:'hola',bogus:'x'},ownTopic:'por',ownAnswers:{ejemplos:'frase',bogus:'x'}}),
  {marks:{'tarde:razon':'yet'},synth:{tarde:'hola'},ownTopic:'por',ownAnswers:{ejemplos:'frase'}});
assert.deepStrictEqual(M.sanitizeSaved('junk'),{marks:{},synth:{},ownTopic:'',ownAnswers:{}});
assert.deepStrictEqual(M.ownProgress({ejemplos:'una frase',patron:'  '}),{done:1,total:5});
/* Word-boundary coverage: substrings inside other words do not count. */
assert.deepStrictEqual(M.coverage('restaurante','practico mucho').covered,[]);

/* Local only, honestly labelled: no network, device-only saving, no AI claim. */
const src = fs.readFileSync(path.join(root, 'app', 'query-fanout.js'), 'utf8');
assert.ok(!/fetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket/.test(src),
  'no network calls');
assert.ok(src.includes("localStorage.setItem(KEY"), 'marks/writing persist on device');
assert.ok(src.includes('localStorage.removeItem(KEY)'), 'saved practice is clearable');
assert.ok(src.includes('no AI, no search, nothing sent'),
  'card states its limits');
assert.ok(src.includes('saved on this device only'), 'saving labelled honestly');
assert.ok(src.includes('Review queue'), 'not-yet facets collect somewhere');
assert.ok(src.includes('Listen (device voice)'), 'listen labelled as device voice');
assert.ok(src.includes('does not grade'), 'synthesis check limits stated');
assert.ok(!/innerHTML/.test(src), 'user text never injected as HTML');

/* Wiring: index loads it, SW precaches it, single-file keeps it. */
const index = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
assert.ok(index.includes('<script src="query-fanout.js"></script>'),
  'index.html loads query-fanout.js');
const sw = fs.readFileSync(path.join(root, 'app', 'sw.js'), 'utf8');
assert.ok(sw.includes("'query-fanout.js'"), 'sw.js precaches query-fanout.js');
const build = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
assert.ok(build.includes('query-fanout.js'), 'single-file build keeps the card');

console.log('verify-query-fanout pure and wiring: PASS (3 prompts x 4 facets, own-question ' +
  'templates+answers, coverage, marks, review queue, saved-on-device, wiring)');

/* Real browser handlers inside inert DOM/storage/voice fixtures.
   No actual device voice, learner data, network or browser storage. */
const vm = require('vm');
function fixture(privateMode, initial, providedVoices, failedRead=false) {
  class Node {
    constructor(tag, value) {
      this.tag = tag; this.children = []; this.parentNode = null;
      this.attrs = {}; this.events = {}; this.style = {}; this.value = '';
      this.hidden = false; this._text = value || '';
    }
    set textContent(v) { this.children.forEach(n => n.parentNode = null); this.children = []; this._text = String(v); }
    get textContent() { return this._text + this.children.map(n => n.textContent).join(''); }
    get lastChild() { return this.children[this.children.length - 1]; }
    appendChild(n) { this.children.push(n); n.parentNode = this; return n; }
    append(...ns) { ns.forEach(n => this.appendChild(n)); }
    removeChild(n) { this.children = this.children.filter(x => x !== n); n.parentNode = null; }
    setAttribute(k,v) { this.attrs[k] = String(v); }
    getAttribute(k) { return this.attrs[k] ?? null; }
    addEventListener(k,f) { (this.events[k] ||= []).push(f); }
    emit(k,e={}) { for (const f of this.events[k] || []) f(e); }
    click() { this.emit('click'); }
    all(predicate) { return this.children.flatMap(n => (predicate(n) ? [n] : []).concat(n.all(predicate))); }
    querySelectorAll(sel) {
      return this.all(n => sel.split(',').some(part => {
        const [tag, attr] = part.trim().split('[');
        return n.tag === tag && (!attr || attr.slice(0,-1) in n.attrs);
      }));
    }
  }
  const host = new Node('div'); host.id = 'view-learn';
  const data = new Map([['anf-fanout-v1', JSON.stringify(initial)], ['anf-spanish-voice','ar']]);
  const counts = { reads:0, writes:0, deletes:0 }, speech = [], events = {};
  const session = new Map(privateMode ? [['anf-spanish-private-session','1']] : []);
  const voice = {
    voices: providedVoices.slice(), cancellations: 0,
    getVoices() { return this.voices; }, speak(u) { speech.push(u); },
    cancel() { this.cancellations++; }
  };
  const root = {
    document: {
      readyState: 'complete',
      getElementById(id) { return id === host.id ? host : host.all(n => n.id === id)[0] || null; },
      createElement(tag) { return new Node(tag); },
      createTextNode(v) { return new Node('#text', String(v)); }
    },
    localStorage: {
      getItem(k) { if (k === 'anf-fanout-v1') { counts.reads++; if (failedRead) throw new Error('read unavailable'); } return data.get(k) ?? null; },
      setItem(k,v) { if (k === 'anf-fanout-v1') counts.writes++; data.set(k,String(v)); },
      removeItem(k) { if (k === 'anf-fanout-v1') counts.deletes++; data.delete(k); }
    },
    sessionStorage: { getItem:k => { if (privateMode === 'broken') throw new Error('session storage unavailable'); return session.get(k) ?? null; }, setItem:(k,v) => session.set(k,v), removeItem:k => session.delete(k) },
    addEventListener(k,f) { (events[k] ||= []).push(f); },
    dispatchEvent(e) { (events[e.type] || []).forEach(f => f(e)); },
    Event: function(type) { this.type = type; },
    speechSynthesis: voice,
    SpeechSynthesisUtterance: function(text) { this.text = text; this.voice = null; },
    console
  };
  root.window=root;
  const context = vm.createContext(root);
  for(const f of ['safe-links.js','realuse-core.js','query-fanout.js'])
    vm.runInContext(fs.readFileSync(path.join(rootPath, 'app', f),'utf8'),context,{filename:f});
  const label = val => { const n = host.all(n=>n.getAttribute('aria-label')===val)[0]; assert.ok(n,val); return n; };
  const button = val => { const n = host.all(n=>n.tag==='button'&&n.textContent===val)[0]; assert.ok(n,val); return n; };
  function type(n,v) { n.value=v; n.emit('input'); }
  function topic(v) { type(label('Your topic or question'),v); button('Fan it out').click(); }
  return { root, host, counts, speech, voice, data, label, button, type, topic,
    saved: () => JSON.parse(data.get('anf-fanout-v1') || 'null'),
    setPrivate: on => root.AnFSpanishSafe.setPrivateSession(on) };
}
const rootPath = root;
const ordinary = { marks:{'restaurante:pedir':'yet'}, synth:{restaurante:'ORDINARY invented'},
  ownTopic:'Tema anterior', ownAnswers:{ejemplos:'Ejemplo inventado anterior'} };
const foreignVoice = {localService:true,lang:'es-ES',name:'Local Spain'};
const remoteVoice = {localService:false,lang:'es-AR',name:'Remote Argentina'};
const localVoice = {localService:true,lang:'es-AR',name:'Local Argentina'};
let f = fixture(true, ordinary, [foreignVoice, remoteVoice]);
assert.strictEqual(f.label('Your combined answer').value, '', 'private mount never shows ordinary writing');
assert.strictEqual(f.label('Your topic or question').value, '', 'private mount never shows ordinary topic');
assert.deepStrictEqual(f.counts,{reads:0,writes:0,deletes:0});
const oldPrivate = f.label('Your combined answer');
f.type(oldPrivate,'INVENTED private answer');
f.topic('Pregunta privada ficticia');
f.type(f.label('Your answer: Ejemplos'),'Ejemplo privado ficticio');
f.button('Not yet').click();
f.button('Listen to mine (device voice)').click();
assert.strictEqual(f.speech.length,0,'no remote/default/wrong-dialect speech');
assert.ok(f.host.textContent.includes('nothing read'));
assert.deepStrictEqual(f.counts,{reads:0,writes:0,deletes:0});
f.voice.voices.push(localVoice);
f.button('Listen to mine (device voice)').click();
assert.strictEqual(f.speech.length,1);
assert.strictEqual(f.speech[0].voice,localVoice);
assert.strictEqual(f.speech[0].lang,'es-AR');
const oldListen=f.button('Listen to mine (device voice)');
const beforeStop=f.voice.cancellations;
f.setPrivate(false);
assert.ok(f.voice.cancellations>beforeStop,'session transition stops owned speech');
assert.strictEqual(f.label('Your combined answer').value,'ORDINARY invented');
assert.strictEqual(f.label('Your answer: Ejemplos').value,'Ejemplo inventado anterior');
assert.deepStrictEqual(f.saved(),ordinary,'ordinary state unchanged');
assert.strictEqual(f.counts.writes,0,'restoring ordinary mount does not overwrite');
f.type(oldPrivate,'LATE private');
oldListen.click();
assert.strictEqual(f.speech.length,1,'stale handler cannot speak');
assert.strictEqual(f.counts.writes,0,'stale private handler cannot save after exiting');
const oldOrdinary=f.label('Your combined answer');
f.type(oldOrdinary,'ORDINARY amended');
assert.strictEqual(f.saved().synth.restaurante,'ORDINARY amended');
f.setPrivate(true);
assert.strictEqual(f.label('Your combined answer').value,'');
f.type(oldOrdinary,'LATE ordinary');
f.type(f.label('Your combined answer'),'INVENTED private two');
f.button('Not yet').click();
const privateReview = f.root.document.getElementById('query-fanout-review');
assert.ok(privateReview.textContent.includes('Review queue — not yet (1)'));
const staleReviewButton = privateReview.querySelectorAll('button')[0];
const beforeClear={...f.counts};
f.button('Clear this session’s practice').click();
assert.strictEqual(privateReview.textContent,'','private clear removes stale review count');
assert.strictEqual(privateReview.querySelectorAll('button').length,0,'private clear removes stale review buttons');
staleReviewButton.click();
assert.strictEqual(privateReview.textContent,'','cleared review callback cannot restore stale queue');
assert.deepStrictEqual(f.counts,beforeClear,'private clear never removes saved practice');
assert.strictEqual(f.saved().synth.restaurante,'ORDINARY amended');
f.setPrivate(false);
assert.strictEqual(f.label('Your combined answer').value,'ORDINARY amended');
const staleOwn=f.label('Your answer: Ejemplos');
f.topic('Tema nuevo');
assert.strictEqual(f.label('Your answer: Ejemplos').value,'','new topic has no unrelated answer');
f.type(staleOwn,'LATE obsolete');
assert.strictEqual(f.saved().ownAnswers.ejemplos,undefined);
assert.strictEqual(f.saved().ownDrafts[0].answers.ejemplos,'Ejemplo inventado anterior');
f.type(f.label('Your answer: Ejemplos'),'Ejemplo inventado nuevo');
f.button('Tema anterior').click();
assert.strictEqual(f.label('Your answer: Ejemplos').value,'Ejemplo inventado anterior');
f.button('Tema nuevo').click();
assert.strictEqual(f.label('Your answer: Ejemplos').value,'Ejemplo inventado nuevo');
const reread=fixture(false,f.saved(),[localVoice]);
assert.strictEqual(reread.label('Your answer: Ejemplos').value,'Ejemplo inventado nuevo');
reread.button('Tema anterior').click();
assert.strictEqual(reread.label('Your answer: Ejemplos').value,'Ejemplo inventado anterior');
const failed = fixture(false, ordinary, [localVoice], true);
failed.type(failed.label('Your combined answer'), 'INVENTED unavailable storage');
assert.strictEqual(failed.counts.writes, 0);
assert.deepStrictEqual(failed.saved(),ordinary,'failed ordinary read cannot overwrite original');
assert.ok(failed.host.textContent.includes('not saving'));
const broken = fixture('broken', ordinary, [localVoice]);
assert.deepStrictEqual(broken.counts,{reads:0,writes:0,deletes:0}, 'private helper failure remains fail-closed');
assert.strictEqual(broken.label('Your combined answer').value,'');
const full = {...ordinary, ownDrafts:Array.from({length:20},(_,i)=>({
  topic:'Tema archivado '+i, answers:{ejemplos:'Ejemplo archivado '+i}
}))};
const limit=fixture(false,full,[localVoice]);
limit.topic('Tema fuera de límite');
assert.strictEqual(limit.counts.writes,0, 'draft limit never silently overwrites existing writing');
assert.deepStrictEqual(limit.saved(),full);
limit.button('Tema archivado 0').click();
assert.strictEqual(limit.label('Your answer: Ejemplos').value,'Ejemplo archivado 0');
assert.strictEqual(limit.saved().ownDrafts.length,20,'switching to archived topic swaps drafts without deleting any');
const mexico = {localService:true,lang:'es-MX',name:'Local Mexico'};
const voiceSwitch = fixture(false,ordinary,[localVoice,mexico]);
voiceSwitch.data.set('anf-spanish-voice','mx');
voiceSwitch.button('Listen to mine (device voice)').click();
assert.strictEqual(voiceSwitch.speech[0].voice,mexico);
voiceSwitch.button('Stop listening').click();
assert.ok(voiceSwitch.host.textContent.includes('Listening stopped'));
console.log('verify-query-fanout DOM: PASS (private mount/exit/enter, stale callbacks, local exact locale voice, private clear, topic-bound drafts and reload)');

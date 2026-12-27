/* verify-student-picks.js — original chapter, tap gloss, saved
   words, teacher game, honest external picks, empty install,
   no network, wiring. Run: node verify-student-picks.js */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const P = require(path.join(root, 'app', 'student-picks.js'));

assert.strictEqual(P.CHAPTER.sentences.length, 8);
P.CHAPTER.sentences.forEach(s => assert.ok(s.es && s.en, 'bilingual sentence'));
assert.strictEqual(P.CHAPTER.glossary.length, 10);
assert.strictEqual(P.CHAPTER.questions.length, 3);
P.CHAPTER.questions.forEach(q => assert.ok(q.q && q.a, 'question with answer'));
/* every glossed key word actually appears in the chapter (stem ok) */
const text = P.CHAPTER.sentences.map(s => s.es).join(' ');
P.CHAPTER.glossary.forEach(g => {
  const stem = g.es.replace(/(ar|er|ir)$/, '');
  assert.ok(text.toLowerCase().includes(stem), 'gloss used: ' + g.es);
});
assert.strictEqual(P.glossFor('andén').en, 'platform (train)');
assert.strictEqual(P.glossFor('señala').es, 'señalar', 'verb form finds gloss');
assert.strictEqual(P.glossFor('¿Ventana?').en, 'window', 'punctuation stripped');
assert.strictEqual(P.glossFor('ordenador'), null, 'unglossed word is honest null');
assert.strictEqual(P.glossFor(''), null);

let s = P.emptyState();
assert.deepStrictEqual(s, { saved: [], game: {} }, 'fresh install empty');
assert.ok(P.saveWord(s, 'andén', 'platform (train)', 'Busca el andén dos.'));
assert.ok(P.saveWord(s, 'andén', 'platform (train)', 'dup'), 'dup returns entry');
assert.strictEqual(s.saved.length, 1, 'no duplicate saves');
assert.strictEqual(P.saveWord(s, '', 'x', ''), null, 'blank refused');
assert.strictEqual(P.removeWord(s, 'andén'), true);
assert.strictEqual(P.removeWord(s, 'andén'), false);
assert.deepStrictEqual(
  P.normalizeState({ saved: [{ es: 5 }, { es: 'tren', en: 'train' }],
    game: { g1: true, nope: true } }),
  { saved: [{ es: 'tren', en: 'train', context: '' }], game: { g1: true } },
  'corrupt state dropped, unknown game ids dropped');

assert.strictEqual(P.GAME.length, 4);
P.GAME.forEach(g => {
  assert.strictEqual(g.options.length, 2, g.id);
  assert.ok(g.why && g.peer, g.id + ' explanation');
});
assert.strictEqual(P.gradeGame(s, 'g1', 0).correct, true);
assert.strictEqual(P.gradeGame(s, 'g1', 1).correct, false);
assert.strictEqual(P.gradeGame(s, 'nope', 0), null);

assert.deepStrictEqual(P.PICKS.map(p => p.id), ['marta', 'lingua', 'twintext']);
P.PICKS.forEach(p => assert.ok(/^https:\/\//.test(p.url), p.id + ' https link only'));
assert.ok(/A2 upper-beginner/.test(P.PICKS[0].honest), 'Marta level honest');
assert.ok(/Intermediate, not beginner/.test(P.PICKS[1].honest), 'podcast level honest');
assert.ok(/21 episodes, latest Feb 2025/.test(P.PICKS[1].honest), 'podcast dormancy named');
assert.ok(/Freemium/.test(P.PICKS[2].honest), 'tap-reader paywall named');
assert.ok(/had not tried it/.test(P.PICKS[2].honest), 'untried recommendation named');

const spSrc = fs.readFileSync(path.join(root, 'app', 'student-picks.js'), 'utf8');
assert.ok(!/fetch\(|XMLHttpRequest/.test(spSrc), 'no network calls');
assert.ok(!/\.mp3/.test(spSrc), 'no bundled audio');
const html = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
assert.ok(html.includes('<script src="student-picks.js"></script>'), 'index wiring');
const sw = fs.readFileSync(path.join(root, 'app', 'sw.js'), 'utf8');
assert.ok(sw.includes("'student-picks.js'"), 'sw wiring');
const build = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
assert.ok(build.includes('student-picks.js'), 'single-file wiring');
const backup = fs.readFileSync(path.join(root, 'app', 'progress-backup.js'), 'utf8');
assert.ok(backup.includes("'anf-spanish-student-picks-v1'"), 'backup store wired');
assert.ok(spSrc.includes('AnFSpanishSafe') && spSrc.includes('shouldPersist'),
  'private session: saves must not persist');
console.log('verify-student-picks: PASS');

// Actual card handlers with fake DOM/session storage; no learner data.
function run(src,safeSrc,scenario){
  let writes=0,reads=0,fail=false,failRead=false,data=JSON.stringify({saved:[{es:'old',en:'old',context:''}],game:{}}),session=new Map(),events={};
  class El{constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.style={};this.hidden=false;this.textContent='';} appendChild(e){this.children.push(e);return e;} insertBefore(e){return this.appendChild(e);} setAttribute(k,v){this.attrs[k]=v;} addEventListener(k,f){this.handlers[k]=f;} set innerHTML(x){this.children=[];} click(){this.handlers.click?.();}}
  let host=new El('section'),doc={readyState:'complete',getElementById(id){return id==='view-stories'?host:null},createElement(t){return new El(t)},createTextNode(t){let e=new El('text');e.textContent=t;return e;}};
  let localStorage={getItem(){reads++;if(failRead)throw Error();return data;},setItem(k,v){if(fail)throw Error();writes++;data=v;}};
  let win={sessionStorage:{getItem:k=>session.get(k)||null,setItem:(k,v)=>session.set(k,v),removeItem:k=>session.delete(k)},Event:class{constructor(type){this.type=type;}},dispatchEvent(e){for(const f of events[e.type]||[])f(e)},addEventListener(k,f){(events[k] ||= []).push(f)}};
  new Function('window',safeSrc)(win);
  if(scenario==='privateInitial')win.AnFSpanishSafe.setPrivateSession(true);
  if(scenario==='missing')delete win.AnFSpanishSafe;
  if(scenario==='throwing')win.AnFSpanishSafe.shouldPersist=()=>{throw Error()};
  if(scenario==='readfail')failRead=true;
  new Function('window','document','localStorage',src)(win,doc,localStorage);
  function all(n){return [n,...n.children.flatMap(all)]}
  function button(label){return all(host).find(n=>n.textContent===label)}
  function word(es){return all(host).find(n=>n.attrs['aria-label']==='Meaning of '+es)}
  function check(ok,why){if(!ok)throw Error(why);}
  let initialReads=reads,snapshot=data;
  if(scenario==='failedPrivateEntry'||scenario==='failedPrivateExit'){
    const entering=scenario==='failedPrivateEntry', mode=entering?'setItem':'removeItem', original=win.sessionStorage[mode];
    if(!entering){win.AnFSpanishSafe.setPrivateSession(true);word('andén').click();}
    win.sessionStorage[mode]=()=>{throw Error('synthetic session mutation failure')};
    try{win.AnFSpanishSafe.setPrivateSession(entering)}catch(e){}
    check(!all(host).some(x=>x.textContent.includes('old — old')),'normal words visible after failed session transition');
    if(entering)word('andén').click();button('Save this word').click();
    check(writes===0&&data===snapshot,'failed transition enabled save');
    win.sessionStorage[mode]=original;
    win.AnFSpanishSafe.setPrivateSession(false);button('Save this word').click();
    check(writes===0&&data===snapshot,'old tap survived recovery');
    word('ventana').click();button('Save this word').click();
    check(writes===1&&!JSON.parse(data).saved.some(x=>x.es==='andén'),'failed transition contaminated normal state');return true;
  }
  if(scenario==='failedSessionRead'){
    word('andén').click();
    const get=win.sessionStorage.getItem;
    win.sessionStorage.getItem=()=>{throw Error('synthetic session read failure')};
    check(win.AnFSpanishSafe.shouldPersist()===false,'failed session read did not fail closed');
    check(!all(host).some(x=>x.textContent.includes('old — old')),'normal words visible after failed session read');
    button('Save this word').click();check(writes===0&&data===snapshot,'failed read saved');
    win.sessionStorage.getItem=get;
    check(win.AnFSpanishSafe.shouldPersist()===false,'latched failure silently recovered');
    win.AnFSpanishSafe.setPrivateSession(false);button('Save this word').click();
    check(writes===0&&data===snapshot,'failed read tap survived recovery');
    word('ventana').click();button('Save this word').click();
    check(writes===1&&!JSON.parse(data).saved.some(x=>x.es==='andén'),'failed read contaminated normal state');return true;
  }
  if(scenario==='lateFailedSessionRead'){
    word('andén').click();
    const get=win.sessionStorage.getItem;
    win.sessionStorage.getItem=()=>{throw Error('synthetic session read failure during Save')};
    button('Save this word').click();
    check(writes===0&&data===snapshot,'late read failure saved');
    check(!all(host).some(x=>x.textContent.includes('old — old')),'normal words visible after late read failure');
    check(!all(host).some(x=>/^Saved:|^Not saved on this device:/.test(x.textContent)),'stale Save receipt appeared');
    win.sessionStorage.getItem=get;
    check(win.AnFSpanishSafe.shouldPersist()===false,'late read failure silently recovered');
    win.AnFSpanishSafe.setPrivateSession(false);button('Save this word').click();
    check(writes===0&&data===snapshot,'old tap survived recovery');
    word('ventana').click();button('Save this word').click();
    check(writes===1&&!JSON.parse(data).saved.some(x=>x.es==='andén'),'late read failure contaminated normal state');return true;
  }
  if(scenario==='generation'){
    const before=win.AnFSpanishSafe.privateSessionGeneration();
    win.AnFSpanishSafe.setPrivateSession(true);
    check(win.AnFSpanishSafe.privateSessionGeneration()===before+1,'private generation not incremented');
    win.AnFSpanishSafe.setPrivateSession(false);
    check(win.AnFSpanishSafe.privateSessionGeneration()===before+1,'private generation changed on exit');return true;
  }
  if(scenario==='gamePrivate'){
    win.AnFSpanishSafe.setPrivateSession(true);button(win.AnFStudentPicks.GAME[0].options[0]).click();
    win.AnFSpanishSafe.setPrivateSession(false);word('ventana').click();button('Save this word').click();
    check(writes===1 && Object.keys(JSON.parse(data).game).length===0,'private game contamination');return true;
  }
  if(scenario==='corrupt'){
    data='{"saved":[],"game":42}';snapshot=data;word('andén').click();button('Save this word').click();
    check(data===snapshot&&writes===0,'corrupt overwritten');return true;
  }
  if(scenario==='transition'){
    word('andén').click();win.AnFSpanishSafe.setPrivateSession(true);
    check(!all(host).some(x=>x.textContent.includes('old — old')),'normal words visible private');
    word('andén').click();button('Save this word').click();win.AnFSpanishSafe.setPrivateSession(false);button('Save this word').click();
    check(writes===0&&data===snapshot,'private old tap persisted');word('ventana').click();button('Save this word').click();
    check(writes===1&&!JSON.parse(data).saved.some(x=>x.es==='andén')&&JSON.parse(data).saved.some(x=>x.es==='ventana'),'contaminated normal save');
  } else {
    if(scenario==='failwrite')fail=true;word('andén').click();button('Save this word').click();
    if(scenario==='normal'){check(writes===1&&JSON.parse(data).saved.length===2,'normal save missing')}
    else {check(data===snapshot&&writes===0,'unwanted write');check(!all(host).some(x=>x.textContent.startsWith('Saved:')),'false save');if(['privateInitial','missing','throwing'].includes(scenario))check(reads===0&&initialReads===0,'private read');}
  }
  return true;
}
const safeSrc=fs.readFileSync(path.join(root,'app','safe-links.js'),'utf8');
const failures=[];
for(const scenario of ['normal','transition','privateInitial','missing','throwing','readfail','failwrite','gamePrivate','corrupt','failedPrivateEntry','failedPrivateExit','failedSessionRead','lateFailedSessionRead','generation']){
  try { assert.ok(run(spSrc,safeSrc,scenario),scenario); console.log('PASS',scenario); }
  catch(e) { failures.push(scenario); console.log('FAIL',scenario,e.message); }
}
assert.deepStrictEqual(failures,[],'privacy clicks');

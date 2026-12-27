'use strict';
// Run the actual app's word-sheet declarations and real vocabulary/story tap
// handlers with an inert DOM, synthetic dictionary, and in-memory storage.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../app/app.js'), 'utf8');
function section(start, end) {
  const i = source.indexOf(start), j = source.indexOf(end, i + start.length);
  assert.ok(i >= 0 && j > i, `missing actual source section: ${start}`);
  return source.slice(i, j);
}
class Node {
  constructor(tag) {
    this.tagName=tag;this.children=[];this.parentNode=null;this.hidden=false;this.disabled=false;
    this.style={visibility:'visible'};this.value='';this.className='';this.attrs={};this.events={};this.text='';
    this.classList={contains:c=>this.className.split(' ').includes(c)};
  }
  get isConnected(){return this.connected===true || !!this.parentNode?.isConnected;}
  appendChild(n){if(n.tagName==='fragment'){for(const c of [...n.children])this.appendChild(c);return n;}n.parentNode=this;this.children.push(n);return n;}
  prepend(n){n.parentNode=this;this.children.unshift(n);}
  removeChild(n){this.children.splice(this.children.indexOf(n),1);n.parentNode=null;}
  contains(n){return n===this||this.children.some(c=>c.contains(n));}
  closest(){for(let n=this;n;n=n.parentNode)if(n.hidden)return n;return null;}
  getClientRects(){return this.isConnected&&!this.closest()? [{}]:[];}
  setAttribute(k,v){this.attrs[k]=v;}
  get textContent(){return this.text+this.children.map(n=>n.textContent).join('');}
  set textContent(v){this.text=String(v);for(const n of this.children)n.parentNode=null;this.children=[];}
  set innerHTML(v){this.textContent=v;}
  addEventListener(type,fn){(this.events[type] ||= []).push(fn);}
  click(){for(const fn of this.events.click||[])fn({target:this,preventDefault(){}});}
}
const root=new Node('body');root.connected=true;
const ids={};function mount(id,parent=root){const n=new Node('div');ids[id]=n;parent.appendChild(n);return n;}
const vocab=mount('view-vocab'), stories=mount('view-stories'), other=mount('view-other');
const vocabList=mount('vocab-list',vocab);mount('vocab-learned',vocab);
const storyText=mount('story-text',stories);mount('story-reader',stories);
const sheet=mount('sheet'), body=mount('sheet-body',sheet);sheet.hidden=true;
let active=vocab;vocab.className='view active';stories.className=other.className='view';
function switchTo(view){active.className='view';active=view;view.className='view active';}
function all(n){return [n,...n.children.flatMap(all)];}
function button(label){const n=all(body).find(e=>e.tagName==='button'&&e.textContent===label);assert.ok(n,label);return n;}
function hook(){return all(body).find(e=>e.tagName==='input');}
const stores={},session={},events={},spoken=[];let widgets=0,failKey=null,silent=false;
const apiStore=data=>({getItem:k=>data[k]??null,setItem:(k,v)=>{if(k===failKey)throw Error('synthetic quota');data[k]=String(v);},removeItem:k=>delete data[k]});
const sandbox={console,document:{getElementById:id=>ids[id]||null,querySelector:s=>s==='.view.active'?active:null,
  createElement:t=>new Node(t),createDocumentFragment:()=>new Node('fragment'),createTextNode:t=>{const n=new Node('#text');n.textContent=t;return n;}},
  Event:class{constructor(type){this.type=type;}},addEventListener:(type,fn)=>(events[type] ||= []).push(fn),
  dispatchEvent:e=>{if(!silent)for(const fn of events[e.type]||[])fn(e);},
  getComputedStyle:n=>n.style,localStorage:apiStore(stores),sessionStorage:apiStore(session),
  refreshProgress(){},scheduleWidgetSnapshot(){widgets++;},speak(...args){spoken.push(args);return true;}, // inert call receipt only; no audio
  state:{wordlists:{beginner:['casa','llegar']},byEs:{
    casa:{es:'casa',en:'house',pos:'noun',src:'curated'},casar:{es:'casar',en:'to marry',pos:'verb'},
    llegar:{es:'llegar',en:'to arrive',pos:'verb',src:'curated'},ser:{es:'ser',en:'to be',pos:'verb'}},
    inflected:{llego:'llegar'},examples:{casa:[['La casa es nueva.','The house is new.','curated']],llegar:[['Llegamos temprano.','We arrive early.','curated']]}}};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../app/safe-links.js'),'utf8'),sandbox);
vm.runInContext([
  section('  function norm(s)', '  /* ---------- design gate helpers'),
  section('  function onActivate(', '  function daySeed('),
  section('  function storeGet(', '  /* ----- home-screen widget snapshot'),
  section('  var WIDGET_KEYS = ', '  var widgetTimer = '),
  section('  function recordLookup(', '  function lookupCount('),
  section('  function lookupSpanish(', '  function lookupEnglish('),
  section('  function examplesFor(', '  function showResult('),
  section('  var vocabState = ', '  function renderVocabQuiz('),
  section('  function hooksGet(', '  function storyProgress('),
  section('  function tokenizeStory(', '  function openStory('),
  section('  function fsrsGet(', '  function fsrsRetrievability('),
  section('  function triageMayAct(', "  window.addEventListener('anf-private-session-change', function () {"),
  section("    window.addEventListener('anf-private-session-change', closeSheet);", "    document.querySelectorAll('[data-speak-mode]')")
].join('\n'),sandbox,{filename:'actual-app-word-sheet.js'});
const S=sandbox.AnFSpanishSafe;
const snapshot=()=>JSON.stringify(stores), saved=k=>JSON.parse(stores[k]||'{}');
const LOOKUP='anf-spanish-lookups',HOOKS='anf-spanish-hooks',FSRS='anf-spanish-fsrs';
const vocabTap=i=>vocabList.children[i].children[0];
function storyTap(word,story){storyText.textContent='';storyText.appendChild(sandbox.tokenizeStory(word,story));return storyText.children[0];}
// A real active vocabulary tap reaches the actual opener with its real source.
sandbox.renderVocab();vocabTap(0).click();assert.equal(sheet.hidden,false);
assert.match(body.textContent,/house/);assert.match(body.textContent,/La casa es nueva/);
button('Listen').click();assert.deepEqual(spoken,[['casa','es-ES',null,null,false]]);
assert.equal(saved(LOOKUP).words.casa,true);hook().value='Synthetic ordinary hook';button('Save hook').click();
assert.equal(saved(HOOKS).casa,'Synthetic ordinary hook');button('Save to Review').click();
assert.equal(saved(FSRS).casa.lemma,'casa');assert.equal(widgets,1);
// Reject inactive, hidden, detached and missing sources before lookup/write.
sandbox.closeSheet();const initial=snapshot();const staleVocab=vocabTap(1);
switchTo(other);staleVocab.click();assert.equal(sheet.hidden,true);
switchTo(vocab);vocab.hidden=true;staleVocab.click();assert.equal(sheet.hidden,true);vocab.hidden=false;
staleVocab.style.visibility='hidden';staleVocab.click();assert.equal(sheet.hidden,true);staleVocab.style.visibility='visible';
sandbox.renderVocab();staleVocab.click();assert.equal(sheet.hidden,true);
sandbox.openSheet('llegar',null);assert.equal(sheet.hidden,true);assert.equal(snapshot(),initial);
// The real story-word handler and lemmatizer retain alternate lemma navigation.
switchTo(stories);const ordinary={verbs:{}};sandbox.currentStory=ordinary;
storyTap('casas',ordinary).click();assert.match(body.textContent,/is a form of casa/);assert.match(body.textContent,/house/);
const oldAlternate=button('casar'),oldHook=button('Save hook');oldAlternate.click();assert.match(body.textContent,/to marry/);
assert.equal(body.children[0].textContent,'casar');const alternateSaved=snapshot();
oldAlternate.click();oldHook.click();assert.equal(snapshot(),alternateSaved);assert.equal(body.children[0].textContent,'casar');
// Private practice still reads definitions, but lookup, hook and Review never save.
S.setPrivateSession(true);storyTap('llegó',ordinary).click();assert.match(body.textContent,/to arrive/);
assert.match(body.textContent,/Practice saving is off/);assert.equal(hook().disabled,true);
button('Listen').click();assert.deepEqual(spoken.at(-1),['llegó','es-ES',null,null,false]);assert.equal(spoken.length,2,'fresh explicit private Listen remains available');
const privateHook=button('Save hook'),privateReview=button('Save to Review');assert.equal(privateHook.disabled,true);assert.equal(privateReview.disabled,true);
hook().value='Synthetic private';privateHook.click();privateReview.click();assert.equal(snapshot(),alternateSaved);
S.setPrivateSession(false);assert.equal(sheet.hidden,true);privateHook.click();privateReview.click();assert.equal(snapshot(),alternateSaved);
// Silent private enter/leave changes generation while the controls remain mounted.
storyTap('casas',ordinary).click();const heldAlt=button('casar'),heldHook=button('Save hook'),heldListen=button('Listen');hook().value='Synthetic stale generation';const beforeGeneration=snapshot(),spokenBeforeGeneration=spoken.length;
silent=true;S.setPrivateSession(true);S.setPrivateSession(false);silent=false;
heldHook.click();heldAlt.click();heldListen.click();assert.equal(spoken.length,spokenBeforeGeneration,'old Listen cannot speak after private generation changes');assert.equal(snapshot(),beforeGeneration);assert.equal(body.children[0].textContent,'casas');sandbox.closeSheet();
// The triage-owned story guard still prevents an old or private-generation reader from opening a sheet.
const owned=sandbox.ownTriageSession({verbs:{}});sandbox.currentStory=owned;const ownedTap=storyTap('llegó',owned);
ownedTap.click();assert.match(body.textContent,/to arrive/);const ownedSave=button('Save to Review'),ownedListen=button('Listen');
// A same-view story replacement can leave an enabled control attached to the sheet.
assert.equal(ownedSave.disabled,false);assert.equal(body.contains(ownedSave),true);
const beforeReplace=snapshot(),widgetsBeforeReplace=widgets,spokenBeforeReplace=spoken.length;
sandbox.currentStory=ordinary;ownedSave.click();ownedListen.click();
assert.equal(snapshot(),beforeReplace,'replaced triage reader cannot add a word to Review');assert.equal(widgets,widgetsBeforeReplace);
assert.equal(spoken.length,spokenBeforeReplace,'replaced triage reader cannot start speech');
sandbox.closeSheet();ownedTap.click();assert.equal(sheet.hidden,true);
sandbox.currentStory=owned;silent=true;S.setPrivateSession(true);S.setPrivateSession(false);silent=false;
const beforeTriage=snapshot();ownedTap.click();ownedSave.click();assert.equal(sheet.hidden,true);assert.equal(snapshot(),beforeTriage);
// Current ordinary retry respects storage failure and records the infinitive when it works.
sandbox.currentStory=ordinary;storyTap('llegó',ordinary).click();assert.match(body.textContent,/is a form of llegar/);
const review=button('Save to Review');const beforeQuota=snapshot(),widgetsBefore=widgets;
failKey=FSRS;review.click();assert.match(body.textContent,/not saved to Review/);assert.equal(review.disabled,false);assert.equal(snapshot(),beforeQuota);assert.equal(widgets,widgetsBefore);
failKey=null;review.click();assert.equal(saved(FSRS).llegar.lemma,'llegar');assert.equal(saved(FSRS).llego,undefined);assert.equal(widgets,widgetsBefore+1);
assert.equal((source.match(/^  function openSheet\(/gm)||[]).length,1,'one real opener, no shadowing declaration');
console.log('word sheet owner: active source, alternate lemma, private generation, triage and stale saves PASS');

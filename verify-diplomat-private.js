/* Synthetic DOM, storage and speech: no real data or network. */
const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const src = fs.readFileSync(__dirname + '/app/diplomat-drill.js','utf8');
const safe = fs.readFileSync(__dirname + '/app/safe-links.js','utf8');
const key = 'anf-spanish-diplomat-v1';
function fixture(privateAtStart = false) {
  let local = { [key]: JSON.stringify({said:{0:true},units:{1:true},days:['2026-01-01'],mins:42,pick:'saved-example'}) };
  let session = privateAtStart ? {'anf-spanish-private-session':'1'} : {}, fail = false, failLocal = false, writes = 0, reads=0, calls=[], timers=[], events={};
  class Element {
    constructor(tag) { this.tag=tag; this.children=[];this.style={};this.events={};this.attrs={};this.textContent='';this.value=''; }
    appendChild(n) { this.children.push(n);n.parentNode=this;return n; }
    setAttribute(k,v){this.attrs[k]=v;}
    addEventListener(k,f){this.events[k]=f;}
    remove(){this.parentNode.children=this.parentNode.children.filter(n=>n!==this);}
    pause(){}
    play(){}
    click(){this.events.click?.();}
    change(v){this.value=v;this.events.change?.();}
  }
  const body = new Element('body');
  function find(pred,n=body){if(pred(n))return n;for(const c of n.children){const r=find(pred,c);if(r)return r;}}
  const ctx = {
    document:{body,readyState:'complete',createElement:t=>new Element(t),createTextNode:t=>Object.assign(new Element('#text'),{textContent:t}),getElementById:id=>find(n=>n.id===id)},
    localStorage:{getItem:k=>{if(k===key)reads++;if(failLocal)throw Error('storage');return local[k]||null;},setItem:(k,v)=>{if(k===key)writes++;local[k]=v;}},
    sessionStorage:{getItem:k=>{if(fail)throw Error('read');return session[k]||null;},setItem:(k,v)=>{session[k]=v;},removeItem:k=>{delete session[k];}},
    Event:function(type){this.type=type;},addEventListener:(k,f)=>(events[k]??=new Set()).add(f),removeEventListener:(k,f)=>events[k]?.delete(f),dispatchEvent:e=>[...(events[e.type]||[])].forEach(f=>f()),
    SpeechSynthesisUtterance:function(t){this.text=t;},
    speechSynthesis:{getVoices:()=>[{lang:'es-MX',localService:false}],speak:u=>calls.push(u),cancel:()=>{}},
    setTimeout:f=>{timers.push(f);return timers.length;},setInterval:f=>{timers.push(f);return timers.length;},clearInterval:()=>{},
    URL
  };
  ctx.window=ctx; vm.createContext(ctx);vm.runInContext(safe,ctx);vm.runInContext(src,ctx);
  return {ctx,find,local,calls,timers,fail:()=>{fail=true;},failLocal:()=>{failLocal=true;},writes:()=>writes,reads:()=>reads,
    input:label=>find(n=>n.attrs['aria-label']===label),btn:t=>find(n=>n.tag==='button'&&n.textContent===t)};
}
{
 const f=fixture(true);
 assert.equal(f.reads(),0);assert.equal(f.writes(),0);
 assert.equal(f.input('Language you would pick next').value,'');
 f.btn('I said it out loud').click();f.input('Unit 1 done').click();f.input('Minutes of study a day').change('50');f.input('Language you would pick next').change('private-example');
 assert.equal(f.writes(),0);
 f.btn('Play').click();assert.equal(f.calls.length,0);
 f.ctx.AnFSpanishSafe.setPrivateSession(false);
 assert.equal(f.input('Language you would pick next').value,'saved-example');
 assert.equal(f.input('Minutes of study a day').value,42);
 assert.equal(f.writes(),0);
 f.input('Language you would pick next').change('ordinary-example');assert.equal(f.writes(),1);
 assert.equal(JSON.parse(f.local[key]).pick,'ordinary-example');
}
{
 const f=fixture();f.btn('Play').click();assert.equal(f.calls.length,1);
 const pending=f.calls[0]; f.btn('Stop').click(); pending.onend();f.timers.forEach(t=>t());
 assert.equal(f.find(n=>n.textContent==='Stopped.').textContent,'Stopped.');
 assert.equal(f.find(n=>n.textContent.includes('Your turn — repeat out loud')),undefined);
 f.ctx.AnFSpanishSafe.setPrivateSession(true);
 assert.equal(f.input('Language you would pick next').value,'');
 f.ctx.speechSynthesis.getVoices=()=>[{lang:'es-MX',localService:true}];
 f.btn('Play').click();assert.equal(f.calls.length,2);assert.equal(f.calls[1].voice.localService,true);
 f.ctx.AnFSpanishSafe.setPrivateSession(false);
 f.calls[1].onerror();assert.equal(f.find(n=>n.textContent.includes('Your turn — repeat out loud')),undefined);
}
{
 const f=fixture();const old=f.input('Language you would pick next');f.fail();old.change('forbidden-example');
 assert.equal(f.writes(),0);assert.equal(f.input('Language you would pick next').value,'');
 f.input('Language you would pick next').change('transient-example');assert.equal(f.writes(),0);
}
console.log('PASS private mount, transitions, storage failure, ordinary persistence, speech-local selection and stale callbacks');

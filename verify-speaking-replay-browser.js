'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.ANF_CHROMIUM,args:['--no-sandbox']});
for(const width of [1280,390]){
 const c=await b.newContext({viewport:{width,height:844}});await c.route(/^https?:\/\//,r=>r.abort());await c.addInitScript(()=>{window.starts=[];window.fakeVoices=['es-MX','es-ES','es-AR'].flatMap(lang=>[{lang,localService:false},{lang,localService:true}]);window.SpeechRecognition=class{start(){window.starts.push({lang:this.lang,disclosed:document.querySelector('#speaking-replay-card').textContent.includes('may send audio to its provider')}); window.pendingFakeResult=()=>this.onresult?.({results:[[{transcript:'Synthetic fake speech'}]]}); if(!window.delayFakeResult)window.pendingFakeResult();}};Object.defineProperty(window,"speechSynthesis",{value:{getVoices(){return window.fakeVoices},cancel(){},speak(u){window.cue=u.lang;window.cuedVoice=u.voice;window.cueCount=(window.cueCount||0)+1}},configurable:true});window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};});
 const p=await c.newPage();await p.goto(pathToFileURL(path.resolve('anf-spanish.html')).href);
 await p.evaluate(()=>{document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));document.querySelector('#view-pronun').classList.add('active');});
 const card=p.locator('#speaking-replay-card'), target=card.getByLabel('Target sentence'),heard=card.getByLabel('What you said'),save=card.getByRole('button',{name:'Save attempt'});await card.waitFor({state:'visible'});
 const notice=card.getByText('Typing stays on this device.',{exact:false});
 await notice.evaluate(n=>n.scrollIntoView({block:'center'}));
 assert.equal(await notice.evaluate(n=>{const r=n.getBoundingClientRect(),mic=n.nextElementSibling.querySelector('button').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&mic.top>=0&&mic.bottom<=innerHeight&&[r.left+4,r.right-4].every(x=>[r.top+4,r.bottom-4].every(y=>n.contains(document.elementFromPoint(x,y))));}),true,'warning and mic visible together');
 if(process.env.ANF_REPLAY_SHOTS)await p.screenshot({path:path.join(process.env.ANF_REPLAY_SHOTS,width+'-notice.png')});
 await p.evaluate(()=>{AnFSpanishSafe.setPrivateSession(true);AnFSpanishSafe.setPrivateSession(false)});
 await target.fill('Fresh ordinary target');await heard.fill('Fresh ordinary heard');await save.click();
 const initial=await p.evaluate(()=>localStorage.getItem('anf-replay-attempts-v1'));assert.match(initial,/Fresh ordinary heard/);
 for(const [choice,lang] of [['mx','es-MX'],['es','es-ES'],['ar','es-AR']]) {
  await p.evaluate(v=>localStorage.setItem('anf-spanish-voice',v),choice);
  await card.getByRole('button',{name:'Say it (mic)'}).click();await card.getByRole('button',{name:'Hear target (device voice)'}).click();
  assert.deepEqual(await p.evaluate(()=>starts.at(-1)),{lang,disclosed:true}); assert.equal(await p.evaluate(()=>cue),lang);assert.equal(await p.evaluate(()=>cuedVoice.localService),true);
 }
 const cues=await p.evaluate(()=>{window.fakeVoices=[{lang:'es-AR',localService:false},{lang:'es-MX',localService:true}];return cueCount});
 await card.getByRole('button',{name:'Hear target (device voice)'}).click();assert.equal(await p.evaluate(()=>cueCount),cues);assert.match(await card.getByRole('status').innerText(),/No matching local/);
 await card.getByRole('button',{name:'Replay timeline'}).click();assert.equal(await p.evaluate(()=>cueCount),cues);assert.match(await card.getByRole('status').innerText(),/Visual replay only/);
 await card.locator('.replay-span').first().click();assert.equal(await p.evaluate(()=>cueCount),cues);assert.match(await card.getByRole('status').innerText(),/No matching local/);
 await p.evaluate(()=>window.fakeVoices=[]);await card.getByRole('button',{name:'Hear target (device voice)'}).click();assert.equal(await p.evaluate(()=>cueCount),cues);
 await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(true));await target.fill('Private synthetic target');await heard.fill('Private synthetic heard');await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(false));await save.click();assert.equal(await p.evaluate(()=>localStorage.getItem('anf-replay-attempts-v1')),initial);
 assert.match(await card.getByRole('status').innerText(),/preview only/);
 await target.fill('Ordinary synthetic target');await heard.fill('Ordinary synthetic heard');await save.click();let stored=await p.evaluate(()=>localStorage.getItem('anf-replay-attempts-v1'));assert.match(stored,/Ordinary synthetic heard/);assert.doesNotMatch(stored,/Private synthetic/);assert.equal(JSON.parse(stored)[0].durationMs,0);
 await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(true));await target.fill('Active private target');await heard.fill('Active private heard');await save.click();assert.equal(await p.evaluate(()=>localStorage.getItem('anf-replay-attempts-v1')),stored);
 await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(false));
 await target.fill('Fresh after preview target');await heard.fill('Fresh after preview heard');await save.click();stored=await p.evaluate(()=>localStorage.getItem('anf-replay-attempts-v1'));assert.match(stored,/Fresh after preview heard/);assert.doesNotMatch(stored,/Active private/);
 await p.evaluate(()=>window.delayFakeResult=true);await card.getByRole('button',{name:'Say it (mic)'}).click();await p.evaluate(()=>{AnFSpanishSafe.setPrivateSession(true);AnFSpanishSafe.setPrivateSession(false);window.pendingFakeResult()});await target.fill('Delayed mic target');await save.click();assert.equal(await p.evaluate(()=>localStorage.getItem('anf-replay-attempts-v1')),stored);
 await p.evaluate(()=>window.pendingFakeResult());assert.equal(await heard.inputValue(),'','stale recognizer callback discarded after save');
 await p.evaluate(()=>{delete window.AnFSpanishSafe});await target.fill('Missing helper target');await heard.fill('Missing helper heard');await save.click();assert.equal(await p.evaluate(()=>localStorage.getItem('anf-replay-attempts-v1')),stored);
 if(process.env.ANF_REPLAY_SHOTS){await card.scrollIntoViewIfNeeded();await p.screenshot({path:path.join(process.env.ANF_REPLAY_SHOTS,width+'.png')});}
 await p.reload();assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('anf-replay-attempts-v1')).length),3);await c.close();console.log(width+' passed');
}await b.close()})().catch(e=>{console.error(e);process.exit(1)});

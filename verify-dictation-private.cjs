const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),http=require('node:http'),{pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const root=path.resolve(process.argv[2]||'dictation133-composed'),baseline=process.env.ANF_BASELINE;
let dir=path.join(root,'app'),seal=false,served=0;
const server=http.createServer((q,r)=>{if(seal){r.destroy();return;}const f=path.resolve(dir,'.'+(q.url==='/'?'/index.html':new URL(q.url,'http://local').pathname));if(!f.startsWith(dir+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404).end();return;}served++;r.writeHead(200,{'Content-Type':({'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'})[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(f).pipe(r);});
const version=d=>fs.readFileSync(path.join(d,'sw.js'),'utf8').match(/var CACHE = '([^']+)'/)[1];
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port; const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox']});try{
for(const width of [1280,390]){
 dir=baseline||path.join(root,'app');seal=false;const c=await b.newContext({viewport:{width,height:900},hasTouch:width===390,serviceWorkers:baseline?'allow':'block'});await c.route('**/*',r=>(r.request().url().startsWith('file:')||r.request().url().startsWith(origin+'/'))?r.continue():r.abort());await c.addInitScript(()=>{window.said=[];window.utterances=[];window.cancels=0;window.localVoice=false;window.stops=0;window.recordStarts=0;window.recorders=[];Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia(){return new Promise(r=>window.resolveMic=()=>r({getTracks:()=>[{stop(){stops++}}]}))}}});window.MediaRecorder=class{constructor(){this.state='inactive';recorders.push(this)}start(){this.state='recording';recordStarts++}stop(){this.state='inactive';this.onstop?.()}};window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{name:localVoice?'Local':'Remote',lang:'es-ES',localService:localVoice}],cancel(){cancels++},speak(u){said.push(u.text);utterances.push(u)}}});});
 const p=await c.newPage();p.setDefaultTimeout(5000);p.on("pageerror",e=>console.log("pageerror",e.message));await p.goto(baseline?origin:pathToFileURL(path.resolve(root,'anf-spanish.html')).href);
 if(baseline){const old=version(baseline),next=version(path.join(root,'app'));await p.waitForFunction(()=>!!navigator.serviceWorker.controller);assert((await p.evaluate(()=>caches.keys())).includes(old));dir=path.join(root,'app');await p.evaluate(async()=>{let r=await navigator.serviceWorker.getRegistration();await r.update()});for(let i=0;i<100;i++){const ready=await p.evaluate(async([old,next])=>{let r=await navigator.serviceWorker.getRegistration(),ks=await caches.keys();return !!navigator.serviceWorker.controller&&!!r.active&&!r.waiting&&!r.installing&&ks.includes(next)&&!ks.includes(old)},[old,next]).catch(()=>false);if(ready)break;if(i===99)throw Error('activation');await p.waitForTimeout(250);}await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof AnFSpanishSafe?.privateSessionGeneration==='function');console.log(width,'warm',old,'→',next,'cache entries',await p.evaluate(async next=>(await(await caches.open(next)).keys()).length,next));seal=true;await p.reload({waitUntil:'domcontentloaded'});}
 const beforeServed=served;
 const tap=async l=>width===390?l.tap():l.click();
 const goto=async()=>{await tap(p.locator('button[data-view=explore]'));await tap(p.locator('button[data-view=more]'));await tap(p.locator('button[data-goto=listen]'));await p.locator('#view-listen.active').waitFor();};

 const snap=()=>p.evaluate(()=>({struggles:localStorage.getItem('anf-spanish-struggled'),deck:localStorage.getItem('anf-spanish-fsrs'),score:localStorage.getItem('anf-spanish-listen'),export:JSON.stringify(AnFProgressBackup.exportProgress(localStorage,Date.UTC(2026,11,24)).file)}));
 const start=async()=>tap(p.getByRole('button',{name:/Start a round|New round/}));
 const wrong=async()=>{await p.getByRole('textbox',{name:'Type the sentence you heard'}).fill('zz fixture wrong');await tap(p.getByRole('button',{name:'Check',exact:true}));};
 const next=async()=>tap(p.getByRole('button',{name:/Next sentence|See my score/}));
 const save=()=>p.getByRole('button',{name:/Save missed words to Review/});
 await goto(); await p.locator('input[name=listen-set][value=market]').check(); await start(); await wrong();
 assert.equal(JSON.parse((await snap()).struggles).length,1);
 await tap(save());assert(Object.keys(JSON.parse((await snap()).deck)).length>0);
 await next();for(let i=1;i<5;i++){await wrong();await next();}
 assert.equal(JSON.parse((await snap()).score).rounds,1);
 await start();await wrong();
 const ordinary=await snap();
 await p.evaluate(()=>{window.oldSave=[...document.querySelectorAll('#listen-body button')].find(b=>b.textContent.startsWith('Save missed'));AnFSpanishSafe.setPrivateSession(true);});
 await tap(save());assert.deepEqual(await snap(),ordinary);
 await next();for(let i=1;i<5;i++){await wrong();await next();}
 assert.deepEqual(await snap(),ordinary);
 await tap(p.locator('button[data-view=more]'));await tap(p.locator('#clear-struggled'));assert.deepEqual(await snap(),ordinary);
 await p.evaluate(()=>{window.oldClear=document.querySelector('#clear-struggled');AnFSpanishSafe.setPrivateSession(false);oldClear.click();oldSave.click();});
 assert.deepEqual(await snap(),ordinary);
 await goto();await p.locator('input[name=listen-set][value=transport]').check();await start();await wrong();
 const prior=await snap();
 await p.evaluate(()=>{window.orig=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='anf-spanish-fsrs'||k==='anf-spanish-listen'||k==='anf-spanish-struggled')throw Error('quota');return orig.call(this,k,v)};});
 await tap(save());assert.match(await p.locator('#listen-body').textContent(),/Not saved/);assert.deepEqual(await snap(),prior);
 await p.screenshot({path:path.join(root,'dictation-'+width+'.png')});
 await next();await wrong();assert.match(await p.locator('#listen-body').textContent(),/Not remembered|remembered locally/);
 assert.equal(await p.getByRole('textbox',{name:'Type the sentence you heard'}).inputValue(),'zz fixture wrong');
 await p.evaluate(()=>Storage.prototype.setItem=orig);await tap(p.getByRole('button',{name:'Check',exact:true}));assert.match(await p.locator('#listen-body').textContent(),/remembered locally/);
 await p.evaluate(()=>{Storage.prototype.setItem=function(k,v){if(k==='anf-spanish-listen')throw Error('quota');return orig.call(this,k,v)};});
 await next();for(let i=2;i<5;i++){await wrong();await next();}
 assert.match(await p.locator('#listen-body').textContent(),/Score not saved/);assert.equal((await snap()).score,prior.score);
 await p.evaluate(()=>Storage.prototype.setItem=orig);
 await tap(p.getByRole('button',{name:'Retry score save'}));
 assert.equal(JSON.parse((await snap()).score).rounds,2);
 await tap(p.locator('button[data-view=more]'));const beforeClear=await snap();
 await p.evaluate(()=>{Storage.prototype.setItem=function(k,v){if(k==='anf-spanish-struggled')throw Error('quota');return orig.call(this,k,v)}});
 await tap(p.locator('#clear-struggled'));assert.match(await p.locator('#clear-struggled').textContent(),/Not cleared/);assert.deepEqual(await snap(),beforeClear);
 await p.evaluate(()=>Storage.prototype.setItem=orig);await tap(p.locator('#clear-struggled'));assert.equal((await snap()).struggles,'[]');
 const last=await snap(); await p.evaluate(()=>delete window.AnFSpanishSafe); await goto();await start();await wrong();await tap(save());assert.deepEqual(await snap(),last);
 if(seal)assert.equal(served,beforeServed);
 console.log(width,'actual round, private/stale clear, full export invariant, atomic missed words, quota score retry, missing helper PASS');await c.close();
}
}finally{await b.close();server.close();}})().catch(e=>{console.error(e);process.exitCode=1;server.close();});

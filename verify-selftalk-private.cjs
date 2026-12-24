const assert = require('node:assert/strict'), {chromium} = require('playwright'), path=require('node:path'), fs=require('node:fs'),http=require('node:http');
const baseline=process.env.ANF_BASELINE, root=path.resolve('app');let dir=root,seal=false,served=0;
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'};
const server=http.createServer((q,r)=>{if(seal){r.destroy();return;}const f=path.resolve(dir,'.'+(q.url==='/'?'/index.html':new URL(q.url,'http://local').pathname));if(!f.startsWith(dir+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404).end();return;}served++;r.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(f).pipe(r);});
const version=d=>fs.readFileSync(path.join(d,'sw.js'),'utf8').match(/var CACHE = '([^']+)'/)[1];
(async()=>{
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
const browser = await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox']});
try {
for (const width of [1280,390]) { dir=baseline||root;seal=false;
 const c=await browser.newContext({viewport:{width,height:900},isMobile:width===390,hasTouch:width===390,serviceWorkers:baseline?'allow':'block'});
 await c.route('**/*',r=>r.request().url().startsWith('file:')||r.request().url().startsWith(origin+'/')?r.continue():r.abort());
 await c.addInitScript(()=>{window.starts=0;window.recs=[];window.SpeechRecognition=class {constructor(){recs.push(this);} start(){starts++;} abort(){this.aborted=true;}};window.trackStops=0;window.streamCalls=0;window.recordTicks=[];
 const si=window.setInterval;window.setInterval=function(fn,ms,...args){if(ms===1000&&String(fn).includes('current.left'))recordTicks.push(fn);return si(fn,ms,...args)};
 Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia(){streamCalls++;return new Promise(resolve=>window.finishPermission=()=>resolve({getTracks:()=>[{stop(){trackStops++;}}]}));}},configurable:true});
 window.MediaRecorder=class{constructor(){if(window.recFailure==='constructor')throw Error('fixture constructor');this.state='inactive';this.mimeType='audio/webm';}start(){if(window.recFailure==='start')throw Error('fixture start');this.state='recording';}stop(){this.state='inactive';if(this.onstop)this.onstop();}};
 window.origGet=Storage.prototype.getItem;Storage.prototype.getItem=function(k){if(window.blockRead===k)throw Error('fixture read');return origGet.call(this,k)};
 window.origSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(window.blockKey===k)throw new DOMException('fixture quota','QuotaExceededError');return origSet.call(this,k,v)}});
 const p=await c.newPage();
 let denyConfirm=false;p.on('dialog',d=>{assert.match(d.message(),/may send microphone audio/);if(denyConfirm)d.dismiss();else d.accept()}); const tap=async l=>width===390?l.tap():l.click();
 await p.goto(baseline?origin:'file://'+path.resolve('anf-spanish.html'));
 if(baseline){
  async function poll(check){for(let i=0;i<100;i++){if(await p.evaluate(check).catch(()=>false))return;await p.waitForTimeout(200);}throw Error('activation timeout');}
  const old=version(baseline), next=version(root);
  await poll(async()=>!!navigator.serviceWorker.controller);
  assert.ok((await p.evaluate(()=>caches.keys())).includes(old));dir=root;
  await p.evaluate(async()=>{let r=await navigator.serviceWorker.getRegistration();await r.update();});
  for(let i=0;i<100;i++){let ready=await p.evaluate(async([old,next])=>{let r=await navigator.serviceWorker.getRegistration();let ks=await caches.keys();return !!navigator.serviceWorker.controller && !!r.active && !r.waiting && !r.installing && ks.includes(next)&&!ks.includes(old)},[old,next]).catch(()=>false);if(ready)break;if(i===99)throw Error('upgrade timeout');await p.waitForTimeout(250);}
  await p.reload({waitUntil:'domcontentloaded'});
  await poll(()=>typeof AnFSpanishSafe?.privateSessionGeneration==='function');
  let cache=await p.evaluate(async next=>(await (await caches.open(next)).keys()).length,next);
  seal=true; await p.reload({waitUntil:'domcontentloaded'});
  console.log(width,'warm',old,'→',next,'cache entries',cache,'origin sealed');
 }
 const beforeServed=served;
 await tap(p.locator('button[data-view=selftalk]'));
 const entry=p.locator('#selftalk-input'), save=p.locator('#selftalk-save'), gap=p.locator('#gap-log input').first(), es=p.locator('#gap-log input').nth(1);
 await entry.fill('ordinary fixture');await tap(save);assert.match(await p.locator('#selftalk-entries').textContent(),/ordinary fixture/);
 await gap.fill('ordinary gap');await es.fill('palabra ficticia');await tap(p.locator('#gap-save'));await tap(p.locator('#gap-log button').first());
 const snap=()=>p.evaluate(()=>({entry:localStorage.getItem('anf-spanish-selftalk'),gap:localStorage.getItem('anf-spanish-gaplog'),review:localStorage.getItem('anf-spanish-fsrs'),file:JSON.stringify(AnFProgressBackup.exportProgress(localStorage,Date.UTC(2026,11,24)).file)}));
 await p.evaluate(()=>localStorage.setItem('anf-spanish-voice','ar'));const before=await snap();
 denyConfirm=true;await tap(p.locator('#selftalk-mic'));assert.equal(await p.evaluate(()=>starts),0);
 denyConfirm=false;await tap(p.locator('#selftalk-mic'));
 assert.equal(await p.evaluate(()=>starts),1);
 assert.equal(await p.evaluate(()=>recs[0].lang),'es-AR');
 await p.evaluate(()=>recs[0].onresult({results:[[{transcript:'ordinary mock result'}]]}));
 assert.equal(await entry.inputValue(),'ordinary mock result');
 await p.evaluate(()=>{window.oldSave=document.querySelector('#selftalk-save');window.oldGap=document.querySelector('#gap-save');window.oldReview=document.querySelector('#gap-log button');AnFSpanishSafe.setPrivateSession(true)});
 await p.waitForTimeout(100);
 await entry.fill('private entry');await tap(save);await gap.fill('private gap');await es.fill('privado');await tap(p.locator('#gap-save'));await tap(p.locator('#gap-log button').first());
 assert.equal(await p.locator('#selftalk-mic').isDisabled(),true);
 await p.evaluate(()=>{recs[0].onresult({results:[[{transcript:'late fake'}]]});oldSave.click();oldGap.click();oldReview.click();AnFSpanishSafe.setPrivateSession(false)});
 await p.waitForTimeout(100);
 assert.equal(await entry.inputValue(),'');assert.deepEqual(await snap(),before);
 await entry.fill('retry fixture');await p.evaluate(()=>blockKey='anf-spanish-selftalk');await tap(save);
 assert.equal(await entry.inputValue(),'retry fixture');assert.match(await p.locator('#selftalk-mic-note').textContent(),/Not saved/);
 await p.screenshot({path:path.resolve('selftalk-'+width+'.png')});
 await p.evaluate(()=>blockKey='');await tap(save);assert.match(await p.locator('#selftalk-entries').textContent(),/retry fixture/);
 await gap.fill('retry gap');await p.evaluate(()=>blockKey='anf-spanish-gaplog');await tap(p.locator('#gap-save'));assert.equal(await gap.inputValue(),'retry gap');assert.match(await p.locator('#gap-note').textContent(),/Not saved/);
 await p.evaluate(()=>blockKey='');await tap(p.locator('#gap-save'));assert.match(await p.locator('#gap-note').textContent(),/Saved/);
 await gap.fill('read retry');await p.evaluate(()=>blockRead='anf-spanish-gaplog');await tap(p.locator('#gap-save'));assert.equal(await gap.inputValue(),'read retry');assert.match(await p.locator('#gap-note').textContent(),/Not saved/);await p.evaluate(()=>blockRead='');
 await tap(p.locator('#selftalk-rec'));assert.equal(await p.evaluate(()=>streamCalls),1);await tap(p.locator('button[data-view=explore]'));await p.evaluate(()=>finishPermission());await p.waitForTimeout(100);assert.equal(await p.evaluate(()=>trackStops),1);
 await tap(p.locator('button[data-view=selftalk]'));await tap(p.locator('#selftalk-rec'));await p.evaluate(()=>finishPermission());await p.locator('#selftalk-rec').waitFor();await p.waitForTimeout(100);assert.match(await p.locator('#selftalk-rec').textContent(),/Stop recording/);await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(true));await p.waitForTimeout(100);assert.equal(await p.locator('#selftalk-rec-play').isHidden(),true);assert.ok(await p.evaluate(()=>trackStops>=2));await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(false));await p.waitForTimeout(100);
 await tap(p.locator('#selftalk-rec'));await p.evaluate(()=>finishPermission());await p.waitForTimeout(100);await p.evaluate(()=>recordTicks[0]());assert.match(await p.locator('#selftalk-rec').textContent(),/Stop recording/);await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(true));await p.waitForTimeout(100);await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(false));await p.waitForTimeout(100);
 for (const failure of ['constructor','start']) {
  await p.evaluate(f=>{recFailure=f;window.priorStops=trackStops},failure);await tap(p.locator('#selftalk-rec'));await p.evaluate(()=>finishPermission());await p.waitForTimeout(100);assert.ok(await p.evaluate(()=>trackStops>priorStops));assert.match(await p.locator('#selftalk-rec-note').textContent(),/not available/);
 }
 await p.evaluate(()=>recFailure='');
 await p.evaluate(()=>{window.missingBefore=localStorage.getItem('anf-spanish-selftalk');delete window.AnFSpanishSafe});await entry.fill('missing guard');await tap(save);
 assert.equal(await p.evaluate(()=>localStorage.getItem('anf-spanish-selftalk')),await p.evaluate(()=>missingBefore));
 console.log(width,'actual Talk clicks, Private/export invariant, delayed and stale controls, quota retry, missing guard, fake speech only PASS');
 if(seal)assert.equal(served,beforeServed);await c.close();
}
}finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});

'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),http=require('node:http'),{pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const root=path.resolve(process.argv[2]||'.'),baseline=process.env.ANF_BASELINE,fixture=process.env.ANF_SILENT_VIDEO||'/tmp/dot-caption140-silent.webm';
let dir=path.join(root,'app'),seal=false,served=0,attempts=[];
const server=http.createServer((q,r)=>{if(seal){attempts.push(q.url);r.destroy();return;}const f=path.resolve(dir,'.'+(q.url==='/'?'/index.html':new URL(q.url,'http://local').pathname));if(!f.startsWith(dir+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404).end();return;}served++;r.writeHead(200,{'Content-Type':({'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'})[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(f).pipe(r);});
const version=d=>fs.readFileSync(path.join(d,'sw.js'),'utf8').match(/var CACHE = '([^']+)'/)[1];
const vtt=(name,text)=>({name,mimeType:'text/vtt',buffer:Buffer.from(text)});
const es=vtt('es.vtt','WEBVTT\n\n00:00.000 --> 00:02.000\n¿Dónde está la llave?\n\n00:02.000 --> 00:04.000\nEstá sobre la mesa.');
const en=vtt('en.vtt','WEBVTT\n\n00:00.500 --> 00:02.500\nWhere is the key?\n\n00:02.500 --> 00:04.000\nIt is on the table.');
(async()=>{
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox']});
try{
for(const width of [1280,390]){
 dir=baseline||path.join(root,'app');seal=false;
 const c=await b.newContext({viewport:{width,height:900},hasTouch:width===390,colorScheme:width===390?'dark':'light',serviceWorkers:baseline?'allow':'block'});
 const external=[];await c.route('**/*',r=>{const u=r.request().url();if(u.startsWith('file:')||u.startsWith(origin+'/')||u.startsWith('blob:'))return r.continue();external.push(u);return r.abort()});
 const p=await c.newPage();p.setDefaultTimeout(20000);
 await p.goto(baseline?origin:pathToFileURL(path.resolve(root,'anf-spanish.html')).href);
 if(baseline){
   const old=version(baseline),next=version(path.join(root,'app'));
   await p.waitForFunction(()=>!!navigator.serviceWorker.controller);assert((await p.evaluate(()=>caches.keys())).includes(old));
   dir=path.join(root,'app');await p.evaluate(async()=>{let r=await navigator.serviceWorker.getRegistration();await r.update()});
   for(let i=0;i<100;i++){const ready=await p.evaluate(async([old,next])=>{let r=await navigator.serviceWorker.getRegistration(),ks=await caches.keys();return !!navigator.serviceWorker.controller&&!!r.active&&!r.waiting&&!r.installing&&ks.includes(next)&&!ks.includes(old)},[old,next]).catch(()=>false);if(ready)break;if(i===99)throw Error('activation');await p.waitForTimeout(250);}
   await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('#dual-captions-card',{state:'attached'});
   console.log(width,'warm',old,'→',next,'cache entries',await p.evaluate(async next=>(await(await caches.open(next)).keys()).length,next));
   seal=true;await p.reload({waitUntil:'domcontentloaded'});
 }
 const tap=async l=>width===390?l.tap():l.click(), nav=name=>tap(p.locator('button[data-view='+name+']'));
 await nav('learn');const card=p.locator('#dual-captions-card'),video=card.locator('video'), inputs=card.locator('input[type=file]'),sp=card.locator('p[lang=es]'),eng=card.locator('p[lang=en]'),replay=card.getByRole('button',{name:'Replay current Spanish cue once'});
 const snap=()=>p.evaluate(()=>JSON.stringify(AnFProgressBackup.exportProgress(localStorage,Date.UTC(2026,11,24)).file));const before=await snap(),beforeServed=served,beforeAttempts=attempts.length;
 await p.evaluate(()=>{window.revoked=[];const revoke=URL.revokeObjectURL.bind(URL);URL.revokeObjectURL=s=>{revoked.push(s);revoke(s)}});
 await tap(card.locator('summary'));assert(await inputs.nth(1).isDisabled());assert((await inputs.evaluateAll(xs=>xs.map(x=>[x.getBoundingClientRect().height,parseFloat(getComputedStyle(x,'::file-selector-button').minHeight)]))).every(([a,b])=>a>=44&&b>=44));
 await inputs.nth(0).setInputFiles(fixture);await p.waitForFunction(()=>document.querySelector('#dual-captions-card video').readyState>=1);assert(await video.evaluate(v=>v.paused));
 await inputs.nth(1).setInputFiles(es);await inputs.nth(2).setInputFiles(en);await p.waitForFunction(()=>document.querySelector('#dual-captions-card p[lang=es]').textContent.includes('llave'));
 const seek=async t=>{await video.evaluate((v,t)=>v.currentTime=t,t);await p.waitForFunction(()=>!document.querySelector('#dual-captions-card video').seeking)};
 await seek(2.2);assert.equal(await sp.textContent(),'Está sobre la mesa.');assert.equal(await eng.textContent(),'Where is the key?');
 await seek(2.8);assert.equal(await eng.textContent(),'It is on the table.');
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const theme of ['light','dark']){await p.emulateMedia({colorScheme:theme});await card.evaluate(n=>n.scrollIntoView({block:'center'}));await p.waitForTimeout(250);await card.screenshot({path:path.join(root,(baseline?'warm':'single')+'-caption-'+width+'-'+theme+'.png')});}
 await replay.evaluate(n=>n.scrollIntoView({block:'center'}));assert(await replay.evaluate(n=>{const r=n.getBoundingClientRect();return r.height>=44&&n.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));}));await tap(replay);await p.waitForFunction(()=>!document.querySelector('#dual-captions-card video').paused);await p.waitForFunction(()=>document.querySelector('#dual-captions-card video').paused);const stop=await video.evaluate(v=>v.currentTime);assert(stop>=3.9&&stop<4.4,stop);await p.waitForTimeout(250);assert.equal(await video.evaluate(v=>v.currentTime),stop);
 await inputs.nth(2).setInputFiles(vtt('bad.vtt','invalid'));await p.waitForFunction(()=>document.querySelector('#dual-captions-card').textContent.includes('Could not load captions'));assert.equal(await eng.textContent(),'—');
 await seek(1);await inputs.nth(2).setInputFiles(vtt('literal.vtt','WEBVTT\n\n00:00.000 --> 00:02.000\n<img src=x>'));await p.waitForFunction(()=>document.querySelector('#dual-captions-card p[lang=en]').textContent==='<img src=x>');assert.equal(await eng.locator('img').count(),0);
 await p.evaluate(()=>{const original=File.prototype.text;File.prototype.text=function(){if(this.name==='stale.vtt')return new Promise(resolve=>window.finishStale=resolve);return original.call(this)};});
 await inputs.nth(2).setInputFiles(vtt('stale.vtt','WEBVTT\n\n00:00.000 --> 00:02.000\nStale private caption'));await p.waitForFunction(()=>typeof finishStale==='function');
 const old=await video.getAttribute('src');await inputs.nth(0).setInputFiles({name:'replacement.webm',mimeType:'video/webm',buffer:fs.readFileSync(fixture)});await p.waitForFunction(()=>document.querySelector('#dual-captions-card video').readyState>=1);assert.equal(await sp.textContent(),'—');assert.equal(await eng.textContent(),'—');assert(await p.evaluate(old=>revoked.includes(old),old));await p.evaluate(()=>{finishStale('WEBVTT\n\n00:00.000 --> 00:02.000\nStale private caption');delete window.finishStale});await p.waitForTimeout(100);assert.equal(await eng.textContent(),'—');
 await inputs.nth(1).setInputFiles(es);await p.waitForFunction(()=>document.querySelector('#dual-captions-card p[lang=es]').textContent.includes('llave'));
 await p.evaluate(()=>{const original=File.prototype.text;File.prototype.text=function(){if(this.name==='stale.vtt')return new Promise(resolve=>window.finishStale=resolve);return original.call(this)};});
 await inputs.nth(2).setInputFiles(vtt('stale.vtt','WEBVTT\n\n00:00.000 --> 00:02.000\nStale private caption'));await p.waitForFunction(()=>typeof finishStale==='function');
 const second=await video.getAttribute('src');await tap(card.locator('summary'));await tap(card.locator('summary'));await p.evaluate(()=>finishStale('WEBVTT\n\n00:00.000 --> 00:02.000\nStale private caption'));await p.waitForTimeout(100);assert.equal(await eng.textContent(),'—');assert(!(await card.textContent()).includes('Stale private caption'));assert.notEqual(await card.getAttribute('open'),null);assert(await p.evaluate(old=>revoked.includes(old),second));await nav('explore');await nav('learn');assert.equal(await card.getAttribute('open'),null);assert.equal(await sp.textContent(),'—');assert.equal(await snap(),before);
 if(seal){assert.equal(served,beforeServed);assert.equal(attempts.slice(beforeAttempts).filter(u=>u!=='/sw.js').length,0);}
 assert.equal(external.filter(u=>u!=='https://api.github.com/repos/mwalikokelvo/AnFSpanish/releases/latest').length,0);
 console.log(width,'actual local silent video + two independently timed caption files, replay once, plain text, malformed, replace/leave, export, light/dark PASS');await c.close();
}
}finally{await b.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});

'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),http=require('node:http'),{pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const root=path.resolve(process.argv[2]||'.'),baseline=process.env.ANF_BASELINE;
let dir=path.join(root,'app'),seal=false,served=0,attempts=0,sealedPaths=[];
const server=http.createServer((q,r)=>{if(seal){attempts++;sealedPaths.push(q.url);r.destroy();return;}const f=path.resolve(dir,'.'+(q.url==='/'?'/index.html':new URL(q.url,'http://local').pathname));if(!f.startsWith(dir+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404).end();return;}served++;r.writeHead(200,{'Content-Type':({'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'})[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(f).pipe(r);});
const version=d=>fs.readFileSync(path.join(d,'sw.js'),'utf8').match(/var CACHE = '([^']+)'/)[1];
(async()=>{
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox']});
try{
for(const width of [1280,390]){
 dir=baseline||path.join(root,'app');seal=false;
 const c=await b.newContext({viewport:{width,height:900},hasTouch:width===390,colorScheme:width===390?'dark':'light',serviceWorkers:baseline?'allow':'block'});
 const external=[];
 await c.route('**/*',r=>{const u=r.request().url();if(u.startsWith('file:')||u.startsWith(origin+'/'))return r.continue();external.push(u);return r.abort()});
 const p=await c.newPage();p.setDefaultTimeout(20000);
 p.on('pageerror',e=>console.log('pageerror',e.message));
 await p.goto(baseline?origin:pathToFileURL(path.resolve(root,'anf-spanish.html')).href);
 if(baseline){
   const old=version(baseline),next=version(path.join(root,'app'));
   await p.waitForFunction(()=>!!navigator.serviceWorker.controller);assert((await p.evaluate(()=>caches.keys())).includes(old));
   dir=path.join(root,'app');await p.evaluate(async()=>{let r=await navigator.serviceWorker.getRegistration();await r.update()});
   for(let i=0;i<100;i++){const ready=await p.evaluate(async([old,next])=>{let r=await navigator.serviceWorker.getRegistration(),ks=await caches.keys();return !!navigator.serviceWorker.controller&&!!r.active&&!r.waiting&&!r.installing&&ks.includes(next)&&!ks.includes(old)},[old,next]).catch(()=>false);if(ready)break;if(i===99)throw Error('activation');await p.waitForTimeout(250);}
   await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('#costa-rica-practice',{state:'attached'});
   console.log(width,'warm',old,'→',next,'cache entries',await p.evaluate(async next=>(await(await caches.open(next)).keys()).length,next));
   seal=true;await p.reload({waitUntil:'domcontentloaded'});
 }
 
 const tap=async l=>width===390?l.tap():l.click();
 const nav=name=>tap(p.locator('button[data-view='+name+']'));
 await nav('grammar');
 const card=p.locator('#costa-rica-practice'),button=name=>card.getByRole('button',{name,exact:true}),text=()=>card.textContent();
 await card.waitFor();
 const beforeServed=served,beforeAttempts=attempts;
 await p.evaluate(()=>{localStorage.setItem('anf-spanish-voice','ar'); window.speechCalls=0; if(window.speechSynthesis)window.speechSynthesis.speak=()=>speechCalls++;});
 const snap=()=>p.evaluate(()=>JSON.stringify({file:AnFProgressBackup.exportProgress(localStorage,Date.UTC(2026,11,24)).file,voice:localStorage.getItem('anf-spanish-voice')}));
 const before=await snap();
 await tap(button('Costa Rica · text only'));
 await tap(button('tienes'));assert.match(await text(),/This example uses tenés/);
 await tap(button('tenés'));assert.match(await text(),/Fits this example/);
 const proof=baseline?'warm':'single';
 for(const theme of ['light','dark']){
   await p.emulateMedia({colorScheme:theme});
   await card.evaluate(node=>node.scrollIntoView({block:'center'}));
   await p.waitForTimeout(250);
   await card.screenshot({path:path.join(root,proof+'-cr-'+width+'-'+theme+'.png')});
 }
 await tap(button('Next example'));await tap(button('puede'));assert.match(await text(),/Fits this example/);
 await tap(button('Next example'));await tap(button('¡Pura vida!'));assert.match(await text(),/Fits this example/);
 await tap(button('Next example'));await tap(button('A local general store'));assert.match(await text(),/Fits this example/);
 await tap(button('Finish'));assert.match(await text(),/Nothing was saved or graded/);assert.equal(await snap(),before);
 await tap(button('Practice again'));await p.evaluate(()=>window.oldChoice=document.querySelector('#costa-rica-practice button[aria-pressed]'));
 await nav('explore');await nav('grammar');await button('Costa Rica · text only').waitFor();await p.evaluate(()=>oldChoice.click());assert.doesNotMatch(await text(),/Fits this example/);
 const helper=await p.evaluate(()=>typeof AnFSpanishSafe!=='undefined');
 if(helper)await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(true));
 await tap(button('Costa Rica · text only'));await tap(button('tenés'));assert.match(await text(),/Fits this example/);assert.equal(await snap(),before);
 if(helper)await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(false));else await tap(button('Close'));
 if(await button('Next example').isVisible())await tap(button('Close'));
 await button('Costa Rica · text only').waitFor();assert.doesNotMatch(await text(),/Fits this example/);
 assert.equal(await snap(),before);assert.equal(await p.evaluate(()=>speechCalls),0);
 if(seal){assert.equal(served,beforeServed);assert.equal(sealedPaths.slice(beforeAttempts).filter(url=>url!=='/sw.js').length,0);}
 assert.equal(external.filter(u=>u!=='https://api.github.com/repos/mwalikokelvo/AnFSpanish/releases/latest').length,0);
 await p.locator('#conj-input').fill('hablar');await tap(p.locator('#conj-go'));assert.match(await p.locator('#conj-out').innerText(),/hablo/);
 if(seal)assert.equal(served,beforeServed);
 console.log('Existing reader/boot blocked external',external,'sealed existing reader attempts',attempts-beforeAttempts);
 console.log(width,'actual regional practice/privacy/reset/export/voice/conjugator/light-dark PASS');await c.close();
}
}finally{await b.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});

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
   await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('#pattern-drills',{state:'attached'});
   console.log(width,'warm',old,'→',next,'cache entries',await p.evaluate(async next=>(await(await caches.open(next)).keys()).length,next));
   seal=true;await p.reload({waitUntil:'domcontentloaded'});
 }
 
 const tap=async l=>width===390?l.tap():l.click();
 const nav=name=>tap(p.locator('button[data-view='+name+']'));
 await nav('grammar');
 const card=p.locator('#pattern-drills'),body=card.locator('#pattern-drills-body'),button=name=>card.getByRole('button',{name,exact:true});
 await card.waitFor();
 const beforeServed=served,beforeAttempts=attempts;
 await p.evaluate(()=>{localStorage.setItem('anf-spanish-voice','ar'); window.speechCalls=0; if(window.speechSynthesis)window.speechSynthesis.speak=()=>speechCalls++;});
 const snap=()=>p.evaluate(()=>JSON.stringify({file:AnFProgressBackup.exportProgress(localStorage,Date.UTC(2026,11,24)).file,voice:localStorage.getItem('anf-spanish-voice')}));
 const before=await snap();await tap(button('Ser/estar · plural'));
 assert.equal(await body.locator('.drill-field').count(),6);
 const tabChecks=await card.locator('.tabs .tab').evaluateAll(bs=>bs.map(b=>{const r=b.getBoundingClientRect(),q=document.createRange();q.selectNodeContents(b);const t=q.getBoundingClientRect();return {width:r.width,height:r.height,inside:t.left>=r.left-1&&t.right<=r.right+1,top:r.top,bottom:r.bottom,left:r.left,right:r.right};}));assert(tabChecks.every(x=>x.width>=44&&x.height>=44&&x.inside),JSON.stringify(tabChecks));
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(let i=0;i<tabChecks.length;i++)for(let j=i+1;j<tabChecks.length;j++){const a=tabChecks[i],b=tabChecks[j];assert(!(a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top),'tabs overlap');}
 
 const answers=['somos','estamos','sois','estáis','son','están'];
 for(let i=0;i<6;i++){const row=body.locator('.drill-field').nth(i);const wrong=row.getByRole('button').filter({hasNotText:answers[i]});await tap(wrong);assert.match(await body.getByRole('status').nth(i).textContent(),new RegExp('This context uses '+answers[i]));await tap(row.getByRole('button',{name:answers[i],exact:true}));assert.match(await body.getByRole('status').nth(i).textContent(),/Fits this context/);}
 const proof=baseline?'warm':'single';
 for(const theme of ['light','dark']){await p.emulateMedia({colorScheme:theme});await card.evaluate(n=>n.scrollIntoView({block:'center'}));await p.waitForTimeout(250);await card.screenshot({path:path.join(root,proof+'-ser-'+width+'-'+theme+'.png')});}
 assert.equal(await snap(),before);
 await p.evaluate(()=>{window.oldChoice=document.querySelector('#pattern-drills-body button[aria-pressed]');window.oldReset=[...document.querySelectorAll('#pattern-drills-body button')].find(b=>b.textContent==='Reset answers')});
 await tap(button('Commands'));const old=await body.textContent();await p.evaluate(()=>{oldChoice.click();oldReset.click()});assert.equal(await body.textContent(),old);
 await tap(button('Ser/estar · plural'));assert((await body.getByRole('status').allTextContents()).every(x=>!x));
 await tap(body.locator('.drill-field').first().getByRole('button',{name:'somos'}));await nav('explore');await nav('grammar');assert((await body.getByRole('status').allTextContents()).every(x=>!x));
 const helper=await p.evaluate(()=>typeof AnFSpanishSafe!=='undefined');if(helper)await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(true));
 const legacy=helper&&!(await p.evaluate(()=>typeof AnFSpanishSafe.privateSessionGeneration==='function'));
 await tap(body.locator('.drill-field').first().getByRole('button',{name:'somos'}));if(legacy){assert.match(await body.textContent(),/Privacy changed/);assert((await body.getByRole('status').allTextContents()).every(x=>!x));await tap(body.locator('.drill-field').first().getByRole('button',{name:'somos'}));}assert.match(await body.getByRole('status').first().textContent(),/Fits this context/);assert.equal(await snap(),before);
 if(helper)await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(false));else await tap(button('Reset answers'));
 if(legacy){await tap(body.locator('.drill-field').first().getByRole('button',{name:'somos'}));assert.match(await body.textContent(),/Privacy changed/);assert((await body.getByRole('status').allTextContents()).every(x=>!x));await tap(body.locator('.drill-field').first().getByRole('button',{name:'somos'}));assert.match(await body.getByRole('status').first().textContent(),/Fits this context/);}
 if((await body.getByRole('status').allTextContents()).some(Boolean))await tap(button('Commands'));
 await tap(button('Ser/estar · plural'));assert((await body.getByRole('status').allTextContents()).every(x=>!x));
 assert.equal(await snap(),before);assert.equal(await p.evaluate(()=>speechCalls),0);
 if(seal){assert.equal(served,beforeServed);assert.equal(sealedPaths.slice(beforeAttempts).filter(url=>url!=='/sw.js').length,0);}
 assert.equal(external.filter(u=>u!=='https://api.github.com/repos/mwalikokelvo/AnFSpanish/releases/latest').length,0);
 await p.locator('#conj-input').fill('hablar');await tap(p.locator('#conj-go'));assert.match(await p.locator('#conj-out').innerText(),/hablo/);
 if(seal)assert.equal(served,beforeServed);
 console.log('Existing reader/boot blocked external',external,'sealed existing reader attempts',attempts-beforeAttempts);
 console.log(width,'actual plural contrast/privacy/reset/export/voice/conjugator/light-dark PASS');await c.close();
}
}finally{await b.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});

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
   await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('#graded-translation',{state:'attached'});
   console.log(width,'warm',old,'→',next,'cache entries',await p.evaluate(async next=>(await(await caches.open(next)).keys()).length,next));
   seal=true;await p.reload({waitUntil:'domcontentloaded'});
 }
 
 const tap=async l=>width===390?l.tap():l.click();
 const nav=name=>tap(p.locator('button[data-view='+name+']'));
 await nav('stories');
 const card=p.locator('#graded-translation'),button=name=>card.getByRole('button',{name,exact:true}),text=()=>card.textContent(),field=()=>card.getByRole('textbox',{name:'Your Spanish sentence'});
 await card.waitFor();await p.waitForTimeout(300);const beforeServed=served,beforeAttempts=attempts;assert.equal(await p.locator('#story-list').isVisible(),true);
 await tap(button('Start translation practice'));assert.match(await text(),/Marta va al mercado/);
 // Native story list stays in place; select B2 then A2 and practice one sentence at a time.
 await tap(button('B2'));assert.match(await text(),/Aunque tenía prisa/);await tap(button('B1'));assert.match(await text(),/Al principio pensó/);
 await tap(button('A2'));assert.match(await text(),/Ayer Marta fue/);await tap(button('Translate into Spanish'));
 assert.match(await text(),/Sentence 1 of 4/);assert.doesNotMatch(await text(),/Ayer Marta fue/);
 const snap=()=>p.evaluate(()=>JSON.stringify(AnFProgressBackup.exportProgress(localStorage,Date.UTC(2026,11,24)).file));
 const before=await snap();
 await field().fill('Ayer Marta fue al mercado por la manana');await tap(button('Check model'));
 assert.match(await text(),/Different from model: manana → mañana/);assert.match(await text(),/Other valid translations are possible/);
 await field().fill('Ayer Marta fue al mercado por la mañana');assert.doesNotMatch(await text(),/Model: Ayer Marta/);await tap(button('Check model'));assert.match(await text(),/Matches this model/);
 await tap(button('Next sentence'));assert.equal(await field().inputValue(),'');assert.match(await text(),/Sentence 2 of 4/);
 await field().fill('Encontro un paraguas azul en un banco cerca de la entrada');
 await tap(button('Check model'));assert.match(await text(),/Check accent: encontro → encontró/);assert.match(await text(),/Accents can change meaning/);
 assert.equal(await snap(),before);
 const proof=baseline?'warm':'single';
 for(const theme of ['light','dark']){
   await p.emulateMedia({colorScheme:theme});
   await card.evaluate(node=>node.scrollIntoView({block:'center'}));
   await p.waitForTimeout(250);
   await card.screenshot({path:path.join(root,proof+'-'+width+'-'+theme+'.png')});
 }
 // Skip, finish, reset; never persist answer or grade.
 await tap(button('Skip'));await tap(button('Skip'));await tap(button('Skip'));assert.match(await text(),/All sentences visited/);
 await tap(button('Read again'));await tap(button('Translate into Spanish'));await field().fill('Fictional unsaved ordinary note');
 await p.evaluate(()=>window.staleForm=document.querySelector('#graded-translation form'));
 await nav('explore');await nav('stories');await button('Start translation practice').waitFor();
 assert.doesNotMatch(await text(),/Fictional unsaved/);assert.equal(await p.evaluate(()=>staleForm.querySelector('textarea').value),'');
 await tap(button('Start translation practice'));await tap(button('Translate into Spanish'));await field().fill('Marta va al mercado');
 await p.evaluate(()=>staleForm.dispatchEvent(new Event('submit',{cancelable:true})));
 assert.equal(await field().inputValue(),'Marta va al mercado');
 // Current helper dispatches on transition; older base helper has no event,
 // but changing state is caught before the next action, and nothing persists.
 await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(true));
 const eventAware=await p.evaluate(()=>typeof AnFSpanishSafe.privateSessionGeneration==='function');
 if(!eventAware)await tap(button('Check model'));
 await button('Start translation practice').waitFor();
 await tap(button('Start translation practice'));await tap(button('Translate into Spanish'));
 await field().fill('Marta va al mercado');await tap(button('Check model'));assert.match(await text(),/Matches this model/);
 assert.equal(await snap(),before);
 await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(false));
 if(!eventAware) await tap(button('Check model'));
 await button('Start translation practice').waitFor();
 await tap(button('Start translation practice'));await tap(button('Translate into Spanish'));await field().fill('close this');
 await tap(button('Close'));assert.doesNotMatch(await text(),/close this/);
 assert.equal(await snap(),before);
 if(seal){assert.equal(served,beforeServed);const post=sealedPaths.slice(beforeAttempts);assert.equal(post.filter(url=>url!=='/sw.js').length,0,JSON.stringify(post));}
 assert.equal(external.filter(u=>u!=='https://api.github.com/repos/mwalikokelvo/AnFSpanish/releases/latest').length,0);
 // Existing reader remains usable and our card disappears on open.
 const story=p.locator('#story-list .story-card').first();
 await story.waitFor();await tap(story);await p.locator('#story-reader').waitFor();assert.equal(await card.isVisible(),false);
 await tap(p.locator('#story-back'));await card.waitFor();await button('Start translation practice').waitFor();
 if(seal)assert.equal(served,beforeServed);
 console.log('Existing reader/boot blocked external',external,'sealed existing reader attempts',attempts-beforeAttempts);
 console.log(width,'actual tap/level/model/accent/ñ/skip/end/privacy/reset/export/reader/light-dark PASS');await c.close();
}
}finally{await b.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});

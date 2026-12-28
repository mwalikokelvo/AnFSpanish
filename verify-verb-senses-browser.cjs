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
   await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('#verb-senses',{state:'attached'});
   console.log(width,'warm',old,'→',next,'cache entries',await p.evaluate(async next=>(await(await caches.open(next)).keys()).length,next));
   seal=true;await p.reload({waitUntil:'domcontentloaded'});
 }
 
 const tap=async l=>width===390?l.tap():l.click();
 const nav=name=>tap(p.locator('button[data-view='+name+']'));
 await nav('stories');
 const card=p.locator('#verb-senses'),button=name=>card.getByRole('button',{name,exact:true}),text=()=>card.textContent();
 await card.waitFor();
 const beforeServed=served,beforeAttempts=attempts;
 assert(await p.locator('#story-list').isVisible());
 const snap=()=>p.evaluate(()=>JSON.stringify(AnFProgressBackup.exportProgress(localStorage,Date.UTC(2026,11,24)).file));
 const before=await snap();
 await tap(button('Explore quedar'));
 const gloss=card.locator('#verb-meaning-meet');
 assert.equal(await gloss.isVisible(),false);
 await tap(button('Meaning: queda con'));assert.equal(await gloss.isVisible(),true);
 assert.equal(await card.locator('#verb-meaning-location').isVisible(),false);
 await tap(button('Meaning: queda detrás'));assert.equal(await card.locator('#verb-meaning-location').isVisible(),true);
 await tap(button('Meaning: quedan veinte minutos'));assert.equal(await card.locator('#verb-meaning-remaining').isVisible(),true);
 await tap(button('Meaning: queda con'));assert.equal(await gloss.isVisible(),false);
 const proof=baseline?'warm':'single';
 for(const theme of ['light','dark']){
   await p.emulateMedia({colorScheme:theme});
   await card.evaluate(node=>node.scrollIntoView({block:'center'}));
   await p.waitForTimeout(250);
   await card.screenshot({path:path.join(root,proof+'-'+width+'-'+theme+'.png')});
 }
 await tap(button('Try three new sentences'));assert.match(await text(),/El lunes quedamos/);
 await tap(button('Be left'));assert.match(await text(),/Here it means: Arrange to meet/);
 await tap(button('Arrange to meet'));assert.match(await text(),/Fits this sentence/);
 await tap(button('Next sentence'));assert.match(await text(),/La parada queda/);
 await tap(button('Be located'));assert.match(await text(),/Fits this sentence/);
 await tap(button('Next sentence'));assert.match(await text(),/En la caja quedan/);
 await tap(button('Be left'));assert.match(await text(),/Fits this sentence/);
 await tap(button('Finish'));assert.match(await text(),/Nothing was saved or graded/);
 assert.equal(await snap(),before);
 await tap(button('Close'));
 await tap(button('Explore dejar'));
 assert.match(await text(),/At the workshop/);
 await tap(button('Meaning: deja su mochila')); assert.equal(await card.locator('#verb-meaning-place').isVisible(),true);
 await tap(button('Meaning: deja entrar')); assert.equal(await card.locator('#verb-meaning-permit').isVisible(),true);
 await tap(button('Meaning: deja de mirar')); assert.equal(await card.locator('#verb-meaning-stop').isVisible(),true);
 for(const theme of ['light','dark']){await p.emulateMedia({colorScheme:theme});await card.evaluate(node=>node.scrollIntoView({block:'center'}));await p.waitForTimeout(250);await card.screenshot({path:path.join(root,proof+'-dejar-'+width+'-'+theme+'.png')});}
 await tap(button('Try three new sentences'));await tap(button('Stop doing something'));assert.match(await text(),/Here it means: Leave an object/);
 await tap(button('Leave an object'));assert.match(await text(),/Fits this sentence/);
 await tap(button('Next sentence'));await tap(button('Allow someone to do something'));assert.match(await text(),/Fits this sentence/);
 await tap(button('Next sentence'));await tap(button('Stop doing something'));assert.match(await text(),/Fits this sentence/);
 await tap(button('Finish'));assert.match(await text(),/Nothing was saved or graded/);
 assert.equal(await snap(),before);
 await tap(button('Close'));await tap(button('Explore quedar'));await tap(button('Try three new sentences'));
 await tap(button('Next sentence'));await tap(button('Next sentence'));await tap(button('Finish'));

 await tap(button('Read again'));await tap(button('Try three new sentences'));
 await p.evaluate(()=>window.staleChoice=document.querySelector('#verb-senses button[aria-pressed]'));
 await nav('explore');await nav('stories');await button('Explore quedar').waitFor();await p.evaluate(()=>staleChoice.click());assert.doesNotMatch(await text(),/Fits this sentence/);
 const helper=await p.evaluate(()=>typeof AnFSpanishSafe!=='undefined');
 if(helper) await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(true));
 const eventAware=await p.evaluate(()=>typeof AnFSpanishSafe!=='undefined' && typeof AnFSpanishSafe.privateSessionGeneration==='function');
 if(helper && !eventAware && await button('Explore quedar').isVisible()) await tap(button('Explore quedar'));
 if(await button('Explore quedar').isVisible()) await tap(button('Explore quedar'));
 await tap(button('Try three new sentences'));await tap(button('Arrange to meet'));assert.match(await text(),/Fits this sentence/);
 assert.equal(await snap(),before);
 if(helper) await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(false));
 else await tap(button('Close'));
 if(!eventAware && await button('Next sentence').isVisible()) await tap(button('Next sentence'));
 await button('Explore quedar').waitFor();assert.doesNotMatch(await text(),/Fits this sentence/);
 assert.equal(await snap(),before);
 if(seal){assert.equal(served,beforeServed);const post=sealedPaths.slice(beforeAttempts);assert.equal(post.filter(url=>url!=='/sw.js').length,0,JSON.stringify(post));}
 assert.equal(external.filter(u=>u!=='https://api.github.com/repos/mwalikokelvo/AnFSpanish/releases/latest').length,0);
 // Existing reader remains usable and our card disappears on open.
 const story=p.locator('#story-list .story-card').first();
 await story.waitFor();await tap(story);await p.locator('#story-reader').waitFor();assert.equal(await card.isVisible(),false);
 await tap(p.locator('#story-back'));await card.waitFor();await button('Explore quedar').waitFor();
 if(seal)assert.equal(served,beforeServed);
 console.log('Existing reader/boot blocked external',external,'sealed existing reader attempts',attempts-beforeAttempts);
 console.log(width,'actual tap/gloss/three senses/privacy/reset/export/reader/light-dark PASS');await c.close();
}
}finally{await b.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});

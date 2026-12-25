const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),{chromium}=require('playwright');
const baseline=process.env.ANF_BASELINE,root=path.resolve('app');let dir=baseline||root,seal=false,served=0;
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'};
const server=http.createServer((q,r)=>{if(seal){r.destroy();return;}const f=path.resolve(dir,'.'+(q.url==='/'?'/index.html':new URL(q.url,'http://local').pathname));if(!f.startsWith(dir+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404).end();return;}served++;r.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(f).pipe(r);});
const version=d=>fs.readFileSync(path.join(d,'sw.js'),'utf8').match(/var CACHE = '([^']+)'/)[1];
async function exercise(p,shot){
 const key='anf-spanish-free-reading-v1', snap=()=>p.evaluate(k=>localStorage.getItem(k),key), snapshot=async()=>JSON.parse(await snap());
 const backup=()=>p.evaluate(k=>AnFProgressBackup.exportProgress(localStorage,Date.UTC(2026,11,24)).file.stores[k],key);
 const priv=on=>p.evaluate(on=>AnFSpanishSafe.setPrivateSession(on),on);
 const stories=async()=>{await p.locator('button[data-view="stories"]').click();await p.locator('.fr-card').waitFor();};
 const card=p.locator('.fr-card'),bar=p.locator('#free-reading-bar');
 const title=()=>card.locator('.fr-manual-title'),start=()=>card.getByRole('button',{name:'Start timer for it'});
 await stories();await title().fill('Ordinary synthetic book');await start().click();assert.equal((await snapshot()).active.title,'Ordinary synthetic book');
 const prior=await snap();await bar.getByRole('button',{name:'Stop and log'}).click();await p.evaluate(()=>window.staleFinish=[...document.querySelectorAll('#free-reading-bar button')].find(b=>b.textContent==='Finished it'));
 await priv(true);await p.evaluate(()=>window.staleFinish.click());assert.equal(await snap(),prior);
 await bar.getByRole('button',{name:'Discard timer'}).click();assert.equal(await snap(),prior);
 if(shot){await bar.scrollIntoViewIfNeeded();await p.screenshot({path:shot});}
 await p.evaluate(()=>{window.oldDiscard=[...document.querySelectorAll('#free-reading-bar button')].find(b=>b.textContent==='Discard timer');AnFSpanishSafe.setPrivateSession(false);window.oldDiscard.click();});assert.equal(await snap(),prior);
 // A backward clock and reload do not erase the ordinary timer, regardless of privacy.
 await priv(true);await p.evaluate(k=>{const a=JSON.parse(localStorage.getItem(k)).active;window.originalNow=Date.now;Date.now=()=>a.startedAt-60000;},key);await stories();assert.match(await bar.innerText(),/Clock moved backwards/);assert.equal(await snap(),prior);await p.reload();await stories();assert.equal(await snap(),prior);
 await priv(false);await bar.getByRole('button',{name:'Discard timer'}).click();assert.equal((await snapshot()).active,null);
 // Private manual timer and direct log refuse, and do not appear in the backup.
 const empty=await snap();await priv(true);await title().fill('Private synthetic book');await start().click();assert.equal(await snap(),empty);
 await card.getByRole('spinbutton',{name:'Minutes already read'}).fill('6');await card.getByRole('button',{name:'Log reading I already did'}).click();assert.equal(await snap(),empty);assert.deepEqual(await backup(),JSON.parse(empty));
 await p.evaluate(()=>{window.privateLog=[...document.querySelectorAll('.fr-card button')].find(b=>b.textContent==='Log reading I already did');AnFSpanishSafe.setPrivateSession(false);window.privateLog.click();});assert.equal(await snap(),empty);
 // Failed write keeps form and no false success; retry after restoring storage.
 await title().fill('Ordinary retry book');
 await p.evaluate(k=>{window.origSet=Storage.prototype.setItem;Storage.prototype.setItem=function(key,v){if(key===k)throw Error('quota');return window.origSet.call(this,key,v);};},key);
 await start().click();assert.equal(await snap(),empty);assert.match(await card.innerText(),/Storage unavailable/);assert.equal(await title().inputValue(),'Ordinary retry book');
 await p.evaluate(()=>Storage.prototype.setItem=window.origSet);await start().click();assert.equal((await snapshot()).active.title,'Ordinary retry book');
 await bar.getByRole('button',{name:'Stop and log'}).click();await bar.locator('input').fill('7');const timer=await snap();
 await p.evaluate(k=>{window.origGet=Storage.prototype.getItem;Storage.prototype.getItem=function(key){if(key===k)throw Error('read');return window.origGet.call(this,key);};},key);
 await bar.getByRole('button',{name:'Finished it'}).click();assert.match(await bar.innerText(),/Storage unavailable/);assert.equal(await bar.locator('input').inputValue(),'7');
 await p.evaluate(()=>Storage.prototype.getItem=window.origGet);assert.equal(await snap(),timer);
 await p.evaluate(k=>{window.origSet=Storage.prototype.setItem;Storage.prototype.setItem=function(key,v){if(key===k)throw Error('quota');return window.origSet.call(this,key,v);};},key);
 await bar.getByRole('button',{name:'Finished it'}).click();assert.equal(await snap(),timer);assert.equal(await bar.locator('input').inputValue(),'7');assert.match(await bar.innerText(),/Storage unavailable/);
 await p.evaluate(()=>Storage.prototype.setItem=window.origSet);await bar.getByRole('button',{name:'Finished it'}).click();assert.equal((await snapshot()).sessions.length,1);assert.equal((await snapshot()).sessions[0].minutes,7);
 assert.deepEqual(await backup(),await snapshot());
 // Private built-in entry may still open a reader, but cannot save a timer.
 await stories();await priv(true);const beforeReader=await snap();await card.getByRole('button',{name:'Start reading'}).click();await p.locator('#story-reader').waitFor();assert.equal(await snap(),beforeReader);
 await stories();await priv(false);const normalBefore=await snap();await card.getByRole('button',{name:'Start reading'}).click();await p.locator('#story-reader').waitFor();assert.notEqual(await snap(),normalBefore);
 console.log('PASS active ordinary kept, stale confirmations/discard refused, clock rollback/reload, private manual/direct/built-in and export, failed read/write retry, fresh ordinary');
}
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let origin='http://127.0.0.1:'+server.address().port;let b=await chromium.launch({headless:true,executablePath:process.env.ANF_CHROMIUM,args:['--no-sandbox','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});try{
for(const [name,width,height] of [['desktop',1280,900],['narrow',390,844]]){dir=baseline||root;seal=false;let c=await b.newContext({viewport:{width,height}});await c.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());let p=await c.newPage();await p.goto(origin);
if(baseline){await p.waitForFunction(async v=>{const r=await navigator.serviceWorker.getRegistration();return !!r?.active&&r.active.state==='activated'&&!r.installing&&!r.waiting&&navigator.serviceWorker.controller&&(await caches.keys()).includes(v)},version(baseline));dir=root;for(let i=0;i<5;i++){try{await p.evaluate(async()=>{let r=await navigator.serviceWorker.getRegistration();await r.update()});break;}catch(e){if(i===4)throw e;await p.waitForTimeout(300);}}await p.waitForFunction(async ([old,next])=>navigator.serviceWorker.controller&&(await caches.keys()).includes(next)&&!(await caches.keys()).includes(old),[version(baseline),version(root)]);for(let i=0;i<4;i++){await p.reload();if(await p.evaluate(()=>typeof AnFFreeReading.transact==='function'&&typeof AnFSpanishSafe.privateSessionGeneration==='function'))break;await p.waitForTimeout(300);}assert.ok(await p.evaluate(()=>typeof AnFFreeReading.transact==='function'&&typeof AnFSpanishSafe.privateSessionGeneration==='function'));seal=true;await c.setOffline(true);await p.reload();}
let before=served;await exercise(p,process.env.ANF_SHOTS?path.join(process.env.ANF_SHOTS,name+'.png'):null);if(seal)assert.equal(served,before);await c.close();}
let c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await c.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());let p=await c.newPage();await p.goto('file://'+path.resolve('anf-spanish.html'));await exercise(p,null);await c.close();
}finally{await b.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1});

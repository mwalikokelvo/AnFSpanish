/* Optional actual Chromium regression; requires Playwright, not a runtime
 * dependency. Run from repository root after #138's canonical helper and
 * its single-file inline delta have landed:
 * python3 build-single-file.py
 * ANF_CHROMIUM=/path/to/chromium node verify-exposure-private-browser.js
 * ANF_BASELINE_APP=/absolute/path/to/v109/app additionally exercises warm
 * service-worker replacement with a seeded ordinary exposure record. */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const crypto=require('node:crypto');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const key='anf-spanish-exposure-v1';
const target=path.resolve('app'),baseline=process.env.ANF_BASELINE_APP;
const cacheName=fs.readFileSync(path.join(target,'sw.js'),'utf8').match(/var CACHE = '([^']+)'/)[1];
const types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'};
let active=baseline,sealed=false,served=0;
const server=http.createServer((req,res)=>{
  if(sealed){res.destroy();return;}
  const url=new URL(req.url,'http://local').pathname,f=path.resolve(active,'.'+(url==='/'?'/index.html':url));
  if(!f.startsWith(active+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile())return res.writeHead(404).end();
  served++;res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});
  fs.createReadStream(f).pipe(res);
});
async function instrument(c){
  await c.addInitScript(()=>{
    let now=Date.now(); Date.now=()=>now;
    window.exposureHidden=false;
    Object.defineProperty(document,'hidden',{configurable:true,get:()=>window.exposureHidden});
    const set=window.setInterval,clear=window.clearInterval;
    window.exposureCallbacks=[];
    window.setInterval=function(fn,ms,...args){
      if(ms===60000&&String(fn).includes('__anfListening')){
        const id=90000+exposureCallbacks.length;
        exposureCallbacks.push({fn,id});return id;
      }
      return set(fn,ms,...args);
    };
    window.clearInterval=function(id){if(exposureCallbacks.some(x=>x.id===id))return;return clear(id)};
    window.exposureTick=(elapsed,listening,idx=exposureCallbacks.length-1)=>{
      now+=elapsed;window.__anfListening=listening;exposureCallbacks[idx]?.fn();window.__anfListening=false;
    };
    window.exposureVisibility=on=>{window.exposureHidden=on;document.dispatchEvent(new Event('visibilitychange'))};
  });
}
const read=p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
const backup=p=>p.evaluate(k=>AnFProgressBackup.exportProgress(localStorage,Date.UTC(2026,11,24)).file.stores[k],key);
const total=(s,k)=>Object.values(s.weeks||{}).reduce((n,w)=>n+(w[k]||0),0);
const tick=(p,ms,listening,idx)=>p.evaluate(({ms,listening,idx})=>exposureTick(ms,listening,idx),{ms,listening,idx});
async function story(p){
  await p.locator('button[data-view=stories]').click();
  await p.locator('#story-list .story-card').first().click();
  assert.ok(await p.locator('#story-text').isVisible());
  assert.ok((await p.locator('#story-text').innerText()).trim().length>40);
  // Only a synthetic touch, never Listen or a microphone.
  await p.evaluate(()=>document.dispatchEvent(new Event('pointerdown')));
}
async function explore(p){await p.locator('button[data-view=explore]').click();}
async function seed(p){
  await explore(p);
  await p.locator('#exposure-hook').fill('Ordinary synthetic cue');
  await p.locator('#exposure-level').focus();
  await p.locator('#exposure-level').selectOption('A2');
  await tick(p,60000,true);
  await story(p);await tick(p,60000,false);await explore(p);
  const s=await read(p);
  assert.ok(Object.values(s.hooks).includes('Ordinary synthetic cue'));
  assert.equal(s.level,'A2');assert.equal(total(s,'listening'),1);assert.equal(total(s,'reading'),1);
}
async function exercise(p,{seeded=false,shot}={}){
  await explore(p);
  const card=p.locator('#exposure-card'),hook=p.locator('#exposure-hook'),level=p.locator('#exposure-level'),status=p.locator('#exposure-status');
  assert.ok(await p.evaluate(()=>typeof AnFSpanishSafe.privateSessionGeneration==='function'));
  if(!seeded){assert.equal(await read(p),null);await seed(p);}
  let ordinary=await read(p);
  assert.equal(ordinary.level,'A2');assert.ok(Object.values(ordinary.hooks).includes('Ordinary synthetic cue'));
  assert.equal(total(ordinary,'listening'),1);assert.equal(total(ordinary,'reading'),1);
  assert.deepEqual(await backup(p),ordinary);
  // Cached owner and actual controls opened before Private are stale.
  await p.evaluate(()=>{
    window.oldHook=document.querySelector('#exposure-hook');
    window.oldLevel=document.querySelector('#exposure-level');
    window.oldExposureIndex=exposureCallbacks.length-1;
    AnFSpanishSafe.setPrivateSession(true);
    oldHook.value='Private stale cue';oldHook.dispatchEvent(new Event('change'));
    oldLevel.value='B1';oldLevel.dispatchEvent(new Event('change'));
    const h=document.querySelector('#exposure-hook'),l=document.querySelector('#exposure-level');
    h.value='Private active cue';h.dispatchEvent(new Event('change'));
    l.value='B1';l.dispatchEvent(new Event('change'));
    exposureTick(60000,true,oldExposureIndex);
  });
  assert.ok(await hook.isDisabled());assert.ok(await level.isDisabled());
  assert.equal(await hook.inputValue(),'Ordinary synthetic cue');assert.equal(await level.inputValue(),'A2');
  assert.deepEqual(await read(p),ordinary);assert.deepEqual(await backup(p),ordinary);
  assert.match(await status.innerText(),/Private/);
  if(shot){await card.scrollIntoViewIfNeeded();await p.screenshot({path:shot.replace('.png','-private.png')});}
  // Ordinary restarts from zero elapsed; a stale callback and a partial
  // first ordinary interval cannot retroactively credit Private time.
  await p.evaluate(()=>{
    AnFSpanishSafe.setPrivateSession(false);
    oldHook.dispatchEvent(new Event('change'));oldLevel.dispatchEvent(new Event('change'));
    exposureTick(0,true,oldExposureIndex);
  });
  assert.equal(await hook.inputValue(),'Ordinary synthetic cue');assert.equal(await level.inputValue(),'A2');
  await tick(p,59000,true);assert.deepEqual(await read(p),ordinary);
  await tick(p,1000,true);let s=await read(p);
  assert.equal(total(s,'listening'),2);assert.equal(total(s,'reading'),1);
  await tick(p,0,true);assert.deepEqual(await read(p),s);
  // Silent on/off in one turn, with delivery of the event suppressed,
  // still discards stale controls/callback via the generation guard.
  await p.evaluate(()=>{
    const h=document.querySelector('#exposure-hook'),l=document.querySelector('#exposure-level'),i=exposureCallbacks.length-1;
    h.value='Silent roundtrip cue';l.value='B1';
    const dispatch=window.dispatchEvent;
    window.dispatchEvent=function(e){return e.type==='anf-private-session-change'?true:dispatch.call(this,e)};
    try {AnFSpanishSafe.setPrivateSession(true);AnFSpanishSafe.setPrivateSession(false);}
    finally {window.dispatchEvent=dispatch;}
    h.dispatchEvent(new Event('change'));l.dispatchEvent(new Event('change'));exposureTick(0,true,i);
  });
  assert.deepEqual(await read(p),s);assert.equal(await hook.inputValue(),'Ordinary synthetic cue');
  await tick(p,59000,true);assert.deepEqual(await read(p),s);
  await tick(p,1000,true);s=await read(p);assert.equal(total(s,'listening'),3);
  // Real visible story reading, then Private while already reading.
  await story(p);await tick(p,60000,false);
  s=await read(p);assert.equal(total(s,'reading'),2);
  const beforePrivateReading=await backup(p);
  await p.evaluate(()=>{
    const i=exposureCallbacks.length-1;
    AnFSpanishSafe.setPrivateSession(true);
    document.dispatchEvent(new Event('pointerdown'));
    exposureTick(60000,false,i);
    AnFSpanishSafe.setPrivateSession(false);
    exposureTick(0,false,i);
  });
  assert.deepEqual(await read(p),s);assert.deepEqual(await backup(p),beforePrivateReading);
  // Private touches cannot qualify reading after leaving; a new ordinary
  // touch and full interval do. Idle and hidden checks still refuse.
  // A delayed browser scroll is not a fresh ordinary gesture.
  await p.evaluate(()=>document.dispatchEvent(new Event('scroll')));
  await tick(p,60000,false);assert.deepEqual(await read(p),s);
  await p.evaluate(()=>document.dispatchEvent(new Event('pointerdown')));
  await tick(p,60000,false);s=await read(p);assert.equal(total(s,'reading'),3);
  await tick(p,120000,false);assert.deepEqual(await read(p),s);
  await p.evaluate(()=>{window.hiddenOldTimer=exposureCallbacks.length-1;exposureVisibility(true)});
  const oldIndex=await p.evaluate(()=>hiddenOldTimer);
  await tick(p,60000,true,oldIndex);assert.deepEqual(await read(p),s);
  await p.evaluate(()=>exposureVisibility(false));
  await tick(p,59000,true);assert.deepEqual(await read(p),s);
  await tick(p,1000,true);s=await read(p);assert.equal(total(s,'listening'),4);
  await explore(p);

  // Same-task Explore off/on, and real view navigation, invalidate old
  // control nodes rather than treating them as a new ordinary edit.
  await p.evaluate(()=>{
    const host=document.querySelector('#view-explore'),h=document.querySelector('#exposure-hook');
    host.classList.remove('active');host.classList.add('active');
    h.value='Hidden stale cue';h.dispatchEvent(new Event('change'));
  });
  assert.deepEqual(await read(p),s);
  await p.evaluate(()=>window.detachedHook=document.querySelector('#exposure-hook'));
  await p.locator('button[data-view=stories]').click();await explore(p);
  await p.evaluate(()=>{detachedHook.value='Detached stale cue';detachedHook.dispatchEvent(new Event('change'))});
  assert.deepEqual(await read(p),s);

  // Quota failure is transactional: form retains each unsaved attempt,
  // committed preview and real export do not change, timer failures
  // never later replay. Each retry is explicit and independent.
  await p.evaluate(k=>{
    window.exposureRealSet=Storage.prototype.setItem;window.denyExposure=true;
    Storage.prototype.setItem=function(a,v){
      if(a===k&&window.denyExposure)throw new DOMException('synthetic quota','QuotaExceededError');
      return exposureRealSet.call(this,a,v);
    };
  },key);
  await hook.fill('Ordinary retry cue');await level.focus();
  assert.match(await status.innerText(),/Hook could not be saved/);assert.equal(await hook.inputValue(),'Ordinary retry cue');
  assert.ok(await p.locator('#exposure-retry-hook').isVisible());assert.deepEqual(await read(p),s);
  await level.selectOption('B1');
  assert.match(await status.innerText(),/Level could not be saved/);assert.equal(await level.inputValue(),'B1');
  assert.ok(await p.locator('#exposure-retry-level').isVisible());assert.match(await card.innerText(),/Next graded step \(A2/);
  await tick(p,60000,true);
  assert.match(await status.innerText(),/minute could not be saved/);
  assert.deepEqual(await read(p),s);assert.deepEqual(await backup(p),s);
  assert.equal(await hook.inputValue(),'Ordinary retry cue');assert.equal(await level.inputValue(),'B1');
  if(shot){await status.evaluate(n=>n.scrollIntoView({block:'center'}));await p.screenshot({path:shot.replace('.png','-quota.png')});}
  await p.evaluate(()=>window.denyExposure=false);
  await p.locator('#exposure-retry-level').click();
  let after=await read(p);assert.equal(after.level,'B1');assert.deepEqual(after.hooks,s.hooks);assert.deepEqual(after.weeks,s.weeks);
  assert.equal(await hook.inputValue(),'Ordinary retry cue');
  await p.locator('#exposure-retry-hook').click();
  after=await read(p);assert.ok(Object.values(after.hooks).includes('Ordinary retry cue'));assert.deepEqual(after.weeks,s.weeks);
  await tick(p,60000,true);
  s=await read(p);assert.equal(total(s,'listening'),5);assert.equal(total(s,'reading'),3);assert.equal(s.level,'B1');
  assert.deepEqual(await backup(p),s);
  if(shot){await card.scrollIntoViewIfNeeded();await p.screenshot({path:shot});}
  // Missing canonical helper denies both existing controls and timer.
  await p.evaluate(()=>{
    window.exposureSavedSafe=AnFSpanishSafe;window.AnFSpanishSafe=undefined;
    const h=document.querySelector('#exposure-hook'),l=document.querySelector('#exposure-level');
    h.value='Missing helper cue';h.dispatchEvent(new Event('change'));l.value='A1';l.dispatchEvent(new Event('change'));
    exposureTick(60000,true);
  });
  assert.deepEqual(await read(p),s);assert.deepEqual(await backup(p),s);
  await p.evaluate(()=>{window.AnFSpanishSafe=window.exposureSavedSafe;AnFSpanishSafe.setPrivateSession(false)});
  await hook.fill('Fresh ordinary cue');await level.focus();
  let fresh=await read(p);assert.ok(Object.values(fresh.hooks).includes('Fresh ordinary cue'));assert.deepEqual(fresh.weeks,s.weeks);
  assert.doesNotMatch(JSON.stringify(fresh),/Private|stale|roundtrip|Missing helper/);
  await p.reload();await explore(p);
  assert.deepEqual(await read(p),fresh);assert.equal(await hook.inputValue(),'Fresh ordinary cue');assert.match(await card.innerText(),/reading 3m · listening 5m/);
  console.log('PASS ordinary hook/level/minutes, Private reading+listening, stale callbacks/controls, fresh interval, hidden/idle, quota retry and cache, missing helper and real backup');
}
async function verifyCache(p){
  const manifest=fs.readFileSync(path.join(target,'sw.js'),'utf8').match(/var PRECACHE = \[([\s\S]*?)\];/)[1];
  const expected=Object.fromEntries([...manifest.matchAll(/'([^']+)'/g)].map(([_,f])=>[f,
    crypto.createHash('sha256').update(fs.readFileSync(path.join(target,f==='./'?'index.html':f))).digest('hex')]));
  let got={};
  for(let n=0;n<120;n++){
    got=await p.evaluate(async ({name,files})=>{
      const cache=await caches.open(name),out={};
      for(const f of files){const r=await cache.match(new URL(f,location.href).href,{ignoreVary:true});
        if(r)out[f]=[...new Uint8Array(await crypto.subtle.digest('SHA-256',await r.arrayBuffer()))].map(x=>x.toString(16).padStart(2,'0')).join('');}
      return out;
    },{name:cacheName,files:Object.keys(expected)});
    if(Object.keys(expected).every(f=>got[f]===expected[f]))break;
    await p.waitForTimeout(250);
  }
  assert.deepEqual(got,expected);console.log('Exact cached asset hashes:',Object.keys(got).length);
}

(async()=>{
  const b=await chromium.launch({headless:true,executablePath:process.env.ANF_CHROMIUM,args:['--no-sandbox','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
  try{
    if(baseline){
      await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
      for(const width of [1280,390]){
        active=baseline;sealed=false;const c=await b.newContext({viewport:{width,height:844}});
        await instrument(c);await c.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
        const p=await c.newPage();await p.goto(origin);
        await p.waitForFunction(async()=>navigator.serviceWorker.controller&&(await caches.keys()).includes('anf-spanish-v109'));
        await seed(p);const prior=await read(p);
        active=target;await p.evaluate(async()=>{let r=await navigator.serviceWorker.getRegistration();await r.update()});
        await p.waitForFunction(async n=>navigator.serviceWorker.controller&&(await caches.keys()).includes(n)&&!(await caches.keys()).includes('anf-spanish-v109'),cacheName);
        await p.reload();await verifyCache(p);await p.reload();
        assert.deepEqual(await read(p),prior);const count=served;sealed=true;await c.setOffline(true);await p.reload();
        await exercise(p,{seeded:true,shot:process.env.ANF_SHOTS&&path.join(process.env.ANF_SHOTS,width+'.png')});
        assert.equal(served,count);await c.close();
      }
    }
    for(const width of [1280,390]){
      const c=await b.newContext({viewport:{width,height:844},serviceWorkers:'block'});await instrument(c);
      await c.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
      const p=await c.newPage();await p.goto(pathToFileURL(path.resolve('anf-spanish.html')).href);
      await exercise(p);await c.close();
    }
  }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});

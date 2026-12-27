/* Optional actual Chromium proof (requires Playwright, not a runtime dependency).
 * Run after #138's canonical Private helper is present, from the repository root:
 * python3 build-single-file.py
 * ANF_CHROMIUM=/path/to/chromium node verify-experiment-loop-browser.js
 * Optional ANF_BASELINE_APP=/absolute/path/to/old/app (v109) additionally
 * proves a returning warm service-worker upgrade, sealed offline. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

const key = 'anf-spanish-experiment-loop-v1';
const app = path.resolve('app');
const baseline = process.env.ANF_BASELINE_APP;
const cacheName = fs.readFileSync(path.join(app,'sw.js'),'utf8').match(/var CACHE = '([^']+)'/)[1];
const types = {'.html':'text/html','.js':'application/javascript','.css':'text/css',
  '.json':'application/json','.svg':'image/svg+xml','.png':'image/png'};
let active = baseline, sealed = false, served = 0;
const server = http.createServer((req,res)=>{
  if(sealed){res.destroy();return;}
  const url=new URL(req.url,'http://local').pathname;
  const f=path.resolve(active,'.'+(url==='/'?'/index.html':url));
  if(!f.startsWith(active+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile()){
    res.writeHead(404).end();return;
  }
  served++;
  res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});
  fs.createReadStream(f).pipe(res);
});

async function exercise(p,{seeded=false,shot}={}){
  await p.locator('button[data-view=learn]').click();
  const card=p.locator('#experiment-loop-card');
  const log=()=>card.getByRole('button',{name:'Log trial'});
  const undo=()=>card.getByRole('button',{name:'Undo last trial'});
  const status=card.getByRole('status');
  const method=()=>card.getByRole('combobox',{name:'Study method to log'});
  const field=n=>card.getByRole('spinbutton',{name:n});
  const names=['Items tried','Items recalled','Minutes spent'];
  const state=()=>p.evaluate(k=>localStorage.getItem(k),key);
  const backup=()=>p.evaluate(k=>AnFProgressBackup.exportProgress(localStorage,Date.UTC(2026,11,24)).file.stores[k],key);
  const populate=async(m,values)=>{
    await method().selectOption(m);
    for(let i=0;i<names.length;i++)await field(names[i]).fill(String(values[i]));
  };
  const inputs=async()=>Promise.all(names.map(n=>field(n).inputValue()));
  assert.ok(await p.evaluate(()=>typeof AnFSpanishSafe.privateSessionGeneration==='function'));
  assert.match(await card.innerText(),/self-reported/);
  assert.match(await card.innerText(),/not a proficiency test or proof a method is better/);
  assert.doesNotMatch(await card.innerText(),/steadier signal|too few to judge|promotion gate|Best so far|hard material.*usual cause/);
  if(!seeded){
    assert.equal(await state(),null);
    await log().click();
    assert.equal(await state(),null);
    await populate('say-aloud',[10,7,5]);
    await log().click();
  }
  const ordinary=await state();
  assert.equal(JSON.parse(ordinary).trials.length,1);
  assert.equal(JSON.parse(ordinary).trials[0].methodId,'say-aloud');
  assert.deepEqual(await backup(),JSON.parse(ordinary));
  assert.ok(await p.locator('#podcast-ladder-card').count(),'prior card retained');
  // Real stale controls and active disabled controls are denied even
  // if dispatched programmatically.
  await populate('write-memory',[11,6,7]);
  await p.evaluate(()=>{
    const c=document.querySelector('#experiment-loop-card');
    window.oldLog=[...c.querySelectorAll('button')].find(b=>b.textContent==='Log trial');
    window.oldUndo=[...c.querySelectorAll('button')].find(b=>b.textContent==='Undo last trial');
    AnFSpanishSafe.setPrivateSession(true);
  });
  assert.ok(await log().isDisabled());assert.ok(await undo().isDisabled());
  assert.ok(await field(names[0]).isDisabled());
  await p.evaluate(()=>{
    oldLog.dispatchEvent(new MouseEvent('click'));
    oldUndo.dispatchEvent(new MouseEvent('click'));
    document.querySelectorAll('#experiment-loop-card button').forEach(b=>b.dispatchEvent(new MouseEvent('click')));
  });
  assert.equal(await state(),ordinary);assert.deepEqual(await backup(),JSON.parse(ordinary));
  await p.evaluate(()=>{
    AnFSpanishSafe.setPrivateSession(false);
    oldLog.dispatchEvent(new MouseEvent('click'));
    oldUndo.dispatchEvent(new MouseEvent('click'));
  });
  assert.deepEqual(await inputs(),['','','']);assert.equal(await state(),ordinary);
  // A silent on/off roundtrip also invalidates the pre-transition form.
  await populate('listen-retell',[13,9,8]);
  await p.evaluate(()=>{
    const c=document.querySelector('#experiment-loop-card');
    const l=[...c.querySelectorAll('button')].find(b=>b.textContent==='Log trial');
    const u=[...c.querySelectorAll('button')].find(b=>b.textContent==='Undo last trial');
    AnFSpanishSafe.setPrivateSession(true);AnFSpanishSafe.setPrivateSession(false);
    l.dispatchEvent(new MouseEvent('click'));u.dispatchEvent(new MouseEvent('click'));
  });
  assert.equal(await state(),ordinary); assert.deepEqual(await inputs(),['','','']);
  // Storage failure must leave the ordinary record and visible statistics
  // unchanged and keep the entered form for a successful retry.
  await populate('write-memory',[12,6,7]);
  await p.evaluate(k=>{
    window.realTrialSet=Storage.prototype.setItem;
    window.denyTrialWrite=true;
    Storage.prototype.setItem=function(a,v){
      if(a===k&&window.denyTrialWrite)throw new DOMException('synthetic quota','QuotaExceededError');
      return realTrialSet.call(this,a,v);
    };
  },key);
  await log().click();
  assert.match(await status.innerText(),/could not be saved/);
  assert.deepEqual(await inputs(),['12','6','7']);assert.equal(await method().inputValue(),'write-memory');
  assert.equal(await state(),ordinary);assert.deepEqual(await backup(),JSON.parse(ordinary));
  assert.doesNotMatch(await card.innerText(),/6\/12 recalled/);
  await undo().click();assert.match(await status.innerText(),/could not be saved/);
  assert.deepEqual(await inputs(),['12','6','7']);assert.equal(await state(),ordinary);
  if(shot){await status.scrollIntoViewIfNeeded(); await p.screenshot({path:shot.replace('.png','-quota.png')});}
  await p.evaluate(()=>window.denyTrialWrite=false);
  await log().click();
  const after=await state();assert.equal(JSON.parse(after).trials.length,2);
  assert.equal(JSON.parse(after).trials[1].methodId,'write-memory');
  assert.deepEqual(await backup(),JSON.parse(after));
  assert.match(await status.innerText(),/saved on this device; included if you export/);
  assert.match(await card.innerText(),/6\/12 recalled/);
  assert.deepEqual(await inputs(),['','','']);
  if(shot){await status.scrollIntoViewIfNeeded();await p.screenshot({path:shot});}
  // After a successful ordinary Undo, stale view controls cannot undo again.
  await undo().click();assert.equal(await state(),ordinary);
  await p.evaluate(()=>window.viewOldUndo=[...document.querySelectorAll('#experiment-loop-card button')].find(b=>b.textContent==='Undo last trial'));
  await p.locator('button[data-view=explore]').click();
  await p.locator('button[data-view=learn]').click();
  await p.evaluate(()=>viewOldUndo.dispatchEvent(new MouseEvent('click')));
  assert.equal(await state(),ordinary);
  // Missing dependency never silently allows history persistence.
  await populate('read-recall',[10,3,8]);
  await p.evaluate(()=>{window.savedSafe=AnFSpanishSafe;window.AnFSpanishSafe=undefined});
  await log().click();await undo().click();
  assert.equal(await state(),ordinary);
  await p.evaluate(()=>window.AnFSpanishSafe=window.savedSafe);
  await p.reload();await p.locator('button[data-view=learn]').click();
  assert.equal(await state(),ordinary);assert.match(await card.innerText(),/7\/10 recalled/);
  console.log('PASS ordinary persistence, backup, active/stale Private, quota Log/Undo, retry, detached view, missing helper');
}

async function verifyCache(p){
  const manifest=fs.readFileSync(path.join(app,'sw.js'),'utf8').match(/var PRECACHE = \[([\s\S]*?)\];/)[1];
  const expected=Object.fromEntries([...manifest.matchAll(/'([^']+)'/g)].map(([_,f])=>[f,
    crypto.createHash('sha256').update(fs.readFileSync(path.join(app,f==='./'?'index.html':f))).digest('hex')]));
  let cached;
  for(let n=0;n<120;n++){
    cached=await p.evaluate(async ({name,files})=>{
      const cache=await caches.open(name), out={};
      for(const f of files){
        const res=await cache.match(new URL(f,location.href).href,{ignoreVary:true});
        if(res)out[f]=[...new Uint8Array(await crypto.subtle.digest('SHA-256',await res.arrayBuffer()))]
          .map(x=>x.toString(16).padStart(2,'0')).join('');
      }
      return out;
    },{name:cacheName,files:Object.keys(expected)});
    if(Object.keys(expected).every(f=>cached[f]===expected[f]))break;
    await p.waitForTimeout(250);
  }
  assert.deepEqual(cached,expected);
  console.log('Exact cached asset hashes:',Object.keys(cached).length);
}

(async()=>{
  const b=await chromium.launch({headless:true,executablePath:process.env.ANF_CHROMIUM,args:['--no-sandbox','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
  try{
    if(baseline){
      await new Promise(r=>server.listen(0,'127.0.0.1',r));
      const origin='http://127.0.0.1:'+server.address().port;
      for(const [w,h] of [[1280,900],[390,844]]){
        active=baseline;sealed=false;
        const c=await b.newContext({viewport:{width:w,height:h}});
        await c.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
        const p=await c.newPage();await p.goto(origin);
        await p.waitForFunction(async()=>navigator.serviceWorker.controller&&(await caches.keys()).includes('anf-spanish-v109'));
        await p.locator('button[data-view=learn]').click();
        const card=p.locator('#experiment-loop-card');
        await card.getByRole('combobox').selectOption('say-aloud');
        for(const [name,value] of [['Items tried','10'],['Items recalled','7'],['Minutes spent','5']])
          await card.getByRole('spinbutton',{name}).fill(value);
        await card.getByRole('button',{name:'Log trial'}).click();
        assert.equal(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).trials.length,key),1);
        active=app;
        for(let n=0;n<4;n++){
          try{await p.evaluate(async()=>{let r=await navigator.serviceWorker.getRegistration();await r.update()});break;}
          catch(e){if(n===3)throw e;await p.waitForTimeout(300);}
        }
        await p.waitForFunction(async name=>navigator.serviceWorker.controller&&(await caches.keys()).includes(name)&&!(await caches.keys()).includes('anf-spanish-v109'),cacheName);
        for(let n=0;n<4;n++){
          await p.reload();
          if(await p.evaluate(()=>typeof AnFSpanishSafe.privateSessionGeneration==='function'))break;
          await p.waitForTimeout(300);
        }
        await verifyCache(p);
        sealed=true;await c.setOffline(true);await p.reload();
        const before=served;
        await exercise(p,{seeded:true,shot:process.env.ANF_SHOTS&&path.join(process.env.ANF_SHOTS,w+'.png')});
        assert.equal(served,before,'no server response after seal');
        await c.close();
      }
    }
    for(const [w,h] of [[1280,900],[390,844]]){
      const c=await b.newContext({viewport:{width:w,height:h},serviceWorkers:'block'});
      await c.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
      const p=await c.newPage();
      await p.goto(pathToFileURL(path.resolve('anf-spanish.html')).href);
      await exercise(p,{});
      await c.close();
    }
  } finally{await b.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;server.close()});

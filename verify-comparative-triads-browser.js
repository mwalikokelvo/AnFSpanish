// Real app UI with disposable local profile; optional warmed base/standalone.
// ANF_TRIAD_BASELINE=/path/to/main/app ANF_CHROMIUM=/path/to/chromium node verify-comparative-triads-browser.js
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto');
const {chromium}=require('playwright');
const candidate=path.join(__dirname,'app'),baseline=process.env.ANF_TRIAD_BASELINE,standalone=process.env.ANF_TRIAD_STANDALONE,shots=process.env.ANF_TRIAD_SHOTS;
const types={'.html':'text/html;charset=UTF-8','.js':'text/javascript;charset=UTF-8','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
let serving=baseline||candidate,sealed=false;
const server=http.createServer((req,res)=>{
  if(sealed){res.destroy();return;}
  const name=new URL(req.url,'http://localhost').pathname;
  if(standalone){
    if(name!=='/')return res.writeHead(404).end();
    res.writeHead(200,{'Content-Type':types['.html']});return fs.createReadStream(standalone).pipe(res);
  }
  const file=path.resolve(serving,'.'+(name==='/'?'/index.html':name));
  if(!file.startsWith(path.resolve(serving)+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile())return res.writeHead(404).end();
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});
  fs.createReadStream(file).pipe(res);
});
const cacheKey=dir=>fs.readFileSync(path.join(dir,'sw.js'),'utf8').match(/var CACHE = '([^']+)'/)[1];
async function ready(page,dir){
  const version=cacheKey(dir),files=['index.html','app.js','pattern-drills.js','data/grammar-lessons-3.js','triage-inbox.js'];
  const expected=Object.fromEntries(files.map(f=>[f,crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,f))).digest('hex')]));
  for(let i=0;i<120;i++){
    const actual=await page.evaluate(async ({version,files})=>{
      if(!navigator.serviceWorker.controller||!(await caches.keys()).includes(version))return null;
      const cache=await caches.open(version),hashes={};
      for(const f of files){const r=await cache.match(new URL(f,location.href));if(!r)return null;
        hashes[f]=[...new Uint8Array(await crypto.subtle.digest('SHA-256',await r.arrayBuffer()))].map(n=>n.toString(16).padStart(2,'0')).join('');}
      return hashes;
    },{version,files}).catch(()=>null);
    if(actual&&files.every(f=>actual[f]===expected[f]))return {version,hashes:actual};
    await new Promise(r=>setTimeout(r,250));
  }
  throw Error('Expected worker/cache unavailable: '+version);
}
async function main(){
  await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({headless:true,executablePath:process.env.ANF_CHROMIUM,args:['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
  try{
    const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    const attempted=[];await context.route('**/*',route=>{const u=route.request().url();if(u.startsWith(origin+'/'))return route.continue();attempted.push(u);return route.abort();});
    const page=await context.newPage();await page.goto(origin);
    let receipt=null;
    if(!standalone){
      if(baseline){
        await ready(page,baseline);
        await page.evaluate(()=>localStorage.setItem('anf-spanish-theme',JSON.stringify('light')));
        serving=candidate;await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update();});
      }
      receipt=await ready(page,candidate);await page.reload();
      await context.setOffline(true);sealed=true;await page.reload();
      if(baseline)assert.equal(await page.evaluate(()=>localStorage.getItem('anf-spanish-theme')),JSON.stringify('light'));
    }
    await page.locator('button[data-view="grammar"]').click();
    const drills=page.locator('#pattern-drills');await drills.waitFor();
    const tab=drills.getByRole('button',{name:'Comparative triads',exact:true});
    await tab.click();
    const card=drills.locator('#triad-card'),result=card.locator('#triad-result');
    const input=i=>card.locator('#triad-input-'+i);
    const fill=async values=>{for(let i=0;i<3;i++)await input(i).fill(values[i]);};
    const check=()=>card.getByRole('button',{name:'Check my forms'}).click();
    const next=()=>card.getByRole('button',{name:'Next / skip'}).click();
    const matches=()=>result.getByText('Matches a listed form.',{exact:true}).count();
    await page.evaluate(()=>{
      if(window.AnFSpanishSafe)AnFSpanishSafe.setPrivateSession(true);
      window.triadSpeech=0; window.triadWrites=[];
      if(window.speechSynthesis)Object.defineProperty(speechSynthesis,'speak',{configurable:true,value:function(){triadSpeech++;}});
      const original=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){triadWrites.push([k,String(v)]);return original.call(this,k,v);};
    });
    assert.match(await card.innerText(),/la cámara/);assert.equal(await result.textContent(),'');
    await fill(['buena','mejor','la mejor']);await check();assert.equal(await matches(),3);
    await input(1).fill('más mejor');assert.equal(await result.textContent(),'');await check();assert.equal(await matches(),2);
    await next();assert.equal(await input(0).inputValue(),'');assert.equal(await result.textContent(),'');
    await card.getByRole('button',{name:'Reveal models'}).click();assert.match(await result.innerText(),/el peor/);assert.equal(await matches(),0);
    await next();assert.match(await card.innerText(),/la hermana/);
    await fill(['grande','más grande','la más mayor']);await check();assert.equal(await matches(),3);
    await input(1).fill('más mayor');await check();assert.equal(await matches(),2,'explicit age comparative does not credit más mayor');
    await next();await fill(['pequeño','menor','el más pequeño']);await check();assert.equal(await matches(),3);
    await next();await fill(['buena','más buena','la más buena']);await check();assert.equal(await matches(),3);
    await next();await fill(['malo','más malo','el más malo']);await check();assert.equal(await matches(),3);
    await next();await fill(['grande','mayor','la más grande']);await check();assert.equal(await matches(),3);
    await next();await fill(['pequeña','menor','la menor']);await check();assert.equal(await matches(),3);
    await next();assert.match(await card.innerText(),/la plaza/);
    await fill(['bonito','más bonito','el más bonito']);await check();assert.equal(await matches(),0,'wrong feminine agreement not credited');
    await fill(['bonita','más bonita','la más bonita']);await check();assert.equal(await matches(),3);
    if(shots){
      fs.mkdirSync(shots,{recursive:true});
      for(const [name,w,h] of [['desktop',1280,900],['narrow',390,844],['small',320,640]]){
        await page.setViewportSize({width:w,height:h});
        for(const theme of ['light','dark']){
          await page.emulateMedia({colorScheme:theme});await page.evaluate(theme=>document.documentElement.setAttribute('data-theme',theme),theme);
          await card.locator('h3').evaluate(n=>n.scrollIntoView({block:'start',behavior:'instant'}));
          assert.ok(await drills.evaluate(n=>{const r=n.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1;}));
          const button=card.getByRole('button',{name:'Check my forms'});await button.evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
          assert.ok(await button.evaluate(n=>{const r=n.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return r.height>=44&&hit&&n.contains(hit);}));
          await page.screenshot({path:path.join(shots,name+'-'+theme+'-card.png'),animations:'disabled'});
          await result.evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
          await page.screenshot({path:path.join(shots,name+'-'+theme+'-model.png'),animations:'disabled'});
        }
      }
    }
    await next();await fill(['bonito','más bonito','el más bonito']);await check();assert.equal(await matches(),3);
    await next();await fill(['rápida','más rápida','la más rápida']);await check();assert.equal(await matches(),3);
    await input(1).fill('Synthetic triad answer marker');
    assert.ok(await page.evaluate(()=>triadWrites.every(([k,v])=>!v.includes('Synthetic triad answer marker'))));
    assert.ok(await page.evaluate(()=>!Object.values(localStorage).some(v=>v.includes('Synthetic triad answer marker'))));
    assert.equal(await page.evaluate(()=>triadSpeech),0);
    await page.locator('button[data-view="explore"]').click();await page.locator('button[data-view="grammar"]').click();
    assert.equal(await input(1).inputValue(),'');assert.equal(await result.textContent(),'','leaving Grammar clears draft and feedback');
    await drills.getByRole('button',{name:'Sentence builder',exact:true}).click();
    await drills.getByRole('button',{name:'Reveal first chunk',exact:true}).waitFor();
    await tab.click();assert.match(await card.innerText(),/la cámara/);assert.equal(await input(0).inputValue(),'');
    assert.ok(attempted.every(u=>{const x=new URL(u);return x.origin==='https://api.github.com'&&x.pathname==='/repos/mwalikokelvo/AnFSpanish/releases/latest';}));
    if(!standalone){
      const fresh=await context.newPage();await fresh.goto(origin);await fresh.locator('button[data-view="grammar"]').click();
      await fresh.locator('#pattern-drills').getByRole('button',{name:'Comparative triads'}).click();
      assert.equal(await fresh.locator('#triad-input-0').inputValue(),'');
      assert.equal(await fresh.locator('#triad-result').textContent(),'');
    }
    console.log(JSON.stringify({result:'PASS actual comparative triad check/reveal/skip, agreement, variants, no speech/persisted answer',receipt,standalone:!!standalone,sealed,blockedUpdaterAttempts:attempted.length}));
  }finally{await browser.close();server.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;server.close();});

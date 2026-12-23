// Real local browser, synthetic practice only. Optional warmed baseline app:
// ANF_DESCRIBE_BASELINE=/path/to/main/app ANF_CHROMIUM=/path/to/chromium node verify-describe-it-browser.js
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto');
const {chromium}=require('playwright');
const candidate=path.join(__dirname,'app'),baseline=process.env.ANF_DESCRIBE_BASELINE,shots=process.env.ANF_DESCRIBE_SHOTS;
const standalone=process.env.ANF_DESCRIBE_STANDALONE;
const types={'.html':'text/html;charset=UTF-8','.js':'text/javascript;charset=UTF-8','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
let serving=baseline||candidate,sealed=false,offlineResponses=0;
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
async function workerReady(page,dir,files){
  const version=cacheKey(dir),expected=Object.fromEntries(files.map(f=>[f,crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,f))).digest('hex')]));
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
  throw Error('No activated expected worker/cache: '+version);
}
async function main(){
  await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({headless:true,executablePath:process.env.ANF_CHROMIUM,args:['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
  try{
    const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    const attempted=[];
    await context.route('**/*',route=>{
      const url=route.request().url();
      if(url.startsWith(origin+'/'))return route.continue();
      attempted.push(url);return route.abort();
    });
    const page=await context.newPage();
    const open=async p=>{
      await p.locator('button[data-view="learn"]').click();
      const card=p.locator('#describe-it-card');
      await card.waitFor();if(!await card.evaluate(n=>n.open))await card.locator('summary').click();
      return card;
    };
    await page.goto(origin);
    let receipt=null;
    if(!standalone){
      if(baseline){
        await workerReady(page,baseline,['index.html','app.js','same-story.js']);
        assert.equal(await page.locator('#describe-it-card').count(),0);
        await page.evaluate(()=>localStorage.setItem('anf-spanish-theme',JSON.stringify('light')));
        serving=candidate;await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update();});
      }
      receipt=await workerReady(page,candidate,['index.html','app.js','same-story.js','describe-it.js']);
      await page.reload();
      await context.setOffline(true);sealed=true;await page.reload();
      if(baseline)assert.equal(await page.evaluate(()=>localStorage.getItem('anf-spanish-theme')),JSON.stringify('light'));
    }
    const card=await open(page), networkBeforePractice=attempted.length, input=card.getByRole('textbox',{name:'Your Spanish description'}),model=card.locator('#describe-it-model');
    assert.match(await card.locator('#describe-it-target').innerText(),/la llave/);
    for(const frame of ['Es como…','Sirve para…','Es una cosa que…'])assert.ok((await card.locator('#describe-it-frames').innerText()).includes(frame));
    assert.ok(await model.isHidden());assert.equal(await model.textContent(),'');
    // A private session still allows transient practice, never a stored answer.
    await page.evaluate(()=>{
      if(window.AnFSpanishSafe)AnFSpanishSafe.setPrivateSession(true);
      window.describeWrites=[];const original=Storage.prototype.setItem;
      Storage.prototype.setItem=function(k,v){window.describeWrites.push([k,String(v)]);return original.call(this,k,v);};
    });
    await input.fill('La LLAVE.');assert.match(await card.locator('#describe-it-cue').innerText(),/without/);
    await input.fill('Sirve para abrir una puerta. Synthetic practice marker.');
    assert.equal(await card.locator('#describe-it-cue').innerText(),'');
    await card.getByRole('button',{name:'Reveal a model'}).click();
    assert.match(await model.innerText(),/Sirve para abrir una puerta/);
    assert.doesNotMatch(await model.innerText(),/llave/);
    await card.getByRole('button',{name:'Next object'}).click();
    assert.match(await card.locator('#describe-it-target').innerText(),/el vaso/);
    assert.equal(await input.inputValue(),'');assert.ok(await model.isHidden());
    await input.fill('Sirve para beber.');
    await card.getByRole('button',{name:'Optional 30s timer'}).click();
    await page.evaluate(()=>{window.realNow=Date.now;const start=Date.now();Date.now=()=>start+31000;});
    await card.getByText(/Time is up/).waitFor();
    await page.evaluate(()=>{Date.now=window.realNow;});
    assert.equal(await input.inputValue(),'Sirve para beber.');
    assert.ok(await model.isHidden(),'time never reveals or grades');
    await card.getByRole('button',{name:'Reveal a model'}).click();
    assert.match(await model.innerText(),/beber agua/);
    if(shots){
      fs.mkdirSync(shots,{recursive:true});
      for(const [name,width,height] of [['desktop',1280,900],['narrow',390,844],['small',320,640]]){
        await page.setViewportSize({width,height});
        for(const theme of ['light','dark']){
          await page.emulateMedia({colorScheme:theme});
          await page.evaluate(theme=>document.documentElement.setAttribute('data-theme',theme),theme);
          await card.scrollIntoViewIfNeeded();
          assert.ok(await card.evaluate(n=>{const r=n.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1;}));
          assert.ok(await card.getByRole('button',{name:'Next object'}).evaluate(n=>n.getBoundingClientRect().height>=44));
          await page.screenshot({path:path.join(shots,name+'-'+theme+'.png'),animations:'disabled'});
          await model.evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
          assert.ok(await model.evaluate(n=>{const r=n.getBoundingClientRect(),hit=document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2);return hit&&n.contains(hit);}));
          await page.screenshot({path:path.join(shots,name+'-'+theme+'-model.png'),animations:'disabled'});
        }
      }
    }
    assert.equal(attempted.length,networkBeforePractice,'practice causes no additional external request attempts');
    assert.ok(await page.evaluate(()=>describeWrites.every(([k,v])=>!v.includes('Synthetic practice marker'))));
    assert.ok(await page.evaluate(()=>!Object.values(localStorage).some(v=>v.includes('Synthetic practice marker'))));
    await page.locator('button[data-view="grammar"]').click();
    await page.locator('button[data-view="learn"]').click();
    assert.equal(await input.inputValue(),'');assert.ok(await model.isHidden(),'leaving Learn clears transient answer');
    if(!standalone){
      const fresh=await context.newPage();const freshCard=await open(await fresh.goto(origin).then(()=>fresh));
      assert.equal(await freshCard.getByRole('textbox').inputValue(),'');
      assert.ok(await freshCard.locator('#describe-it-model').isHidden());
    }
    console.log(JSON.stringify({result:'PASS describe-it actual UI, optional timer, no persisted answer, model and navigation',baseline:baseline?cacheKey(baseline):null,receipt,offlineResponses,standalone:!!standalone,externalAttempts:attempted.length}));
  }finally{await browser.close();server.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;server.close();});

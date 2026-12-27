// Real app UI with disposable local profile; optional warmed base/standalone.
// ANF_NUMBER_BASELINE=/path/to/main/app ANF_CHROMIUM=/path/to/chromium node verify-comparative-triads-browser.js
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto');
const {chromium}=require('playwright');
const candidate=path.join(__dirname,'app'),baseline=process.env.ANF_NUMBER_BASELINE,standalone=process.env.ANF_NUMBER_STANDALONE,shots=process.env.ANF_NUMBER_SHOTS;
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
  const version=cacheKey(dir),files=['index.html','app.js','pattern-drills.js','triage-inbox.js'];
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
    const tab=drills.getByRole('button',{name:'Numbers 0–100',exact:true});
    await tab.click();
    assert.equal(await drills.getByRole('button',{name:'Listen (local voice)'}).count(),0);
    assert.equal(await drills.getByRole('button',{name:'Stop audio'}).count(),0);
    const number=page.locator('#pattern-drills-body'), input=number.locator('#pattern-number-answer');
    const check=()=>number.getByRole('button',{name:'Check',exact:true}).click();
    await page.evaluate(()=>{
      if(window.AnFSpanishSafe)AnFSpanishSafe.setPrivateSession(true);
      window.numberSpeech=[];window.numberWrites=[];
      const orig=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){numberWrites.push([k,String(v)]);return orig.call(this,k,v);};
      window.fakeNumberVoices=[{lang:'es-MX',localService:false},{lang:'es-ES',localService:true}];
      window.SpeechSynthesisUtterance=function(text){this.text=text;};
      Object.defineProperty(speechSynthesis,'getVoices',{configurable:true,value:()=>fakeNumberVoices});
      Object.defineProperty(speechSynthesis,'speak',{configurable:true,value:u=>{numberSpeech.push({text:u.text,lang:u.lang,local:u.voice.localService});if(u.onend)u.onend();}});
      Object.defineProperty(speechSynthesis,'cancel',{configurable:true,value:()=>{}});
      localStorage.setItem('anf-spanish-voice','mx');
    });
    const question=number.locator('p.gloss').first();
    const n=Number((await question.textContent()).match(/: (\d+) —/)[1]);
    const expected=await page.evaluate(n=>ANF_PATTERN_DRILLS.cardinal(n),n);
    await input.fill(expected);await check();assert.match(await number.innerText(),/Yes\./);
    await input.fill('synthetic wrong marker');assert.equal(await number.getByRole('status').first().textContent(),'');await check();assert.match(await number.innerText(),/Compare:/);
    await number.getByRole('button',{name:'Next number'}).click();assert.equal(await input.inputValue(),'');
    await number.getByRole('button',{name:'Listen & type digits'}).click();
    await number.getByRole('button',{name:'Listen (local voice)'}).click();assert.match(await number.innerText(),/No installed voice/);
    assert.equal(await page.evaluate(()=>numberSpeech.length),0);
    await page.evaluate(()=>fakeNumberVoices.push({lang:'es-MX',localService:true}));
    await number.getByRole('button',{name:'Listen (local voice)'}).click();
    assert.equal(await page.evaluate(()=>numberSpeech.length),1);
    await number.getByRole('button',{name:'Stop audio'}).click();
    assert.match(await number.innerText(),/Stopped\./);
    assert.deepEqual(await page.evaluate(()=>[numberSpeech[0].lang,numberSpeech[0].local]),['es-MX',true]);
    await number.getByRole('button',{name:'Show written clue'}).click();
    const clue=await number.locator('p.gloss').nth(1).textContent();
    const digit=await page.evaluate(clue=>Array.from({length:101},(_,n)=>n).find(n=>ANF_PATTERN_DRILLS.cardinal(n)===clue),clue);
    await input.fill(String(digit));await check();assert.match(await number.innerText(),/Yes\./);
    await number.getByRole('button',{name:'Phone digits'}).click();
    await number.getByRole('button',{name:'Show written clue'}).click();
    const phone=await number.locator('p.gloss').nth(1).textContent();
    const digits=await page.evaluate(s=>s.split(', ').map(w=>Array.from({length:10},(_,n)=>n).find(n=>ANF_PATTERN_DRILLS.cardinal(n)===w)).join(''),phone);
    await input.fill(digits);await check();assert.match(await number.innerText(),/Yes\./);
    await input.fill('synthetic number marker');
    assert.ok(await page.evaluate(()=>numberWrites.every(([k,v])=>!v.includes('synthetic number marker'))));
    assert.ok(await page.evaluate(()=>!Object.values(localStorage).some(v=>v.includes('synthetic number marker'))));
    await number.getByRole('button',{name:'Build & say'}).click();
    if(shots){
      fs.mkdirSync(shots,{recursive:true});
      for(const [name,w,h] of [['desktop',1280,900],['narrow',390,844],['small',320,640]]){
        await page.setViewportSize({width:w,height:h});
        for(const theme of ['light','dark']){
          await page.emulateMedia({colorScheme:theme});await page.evaluate(theme=>document.documentElement.setAttribute('data-theme',theme),theme);
          await number.evaluate(n=>n.scrollIntoView({block:'start',behavior:'instant'}));
          assert.ok(await number.evaluate(n=>{const r=n.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1;}));
          assert.ok(await drills.locator('.tabs .tab').evaluateAll(nodes=>nodes.every(n=>n.scrollWidth<=n.clientWidth+1 && n.getBoundingClientRect().height>=44)));
          await page.screenshot({path:path.join(shots,name+'-'+theme+'.png'),animations:'disabled'});
        }
      }
    }
    await input.fill('synthetic reset marker');
    await page.locator('button[data-view="explore"]').click();await page.locator('button[data-view="grammar"]').click();
    assert.equal(await input.inputValue(),'');
    await drills.getByRole('button',{name:'Sentence builder',exact:true}).click();
    await drills.getByRole('button',{name:'Reveal first chunk',exact:true}).waitFor();
    assert.ok(attempted.every(u=>{const x=new URL(u);return x.origin==='https://api.github.com'&&x.pathname==='/repos/mwalikokelvo/AnFSpanish/releases/latest';}));
    console.log(JSON.stringify({result:'PASS number build/listen/phone, correct/wrong, no remote/wrong voice, no answer writes, existing builder',receipt,standalone:!!standalone,sealed,blockedUpdaterAttempts:attempted.length}));
  }finally{await browser.close();server.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;server.close();});

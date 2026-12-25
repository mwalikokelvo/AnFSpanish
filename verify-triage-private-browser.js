// Actual shipped app in a disposable Chromium profile. Synthetic stores only.
// ANF_TRIAGE_BASELINE=/path/to/main/app ANF_CHROMIUM=/path/to/chromium node verify-triage-private-browser.js
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto');
const {chromium}=require('playwright');
const candidate=path.join(__dirname,'app'),baseline=process.env.ANF_TRIAGE_BASELINE,standalone=process.env.ANF_TRIAGE_STANDALONE,shots=process.env.ANF_TRIAGE_SHOTS;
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
  const version=cacheKey(dir),files=['index.html','app.js','triage-inbox.js','safe-links.js'];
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
  throw Error('Expected active worker/cache missing: '+version);
}
const keys=['anf-spanish-fsrs','anf-spanish-story-progress','anf-spanish-graded','anf-spanish-stories','anf-spanish-activity','anf-spanish-streaks','anf-spanish-points','anf-spanish-lookups','anf-spanish-hooks'];
async function main(){
  await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({headless:true,executablePath:process.env.ANF_CHROMIUM,args:['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
  try{
    const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    const attempted=[];await context.route('**/*',route=>{const u=route.request().url();if(u.startsWith(origin+'/'))return route.continue();attempted.push(u);return route.abort();});
    const page=await context.newPage();await page.goto(origin);
    async function seed(){
      await page.evaluate(()=>{
        const now=Date.now(),base={state:'learning',stability:1,difficulty:5,reps:2,lapses:0,added:now-20*86400000};
        const words={tarde:{...base,lemma:'tarde',en:'late',due:now-3*86400000},
          hoy:{...base,lemma:'hoy',en:'today',due:now-86400000},
          nuevo:{...base,lemma:'nuevo',en:'new',state:'new',reps:0,due:now},
          pronto:{...base,lemma:'pronto',en:'soon',due:now+8*86400000}};
        localStorage.setItem('anf-spanish-fsrs',JSON.stringify(words));
        localStorage.setItem('anf-spanish-story-progress',JSON.stringify({'graded-mercado-manana-A1':{sentence:1,bookmarked:false}}));
        localStorage.setItem('anf-spanish-graded',JSON.stringify({'mercado-manana':{level:'A1',at:now-86400000}}));
      });
    }
    const bytes=()=>page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),keys);
    const home=()=>page.locator('button[data-view="explore"]').click();
    const inbox=page.locator('#triage-inbox');
    const row=title=>inbox.locator('.triage-item').filter({has:page.getByText(title,{exact:true})});
    const arm=async (title,action)=>{const r=row(title);await r.getByRole('button',{name:action,exact:true}).click();return r;};
    const confirm=async(title,action)=>{const r=await arm(title,action);await r.getByRole('button',{name:'Confirm',exact:true}).click();};
    const current=()=>page.evaluate(()=>document.querySelector('.view.active')?.id);
    const priv=on=>page.evaluate(on=>AnFSpanishSafe.setPrivateSession(on),on);
    await seed();let receipt=null;
    if(!standalone){
      if(baseline){await ready(page,baseline);const prior=await bytes();serving=candidate;
        await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update();});
        receipt=await ready(page,candidate);await page.reload();
        const after=await bytes();for(const k of keys.slice(0,3))assert.equal(after[k],prior[k],k+' warmed bytes preserved');
      }else receipt=await ready(page,candidate);
      await page.reload();await context.setOffline(true);sealed=true;await page.reload();
    }
    await home();await inbox.waitFor();
    assert.equal(await row('hoy').count(),1);
    // Streak information never opens unavailable or unrelated practice.
    await page.evaluate(()=>{
      const d=new Date(), day=x=>[x.getFullYear(),String(x.getMonth()+1).padStart(2,'0'),String(x.getDate()).padStart(2,'0')].join('-');
      d.setDate(d.getDate()-1);
      localStorage.setItem('anf-spanish-streaks',JSON.stringify({retrieval:4,lastRetrieval:day(d)}));
      window.oldDeck=localStorage.getItem('anf-spanish-fsrs');
      const future=JSON.parse(oldDeck); Object.keys(future).forEach(k=>future[k].due=Date.now()+86400000*9);
      localStorage.setItem('anf-spanish-fsrs',JSON.stringify(future));
    });
    await home();
    const streak=row('Keep your 4-day retrieval streak');
    assert.match(await streak.innerText(),/No review is due right now/);
    assert.equal(await streak.locator('button').count(),0);
    await page.evaluate(()=>localStorage.setItem('anf-spanish-fsrs',oldDeck));await home();
    assert.match(await streak.innerText(),/A review is due/);
    const draftBtn=inbox.getByRole('button',{name:'Draft a progress note',exact:true});
    const draftText=inbox.locator('textarea.triage-draft-text');
    const copyBtn=inbox.getByRole('button',{name:'Copy draft'});
    await draftBtn.click(); await draftText.fill('Synthetic edit');
    await page.evaluate(()=>{
      window.fakeCopies=[];
      Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText(text){fakeCopies.push(text);return new Promise((resolve,reject)=>{window.finishCopy=resolve;window.failCopy=reject;});}}});
      window.oldDraft=document.querySelector('.triage-draft-text');
      window.oldCopy=document.querySelector('.triage-draft button');
      window.oldReplace=[...document.querySelectorAll('#triage-inbox button')].find(b=>b.textContent==='Replace draft with current summary');
    });
    await copyBtn.click();
    await home(); assert.equal(await draftText.inputValue(),'Synthetic edit');
    await page.evaluate(()=>{oldCopy.click();oldReplace.click();finishCopy();});
    assert.deepEqual(await page.evaluate(()=>fakeCopies),['Synthetic edit']);
    assert.equal(await page.evaluate(()=>oldDraft.value),'');
    assert.doesNotMatch(await inbox.locator('.triage-draft').innerText(),/Copied\./);
    await draftText.fill('');await home(); assert.equal(await draftText.inputValue(),'');
    assert.ok(await draftText.isVisible());
    await draftText.fill('Synthetic protected draft');
    if(shots){
      for(const [name,w,h] of [['desktop',1280,900],['narrow',390,844]]){
        await page.setViewportSize({width:w,height:h});
        for(const theme of ['light','dark']){
          await page.emulateMedia({colorScheme:theme});await page.evaluate(theme=>document.documentElement.setAttribute('data-theme',theme),theme);
          await copyBtn.evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
          await page.screenshot({path:path.join(shots,name+'-'+theme+'-draft.png'),animations:'disabled'});
        }
      }
    }
    await copyBtn.click();
    await page.evaluate(()=>{window.privateCopy=document.querySelector('.triage-draft button');window.privateDraft=document.querySelector('.triage-draft-text');});
    await priv(true);
    await page.evaluate(()=>{privateCopy.click();failCopy();});
    assert.equal(await page.evaluate(()=>privateDraft.value),'');
    assert.equal(await page.evaluate(()=>fakeCopies.length),2);
    await priv(false);await home();
    assert.equal(await draftText.inputValue(),'');assert.equal(await draftText.isVisible(),false);
    await draftBtn.click();await draftText.fill('Synthetic leave');
    await page.evaluate(()=>{window.leaveCopy=document.querySelector('.triage-draft button');window.leaveDraft=document.querySelector('.triage-draft-text');});
    await page.locator('button[data-view="grammar"]').click(); await home();
    await page.evaluate(()=>leaveCopy.click());assert.equal(await page.evaluate(()=>leaveDraft.value),'');assert.equal(await page.evaluate(()=>fakeCopies.length),2);
    await draftBtn.click();await draftText.fill('Synthetic changed profile');
    await page.evaluate(()=>{window.profileCopy=document.querySelector('.triage-draft button');window.profileDraft=document.querySelector('.triage-draft-text');window.dispatchEvent(new StorageEvent('storage',{key:'anf-spanish-fsrs'}));profileCopy.click();});
    assert.equal(await page.evaluate(()=>profileDraft.value),'');assert.equal(await page.evaluate(()=>fakeCopies.length),2);
    await home(); assert.equal(await draftText.isVisible(),false); 
    await draftBtn.click(); await draftText.fill('Synthetic hidden');
    await page.evaluate(()=>{
      const host=document.querySelector('#triage-inbox'); const c=host.querySelector('.triage-draft button');
      host.style.opacity='0'; c.click(); host.style.opacity='';
      host.style.visibility='hidden'; c.click(); host.style.visibility='';
    });
    assert.equal(await page.evaluate(()=>fakeCopies.length),2);
    await page.evaluate(()=>{
      const host=document.querySelector('#triage-inbox'), parent=host.parentNode, next=host.nextSibling;
      const c=host.querySelector('.triage-draft button'), field=host.querySelector('textarea');
      host.remove(); parent.insertBefore(host,next); c.click();
      window.retiredField=field;
    });
    assert.equal(await page.evaluate(()=>retiredField.value),''); assert.equal(await page.evaluate(()=>fakeCopies.length),2);
    await home(); assert.equal(await draftText.isVisible(),false);

    const before=await bytes(), networkBefore=attempted.length;
    await priv(true);
    await row('El mercado de la mañana · A1').getByRole('button',{name:'Open story'}).click();
    assert.match(await inbox.getByRole('status').innerText(),/Private session/);
    await row('hoy').getByRole('button',{name:'Open practice'}).click();
    assert.equal(await current(),'view-explore');assert.deepEqual(await bytes(),before);
    if(shots){
      fs.mkdirSync(shots,{recursive:true});
      for(const [name,w,h] of [['desktop',1280,900],['narrow',390,844]]){
        await page.setViewportSize({width:w,height:h});
        for(const theme of ['light','dark']){
          await page.emulateMedia({colorScheme:theme});await page.evaluate(theme=>document.documentElement.setAttribute('data-theme',theme),theme);
          await inbox.getByRole('status').evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
          await page.screenshot({path:path.join(shots,name+'-'+theme+'-private.png'),animations:'disabled'});
        }
      }
    }
    await priv(false);await home();
    let target=await arm('hoy','Open practice');
    await target.getByRole('button',{name:'Cancel'}).click();
    await target.locator('.triage-confirm button').first().evaluate(n=>n.click());
    assert.equal(await current(),'view-explore','cancelled hidden confirm cannot act');
    target=await arm('hoy','Open practice');
    await target.locator('.triage-confirm button').first().evaluate(n=>window.detachedConfirm=n);
    await home();await page.evaluate(()=>detachedConfirm.click());
    assert.equal(await current(),'view-explore','detached previous mount cannot act');
    target=await arm('hoy','Open practice');
    await target.locator('.triage-confirm button').first().evaluate(n=>window.hiddenConfirm=n);
    await page.locator('button[data-view="grammar"]').click();const hiddenBytes=await bytes();
    await page.evaluate(()=>hiddenConfirm.click());assert.equal(await current(),'view-grammar');assert.deepEqual(await bytes(),hiddenBytes);
    await home();
    target=await arm('hoy','Open practice');await priv(true);
    const armedPrivateBefore=await bytes();
    await target.locator('.triage-confirm button').first().evaluate(n=>n.click());
    assert.equal(await current(),'view-explore');assert.deepEqual(await bytes(),armedPrivateBefore);
    await priv(false);await home();
    await confirm('pronto','Open practice');assert.match(await inbox.getByRole('status').innerText(),/not ready/);
    assert.equal(await current(),'view-explore','future word must not route to an unrelated due card');
    target=await arm('hoy','Open practice');
    const deck=await page.evaluate(()=>localStorage.getItem('anf-spanish-fsrs'));
    await page.evaluate(()=>{const d=JSON.parse(localStorage.getItem('anf-spanish-fsrs'));delete d.hoy;localStorage.setItem('anf-spanish-fsrs',JSON.stringify(d));});
    await target.getByRole('button',{name:'Confirm'}).click();
    assert.match(await inbox.getByRole('status').innerText(),/changed/);assert.equal(await current(),'view-explore');
    await page.evaluate(raw=>localStorage.setItem('anf-spanish-fsrs',raw),deck);await home();
    const first=await arm('tarde','Open practice');target=await arm('hoy','Open practice');
    await first.locator('.triage-confirm button').first().evaluate(n=>n.click());assert.equal(await current(),'view-explore');
    if(shots){
      for(const [name,w,h] of [['desktop',1280,900],['narrow',390,844]]){
        await page.setViewportSize({width:w,height:h});
        for(const theme of ['light','dark']){
          await page.emulateMedia({colorScheme:theme});await page.evaluate(theme=>document.documentElement.setAttribute('data-theme',theme),theme);
          await target.getByRole('button',{name:'Confirm'}).evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
          const confirmButton=target.getByRole('button',{name:'Confirm'});
          assert.ok(await confirmButton.evaluate(n=>{const r=n.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return hit&&n.contains(hit);}));
          await page.screenshot({path:path.join(shots,name+'-'+theme+'-confirm.png'),animations:'disabled'});
        }
      }
    }
    await target.getByRole('button',{name:'Confirm'}).click();
    assert.equal(await current(),'view-review');
    const review=page.locator('#review-body');
    assert.equal(await review.locator('h3').innerText(),'hoy','exact second due word, not queue first');
    await page.evaluate(()=>detachedConfirm.click());assert.equal(await review.locator('h3').innerText(),'hoy');
    await review.getByRole('button',{name:'Show answer'}).click();
    const initialDeck=JSON.parse((await bytes())['anf-spanish-fsrs']);
    await review.getByRole('button',{name:/Good/}).click();
    const afterDeck=JSON.parse((await bytes())['anf-spanish-fsrs']);
    assert.equal(afterDeck.hoy.reps,initialDeck.hoy.reps+1);assert.deepEqual(afterDeck.tarde,initialDeck.tarde);
    await home();await confirm('nuevo','Open new words');assert.equal(await review.locator('h3').innerText(),'nuevo');
    await review.getByRole('button',{name:'Show answer'}).click();
    await priv(true);const beforeGrade=await bytes();await review.getByRole('button',{name:/Good/}).click();
    assert.deepEqual(await bytes(),beforeGrade,'triage-owned grade cannot persist after Private transition');
    await priv(false);await review.getByRole('button',{name:/Good/}).click();assert.deepEqual(await bytes(),beforeGrade,'old private-invalidated card cannot save later');
    await home();await confirm('El mercado de la mañana · A1','Open story');
    assert.equal(await page.locator('#story-title').innerText(),'El mercado de la mañana');
    assert.match(await page.locator('#story-level').innerText(),/^A1/);
    await page.waitForTimeout(300);await priv(true);const storyBefore=await bytes();
    await page.locator('#story-text .graded-reveal').first().click();
    await page.locator('#story-bookmark').click();
    await page.locator('#graded-levels').getByRole('button',{name:'A2',exact:true}).click();
    assert.match(await page.locator('#story-level').innerText(),/^A1/);
    await page.locator('#graded-extra .graded-gloss-chip').first().click();
    assert.deepEqual(await bytes(),storyBefore,'triage-owned reader never writes while private');
    assert.match(await page.locator('#triage-reader-notice').innerText(),/not saving progress/);
    await priv(false);await page.locator('#story-bookmark').click();assert.deepEqual(await bytes(),storyBefore,'private-invalidated reader cannot later save');
    // Existing app update polling may attempt its fixed public metadata URL.
    // Every such route was aborted; practice must not introduce any other destination.
    assert.ok(attempted.every(u=>{const url=new URL(u);return url.origin==='https://api.github.com'&&url.pathname==='/repos/mwalikokelvo/AnFSpanish/releases/latest';}),
      'unexpected external request destination');
    if(!standalone){
      const prior=await bytes(),fresh=await context.newPage();await fresh.goto(origin);
      await fresh.locator('#triage-inbox').waitFor();
      const retained=await fresh.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),keys.slice(0,3));
      for(const k of keys.slice(0,3))assert.equal(retained[k],prior[k],k+' retained in fresh offline tab');
    }
    console.log(JSON.stringify({result:'PASS exact current confirmation, stale/cancel/hidden/refused/private and normal word/story flows',receipt,standalone:!!standalone,sealed,blockedUpdaterAttempts:attempted.length,blockedAfterPracticeStart:attempted.length-networkBefore}));
  }finally{await browser.close();server.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;server.close();});

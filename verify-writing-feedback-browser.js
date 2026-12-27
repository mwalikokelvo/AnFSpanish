/* Real Chromium, synthetic writing only: v106→v113, offline and standalone.
   Run build-single-file.py first, then node verify-writing-feedback-browser.js.
   Optional ANF_CHROMIUM and ANF_WRITING_SHOTS point to local Chromium/artifacts. */
'use strict';
const fs=require('node:fs'), http=require('node:http'), path=require('node:path'), assert=require('node:assert/strict');
let chromium;try{({chromium}=require('playwright'));}catch{throw Error('Playwright is required for this test');}
const app=path.join(__dirname,'app'), old=process.env.ANF_WRITING_OLD_SHELL;
const currentCache=fs.readFileSync(path.join(app,'sw.js'),'utf8').match(/var CACHE = '([^']+)'/)[1];
let phase=old?'old':'new', sealed=false, requests=[];
const server=http.createServer((req,res)=>{
  requests.push(req.url);if(sealed){res.destroy();return;}
  const name=new URL(req.url,'http://localhost').pathname;
  const file=name==='/standalone.html'?path.join(__dirname,'anf-spanish.html'):
    phase==='old'&&['/sw.js','/writing-feedback.js'].includes(name)?path.join(old,name):path.join(app,name==='/'?'index.html':name);
  if(!fs.existsSync(file)||!fs.statSync(file).isFile())return res.writeHead(404).end();
  const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(file).pipe(res);
});
const marker='Sintético farol sin nombre';
const synthetic='Hoy hace sol. ayer miré el farol. Mi hermano es constructor. No tengo un ejemplo; por ejemplo, no sé. No usaré finalmente porque no es una conclusión: '+marker+'.';
async function installSpies(context){
  await context.addInitScript(m=>{
    window.writingProofCalls={writes:0,speech:0};
    const set=Storage.prototype.setItem;
    Storage.prototype.setItem=function(k,v){if(String(v).includes(m))window.writingProofCalls.writes++;return set.call(this,k,v);};
    if(window.speechSynthesis)window.speechSynthesis.speak=()=>{window.writingProofCalls.speech++;};
  },marker);
}
async function inspect(page,width,privateMode){
  await page.setViewportSize({width,height:900});
  await page.waitForFunction(()=>!!document.getElementById('writing-feedback-card'));
  await page.locator('button[data-view="learn"]').click();
  await page.evaluate(on=>{if(on)window.AnFSpanishSafe.setPrivateSession(true);else window.AnFSpanishSafe?.setPrivateSession(false);},privateMode);
  const card=page.locator('#writing-feedback-card'), input=card.locator('textarea'), out=card.locator('#writing-feedback-out');
  for(const [k,v] of [['autocomplete','off'],['spellcheck','false'],['autocorrect','off'],['autocapitalize','none']])assert.equal(await input.getAttribute(k),v);
  assert.match(await card.textContent(),/Browser and keyboard/);
  await input.fill(synthetic);await card.getByRole('button',{name:'Check my writing'}).click();
  const report=await out.textContent();
  assert.match(report,/initial capital/);assert.match(report,/constructor/);assert.doesNotMatch(report,/function Object|✓|○|At least 3/);
  assert.match(report,/phrase alone proves nothing/i);assert.match(report,/One short sentence may be enough/);
  assert.equal(await page.evaluate(m=>[localStorage,sessionStorage].some(s=>Object.keys(s).some(k=>String(s.getItem(k)).includes(m))),marker),false);
  assert.deepEqual(await page.evaluate(()=>window.writingProofCalls),{writes:0,speech:0});
  if(process.env.ANF_WRITING_SHOTS&&privateMode){await card.scrollIntoViewIfNeeded();await card.screenshot({path:path.join(process.env.ANF_WRITING_SHOTS,'writing-'+width+'.png')});}
  await card.getByRole('button',{name:'Clear',exact:true}).click();
  assert.equal(await input.inputValue(),'');assert.equal(await out.textContent(),'');
  assert.equal(await input.evaluate(n=>document.activeElement===n),true);
  await input.fill('Hay una cama.');await card.getByRole('button',{name:'Check my writing'}).click();
  assert.match(await out.textContent(),/One short sentence may be enough/);
  await input.fill('Tengo dos ventanas.');assert.equal(await out.textContent(),'');
  await page.evaluate(()=>window.dispatchEvent(new Event('pagehide')));assert.equal(await input.inputValue(),'');
}
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({headless:true,...(process.env.ANF_CHROMIUM?{executablePath:process.env.ANF_CHROMIUM,args:['--no-sandbox']}: {})});
  try{
    const context=await browser.newContext(),external=[];
    await installSpies(context);
    const page=await context.newPage();
    await context.route('**/*',route=>{const req=route.request(),u=req.url();assert.ok(!String(req.postData()||'').includes(marker),'draft never sent');if(u.startsWith(origin+'/'))return route.continue();external.push(u);return route.abort();});
    await page.goto(origin+'/');
    if(old){
      await page.waitForFunction(async()=>navigator.serviceWorker.controller&&(await caches.keys()).includes('anf-spanish-v106'));
      await page.evaluate(()=>localStorage.setItem('anf-writing-fixture-sentinel','synthetic progress preserved'));
      phase='new';await page.evaluate(async()=>{const reg=await navigator.serviceWorker.getRegistration();await reg.update();});
    }
    await page.waitForFunction(async version=>{
      const reg=await navigator.serviceWorker.getRegistration(),controller=navigator.serviceWorker.controller;
      if(!reg||!controller||controller!==reg.active||controller.state!=='activated')return false;
      const keys=await caches.keys();if(!keys.includes(version)||keys.includes('anf-spanish-v106'))return false;
      const hit=await (await caches.open(version)).match('writing-feedback.js');
      return hit&&(await hit.text()).includes('var PRIVACY');
    },currentCache);
    // In-flight old-worker requests may settle during activation. Reload until the actual page uses the already verified active shell, then seal origin.
    for(let i=0;i<3;i++){await page.reload();if(await page.evaluate(()=>!!window.ANF_WRITING_FEEDBACK?.PRIVACY))break;await page.waitForTimeout(100);}
    assert.ok(await page.evaluate(()=>!!window.ANF_WRITING_FEEDBACK?.PRIVACY),'new module loaded after active cache refresh');
    if(old)assert.equal(await page.evaluate(()=>localStorage.getItem('anf-writing-fixture-sentinel')),'synthetic progress preserved');
    sealed=true;await page.reload();await page.waitForFunction(()=>window.ANF_WRITING_FEEDBACK?.PRIVACY);
    await inspect(page,1280,true);await inspect(page,390,true);
    assert.ok(requests.every(u=>!u.includes(encodeURIComponent(marker))&&!u.includes(marker)));
    assert.ok(external.every(u=>u==='https://api.github.com/repos/mwalikokelvo/AnFSpanish/releases/latest'),'only existing blocked updater probes, never writing: '+JSON.stringify(external));
    await context.close();
    sealed=false;const standalone=await browser.newContext({serviceWorkers:'block'});await installSpies(standalone);const sp=await standalone.newPage();
    await standalone.route('**/*',route=>route.request().url().startsWith(origin+'/standalone.html')?route.continue():route.abort());
    await sp.goto(origin+'/standalone.html');await inspect(sp,390,false);await standalone.close();
    console.log('PASS writing-feedback desktop/narrow private, (optional warm v106→v113), offline shell, standalone, clear, no draft retention or external request');
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});

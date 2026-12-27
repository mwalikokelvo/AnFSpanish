// Usage: node verify-listening-ladder-browser.js [repo-root]
// Uses Playwright; ANF_CHROMIUM can point to a local Chromium, ANF_LADDER_SHOTS to a temporary output folder.
'use strict';
const assert=require('node:assert/strict'), fs=require('node:fs'), http=require('node:http'), path=require('node:path');
const { chromium }=require('playwright');
const repo=path.resolve(process.argv[2]||__dirname), staticDir=path.join(repo,'app');
const { episodes }=require(path.join(staticDir,'listening-ladder.js'));
const key='anf-spanish-listening-ladder-rung';
const updater='https://api.github.com/repos/mwalikokelvo/AnFSpanish/releases/latest';
const shots=process.env.ANF_LADDER_SHOTS;
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json',
  '.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2'};

let sealed=false;
const server=http.createServer((req,res)=>{
  if(sealed) { req.socket.destroy(); return; }
  const pathname=new URL(req.url,'http://localhost').pathname;
  const file=path.resolve(staticDir,'.'+(pathname==='/'?'/index.html':pathname));
  if(!file.startsWith(staticDir+path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});
  fs.createReadStream(file).pipe(res);
});

async function openLadder(page) {
  await page.locator('button[data-view="more"]').click();
  await page.locator('button[data-goto="listen"]').click();
  const ladder=page.locator('#listening-ladder');
  await ladder.locator('summary').click();
  await ladder.getByRole('status').waitFor();
  return ladder;
}
async function main() {
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({headless:true,executablePath:process.env.ANF_CHROMIUM,
    args:['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
  async function profile(options) {
    const context=await browser.newContext(options), publisher=[], unexpected=[];
    await context.route('**/*',route=>{
      const req=route.request(), url=req.url();
      if (url.startsWith(origin+'/')) return route.continue();
      if (url===updater) return route.fulfill({status:503,body:''}); // pre-existing updater; entirely mocked
      if (episodes.some(e=>e.url===url)) {
        publisher.push([url,req.isNavigationRequest(),req.headers().referer]);
        return route.fulfill({contentType:'text/html',body:'<title>Synthetic publisher</title>Mocked, not played'});
      }
      unexpected.push(url); return route.abort();
    });
    return {context,publisher,unexpected};
  }
  try {
    for (const [size,w,h,touch] of [['desktop',1280,900,false],['narrow',390,844,true]]) {
      for (const colorScheme of ['light','dark']) {
        const {context,publisher,unexpected}=await profile({viewport:{width:w,height:h},isMobile:touch,hasTouch:touch,
          deviceScaleFactor:1,colorScheme,serviceWorkers:'block'});
        try {
          const page=await context.newPage(), errors=[];
          page.on('pageerror',e=>errors.push(e.message));
          await page.goto(origin);
          const ladder=await openLadder(page);
          const level=ladder.getByRole('status'), hard=ladder.getByRole('button',{name:'Too hard'}), easy=ladder.getByRole('button',{name:'Too easy'});
          const link=ladder.getByRole('link',{name:'Open episode on publisher site'});
          assert.equal(await level.textContent(),'A1 · Suggested level');
          assert.equal(await hard.getAttribute('aria-disabled'),'true');
          assert.equal(await page.locator('#listen-body').getByRole('button',{name:/Start a round/}).count(),1);
          await page.locator('input[name="listen-level"][value="Intermediate"]').check();
          await easy.focus();await page.keyboard.press('Enter');
          assert.equal(await level.textContent(),'A2 · Suggested level');
          assert.equal(await page.locator('input[name="listen-level"][value="Intermediate"]').isChecked(),true);
          assert.equal(await easy.evaluate(n=>n===document.activeElement),true);
          if(shots) {
            fs.mkdirSync(shots,{recursive:true});
            await ladder.evaluate(n=>n.scrollIntoView({block:'center'}));
            await page.screenshot({path:path.join(shots,size+'-'+colorScheme+'.png'),scale:'css'});
          }
          for(let i=2;i<5;i++) {
            if(touch) await easy.tap(); else await easy.click();
            assert.equal(await link.getAttribute('href'),episodes[i].url);
          }
          assert.equal(await easy.getAttribute('aria-disabled'),'true');
          await page.evaluate(()=>document.querySelector('[data-ladder-easy]').click());
          assert.equal(await level.textContent(),'C1 · Suggested level');
          await page.evaluate(()=>document.querySelector('[data-ladder-link]').click()); // no programmatic handoff
          assert.deepEqual(publisher,[]);
          await page.reload();
          const saved=await openLadder(page);
          assert.equal(await saved.getByRole('status').textContent(),'C1 · Suggested level');
          await page.evaluate(()=>window.AnFSpanishSafe.setPrivateSession(true));
          await saved.getByRole('button',{name:'Too hard'}).click();
          assert.equal(await saved.getByRole('status').textContent(),'B2 · Suggested level');
          assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),'C1');
          assert.deepEqual(publisher,[],'no publisher traffic on mount, nudge, synthetic click, or opening the view');
          const now=saved.getByRole('link');
          await now.evaluate(a=>{a.href='https://unlisted.invalid/example';});
          await now.click();
          assert.deepEqual(unexpected,[],'tampered URL must not navigate');
          await now.evaluate((a,url)=>{a.href=url;},episodes[3].url);
          const popupEvent=page.waitForEvent('popup');
          await now.click();
          const popup=await popupEvent;
          await popup.waitForLoadState();
          assert.equal(await popup.evaluate(()=>window.opener),null);
          assert.deepEqual(publisher,[[episodes[3].url,true,undefined]]);
          assert.deepEqual(errors,[]);
          assert.deepEqual(unexpected,[]);
          console.log('Web PASS',size,colorScheme,w+'x'+h);
        } finally { await context.close(); }
      }
    }
    const native=await profile({serviceWorkers:'block'});
    try {
      const page=await native.context.newPage();
      await page.addInitScript(()=>{
        window.ladderInvokes=[];
        window.__TAURI__={opener:{openUrl:async url=>{window.ladderInvokes.push(url);}}};
      });
      await page.goto(origin);
      const ladder=await openLadder(page), link=ladder.getByRole('link');
      await link.evaluate(a=>a.click());
      for (const wrong of ['https://unlisted.invalid/not-permitted',episodes[1].url,episodes[0].url+'?tracking=off']) {
        await link.evaluate((a,url)=>{a.href=url;},wrong);
        await link.click();
      }
      assert.deepEqual(await page.evaluate(()=>window.ladderInvokes),[]);
      await link.evaluate((a,url)=>{a.href=url;},episodes[0].url);
      await link.click();
      assert.deepEqual(await page.evaluate(()=>window.ladderInvokes),[episodes[0].url]);
      await page.evaluate(()=>{delete window.__TAURI__.opener;});
      await link.click();
      assert.match(await ladder.getByRole('status').textContent(),/Could not open/);
      assert.deepEqual([native.publisher,native.unexpected],[[],[]],'native handler never falls back to renderer or another opener');
      console.log('Native mock PASS: one exact official URL, no synthetic activation, wrong links, or fallback');
    } finally { await native.context.close(); }

    const offline=await profile({serviceWorkers:'allow'});
    try {
      const page=await offline.context.newPage();
      await page.goto(origin);
      const stop=Date.now()+30000;
      let ready=false;
      do {
        ready=await page.evaluate(async()=>{
          if(!navigator.serviceWorker.controller)return false;
          const names=await caches.keys(), cache=names.find(n=>/^anf-spanish-v\d+$/.test(n));
          return !!cache && !!(await (await caches.open(cache)).match('listening-ladder.js'));
        });
        if(!ready)await page.waitForTimeout(200);
      } while(!ready&&Date.now()<stop);
      assert.ok(ready,'current service worker controls and caches module');
      sealed=true;
      await offline.context.setOffline(true);
      await page.reload({waitUntil:'load'});
      const ladder=await openLadder(page);
      await ladder.getByRole('button',{name:'Too easy'}).click();
      assert.equal(await ladder.getByRole('status').textContent(),'A2 · Suggested level');
      assert.deepEqual([offline.publisher,offline.unexpected],[[],[]]);
      console.log('Offline PASS: precached ladder still nudges with loopback unavailable; external audio not served');
    } finally { sealed=false;await offline.context.close(); }
  } finally {await browser.close();server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
}
main().catch(err=>{console.error(err);process.exitCode=1;});

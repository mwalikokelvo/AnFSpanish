// Run with #138 helper and standalone inline composed before this PR lands.
const fs=require('node:fs'), path=require('node:path'), http=require('node:http'), assert=require('node:assert/strict'), {chromium}=require('playwright');
const baseline=process.env.ANF_BASELINE, root=path.resolve('app');
let active=baseline||root, sealed=false, requests=0;
const types={'.html':'text/html','.css':'text/css','.js':'application/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'};
const server=http.createServer((req,res)=>{if(sealed){res.destroy();return;} requests++;const name=new URL(req.url,'http://localhost').pathname;const file=path.resolve(active,'.'+(name==='/'?'/index.html':name));if(!file.startsWith(active+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile())return res.writeHead(404).end();res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(file).pipe(res);});
const keys=['anf-spanish-story-progress','anf-spanish-stories','anf-spanish-activity','anf-spanish-graded','anf-spanish-series-verdict'];
async function exercise(page,shot) {
 const stories=async()=>{await page.locator('button[data-view="stories"]').click();await page.getByRole('button',{name:/^Read .* at level A1$/}).first().waitFor();};
 const snap=()=>page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),keys);
 const priv=on=>page.evaluate(on=>AnFSpanishSafe.setPrivateSession(on),on);
 const open=async(i=0)=>{await page.getByRole('button',{name:/^Read .* at level A1$/}).nth(i).click();await page.locator('#story-text .graded-reveal').last().waitFor();};
 const reveal=()=>page.locator('#story-text .graded-reveal').last().click();
 const back=async()=>{await page.locator('#story-back').click();await page.getByRole('button',{name:/^Read .* at level A1$/}).first().waitFor();};
 await stories();await open();await reveal();await page.locator('#story-bookmark').click();await back();
 const ordinary=await snap();assert.ok(ordinary['anf-spanish-story-progress']);assert.match(ordinary['anf-spanish-story-progress'],/"bookmarked":true/);
 await priv(true);await open(1);await reveal();await page.locator('#story-bookmark').click();assert.deepEqual(await snap(),ordinary);
 assert.match(await page.locator('#builtin-position-notice').innerText(),/not saved/);
 if(shot){await page.locator('#builtin-position-notice').scrollIntoViewIfNeeded();await page.screenshot({path:shot});}
 await page.evaluate(()=>{window.staleReveal=[...document.querySelectorAll('#story-text .graded-reveal')].at(-1);window.staleBookmark=document.querySelector('#story-bookmark').onclick;AnFSpanishSafe.setPrivateSession(false);});
 await page.locator('#graded-levels button').nth(1).click();await reveal();assert.deepEqual(await snap(),ordinary);
 await back();await page.evaluate(()=>{staleReveal.click();staleBookmark();});assert.deepEqual(await snap(),ordinary);
 await open(1);const opened=await snap();assert.notDeepEqual(opened,ordinary);
 await page.evaluate(()=>{AnFSpanishSafe.setPrivateSession(true);AnFSpanishSafe.setPrivateSession(false);});
 await reveal();await page.locator('#story-bookmark').click();assert.deepEqual(await snap(),opened);
 await back();await open(1);await reveal();await page.locator('#story-bookmark').click();assert.notDeepEqual(await snap(),opened);await back();
 console.log('PASS normal/active Private/silent transition/level switch/detached/fresh normal');
}
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;const browser=await chromium.launch({headless:true,executablePath:process.env.ANF_CHROMIUM,args:['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
try { for(const [name,width,height] of [['desktop',1280,900],['narrow',390,844]]) {active=baseline||root;sealed=false;const c=await browser.newContext({viewport:{width,height}});await c.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());const p=await c.newPage();await p.goto(origin);
if(baseline){await p.waitForFunction(async()=>navigator.serviceWorker.controller&&(await caches.keys()).includes('anf-spanish-v107'));active=root;await p.evaluate(async()=>{let r=await navigator.serviceWorker.getRegistration();let done=new Promise(resolve=>navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}));await r.update();await done;});await p.waitForFunction(async()=>navigator.serviceWorker.controller&&(await caches.keys()).includes('anf-spanish-v123')&&!(await caches.keys()).includes('anf-spanish-v107'));await p.reload();sealed=true;await c.setOffline(true);await p.reload();}
const before=requests;await exercise(p,process.env.ANF_SHOTS?path.join(process.env.ANF_SHOTS,name+'.png'):null);if(sealed)assert.equal(requests,before);await c.close();}
const c=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await c.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());const p=await c.newPage();await p.goto('file://'+path.resolve('anf-spanish.html'));await exercise(p,null);await c.close();
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1});

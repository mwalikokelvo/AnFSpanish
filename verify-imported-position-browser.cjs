const fs=require('node:fs'), path=require('node:path'), http=require('node:http'), assert=require('node:assert/strict'), crypto=require('node:crypto'), {chromium}=require('playwright');
// Requires #138 generation helper and standalone inline, as stated in PR.
// ANF_POSITION_BASELINE=/path/to/previous/app ANF_CHROMIUM=/path/to/chromium node verify-imported-position-browser.cjs
const old=process.env.ANF_POSITION_BASELINE, next=path.resolve('app');
if (!old) throw Error('Provide the exact previous app path via ANF_POSITION_BASELINE');
const previousVersion=fs.readFileSync(path.join(old,'sw.js'),'utf8').match(/var CACHE = '([^']+)'/)[1];
const nextVersion=fs.readFileSync(path.join(next,'sw.js'),'utf8').match(/var CACHE = '([^']+)'/)[1];
let phase='old', sealed=false, servedAfterSeal=0;
const mime={'.html':'text/html;charset=UTF-8','.js':'text/javascript;charset=UTF-8','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 if(sealed){res.destroy();return;}
 const name=new URL(req.url,'http://localhost').pathname;
 const file=path.join(phase==='old'?old:next,name==='/'?'index.html':name);
 if(!fs.existsSync(file)||!fs.statSync(file).isFile())return res.writeHead(404).end();
 res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(file).pipe(res);
});
const files=['app.js','book-import.js','safe-links.js','index.html','style.css'];
async function ready(page,version,dir){
 const expected=Object.fromEntries(files.map(f=>[f,crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,f))).digest('hex')]));
 for(let i=0;i<120;i++){
 const check=await page.evaluate(async ({version,files})=>{
  if(!navigator.serviceWorker.controller||!(await caches.keys()).includes(version))return null;
  const cache=await caches.open(version),hashes={};
  for(const f of files){const res=await cache.match(new URL(f,location.href).href);if(!res)return null;hashes[f]=[...new Uint8Array(await crypto.subtle.digest('SHA-256',await res.arrayBuffer()))].map(n=>n.toString(16).padStart(2,'0')).join('');}
  return hashes;
 },{version,files}).catch(()=>null);
 if(check&&files.every(f=>check[f]===expected[f]))return;
 await new Promise(r=>setTimeout(r,250));}
 throw Error('worker/cache hash gate timeout '+version);
}
const open=async page=>{await page.locator('button[data-view="stories"]').click();await page.locator('.imported-card').first().waitFor();};
const card=(page,title)=>page.locator('.imported-card').filter({hasText:title});
async function seed(page){
 return await page.evaluate(async()=>{
  const ids=[];
  for(const title of ['Synthetic shelf A.txt','Synthetic shelf B.txt','Synthetic shelf C.txt','Synthetic shelf D.txt','Synthetic shelf E.txt','Synthetic shelf F.txt']){
   const b=await AnFBookImport.parseBook(title,new TextEncoder().encode('Hoy hace sol. Camino al parque. La puerta es verde.'));
   if (title.includes('shelf E')) { b.chapters.push({title:'Second chapter', sentences:['Otra frase.','Una casa.']}); b.totalSentences+=2; }
   ids.push((await AnFBookImport.store().save(b)).id);
  }
  return ids;
 });
}
async function run(page,ids,shots){
 const position=async id=>page.evaluate(async id=>(await AnFBookImport.store().get(id)).meta.progress,id);
 const history=()=>page.evaluate(()=>['anf-spanish-story-progress','anf-spanish-stories','anf-spanish-activity'].map(k=>localStorage.getItem(k)));
 const openReader=async label=>{await open(page);await card(page,label).locator('.imported-actions button').first().click();await page.locator('#story-text .graded-reveal').last().waitFor()};
 const back=async()=>{await page.locator('#story-back').click();await page.locator('.imported-card').first().waitFor()};
 await openReader('Synthetic shelf A');await page.locator('#story-text .graded-reveal').last().click();await page.waitForTimeout(800);assert.equal((await position(ids[0])).doneSentences,3);await back();
 const prior=await history();
 await page.evaluate(()=>AnFSpanishSafe.setPrivateSession(true));await openReader('Synthetic shelf B');await page.locator('#story-text .graded-reveal').last().click();await page.locator('#story-bookmark').click();await page.waitForTimeout(800);assert.equal((await position(ids[1])).doneSentences,0);assert.deepEqual(await history(),prior);
 if(shots){await page.locator('#imported-position-notice').scrollIntoViewIfNeeded();await page.screenshot({path:shots,animations:'disabled'});}
 await back();await page.evaluate(()=>AnFSpanishSafe.setPrivateSession(false));
 await openReader('Synthetic shelf C');await page.evaluate(()=>{[...document.querySelectorAll('#story-text .graded-reveal')].at(-1).click();AnFSpanishSafe.setPrivateSession(true);AnFSpanishSafe.setPrivateSession(false)});await page.waitForTimeout(800);assert.equal((await position(ids[2])).doneSentences,0);const after=await history();await page.locator('#story-bookmark').click();assert.deepEqual(await history(),after);await back();
 // Ordinary accepted local mark survives even though its IDB write was
 // invalidated by the silent Private round trip. Reopen uses existing position.
 await openReader('Synthetic shelf C');assert.equal(await page.locator('#story-text .graded-line-here').count(),1);assert.match(await page.locator('#story-progress-label').innerText(),/Sentence 3 of 3/);await back();const beforeD=await history();
 await page.evaluate(()=>AnFSpanishSafe.setPrivateSession(true));await openReader('Synthetic shelf D');await page.evaluate(()=>window.staleImportedReveal=[...document.querySelectorAll('#story-text .graded-reveal')].at(-1));await back();await page.evaluate(()=>{AnFSpanishSafe.setPrivateSession(false);window.staleImportedReveal.click()});await page.waitForTimeout(800);assert.equal((await position(ids[3])).doneSentences,0);assert.deepEqual(await history(),beforeD);
 await openReader('Synthetic shelf D');await page.locator('#story-text .graded-reveal').last().click();await page.waitForTimeout(800);assert.equal((await position(ids[3])).doneSentences,3);await back();
 // Normal alternative entry through the Next to Read local estimate.
 await page.getByRole('button',{name:'Estimate my imported books (on this device)'}).click();
 await page.locator('.next-read-imported .next-read-card').filter({hasText:'Synthetic shelf E'}).getByRole('button',{name:'Read this'}).click();
 await page.locator('#story-text .graded-reveal').last().waitFor();
 await page.locator('#graded-extra').getByRole('button',{name:/Next chapter/}).click();
 await page.locator('#story-text .graded-reveal').last().click();await page.waitForTimeout(800);
 assert.equal((await position(ids[4])).doneSentences,5);
 await page.locator('#graded-extra').getByRole('button',{name:/←/}).click();await page.waitForTimeout(800);
 assert.equal((await position(ids[4])).doneSentences,5);await back();
 // Free Reading opens the same exact imported reader; timer itself is separate.
 await page.locator('select.fr-item').selectOption('imported:'+ids[5]);await page.getByRole('button',{name:'Start reading',exact:true}).click();
 await page.locator('#story-text .graded-reveal').last().click();await page.waitForTimeout(800);assert.equal((await position(ids[5])).doneSentences,3);await back();
 console.log('PASS normal/private/history/bookmark/stale pending/detached/normal reopen, furthest position, alternate entries and chapter switch');
}
async function main(){
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({headless:true,executablePath:process.env.ANF_CHROMIUM,args:['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
 try{
 for(const [name,width,height] of [['desktop',1280,900],['narrow',390,844]]){
 phase='old';sealed=false;const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});
 await context.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());const page=await context.newPage();await page.goto(origin);await ready(page,previousVersion,old);const ids=await seed(page);await page.reload();await open(page);
 phase='new';await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update()});await ready(page,nextVersion,next);await page.waitForFunction(async v=>!(await caches.keys()).includes(v),previousVersion);await page.reload();await context.setOffline(true);sealed=true;await page.reload();await run(page,ids,process.env.ANF_POSITION_SHOTS ? path.join(process.env.ANF_POSITION_SHOTS,'position-'+name+'.png') : null);await context.close();
 }
 const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await context.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());const p=await context.newPage();await p.goto('file://'+path.resolve('anf-spanish.html'));const ids=await seed(p);await p.reload();await run(p,ids,null);await context.close();
 }finally{await browser.close();server.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;server.close()});

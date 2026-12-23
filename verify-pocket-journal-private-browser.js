// Synthetic journal UI, no remote calls, no actual downloads. Run with Playwright:
// ANF_CHROMIUM=/path/to/chromium node verify-pocket-journal-private-browser.js
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'app'), key='anf-spanish-pocket-journal-v1';
const files=['/pocket-journal.js','/safe-links.js'];
const server=http.createServer((req,res)=>{
  if(req.url==='/')return res.writeHead(200,{'Content-Type':'text/html;charset=UTF-8'}).end('<main id="view-learn"></main><script src="/safe-links.js"></script><script src="/pocket-journal.js"></script>');
  if(files.includes(req.url))return res.writeHead(200,{'Content-Type':'text/javascript;charset=UTF-8'}).end(fs.readFileSync(root+req.url));
  res.writeHead(404).end();
});
let browser;
async function main(){
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const origin='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch({headless:true,executablePath:process.env.ANF_CHROMIUM,args:['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
  const page=await browser.newPage({viewport:{width:390,height:844}});
  await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
  await page.goto(origin);await page.locator('#journal-add').waitFor();
  const raw=()=>page.evaluate(k=>localStorage.getItem(k),key);
  const input=page.locator('#journal-input'), note=page.locator('#journal-note');
  const add=async text=>{await input.fill(text);await page.locator('#journal-add').click();};
  const phrases=()=>page.getByRole('button',{name:/Frases que digo mucho — phrases/}).click();
  const today=()=>page.getByRole('button',{name:/Para hoy —/}).click();
  const yes=()=>page.locator('#journal-repeats').getByRole('button',{name:'Sí, la digo mucho'}).first();
  const no=()=>page.locator('#journal-repeats').getByRole('button',{name:'No',exact:true}).first();
  assert.equal(await raw(),null);
  await add('Hoy necesito practicar español mucho.');await add('Ayer necesito practicar español mucho.');
  await page.evaluate(()=>{
    window.savedExports=[];
    URL.createObjectURL=blob=>{savedExports.push(blob);return 'blob:synthetic-only';};
    HTMLAnchorElement.prototype.click=function(){};
  });
  const saved=await raw();
  await phrases();await yes().waitFor();
  await page.evaluate(()=>{window.staleYes=document.querySelector('#journal-repeats button');window.staleNo=document.querySelectorAll('#journal-repeats button')[1];});
  await today();await page.evaluate(()=>{window.staleDelete=document.querySelector('#journal-today button');});
  await input.fill('Transient normal draft');
  await page.evaluate(()=>AnFSpanishSafe.setPrivateSession(true));
  assert.equal(await input.inputValue(),'');assert.ok(await input.isDisabled());
  await page.evaluate(()=>{document.querySelector('#journal-input').value='Private synthetic marker';document.querySelector('#journal-add').click();});
  assert.match(await note.innerText(),/Private session/);assert.equal(await input.inputValue(),'');
  await page.locator('#journal-today button').first().click();
  await phrases();await yes().click();await no().click();
  await page.locator('#journal-export').click();
  assert.equal(await raw(),saved);
  assert.equal(await page.evaluate(()=>savedExports.length),0);
  await page.evaluate(()=>{AnFSpanishSafe.setPrivateSession(false);staleYes.click();staleNo.click();staleDelete.click();});
  assert.equal(await raw(),saved);assert.equal(await input.inputValue(),'');assert.ok(await input.isEnabled());
  await today();
  await page.evaluate(()=>{window.realSet=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw Error('Synthetic quota');};});
  await add('Failed synthetic marker');assert.match(await note.innerText(),/Could not save/);
  assert.equal(await raw(),saved);assert.equal(await input.inputValue(),'');
  await phrases();await yes().click();assert.match(await note.innerText(),/Could not save/);
  assert.equal(await raw(),saved);
  await page.evaluate(()=>{Storage.prototype.setItem=realSet;});
  await page.locator('#journal-export').click();
  const firstExport=await page.evaluate(()=>savedExports[0].text());
  assert.match(firstExport,/Hoy necesito practicar/);assert.doesNotMatch(firstExport,/Private synthetic marker|Failed synthetic marker|Transient normal draft/);
  const beforeDay=await page.evaluate(()=>ANF_POCKET_JOURNAL.dateKey());
  await page.evaluate(()=>{const Native=Date,tomorrow=new Native();tomorrow.setDate(tomorrow.getDate()+1);window.Date=class extends Native{constructor(...args){super(...(args.length?args:[tomorrow.getTime()]));}static now(){return tomorrow.getTime();}};});
  await yes().click();const nowDay=await page.evaluate(()=>ANF_POCKET_JOURNAL.dateKey());
  assert.notEqual(nowDay,beforeDay);
  const confirmed=JSON.parse(await raw()).entries.find(e=>e.listId==='frases');
  assert.equal(confirmed.date,nowDay);assert.match(await page.locator('#journal-today').innerText(),new RegExp(nowDay));
  await page.locator('#journal-today button').first().click();
  assert.equal(JSON.parse(await raw()).entries.filter(e=>e.listId==='frases').length,0);
  await today();await add('Normal save after private session');
  const after=await raw();assert.match(after,/Normal save after private session/);assert.doesNotMatch(after,/Private synthetic marker|Failed synthetic marker|Transient normal draft/);
  // A denied sessionStorage transition must fail closed and still notify
  // the real mounted journal. Only a later successful explicit Off clears it.
  await input.fill('Draft before failed on');
  const generation=await page.evaluate(()=>AnFSpanishSafe.privateSessionGeneration());
  await page.evaluate(()=>{
    const original=Storage.prototype.setItem;window.sessionSet=original;
    Storage.prototype.setItem=function(k,v){if(this===sessionStorage)throw Error('Synthetic denied privacy write');return original.call(this,k,v);};
    AnFSpanishSafe.setPrivateSession(true);
  });
  assert.equal(await page.evaluate(()=>AnFSpanishSafe.shouldPersist()),false);
  assert.ok((await page.evaluate(()=>AnFSpanishSafe.privateSessionGeneration()))>generation);
  assert.ok(await input.isDisabled());assert.equal(await input.inputValue(),'');
  await page.evaluate(()=>{
    Storage.prototype.setItem=sessionSet;const original=Storage.prototype.removeItem;window.sessionRemove=original;
    Storage.prototype.removeItem=function(k){if(this===sessionStorage)throw Error('Synthetic denied privacy removal');return original.call(this,k);};
    AnFSpanishSafe.setPrivateSession(false);
  });
  assert.equal(await page.evaluate(()=>AnFSpanishSafe.shouldPersist()),false);
  assert.equal(await raw(),after);assert.ok(await input.isDisabled());
  await page.evaluate(()=>{Storage.prototype.removeItem=sessionRemove;AnFSpanishSafe.setPrivateSession(false);});
  assert.ok(await input.isEnabled());
  await input.fill('Draft before failed read');
  await page.evaluate(()=>{
    const original=Storage.prototype.getItem;window.sessionGet=original;
    Storage.prototype.getItem=function(k){if(this===sessionStorage)throw Error('Synthetic denied privacy read');return original.call(this,k);};
    AnFSpanishSafe.shouldPersist();
  });
  assert.ok(await input.isDisabled());assert.equal(await input.inputValue(),'');
  assert.equal(await raw(),after);
  await page.evaluate(()=>{Storage.prototype.getItem=sessionGet;AnFSpanishSafe.setPrivateSession(false);});
  assert.ok(await input.isEnabled());
  console.log('PASS pocket journal private action gates, stale callbacks, transactional quota, durable export, next-day confirmation and normal save/remove');
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{if(browser)await browser.close();server.close();});

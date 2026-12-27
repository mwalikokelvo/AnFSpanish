/* Actual Explore → Two-minute practice; synthetic blank profile only.
   ANF_CHROMIUM may select the available Chromium executable.
   ANF_SKILL_SHOTS may specify a directory for screenshots. */
'use strict';
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), http = require('node:http');
const { chromium } = require('playwright');
const base = path.resolve(process.argv[2] || '.');
const mime = {'.js':'application/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.png':'image/png','.webmanifest':'application/manifest+json'};
const server = http.createServer((req,res) => {
  const u = new URL(req.url,'http://localhost');
  const rel = u.pathname === '/standalone.html' ? 'anf-spanish.html' : 'app'+(u.pathname==='/'?'/index.html':u.pathname);
  const file = path.resolve(base,rel);
  if(!file.startsWith(base+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()) return res.writeHead(404).end();
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'}).end(fs.readFileSync(file));
});
let browser;
async function practice(page,w,theme,standalone) {
  const origin = 'http://127.0.0.1:'+server.address().port;
  await page.goto(origin+(standalone?'/standalone.html':''));
  const card = page.locator('#micro-lessons');
  await card.waitFor({state:'visible'});
  if(!standalone) await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  const before = await page.evaluate(()=>JSON.stringify(Object.entries(localStorage).sort()));
  let requests = [];
  // The existing app schedules a version check at startup; the context blocks it.
  // Do not attribute that exact pre-existing request to clicking the practice card.
  const onRequest=r=>{if(r.url()!=='https://api.github.com/repos/mwalikokelvo/AnFSpanish/releases/latest') requests.push(r.url());};
  page.on('request',onRequest);
  const titles = await page.evaluate(()=>ANF_MICRO.CHEATS.map(c=>c.title));
  assert.equal(titles.length,6);
  for(const title of titles) {
    await card.getByRole('button',{name:title,exact:true}).click();
    const ladder=card.locator('.micro-production');
    assert.equal(await ladder.getAttribute('open'),null);
    await ladder.locator(':scope > summary').focus(); await page.keyboard.press('Enter');
    assert.notEqual(await ladder.getAttribute('open'),null);
    assert.match(await ladder.innerText(),/Close each sample before trying the next step/);
    const answers=ladder.locator('.micro-production-answer');
    assert.equal(await answers.count(),3);
    assert.equal(await ladder.locator('details[open]').count(),0);
    for(let i=0;i<3;i++){
      const summary=answers.nth(i).locator('summary');
      assert.equal(await answers.nth(i).locator('p').isVisible(),false);
      await summary.focus(); await page.keyboard.press('Enter');
      assert.ok(await answers.nth(i).locator('p').isVisible());
      await summary.focus(); await page.keyboard.press('Enter');
      assert.equal(await answers.nth(i).locator('p').isVisible(),false);
    }
    const recap=ladder.locator('.micro-production-recap');
    assert.equal(await recap.locator('p').isVisible(),false);
    await recap.locator('summary').click();assert.ok(await recap.locator('p').isVisible());
    const box=await ladder.boundingBox();assert.ok(box.x>=0&&box.x+box.width<=w+1);
  }
  await card.getByRole('button',{name:'One line: day, date, time',exact:true}).click();
  let ladder=card.locator('.micro-production');
  assert.equal(await ladder.getAttribute('open'),null);
  await ladder.locator(':scope > summary').click();
  assert.equal(await ladder.locator('details[open]').count(),0);
  await ladder.locator('.micro-production-answer').first().locator('summary').click();
  if(process.env.ANF_SKILL_SHOTS){
    fs.mkdirSync(process.env.ANF_SKILL_SHOTS,{recursive:true});
    await ladder.locator(':scope > summary').evaluate(n=>n.scrollIntoView({block:'start'}));
    await page.screenshot({path:path.join(process.env.ANF_SKILL_SHOTS,`${standalone?'standalone':'web'}-${w}-${theme}.png`)});
    await ladder.locator('.micro-production-recap summary').click();
    await ladder.locator('.micro-production-recap').evaluate(n=>n.scrollIntoView({block:'center'}));
    await page.screenshot({path:path.join(process.env.ANF_SKILL_SHOTS,`${standalone?'standalone':'web'}-${w}-${theme}-recap.png`)});
  }
  await card.getByRole('button',{name:'Ways to say it',exact:true}).click();
  assert.equal(await card.locator('.micro-production').count(),0);
  await card.getByRole('button',{name:'Cheat sheets',exact:true}).click();
  await card.getByRole('button',{name:'One line: day, date, time',exact:true}).click();
  ladder=card.locator('.micro-production');
  assert.equal(await ladder.getAttribute('open'),null);
  assert.equal(await ladder.locator('details[open]').count(),0);
  page.off('request',onRequest);
  assert.deepEqual(requests,[],'practice issues no requests');
  assert.equal(await page.evaluate(()=>JSON.stringify(Object.entries(localStorage).sort())),before,'practice does not save any state');
  console.log('PASS',standalone?'standalone':'web',w,theme,'six topics, keyboard, hidden answers, reset, no storage/network');
}
async function main(){
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const origin='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch({headless:true,executablePath:process.env.ANF_CHROMIUM,args:['--no-sandbox','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
  for(const standalone of [false,true]) for(const w of [1280,390]) for(const theme of ['light','dark']){
    const ctx=await browser.newContext({viewport:{width:w,height:900},colorScheme:theme});
    await ctx.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
    const page=await ctx.newPage(); await practice(page,w,theme,standalone); await ctx.close();
  }
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close();server.close()});

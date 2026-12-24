const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'),
  http = require('node:http'), { chromium } = require('playwright');
const base = process.env.ANF_BASELINE, root = path.resolve('app');
// Both modes require a fresh sealed reload; the optional flag bypasses only
// Chromium network emulation, not the hard origin seal or external blocking.
const hardSealOnly = process.env.ANF_HARD_SEAL_ONLY === '1';
let active = base, sealed = false, served = 0;
const types = { '.html':'text/html', '.js':'application/javascript', '.css':'text/css', '.json':'application/json', '.svg':'image/svg+xml' };
const server = http.createServer((q,r) => {
  if (sealed) { r.destroy(); return; }
  const u = new URL(q.url, 'http://local').pathname, f = path.resolve(active, '.'+(u==='/'?'/index.html':u));
  if (!f.startsWith(active+'/') || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404).end(); return; }
  served++; r.writeHead(200, {'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});
  fs.createReadStream(f).pipe(r);
});
const keys = ['anf-spanish-lookups', 'anf-spanish-hooks', 'anf-spanish-fsrs'];
async function exercise(p,shot) {
  const snapshot = () => p.evaluate(keys => {
    const stores = AnFProgressBackup.exportProgress(localStorage, Date.UTC(2026,11,24)).file.stores;
    return keys.map(k=>[localStorage.getItem(k), stores[k] ?? null]);
  },keys);
  const sheet = p.locator('#sheet'), body = sheet.locator('#sheet-body'), words = p.locator('#vocab-list li > span');
  const hook = body.getByRole('button',{name:'Save hook'}), review = body.getByRole('button',{name:'Save to Review'});
  const status = body.getByRole('status'), input = body.getByRole('textbox');
  const press = loc => p.viewportSize().width < 500 ? loc.tap() : loc.click();
  const close = () => press(sheet.getByRole('button',{name:'Close'}));
  const toggle = on => p.evaluate(on=>AnFSpanishSafe.setPrivateSession(on),on);
  const retain = () => p.evaluate(()=>{window.oldSheet = [...document.querySelectorAll('#sheet-body button')].filter(b=>b.textContent==='Save hook'||b.textContent==='Save to Review');window.oldInput=document.querySelector('#sheet-body input');});
  const dispatchOld = () => p.evaluate(()=>{oldInput.value='Synthetic stale change';oldSheet.forEach(b=>b.dispatchEvent(new MouseEvent('click')));});
  await p.locator('button[data-view=vocab]').click();
  await press(words.nth(0)); assert.ok(await body.locator('.gloss').isVisible());
  const word = await body.locator('h2').innerText();
  await input.fill('Synthetic ordinary memory'); await press(hook); assert.match(await status.innerText(),/Hook saved/);
  await press(review); assert.match(await body.innerText(),/Saved — it will show up in Review/);
  const normal = await snapshot();
  assert.ok(Object.keys(JSON.parse(normal[0][0]).words).length > 0);
  assert.ok(Object.values(JSON.parse(normal[1][0])).includes('Synthetic ordinary memory'));
  assert.ok(Object.values(JSON.parse(normal[2][0])).some(x=>x.lemma===word));
  normal.forEach(([raw,backup])=>assert.deepEqual(JSON.parse(raw),backup));
  await close();
  await toggle(true); await press(words.nth(1));
  assert.ok(await body.locator('.gloss').isVisible()); assert.match(await status.innerText(),/Practice saving is off/);
  assert.ok(await input.isDisabled()); assert.ok(await hook.isDisabled()); assert.ok(await review.isDisabled());
  if(shot) { await status.scrollIntoViewIfNeeded(); await p.screenshot({path:shot}); }
  await retain(); await dispatchOld(); assert.deepEqual(await snapshot(),normal);
  await toggle(false); assert.ok(await sheet.isHidden()); await dispatchOld(); assert.deepEqual(await snapshot(),normal);
  await press(words.nth(1)); await input.fill('Synthetic abandoned normal'); await retain();
  const second = await snapshot(); // ordinary lookup alone is allowed
  await toggle(true); await toggle(false); await dispatchOld(); assert.deepEqual(await snapshot(),second);
  await press(words.nth(1)); await retain(); await close(); await dispatchOld(); assert.deepEqual(await snapshot(),second);
  await press(words.nth(1)); await retain(); await p.locator('button[data-view=grammar]').click(); await p.locator('button[data-view=vocab]').click();
  await dispatchOld(); assert.deepEqual(await snapshot(),second);
  await press(words.nth(1)); await retain();
  // Same owner, but generation changes silently: no event is delivered to close the sheet.
  await p.evaluate(()=>{const old=window.dispatchEvent;window.dispatchEvent=function(e){return e.type==='anf-private-session-change'?true:old.call(this,e);};AnFSpanishSafe.setPrivateSession(true);AnFSpanishSafe.setPrivateSession(false);window.dispatchEvent=old;});
  await dispatchOld(); assert.deepEqual(await snapshot(),second); await close();
  await press(words.nth(1)); await retain();
  // Hidden while still attached, and then replaced by another real word sheet.
  await p.evaluate(()=>{document.querySelector('#sheet').hidden=true;}); await dispatchOld(); assert.deepEqual(await snapshot(),second);
  await press(words.nth(0)); await dispatchOld(); assert.deepEqual(await snapshot(),second); await close();
  await press(words.nth(1)); await input.fill('Synthetic quota');
  await p.evaluate(()=>{window.originalSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='anf-spanish-hooks'||k==='anf-spanish-fsrs')throw new DOMException('Synthetic quota','QuotaExceededError');return originalSet.call(this,k,v);};});
  await press(hook); assert.match(await status.innerText(),/not saved/); await press(review); assert.match(await status.innerText(),/not saved/);
  assert.ok(await review.isEnabled()); assert.deepEqual(await snapshot(),second);
  await p.evaluate(()=>{Storage.prototype.setItem=originalSet;});
  await input.fill('Synthetic ordinary retry'); await press(hook); await press(review); assert.match(await body.innerText(),/Saved — it will show up in Review/);
  const final = await snapshot(); assert.ok(Object.values(JSON.parse(final[1][0])).includes('Synthetic ordinary retry'));
  assert.equal(Object.keys(JSON.parse(final[2][0])).length,2); final.forEach(([raw,backup])=>assert.deepEqual(JSON.parse(raw),backup));
  await close();
  await p.evaluate(()=>{window.AnFSpanishSafe=undefined;}); await press(words.nth(2));
  assert.ok(await input.isDisabled()); assert.ok(await review.isDisabled()); await retain(); await dispatchOld(); assert.deepEqual(await snapshot(),final);
  console.log('PASS ordinary lookup/hook/Review + export, active/silent Private, stale close/view/word, quota retry, missing helper');
}
(async()=>{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const origin='http://127.0.0.1:'+server.address().port,
    b=await chromium.launch({executablePath:process.env.ANF_CHROMIUM,args:['--no-sandbox','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
  try {
    for (const [name,w,h] of [['desktop',1280,900],['narrow',390,844]]) {
      active=base; sealed=false; const c=await b.newContext({viewport:{width:w,height:h},hasTouch:w<500});
      await c.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
      const p=await c.newPage(); await p.goto(origin);
      const wait = async (fn, label) => {
        for(let i=0;i<100;i++){if(await p.evaluate(fn))return;await p.waitForTimeout(300);}
        throw new Error('Timed out: '+label);
      };
      await wait(async()=>navigator.serviceWorker.controller&&(await caches.keys()).includes('anf-spanish-v109'),'old v109 controller');
      const oldHash=await p.evaluate(async()=>{const c=await caches.open('anf-spanish-v109'),r=await c.match('app.js');return r?[...new Uint8Array(await crypto.subtle.digest('SHA-256',await r.arrayBuffer()))].map(b=>b.toString(16).padStart(2,'0')).join(''):null;});
      assert.equal(oldHash,require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(base,'app.js'))).digest('hex'));
      active=root;
      await wait(async()=>{const r=await navigator.serviceWorker.getRegistration();return r?.active?.state==='activated'&&!r.installing&&!r.waiting;},'old registration settled');
      for(let i=0;i<5;i++){try{await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update();});break;}catch(e){if(i===4)throw e;await p.waitForTimeout(300);}}
      await wait(async()=>navigator.serviceWorker.controller&&(await caches.keys()).includes('anf-spanish-v129')&&!(await caches.keys()).includes('anf-spanish-v109'),'new v129 active and old cache gone');
      for(let i=0;i<4;i++){await p.reload();if(await p.evaluate(()=>typeof AnFSpanishSafe.privateSessionGeneration==='function'))break;await p.waitForTimeout(300);}
      assert.ok(await p.evaluate(()=>typeof AnFSpanishSafe.privateSessionGeneration==='function'));
      await p.locator('button[data-view=vocab]').click();
      await p.locator('#vocab-list li > span').first().waitFor();
      const hashes=await p.evaluate(async()=>{const c=await caches.open('anf-spanish-v129');return Promise.all(['app.js','style.css','safe-links.js','index.html'].map(async k=>{const r=await c.match(k);return [k,r?[...new Uint8Array(await crypto.subtle.digest('SHA-256',await r.arrayBuffer()))].map(b=>b.toString(16).padStart(2,'0')).join(''):null]}));});
      for(const [k,h] of hashes) assert.equal(h,require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root,k))).digest('hex'));
      {
        let names=[];
        for(let i=0;i<60;i++){
          names=await p.evaluate(async()=>{const c=await caches.open('anf-spanish-v129');return (await c.keys()).map(r=>new URL(r.url).pathname);});
          if(['dict-meta','dict-entries-1','dict-entries-2','dict-entries-3','dict-reverse-1','dict-reverse-2','dict-examples','dict-inflected-1','dict-inflected-2'].every(x=>names.includes('/data/'+x+'.json')))break;
          await p.waitForTimeout(500);
        }
        assert.equal(names.filter(x=>x.includes('/dict-')&&x.endsWith('.json')).length,9,'All dictionary shards must actually be cached before sealed restart');
      }
      const shards=['dict-meta','dict-entries-1','dict-entries-2','dict-entries-3','dict-reverse-1','dict-reverse-2','dict-examples','dict-inflected-1','dict-inflected-2'].map(k=>'data/'+k+'.json');
      async function checkShardHashes(){
        const got=await p.evaluate(async files=>{const c=await caches.open('anf-spanish-v129');return Promise.all(files.map(async k=>{const r=await c.match(k);return [k,r?[...new Uint8Array(await crypto.subtle.digest('SHA-256',await r.arrayBuffer()))].map(b=>b.toString(16).padStart(2,'0')).join(''):null];}));},shards);
        for(const [k,h] of got)assert.equal(h,require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root,k))).digest('hex'));
      }
      await checkShardHashes();
      sealed=true; if(!hardSealOnly) await c.setOffline(true); await p.reload();
      await checkShardHashes();
      console.log('PASS v109/v129 controller and old/new shell hashes; all nine dictionary shard hashes before and after sealed reload');
      const before=served; await exercise(p,process.env.ANF_SHOTS?path.join(process.env.ANF_SHOTS,name+'.png'):null); assert.equal(served,before); await c.close();
    }
    for(const [w,h] of [[1280,900],[390,844]]){
      const c=await b.newContext({viewport:{width:w,height:h},hasTouch:w<500,serviceWorkers:'block'});
      await c.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
      const p=await c.newPage();await p.goto('file://'+path.resolve('anf-spanish.html'));await exercise(p,null);await c.close();
    }
  } finally {await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});

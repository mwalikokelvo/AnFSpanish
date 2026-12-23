// ANF_CHROMIUM=/path/to/chromium node verify-cloze-private-browser.js /absolute/project/root
// Optional: ANF_CLOZE_SINGLE_FILE=/absolute/generated/anf-spanish.html runs the same path offline.
// Uses only a disposable browser profile, synthetic answers and in-memory backup output.
'use strict';
const assert=require('node:assert/strict'), fs=require('node:fs'), http=require('node:http'), path=require('node:path');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const root=path.resolve(process.argv[2]||__dirname,'app');
const baseline=process.env.ANF_CLOZE_BASELINE_APP;
const shots=process.env.ANF_CLOZE_PRIVATE_SHOTS;
const singleFile=process.env.ANF_CLOZE_SINGLE_FILE;
const expectSilentLeak=process.env.ANF_CLOZE_EXPECT_SILENT_LEAK==='1';
const SCHEDULE='anf-spanish-cloze-srs', STREAK='anf-spanish-streaks', ACTIVITY='anf-spanish-activity';
const keys=[SCHEDULE,STREAK,ACTIVITY];
const dueContent={s:'Yo ___ café.',a:'tomo',note:'Fixture example',tense:'example',src:'example'};
const dueId='example:fixture-due';
const raw=JSON.stringify({'synthetic-prior':{due:946684800000,box:2},
  [dueId]:{due:946684800000,box:2,reps:1,lapses:0,content:dueContent}});
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'};

const httpd=http.createServer((req,res)=>{
  const name=new URL(req.url,'http://localhost').pathname;
  const file=(baseline&&name==='/app.js')?baseline:path.resolve(root,'.'+(name==='/'?'/index.html':name));
  if ((!file.startsWith(root+path.sep)&&file!==baseline)||!fs.existsSync(file)||!fs.statSync(file).isFile())return res.writeHead(404).end();
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});
  fs.createReadStream(file).pipe(res);
});
let browser;
async function main() {
  await new Promise(r=>httpd.listen(0,'127.0.0.1',r));
  const origin='http://127.0.0.1:'+httpd.address().port;
  browser=await chromium.launch({headless:true,executablePath:process.env.ANF_CHROMIUM,
    args:['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
  let context,page,box;
  const errors=[];
  async function openCloze(privateMode){
    context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,colorScheme:'dark',
      reducedMotion:'reduce',serviceWorkers:'block'});
    if(singleFile)await context.route(/^https?:\/\//,r=>r.abort());
    else await context.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
    page=await context.newPage();
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(singleFile?pathToFileURL(path.resolve(singleFile)).href:origin,{waitUntil:'load'});
    await page.locator('button[data-view="review"]').click();
    await page.locator('[data-review-mode="cloze"]').click();
    box=page.locator('#review-body');
    await box.getByRole('button',{name:'Start cloze recall'}).waitFor();
    await page.evaluate(({keys,raw,privateMode})=>{
      localStorage.setItem(keys[0],raw);
      window.AnFSpanishSafe.setPrivateSession(privateMode);
      const set=Storage.prototype.setItem;
      window.clozeFixtureWrites=[];
      Storage.prototype.setItem=function(k,v){
        if(this===localStorage&&keys.includes(k))window.clozeFixtureWrites.push(k);
        return set.call(this,k,v);
      };
    },{keys,raw,privateMode});
    assert.equal(await page.evaluate(()=>window.AnFSpanishSafe.shouldPersist()),!privateMode);
  }
  await openCloze(true);
  const capture=()=>page.evaluate(keys=>{
    const raw=Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)]));
    // Compare real production backup serialization in memory; no file is written.
    const backup=window.AnFProgressBackup.exportProgress(localStorage,Date.UTC(2026,11,23)).file;
    return {raw,backup,writes:window.clozeFixtureWrites.slice()};
  },keys);
  const prior=await capture();
  assert.equal(prior.raw[SCHEDULE],raw);
  async function gradeRound(beforeAnswers,requireDue=true,beforeGrade){
    await box.getByRole('button',{name:'Start cloze recall'}).click();
    if(beforeAnswers)await beforeAnswers();
    if(requireDue)assert.match(await box.innerText(),/café\./,'due rotating example is recalled first');
    for(let count=0;count<5;count++){
      const input=box.getByRole('textbox',{name:'The missing word'});
      await input.fill('synthetic answer not in lesson ' + count);
      if(beforeGrade)await beforeGrade(count);
      await box.getByRole('button',{name:'Check',exact:true}).click();
      assert.match(await box.innerText(),/Not yet — the answer is/,'real feedback still visible');
      if(baseline)assert.equal((await capture()).raw[SCHEDULE],raw,
        'exact new baseline blocks private schedule writes, including after the last grade');
      await box.getByRole('button',{name:count<4?'Next':'See summary',exact:true}).click();
    }
    await box.getByRole('heading',{name:'Recall complete'}).waitFor();
  }
  await gradeRound();
  const afterPrivate=await capture();
  if(baseline){
    assert.deepEqual(afterPrivate.writes,[STREAK,ACTIVITY]);
    assert.notDeepEqual(afterPrivate.backup.stores[STREAK],prior.backup.stores[STREAK]);
    assert.notDeepEqual(afterPrivate.backup.stores[ACTIVITY],prior.backup.stores[ACTIVITY]);
    console.log('BASELINE: private grading writes no schedule; completion still writes retrieval/activity and changes backup.');
    return;
  }
  assert.equal(afterPrivate.raw[SCHEDULE],raw,'private grading preserves existing schedule bytes');
  assert.deepEqual(afterPrivate.raw,prior.raw,'private completion did not update retrieval/activity');
  assert.deepEqual(afterPrivate.backup,prior.backup,'real backup contains no new private cloze or streak data');
  assert.deepEqual(afterPrivate.writes,[]);
  assert.match(await box.innerText(),/Private answers were not added/);
  if(shots) {
    fs.mkdirSync(shots,{recursive:true});
    await box.scrollIntoViewIfNeeded();
    for (const [name,w,h] of [['narrow',390,844],['desktop',1280,900]]) {
      await page.setViewportSize({width:w,height:h});
      for (const colorScheme of ['light','dark']) {
        await page.emulateMedia({colorScheme,reducedMotion:'reduce'});
        await box.scrollIntoViewIfNeeded();
        await page.screenshot({path:path.join(shots,'private-cloze-'+name+'-'+colorScheme+'.png'),scale:'css'});
      }
    }
  }
  // End the private round before doing a new, ordinary round; no outstanding
  // private answer or completion may be persisted when the gate is reopened.
  await page.evaluate(()=>window.AnFSpanishSafe.setPrivateSession(false));
  assert.equal(await page.evaluate(()=>window.AnFSpanishSafe.shouldPersist()),true);
  await page.locator('button[data-view="learn"]').click();
  await page.locator('button[data-view="review"]').click();
  assert.deepEqual(await capture(),afterPrivate,'reopening Review does not save the completed private round after leaving private mode');
  const stop=box.getByRole('button',{name:'Done for now'});
  await stop.click();
  // Start private, turn the mode off before the first grade, then restore
  // the active Review view. All five answers and completion stay private.
  await page.evaluate(()=>window.AnFSpanishSafe.setPrivateSession(true));
  await gradeRound(async()=>{
    await page.evaluate(()=>window.AnFSpanishSafe.setPrivateSession(false));
    await page.locator('button[data-view="learn"]').click();
    await page.locator('button[data-view="review"]').click();
  });
  assert.match(await box.innerText(),/Private answers were not added/);
  assert.deepEqual(await capture(),afterPrivate,'a private-start round stayed private after exit and rerender');
  await stop.click();
  await gradeRound();
  const afterNormal=await capture();
  assert.equal(afterNormal.writes.filter(k=>k===SCHEDULE).length,5,'each ordinary grade records once');
  assert.equal(afterNormal.writes.filter(k=>k===STREAK).length,1,'ordinary completion records once');
  assert.equal(afterNormal.writes.filter(k=>k===ACTIVITY).length,1,'ordinary activity records once');
  const schedule=JSON.parse(afterNormal.raw[SCHEDULE]);
  assert.deepEqual(schedule['synthetic-prior'],{due:946684800000,box:2});
  assert.equal(Object.keys(schedule).length,6,'four new ordinary recalls and two pre-existing entries');
  assert.deepEqual(schedule[dueId].content,dueContent,'ordinary grading kept the rotating example content');
  assert.equal(schedule[dueId].reps,2,'rotating due item advanced only once');
  assert.deepEqual(afterNormal.backup.stores[SCHEDULE],schedule);
  assert.deepEqual(errors,[]);
  console.log('PASS real renderer: two private rounds (including exit/rerender) write nothing to schedule/history/backup; ordinary grades and completion record once and keep due content.');

  // Reproduce the silent transition in a fresh context so an existing
  // retrieval streak cannot mask an accidental completion write.
  await context.close();
  await openCloze(false);
  const beforeSilent=await capture();
  let afterFirst;
  await gradeRound(null,true,async count=>{
    if(count!==1)return;
    afterFirst=await capture();
    assert.deepEqual(afterFirst.writes,[SCHEDULE],'the first ordinary grade is real and must survive');
    assert.notEqual(afterFirst.raw[SCHEDULE],beforeSilent.raw[SCHEDULE]);
    const states=await page.evaluate(()=>{
      const safe=window.AnFSpanishSafe;
      safe.setPrivateSession(true);
      const during=safe.shouldPersist();
      // No render, grade, click or navigation sees Private mode.
      document.querySelector('#review-body input[name="drill-answer"]').value='synthetic private text';
      safe.setPrivateSession(false);
      return [during,safe.shouldPersist()];
    });
    assert.deepEqual(states,[false,true]);
  });
  const afterSilent=await capture();
  if(expectSilentLeak){
    assert.equal(afterSilent.writes.filter(k=>k===SCHEDULE).length,5);
    assert.deepEqual(afterSilent.writes.slice(-2),[STREAK,ACTIVITY]);
    assert.notDeepEqual(afterSilent.backup,afterFirst.backup);
    console.log('BASELINE: entering and leaving Private between grades writes four more grades and completion.');
    return;
  }
  assert.deepEqual(afterSilent,afterFirst,
    'silent private entry and exit preserve the first ordinary grade and write nothing else');
  assert.match(await box.innerText(),/Private answers were not added/);
  await box.getByRole('button',{name:'Done for now'}).click();
  await gradeRound(null,false);
  const freshOrdinary=await capture();
  assert.deepEqual(freshOrdinary.writes.slice(afterSilent.writes.length),
    [SCHEDULE,SCHEDULE,SCHEDULE,SCHEDULE,SCHEDULE,STREAK,ACTIVITY],
    'an untouched ordinary round still writes all grades and one completion');
  console.log('PASS silent transition: prior ordinary grade retained; four remaining grades, completion and backup unchanged; a fresh ordinary round saves normally.');
  await context.close();
  await openCloze(false);
  const beforeMissing=await capture();
  await page.evaluate(()=>{window.AnFSpanishSafe=undefined;});
  await gradeRound();
  assert.deepEqual(await capture(),beforeMissing,'missing privacy helper is fail-closed');
  assert.deepEqual(errors,[]);
  console.log('PASS missing helper: no schedule, completion or backup write.');
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{
  if(browser)await browser.close();
  httpd.closeAllConnections();
  await new Promise(r=>httpd.close(r));
});

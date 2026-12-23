'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

(async () => {
  const b = await chromium.launch({headless:true, executablePath:process.env.ANF_CHROMIUM, args:['--no-sandbox']});
  for (const width of [1280,390]) {
    const c = await b.newContext({viewport:{width,height:844}});
    await c.route(/^https?:\/\//, r=>r.abort());
    await c.addInitScript(() => {
      window.fakeVoices = ['es-MX','es-ES','es-AR'].flatMap(lang=>[{lang,localService:false},{lang,localService:true}]);
      window.spoken = [];
      Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>fakeVoices,cancel(){},speak(u){spoken.push({lang:u.lang,local:u.voice.localService});}}});
      window.SpeechSynthesisUtterance = class {};
    });
    const p = await c.newPage();
    await p.goto(pathToFileURL(path.resolve('anf-spanish.html')).href);
    await p.evaluate(()=>{document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));document.querySelector('#view-learn').classList.add('active');});
    const card=p.locator('#explain-mastery-card'), input=card.locator('#explain-input'), check=card.locator('#explain-check'), confirm=card.locator('#explain-confirm'), next=card.locator('#explain-next'), status=card.locator('#explain-feedback');
    const stored=()=>p.evaluate(()=>localStorage.getItem('anf-spanish-explain-mastery-v1'));
    await card.waitFor({state:'visible'});
    await p.evaluate(()=>localStorage.setItem('anf-spanish-explain-mastery-v1', JSON.stringify({mastered:{'ser-estar':123},saved:[]})));
    await p.reload();
    await p.evaluate(()=>{document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));document.querySelector('#view-learn').classList.add('active');});
    const legacy=await stored();
    assert.match(await card.locator('#explain-prompt').innerText(),/Ser o estar/);
    assert.match(await card.locator('#explain-topic-chips').innerText(),/Earlier automated check/);

    await input.fill('Ser dice identidad. Estar dice ubicación.');
    await check.click(); assert.equal(await stored(),legacy); assert.equal(await confirm.isVisible(),true); assert.equal(await next.isEnabled(),true);
    assert.match(await status.innerText(),/not a correctness check/);
    if(process.env.ANF_MASTERY_SHOTS) { await card.locator('#explain-input').scrollIntoViewIfNeeded(); await p.screenshot({path:path.join(process.env.ANF_MASTERY_SHOTS,width+'.png')}); }
    if (width===390) {
      await confirm.evaluate(n=>n.scrollIntoView({block:'center'}));
      assert.equal(await confirm.evaluate(n=>{const r=n.getBoundingClientRect();return [r.left+6,r.right-6].every(x=>[r.top+6,r.bottom-6].every(y=>n.contains(document.elementFromPoint(x,y))))}),true);
      assert.equal(await card.locator('#explain-model').evaluate(n=>{const r=n.getBoundingClientRect();return r.top>=0&&r.bottom<innerHeight&&[r.left+8,r.right-8].every(x=>[r.top+8,r.bottom-8].every(y=>n.contains(document.elementFromPoint(x,y))))}),true);
      if (process.env.ANF_MASTERY_SHOTS) await p.screenshot({path:path.join(process.env.ANF_MASTERY_SHOTS,'390-model-action.png')});
    }
    await confirm.click(); const ordinary=await stored(); assert.ok(JSON.parse(ordinary).selfChecked['ser-estar']); assert.equal(JSON.parse(ordinary).mastered['ser-estar'],123);
    await next.click(); await input.fill('No es verdad que una acción terminada y el fondo expliquen los tiempos. Por ejemplo, no sé.');
    await check.click(); assert.equal(await stored(),ordinary);
    await p.evaluate(()=>{AnFSpanishSafe.setPrivateSession(true);AnFSpanishSafe.setPrivateSession(false);});
    await confirm.click(); assert.equal(await stored(),ordinary);
    await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(true));
    await input.fill('Private example'); await check.click(); await confirm.click(); assert.equal(await stored(),ordinary);
    await card.getByRole('button',{name:'Save for later',exact:true}).first().click(); assert.equal(await stored(),ordinary);
    await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(false));
    await input.fill('Ordinary example'); await check.click(); await confirm.click();
    assert.ok(JSON.parse(await stored()).selfChecked.pasado);
    const baseline=await stored();
    await p.evaluate(()=>{delete window.AnFSpanishSafe;});
    await input.fill('Missing helper'); await check.click(); await confirm.click(); assert.equal(await stored(),baseline);
    for(const [pref,lang] of [['mx','es-MX'],['es','es-ES'],['ar','es-AR']]) {
      await p.evaluate(pref=>localStorage.setItem('anf-spanish-voice',pref),pref);
      await card.getByRole('button',{name:'▶ Listen',exact:true}).click();
      assert.deepEqual(await p.evaluate(()=>spoken.at(-1)),{lang,local:true});
    }
    await p.evaluate(()=>{fakeVoices=[{lang:'es-AR',localService:false}];});
    await card.getByRole('button',{name:'▶ Listen',exact:true}).click();
    assert.equal(await p.evaluate(()=>spoken.length),3);
    assert.match(await card.locator('#explain-save-note').innerText(),/text only/);
    await c.close(); console.log(width+' passed');
  }
  await b.close();
})().catch(e=>{console.error(e);process.exit(1)});

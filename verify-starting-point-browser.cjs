'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),http=require('node:http'),{pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const root=path.resolve(process.argv[2]||'.'),baseline=process.env.ANF_BASELINE;
const key='anf-spanish-lessons';let dir=path.join(root,'app'),seal=false,served=0,attempts=[];
const server=http.createServer((q,r)=>{if(seal){attempts.push(q.url);r.destroy();return;}const f=path.resolve(dir,'.'+(q.url==='/'?'/index.html':new URL(q.url,'http://local').pathname));if(!f.startsWith(dir+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404).end();return;}served++;r.writeHead(200,{'Content-Type':({'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'})[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(f).pipe(r);});
const version=d=>fs.readFileSync(path.join(d,'sw.js'),'utf8').match(/var CACHE = '([^']+)'/)[1];
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox']});
try{for(const width of [1280,390]){
 dir=baseline||path.join(root,'app');seal=false;
 const c=await b.newContext({viewport:{width,height:900},hasTouch:width===390,colorScheme:'light',reducedMotion:'reduce',serviceWorkers:baseline?'allow':'block'});
 const external=[];await c.route('**/*',r=>{const u=r.request().url();if(u.startsWith('file:')||u.startsWith(origin+'/')||u.startsWith('blob:'))return r.continue();external.push(u);return r.abort()});
 const p=await c.newPage();p.setDefaultTimeout(30000);
 await p.addInitScript(()=>{if(!localStorage.getItem('anf-spanish-lessons'))localStorage.setItem('anf-spanish-lessons',JSON.stringify({'l1':true,'l34-1':true,'l48-1':'true','unknown':true}));});
 await p.goto(baseline?origin:pathToFileURL(path.resolve(root,'anf-spanish.html')).href);
 if(baseline){
  const old=version(baseline),next=version(path.join(root,'app'));await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
  dir=path.join(root,'app');await p.evaluate(async()=>{window.updatedController=false;navigator.serviceWorker.addEventListener('controllerchange',()=>window.updatedController=true,{once:true});let r=await navigator.serviceWorker.getRegistration();await r.update()});
  await p.waitForFunction(()=>window.updatedController===true);
  await p.waitForFunction(async([old,next])=>{let r=await navigator.serviceWorker.getRegistration(),ks=await caches.keys();return !!navigator.serviceWorker.controller&&!!r.active&&!r.waiting&&!r.installing&&ks.includes(next)&&!ks.includes(old)},[old,next]);
  await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('#learn-starting-point',{state:'attached'});seal=true;await p.reload({waitUntil:'domcontentloaded'});
 }
 const tap=async l=>width===390?l.tap():l.click(), nav=name=>tap(p.locator('button[data-view='+name+']'));
 const snap=()=>p.evaluate(()=>({full:JSON.stringify(AnFProgressBackup.exportProgress(localStorage,Date.UTC(2026,11,24)).file),storage:JSON.stringify(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]))}));
 const startServed=served,startAttempts=attempts.length;
 await nav('learn');
 const card=p.locator('#learn-starting-point'),resume=card.locator('#learn-starting-resume'),level=p.locator('#level-card-kicker');
 await tap(card.locator('summary'));
 assert.equal(await level.textContent(),'Level 1');
 assert.match(await resume.textContent(),/highest level with saved completed/);
 for(const theme of ['light','dark']){await p.emulateMedia({colorScheme:theme});await card.evaluate(n=>n.scrollIntoView({block:'start'}));await card.screenshot({path:path.join(root,(baseline?'warm':'single')+'-starting-'+width+'-'+theme+'.png')});}
 const target=resume.getByRole('button',{name:'Continue at level 34 · Ask for Directions'});
 assert(await target.evaluate(n=>n.getBoundingClientRect().height>=44));const before=await snap();
 if(width===1280)await target.press('Enter');else await tap(target);
 assert.equal(await level.textContent(),'Level 34');assert.equal(await p.locator('#lesson-progress-label').textContent(),'1/3 lessons');assert.deepEqual(await snap(),before);
 const choice=card.getByRole('button',{name:'Level 45 · Talk about the past'});await tap(choice);assert.equal(await level.textContent(),'Level 45');assert.deepEqual(await snap(),before);
 await p.evaluate(()=>{localStorage.setItem('anf-spanish-lessons',JSON.stringify({'l42-1':true,'l42-2':true,'l42-3':true}));AnFSpanishSafe.setPrivateSession(true);});
 await nav('explore');await nav('learn');const privateBefore=await snap();
 await tap(resume.getByRole('button',{name:'Continue at level 43 · Go to the Beach'}));assert.equal(await level.textContent(),'Level 43');assert.deepEqual(await snap(),privateBefore);
 const lessons=p.locator('#lessons'),first=lessons.locator('.lesson').first(),quiz=first.locator('.quiz-opts').first();
 const answer=await p.evaluate(()=>ANF_LEARN_LEVELS[43].lessons[0].quiz[0][1]);
 await tap(quiz.getByRole('button',{name:answer,exact:true}).first());
 await tap(first.getByRole('button',{name:'Mark complete (not saved)'}));assert.match(await first.textContent(),/completion not saved/);assert.deepEqual(await snap(),privateBefore);
 for(const theme of ['light','dark']){await p.emulateMedia({colorScheme:theme});await first.evaluate(n=>n.scrollIntoView({block:'start'}));await first.screenshot({path:path.join(root,(baseline?'warm':'single')+'-learn-private-'+width+'-'+theme+'.png')});}
 // Private-origin card clicked after normal toggle, also no save.
 await tap(resume.getByRole('button',{name:'Continue at level 43 · Go to the Beach'}));
 await p.evaluate(()=>AnFSpanishSafe.setPrivateSession(false));const staleBefore=await snap();
 await tap(quiz.getByRole('button',{name:answer,exact:true}).first());await tap(first.getByRole('button',{name:'Mark complete (not saved)'}));assert.deepEqual(await snap(),staleBefore);
 // A normal-origin card straddling a Private on/off transition cannot save.
 await tap(resume.getByRole('button',{name:'Continue at level 43 · Go to the Beach'}));
 await p.evaluate(()=>{AnFSpanishSafe.setPrivateSession(true);AnFSpanishSafe.setPrivateSession(false);});const transition=await snap();
 await tap(quiz.getByRole('button',{name:answer,exact:true}).first());await tap(first.getByRole('button',{name:'Mark lesson complete'}));assert.deepEqual(await snap(),transition);
 // Fresh ordinary open restores explicit save and correct-answer points.
 await tap(resume.getByRole('button',{name:'Continue at level 43 · Go to the Beach'}));
 const priorPoints=await p.evaluate(()=>JSON.parse(localStorage.getItem('anf-spanish-points')||'{"total":0}').total||0);
 await tap(quiz.getByRole('button',{name:answer,exact:true}).first());assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('anf-spanish-points')).total),priorPoints+10);
 await tap(first.getByRole('button',{name:'Mark lesson complete'}));assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('anf-spanish-lessons'))['l43-1']),true);
 assert.equal(await p.locator('#lesson-progress-label').textContent(),'1/3 lessons');
 await p.evaluate(()=>localStorage.setItem('anf-spanish-lessons',JSON.stringify({'l48-1':true,'l48-2':true,'l48-3':true})));
 await nav('explore');await nav('learn');const lastBefore=await snap();await tap(resume.getByRole('button',{name:'Revisit level 48 · Say Goodbye'}));assert.equal(await level.textContent(),'Level 48');assert.deepEqual(await snap(),lastBefore);
 await p.evaluate(()=>localStorage.setItem('anf-spanish-lessons','null'));await nav('explore');await nav('learn');
 assert.match(await resume.textContent(),/No saved completed lessons/);assert.equal(await resume.locator('button').count(),0);
 const fresh=await snap();await tap(card.getByRole('button',{name:'Level 3 · Describe a home'}));assert.equal(await level.textContent(),'Level 3');assert.equal(await p.locator('#lesson-progress-label').textContent(),'0/3 lessons');assert.deepEqual(await snap(),fresh);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 if(seal){assert.equal(served,startServed);assert.equal(attempts.slice(startAttempts).filter(u=>u!=='/sw.js').length,0);}
 assert.equal(external.filter(u=>u!=='https://api.github.com/repos/mwalikokelvo/AnFSpanish/releases/latest').length,0);
 console.log(width,baseline?'warm':'standalone','saved partial/complete/last, malformed, private, keyboard/touch, no progress/storage writes PASS');await c.close();
}
}finally{await b.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});

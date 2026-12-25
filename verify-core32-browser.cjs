const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),http=require('node:http'),{pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const root=path.resolve(process.argv[2]||'core134'),baseline=process.env.ANF_BASELINE;
let dir=path.join(root,'app'),seal=false,served=0;
const server=http.createServer((q,r)=>{if(seal){r.destroy();return;}const f=path.resolve(dir,'.'+(q.url==='/'?'/index.html':new URL(q.url,'http://local').pathname));if(!f.startsWith(dir+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404).end();return;}served++;r.writeHead(200,{'Content-Type':({'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'})[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(f).pipe(r);});
const version=d=>fs.readFileSync(path.join(d,'sw.js'),'utf8').match(/var CACHE = '([^']+)'/)[1];
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port; const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox']});try{
for(const width of [1280,390]){
 dir=baseline||path.join(root,'app');seal=false;const c=await b.newContext({viewport:{width,height:900},hasTouch:width===390,serviceWorkers:baseline?'allow':'block'});await c.route('**/*',r=>(r.request().url().startsWith('file:')||r.request().url().startsWith(origin+'/'))?r.continue():r.abort());await c.addInitScript(()=>{window.said=[];window.utterances=[];window.cancels=0;window.localVoice=false;window.stops=0;window.recordStarts=0;window.recorders=[];Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia(){return new Promise(r=>window.resolveMic=()=>r({getTracks:()=>[{stop(){stops++}}]}))}}});window.MediaRecorder=class{constructor(){this.state='inactive';recorders.push(this)}start(){this.state='recording';recordStarts++}stop(){this.state='inactive';this.onstop?.()}};window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{name:localVoice?'Local':'Remote',lang:'es-ES',localService:localVoice}],cancel(){cancels++},speak(u){said.push(u.text);utterances.push(u)}}});});
 const p=await c.newPage();p.setDefaultTimeout(20000);p.on("pageerror",e=>console.log("pageerror",e.message));await p.goto(baseline?origin:pathToFileURL(path.resolve(root,'anf-spanish.html')).href);
 if(baseline){const old=version(baseline),next=version(path.join(root,'app'));await p.waitForFunction(()=>!!navigator.serviceWorker.controller);assert((await p.evaluate(()=>caches.keys())).includes(old));dir=path.join(root,'app');await p.evaluate(async()=>{let r=await navigator.serviceWorker.getRegistration();await r.update()});for(let i=0;i<100;i++){const ready=await p.evaluate(async([old,next])=>{let r=await navigator.serviceWorker.getRegistration(),ks=await caches.keys();return !!navigator.serviceWorker.controller&&!!r.active&&!r.waiting&&!r.installing&&ks.includes(next)&&!ks.includes(old)},[old,next]).catch(()=>false);if(ready)break;if(i===99)throw Error('activation');await p.waitForTimeout(250);}await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.ANF_PATTERN_DRILLS?.CORE32?.length===4);console.log(width,'warm',old,'→',next,'cache entries',await p.evaluate(async next=>(await(await caches.open(next)).keys()).length,next));seal=true;await p.reload({waitUntil:'domcontentloaded'});}
 const beforeServed=served;
 const tap=async l=>width===390?l.tap():l.click();

 const go=async()=>{await tap(p.locator('button[data-view=grammar]'));await tap(p.getByRole('button',{name:'32 core verbs',exact:true}));};
 await go(); const area=p.locator('#pattern-drills-body'), input=area.getByRole('textbox',{name:'Your optional practice sentence'});
 await area.getByText('hablar → hablo',{exact:true}).waitFor();
 const before=await p.evaluate(()=>JSON.stringify(localStorage));
 await input.fill('Private fictional draft');await tap(area.getByRole('button',{name:'Listen to model (device only)'}));
 assert.match(await area.textContent(),/No local voice/);assert.equal(await p.evaluate(()=>said.length),0);
 await tap(area.getByRole('button',{name:'I practiced',exact:true}));assert.match(await area.textContent(),/1\/8 practiced/);
 await input.fill('Private fictional draft');
 await tap(p.locator('button[data-view=explore]'));await go();assert.equal(await input.inputValue(),'');
 assert.match(await area.textContent(),/1\/8 practiced/);
 await p.evaluate(()=>window.oldPractice=[...document.querySelectorAll('#pattern-drills-body button')].find(b=>b.textContent==='Practiced ✓'));await area.getByRole('combobox',{name:'Verb family'}).selectOption('2');await p.evaluate(()=>oldPractice.click());assert.match(await area.textContent(),/0\/8 practiced/);assert.match(await area.textContent(),/levantarse → me levanto/);
 await tap(area.getByRole('button',{name:'Next \/ skip'}));assert.match(await area.textContent(),/lavarse → me lavo/);
 await tap(area.getByRole('button',{name:'Reset practice counts'}));assert.match(await area.textContent(),/0\/8 practiced/);
 await p.evaluate(()=>{localStorage.setItem('anf-spanish-voice','es');localVoice=true;});
 await input.fill('Private fictional draft');await p.evaluate(()=>window.dispatchEvent(new Event('anf-private-session-change')));assert.equal(await input.inputValue(),'');await input.fill('Private fictional draft');await tap(area.getByRole('button',{name:'Listen to model (device only)'}));assert.deepEqual(await p.evaluate(()=>said),['Me lavo las manos antes de comer.']);
 assert(await p.evaluate(()=>!JSON.stringify(localStorage).includes('Private fictional draft')));
 await area.scrollIntoViewIfNeeded();await area.screenshot({path:path.join(root,'core32-'+width+'-light.png')});
 await p.evaluate(()=>document.documentElement.dataset.theme='dark'); await p.emulateMedia({colorScheme:'dark'});await area.screenshot({path:path.join(root,'core32-'+width+'-dark.png')});
 await tap(p.getByRole('button',{name:'Commands',exact:true}));assert.match(await area.textContent(),/affirmative command/);
 assert(!JSON.stringify(await p.evaluate(()=>Object.keys(localStorage))).includes('core32'));
 if(seal)assert.equal(served,beforeServed);
 console.log(width,'core32 real taps, ephemeral text, self-report, local model selection, existing commands PASS');await c.close();
}}finally{await b.close();server.close()}})().catch(e=>{console.error(e);server.close();process.exitCode=1});

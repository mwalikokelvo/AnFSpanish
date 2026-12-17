/* Real-use UX verifier: node verify-realuse-ux.js .
   Pure core behaviour + static render-order / honesty checks. */
'use strict';
const fs = require('fs'), path = require('path');
const root = process.argv[2] || '.';
const R = require(path.join(path.resolve(root), 'app/realuse-core.js'));
let n = 0;
function ok(c, m) { n++; if (!c) { console.error('FAIL: ' + m); process.exit(1); } }

// Level match: A1 never gets Intermediate/B1, fresh or not.
const items = [{level:'B1',pct:80},{level:'A1',pct:0},{level:'A2',pct:79},{level:'A1',pct:10}];
for (let s = 0; s < 40; s++) {
  ok(items[R.todayIndex(items,'A1',0,s)].level === 'A1', 'fresh A1 stays A1 seed ' + s);
  ok(items[R.todayIndex(items,'A1',50,s)].level === 'A1', 'known A1 stays A1 seed ' + s);
  ok(items[R.todayIndex(items,'nonsense',0,s)].level === 'A1', 'bad level defaults A1');
}
ok(R.todayIndex([],'A1',0,1) === -1, 'empty pool');
// Copy branches never contradict the number.
ok(!/sweet spot\./.test(R.coverageCopy(0,0,'A1')) && /No known-word data/.test(R.coverageCopy(0,0,'A1')), 'fresh copy honest');
ok(/near the/.test(R.coverageCopy(80,40,'A1')), 'sweet spot only near');
ok(/below/.test(R.coverageCopy(20,40,'A1')) && !/near the/.test(R.coverageCopy(20,40,'A1')), 'low copy');
ok(/comfortable/.test(R.coverageCopy(97,40,'B1')), 'high copy');
// Word of day: curated beginner only, string words, no rare fallback.
const beg = ['casa','agua','sin-ejemplo'];
ok(JSON.stringify(R.wotdCandidates(beg, w => w !== 'sin-ejemplo','A1',null)) === '["casa","agua"]', 'wotd pool');
ok(R.wotdCandidates(beg, () => false,'A1',null).every(w => beg.includes(w)), 'wotd never leaves beginner pool');
// Fresh profile: no blue wash.
ok(R.wordState(false,false,false) === 'plain', 'fresh plain');
ok(R.wordState(false,false,true) === 'unknown', 'with data unknown');
// Voice honesty + selection.
ok(R.playingLabel('device') === 'Stop · device voice', 'device label');
ok(R.playingLabel('recorded') !== R.playingLabel('device'), 'labels distinct');
const voices = [
  {name:'Zarvox', lang:'es-MX', localService:true},
  {name:'Google español', lang:'es-ES', localService:false},
  {name:'Microsoft Dalia Online (Natural)', lang:'es-MX', localService:false},
  {name:'Local Spanish', lang:'es-MX', localService:true}];
ok(/Dalia/.test(R.pickVoice(voices,'es-MX',false).name), 'natural exact locale wins, novelty refused');
ok(R.pickVoice(voices,'es-MX',true).name === 'Local Spanish', 'localOnly keeps local');
ok(R.utteranceWatchdogMs('hola') >= 6000, 'watchdog floor');

const app = fs.readFileSync(path.join(root,'app/app.js'),'utf8');
const html = fs.readFileSync(path.join(root,'app/index.html'),'utf8');
const sw = fs.readFileSync(path.join(root,'app/sw.js'),'utf8');
const expo = fs.readFileSync(path.join(root,'app/exposure.js'),'utf8');
// Reading front door order inside renderStories.
const rs = app.slice(app.indexOf('function renderStories()'), app.indexOf('function tokenizeStory'));
const order = ['renderContinueReading(wrap)','renderSeries(wrap)','renderGraded(wrap)','renderNextToRead(wrap)','renderImportedBooks(wrap)','renderFreeReading(wrap)'];
let last = -1;
order.forEach(s => { const i = rs.indexOf(s); ok(i > last, 'stories order: ' + s); last = i; });
function slice(a, b) { const i = app.indexOf(a); ok(i !== -1, 'slice anchor: ' + a); const j = app.indexOf(b, i); ok(j > i, 'slice end: ' + b); return app.slice(i, j); }
// Scoped to wotdPool: renderWotd legitimately has examplesFor(w.es),
// where w is an entry object, not a pool string.
ok(!/examplesFor\(w\.es\)/.test(slice('function wotdPool()', 'function wordOfTheDayFor')), 'wotd string bug gone');
ok(!app.includes("close to the 80% known"), 'contradictory copy gone');
ok(app.includes('stopListenAll();\n      e.preventDefault()') || app.includes('playingBtn === b'), 'listen stop path');
ok(app.includes("labelPlayingEngine('recorded')") && app.includes("labelPlayingEngine(localOnly ? 'local' : 'device')"), 'engine labels wired');
ok(/ten\.hidden = true|enSpan\.hidden = true/.test(app), 'English hidden by default');
ok(html.includes('realuse-core.js') && sw.includes('realuse-core.js'), 'core in shell + SW');
ok(expo.includes("getElementById('view-explore')"), 'exposure only on home');
ok(!/Playing…/.test(app.split('function setPlaying')[1].split('document.addEventListener')[0]), 'no dead Playing label');
// 2. Sequence labels: engine remembered when no button is attached,
// applied by setPlaying when onLine re-attaches it. Imported included.
ok(R.playingLabel('local') === 'Stop · on-device voice', 'imported on-device label');
const labelFn = slice('function labelPlayingEngine', "document.addEventListener('click'");
ok(labelFn.includes('playingEngine = engine'), 'engine remembered, not only painted');
ok(slice('function setPlaying', 'function labelPlayingEngine').includes('playingLabel(playingEngine)'), 'setPlaying applies remembered engine');
ok(slice('function speakSynth', 'function speakSeq').includes("labelPlayingEngine(localOnly ? 'local' : 'device')"), 'synth labels through memory, local included');
// 3. One at a time, sequence -> single included.
const click = slice("document.addEventListener('click'", 'var speakSeqToken');
const listenBranch = click.slice(click.indexOf('/^(Listen'));
ok(listenBranch.indexOf('stopListenAll();') !== -1 &&
   listenBranch.indexOf('stopListenAll();') < listenBranch.indexOf('setPlaying(b, true)'),
   'different Listen stops sequence before starting');
const stopFn = slice('function stopListenAll()', 'function stopAudio()');
ok(stopFn.includes('speakSeqToken++') && stopFn.includes('playingToken++') && stopFn.includes('speakToken++'), 'stop bumps seq + playing + speak tokens');
const synth = slice('function speakSynth', 'function speakSeq');
const dog = synth.slice(synth.indexOf('var dog = setTimeout'));
ok(dog.indexOf('mySpeak !== speakToken') !== -1 &&
   dog.indexOf('mySpeak !== speakToken') < dog.indexOf('speechSynthesis.cancel()'),
   'watchdog token-guarded before cancel');
ok(synth.includes('finished || mySpeak !== speakToken'), 'stale onend/onerror cannot advance');
const speakFn = slice('function speak(text', 'function speakSynth');
ok(speakFn.includes('var mySpeak = ++speakToken') &&
   speakFn.indexOf('++speakToken') < speakFn.indexOf('stopAudio();'), 'speak supersedes before cancel');
ok(speakFn.includes("addEventListener('ended', function () { if (mySpeak !== speakToken) return;"), 'stale recorded ended guarded');
// 4. Word of the day: no rare fallback in caller, frequency not dead.
ok(!slice('function wordOfTheDayFor', 'function renderWotdArchive').includes('state.entries'), 'no all-entries WOTD fallback in caller');
const poolFn = slice('function wotdPool()', 'function wordOfTheDayFor');
ok(poolFn.includes('if (freq) WOTD_POOL = pool'), 'pool cached only once frequency list is in');
ok(app.includes('WOTD_POOL = null;\n          renderWotd();'), 're-pooled and re-rendered after freq fetch');
const many = Array.from({length: 80}, (_, i) => 'palabra' + i);
ok(R.wotdCandidates(many, () => true, 'A1', many.slice(0, 60), null).length === 60, 'frequency preference actually narrows A1 pool');
// Minors: honest fallback copy, finished measured book.
ok(app.includes('!pick.graded') && app.includes('not a level-matched pick'), 'GRADED-empty copy guard');
ok(app.includes('Measured book finished'), 'finished book not offered as next');
// 5. Central one-at-a-time: a standalone speak() (Slow after Shadow x3,
// a word, any button the Listen capture handler never sees) ends a
// running sequence, so its watchdog cannot advance over the new line.
ok(speakFn.includes('function speak(text, lang, rate, onEnd, localOnly, inSeq)'), 'speak takes inSeq');
ok(speakFn.includes('if (!inSeq) speakSeqToken++;'), 'standalone speak bumps seq token');
ok(speakFn.indexOf('if (!inSeq) speakSeqToken++;') < speakFn.indexOf('stopAudio();'),
   'seq bump before cancel, so a synchronous onerror cannot advance it');
ok(!speakFn.includes('stopListenAll();'), 'speak never stopListenAll (would clear the new button)');
const seqFn = slice('function speakSeq', '/* ---------- speaking check');
ok(seqFn.includes('speak(line, lang, rate, advance, localOnly, true)'), 'sequence lines pass inSeq=true');
ok((app.match(/localOnly, true\)/g) || []).length === 1,
   'speakSeq is the only inSeq caller (a bare true elsewhere is localOnly)');
const voiceFn = slice('function setVoice(v)', 'function syncVoiceSwitch()');
ok(voiceFn.includes('stopListenAll();') && !/(^|[^A-Za-z])stopAudio\(\);/.test(voiceFn.replace('stopListenAll();','')),
   'voice switch ends sequence, not only audio');
console.log('verify-realuse-ux: ' + n + ' checks passed');

// Español voice pack: the five samples are byte-identical to the
// SHA-256 manifest, every preview path exists and is a real MP3, and
// the fallback can never wear the pack voice's name. Engine absent
// (every build today) must be warned device voice — not a clone, not
// the recorded clips, not silent. Run by CI through
// verify-series-graded-audio.js (workflow files are not edited here);
// also standalone: node verify-voice-pack-es.js [repo-root]
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function run(ROOT) {
  ROOT = path.resolve(ROOT);
  let failures = 0;
  const fail = m => { failures++; console.error('FAIL: ' + m); };
  const pack = require(path.join(ROOT, 'app/voice-pack-core.js'));
  const realuse = require(path.join(ROOT, 'app/realuse-core.js'));
  const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

  if (pack.VOICES.length !== 5) fail('expected 5 pack voices');
  const ids = pack.VOICES.map(v => v.id).join(',');
  if (ids !== 'thili,llive,rosa,yil,flo') fail('voice ids: ' + ids);

  for (const v of pack.VOICES) {
    for (const k of ['id', 'label', 'lang', 'seconds', 'sha256', 'referenceQuality', 'file']) {
      if (v[k] === undefined || v[k] === '') fail(v.id + ': manifest missing ' + k);
    }
    if (v.lang !== 'es') fail(v.id + ': lang must be es');
    const p = path.join(ROOT, 'app', v.file);
    if (!fs.existsSync(p)) { fail(v.id + ': preview missing ' + v.file); continue; }
    const bytes = fs.readFileSync(p);
    const sha = crypto.createHash('sha256').update(bytes).digest('hex');
    if (sha !== v.sha256) fail(v.id + ': SHA-256 differs from manifest (sample changed?)');
    // Real MP3: ID3 tag or an MPEG frame sync, and not a stub.
    const isMp3 = bytes.slice(0, 3).toString() === 'ID3' ||
      (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0);
    if (!isMp3 || bytes.length < 50000) fail(v.id + ': not a plausible MP3 sample');
    if (v.seconds < 6 && v.referenceQuality !== 'short') fail(v.id + ': short reference not labelled short');
  }
  const flo = pack.byId('flo');
  if (!/short reference/.test(flo.label)) fail('Flo label must say short reference');

  // Fallback state: engine absent => warned, never pack-labelled.
  for (const v of pack.VOICES) {
    const s = pack.narrationState(v.id, false);
    if (s.mode !== 'warned-device' || !s.warned) fail(v.id + ': absent engine must be warned-device');
    if (!/not reading yet/.test(s.status) || !/device Spanish voice/.test(s.status) ||
        !new RegExp('not ' + v.name).test(s.status) ||
        !/native app and an on-tap engine download/.test(s.status)) {
      fail(v.id + ': warning copy incomplete: ' + s.status);
    }
    if (/clone, on-device engine\) reads/.test(s.status)) fail(v.id + ': absent engine claimed a clone reads');
  }
  if (pack.narrationState(null, false).mode !== 'default') fail('no pick must stay default');
  if (pack.narrationState('nope', false).mode !== 'default') fail('unknown pick must stay default');
  if (pack.narrationState('thili', true).mode !== 'pack-clone') fail('engine present should be pack-clone');

  // Playing-button labels: sample is the sample, fallback is not the pack.
  if (realuse.playingLabel('pack-sample') !== 'Stop · original pack sample') fail('pack-sample label');
  for (const e of ['warned-device', 'warned-local']) {
    if (!/not the pack voice/.test(realuse.playingLabel(e))) fail(e + ' label must warn');
  }

  // Wiring: core loads before app.js, shell precaches it, Listen routes
  // a picked pack voice to the warned path before recorded clips, and
  // preview failure plays no substitute.
  const html = read('app/index.html'), app = read('app/app.js');
  if (html.indexOf('voice-pack-core.js') < 0 ||
      html.indexOf('voice-pack-core.js') > html.indexOf('src="app.js"')) fail('index must load voice-pack-core before app.js');
  if (!/id="pack-voice-list"/.test(html) || !/never fakes one/.test(html)) fail('picker card/honest copy missing');
  if (!/'voice-pack-core\.js'/.test(read('app/sw.js'))) fail('sw must precache voice-pack-core');
  const warnedAt = app.indexOf("packState().mode === 'warned-device'");
  const clipsAt = app.indexOf('var f = audioFileFor(text);');
  if (warnedAt < 0 || clipsAt < 0 || warnedAt > clipsAt) fail('speak() must take warned path before recorded clips');
  if (!/no substitute was played/.test(app)) fail('preview failure must refuse a substitute');
  if (!/labelPlayingEngine\('pack-sample'\)/.test(app)) fail('preview must label the original sample');
  if (!/narrationState\(packVoiceId\(\), false\)/.test(app)) fail('no engine ships: app must pass engineAvailable=false');

  console.log('voice pack es: ' + pack.VOICES.length + ' samples SHA-pinned, ' +
    (failures ? failures + ' failure(s)' : 'fallback warned'));
  return failures;
}
module.exports = { run };
if (require.main === module) {
  const f = run(path.resolve(process.argv[2] || '.'));
  console.log(f ? f + ' failure(s)' : 'PASS');
  process.exit(f ? 1 : 0);
}

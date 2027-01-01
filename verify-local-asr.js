#!/usr/bin/env node
/* Local dictation: engine registry truth (licence + size per engine,
   pinned pack carries https URL, exact bytes, full SHA-256),
   availability honesty (no binary -> no dictation claim, ever),
   transcript scoring (missing/extra/accent-only, ñ kept), and the
   one-click in-app model download wired through the app's real
   downloader with a fake fetch: progress, resume from a partial,
   SHA-256 verified, mismatch deletes and installs nothing.
   Also pins the wiring: index tag, service-worker precache,
   single-file embed, 48px targets, no external reroute. */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const root = __dirname;
const ASR = require(path.join(root, 'app/local-asr.js'));
const DL = require(path.join(root, 'app/inapp-download.js'));
let n = 0, fails = 0;
function check(ok, msg) { n++; if (!ok) { fails++; console.log('FAIL', msg); } }
function eq(a, b, msg) { check(JSON.stringify(a) === JSON.stringify(b),
  msg + ' — got ' + JSON.stringify(a) + ' want ' + JSON.stringify(b)); }

/* registry truth */
eq(ASR.validateRegistry(), [], 'registry validates clean');
eq(ASR.ENGINES.map(e => e.id),
  ['tinyasr', 'whisper-cpp', 'sherpa-onnx', 'funasr', 'openasr'],
  'all five candidate engines present');
eq(ASR.ENGINES.map(e => e.licence),
  ['Apache-2.0', 'MIT', 'Apache-2.0', 'MIT', 'Apache-2.0'],
  'licence per engine');
const tiny = ASR.engineById('tinyasr');
check(tiny.pack.bytes === 32201841, 'TinyASR Spanish pack exact bytes pinned');
check(/^[0-9a-f]{64}$/.test(tiny.pack.sha256), 'TinyASR pack SHA-256 pinned');
check(ASR.formatBytes(tiny.pack.bytes) === '30.7 MiB', 'pack size label is truthful');
check(ASR.ENGINES.slice(1).every(e => e.pack === null &&
  /no pack pinned/.test(e.modelLabel)),
  'unpinned engines say so instead of offering an unverified download');
check(ASR.validateRegistry([{ id: 'x', licence: '', modelLabel: 'm',
  pack: { url: 'http://example.invalid/m', bytes: 0, sha256: 'nope' } }]).length >= 4,
  'validator catches missing licence, http url, zero bytes, bad sha');

/* availability honesty */
eq(ASR.availability(tiny, {}).state, 'binary-missing',
  'no binary -> binary-missing');
check(ASR.availability(tiny, { modelPresent: true }).canDictate === false,
  'model alone never enables dictation');
check(/unavailable/.test(ASR.availability(tiny, {}).reason),
  'unavailable state is named in plain words');
eq(ASR.availability(tiny, { binaryPresent: true }).state, 'model-missing',
  'binary without model -> model-missing');
eq(ASR.availability(ASR.engineById('whisper-cpp'),
  { binaryPresent: true, modelPresent: true }).state, 'no-pack',
  'binary without a pinned pack -> no-pack');
eq(ASR.availability(tiny,
  { binaryPresent: true, modelPresent: true }).canDictate, true,
  'binary plus verified model -> ready');

/* transcript scoring */
let s = ASR.scoreTranscript('La estación está cerca de la plaza.',
  'la estacion esta cerca de la plaza');
eq([s.percent, s.missing, s.extra], [100, [], []], 'full transcript scores 100');
eq(s.accentOnly.map(a => a.target), ['estación', 'está'],
  'accent-only differences named');
s = ASR.scoreTranscript('Ayer compré pan y fruta en el mercado.',
  'ayer compre pan en el mercado');
eq(s.missing, ['y', 'fruta'], 'missing words found without dragging alignment');
check(s.percent === 75, 'percent counts matched target words');
s = ASR.scoreTranscript('El niño come pan.', 'el nino come pan');
eq(s.missing, ['niño'], 'ñ is its own letter, never folded to n');
s = ASR.scoreTranscript('Quiero un café.', 'quiero un café grande por favor');
eq(s.extra, ['grande', 'por', 'favor'], 'extra words named');
eq(ASR.scoreTranscript('Hola.', '').percent, 0, 'empty transcript scores 0');

/* download wiring through the real in-app downloader, fake fetch */
const payload = Buffer.from('fake-model-bytes-0123456789');
const sha = crypto.createHash('sha256').update(payload).digest('hex');
const fakeEngine = { id: 'fake', name: 'Fake', licence: 'MIT',
  modelLabel: 'test', features: [], pack: {
    fileName: 'fake-model.bin', url: 'https://example.invalid/fake-model.bin',
    bytes: payload.length, sha256: sha } };
function fakeRes(status, body, headers) {
  return { ok: status >= 200 && status < 300, status,
    headers: { get: k => (headers || {})[k.toLowerCase()] || null },
    body: null,
    arrayBuffer: async () => body.buffer.slice(
      body.byteOffset, body.byteOffset + body.byteLength) };
}
async function run() {
  /* fresh download: progress fires, SHA verified, bytes stored */
  const progress = [];
  const storage = DL.memoryStorage();
  const dl = ASR.createModelDownload(fakeEngine, {
    downloader: DL, storage,
    fetchImpl: async () => fakeRes(200, payload,
      { 'content-length': String(payload.length) }),
    onProgress: p => progress.push(p.state + ':' + p.received)
  });
  const done = await dl.start();
  check(done.state === 'done' && done.verified === true,
    'download finishes SHA-verified');
  check(done.sha256 === sha, 'reported digest matches the pinned SHA-256');
  check(progress.some(p => p.startsWith('downloading:')), 'progress is reported');
  check(await storage.size() === payload.length, 'model bytes stored in app storage');

  /* resume: partial already stored, Range request, 206 completes it */
  const partial = DL.memoryStorage();
  await partial.append(new Uint8Array(payload.subarray(0, 10)));
  let sawRange = null;
  const dl2 = ASR.createModelDownload(fakeEngine, {
    downloader: DL, storage: partial,
    fetchImpl: async (url, opts) => {
      sawRange = opts.headers.Range;
      return fakeRes(206, payload.subarray(10), {
        'content-range': 'bytes 10-' + (payload.length - 1) + '/' + payload.length,
        'content-length': String(payload.length - 10) });
    }
  });
  const done2 = await dl2.start();
  check(sawRange === 'bytes=10-', 'resume asks for the missing bytes only');
  check(done2.verified === true && await partial.size() === payload.length,
    'resumed download verifies over the whole file');

  /* mismatch: wrong bytes are deleted, nothing installed */
  const badStorage = DL.memoryStorage();
  const dl3 = ASR.createModelDownload(fakeEngine, {
    downloader: DL, storage: badStorage,
    fetchImpl: async () => fakeRes(200, Buffer.alloc(payload.length, 7),
      { 'content-length': String(payload.length) })
  });
  let mismatch = null;
  try { await dl3.start(); } catch (e) { mismatch = e; }
  check(!!mismatch && /Checksum mismatch/.test(mismatch.message),
    'SHA mismatch fails loudly');
  check(await badStorage.size() === 0, 'mismatched file is deleted, not installed');

  /* no pack / no downloader: honest errors, no silent reroute */
  let noPack = null;
  try {
    ASR.createModelDownload(ASR.engineById('funasr'), { downloader: DL });
  } catch (e) { noPack = e; }
  check(!!noPack && /No verified model pack/.test(noPack.message),
    'unpinned engine offers no download');
  let noDl = null;
  try { ASR.createModelDownload(fakeEngine, {}); } catch (e) { noDl = e; }
  check(!!noDl && /downloader is unavailable/.test(noDl.message),
    'missing downloader is named, never rerouted outside the app');

  /* wiring pins */
  const index = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(root, 'app/sw.js'), 'utf8');
  const build = fs.readFileSync(path.join(root, 'build-single-file.py'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'app/style.css'), 'utf8');
  const src = fs.readFileSync(path.join(root, 'app/local-asr.js'), 'utf8');
  check(index.split('<script src="local-asr.js"></script>').length === 2,
    'index loads the module once');
  check(index.indexOf('inapp-download.js') < index.indexOf('local-asr.js'),
    'downloader loads before local dictation');
  check(index.indexOf('speaking-replay.js') < index.indexOf('local-asr.js'),
    'speaking replay exists before the transcript surface wires into it');
  check(sw.includes("'local-asr.js'"), 'service worker precaches the module');
  check(build.includes('"local-asr.js"'), 'single-file build embeds the module');
  check(/\.local-asr-btn \{[^}]*min-height: 48px/.test(css),
    '48px touch targets');
  check(/\.local-asr-engine \{[^}]*min-height: 48px/.test(css),
    'engine picker rows are 48px targets');
  check(src.includes('engine binary is bundled in this'),
    'honest unavailable state in the card');
  check(src.includes('Send to Speaking replay'),
    'transcript surface wires into existing practice');
  check(src.includes('Private session: model downloads are off'),
    'private session stores no model');
  check(!/window\.open|location\.(href|assign|replace)/.test(src),
    'never reroutes outside the app');
  check(!/coming soon|not implemented/i.test(src), 'no show-only stub language');

  console.log((fails ? 'FAIL ' : 'PASS ') + (n - fails) + '/' + n +
    ' local-asr checks');
  process.exit(fails ? 1 : 0);
}
run().catch(e => { console.log('FAIL harness', e); process.exit(1); });

// Recorded-voice coverage for the measured series Level 0 + graded A1.
// Fails if any sentence the readers pass to speak()/speakSeq() has no
// exact-text clip in either voice, if a listed clip is missing/empty on
// disk, if the JSON and JS manifests disagree, or if a manifest story
// list drifts from the authored sentence order (so editing a chapter
// without rerunning gen-series-graded-audio.py is caught, not shipped
// as a silent device-voice fallback).
// Usage: node verify-series-graded-audio.js [repo-root]
const fs = require('fs');
const path = require('path');
const ROOT = process.argv[2] || '.';
let failures = 0;
function fail(m) { failures++; console.error('FAIL: ' + m); }
function read(p) { return fs.readFileSync(path.join(ROOT, p), 'utf8'); }

eval(read('app/data/series-valdeluz.js'));
eval(read('app/data/graded-stories.js'));

const units = [];
for (const book of ANF_SERIES.books.filter(b => b.level === 0)) {
  for (const ch of book.chapters) {
    units.push({ id: 'graded-series-' + ch.id,
                 sentences: ch.paragraphs.flatMap(p => p.es) });
  }
}
for (const st of ANF_GRADED) {
  units.push({ id: 'graded-' + st.id + '-A1',
               sentences: st.levels.A1.map(s => s.es) });
}

function jsManifest(p, name) {
  const txt = read(p);
  const prefix = 'var ' + name + ' = ';
  if (!txt.startsWith(prefix)) { fail(p + ' unexpected prefix'); return {}; }
  return JSON.parse(txt.slice(prefix.length).trim().replace(/;$/, ''));
}

// Same exact-text index the app builds: stories first, words overwrite.
function clipIndex(manifests) {
  const idx = {};
  manifests.slice().reverse().forEach(man => {
    Object.keys(man.stories || {}).forEach(id => {
      (man.stories[id] || []).forEach(c => { if (c.text) idx[c.text] = c.file; });
    });
  });
  manifests.slice().reverse().forEach(man => {
    Object.keys(man.words || {}).forEach(k => {
      const w = man.words[k];
      if (w.sentenceText && w.sentenceFile) idx[w.sentenceText] = w.sentenceFile;
      if (w.wordFile) idx[k] = w.wordFile;
    });
  });
  return idx;
}

const voices = [
  { name: 'Spain', base: 'app/audio',
    json: JSON.parse(read('app/audio/manifest.json')),
    js: jsManifest('app/data/audio-manifest.js', 'ANF_AUDIO_MANIFEST'),
    extra: [] },
  { name: 'Mexico', base: 'app/audio/mx',
    json: JSON.parse(read('app/audio/mx/manifest.json')),
    js: jsManifest('app/data/audio-manifest-mx.js', 'ANF_AUDIO_MANIFEST_MX'),
    extra: [JSON.parse(read('app/audio/mx/manifest-ext.json'))] }
];

for (const v of voices) {
  const idx = clipIndex([v.json].concat(v.extra));
  let covered = 0, bytes = 0;
  const files = new Set();
  for (const u of units) {
    const rows = (v.json.stories || {})[u.id];
    if (!rows) { fail(v.name + ': no manifest unit ' + u.id); continue; }
    if (JSON.stringify(rows.map(r => r.text)) !== JSON.stringify(u.sentences)) {
      fail(v.name + ': ' + u.id + ' manifest text/order differs from the ' +
           'authored sentences — rerun gen-series-graded-audio.py');
    }
    if (JSON.stringify((v.js.stories || {})[u.id]) !== JSON.stringify(rows)) {
      fail(v.name + ': ' + u.id + ' JS mirror differs from JSON manifest');
    }
    for (const t of u.sentences) {
      const f = idx[t.trim()];
      if (!f) { fail(v.name + ': no recorded clip for "' + t + '"'); continue; }
      covered++;
      if (!files.has(f)) {
        files.add(f);
        const p = path.join(ROOT, v.base, f);
        if (!fs.existsSync(p)) fail(v.name + ': listed clip missing ' + f);
        else if (fs.statSync(p).size < 2000) fail(v.name + ': clip implausibly small ' + f);
        else bytes += fs.statSync(p).size;
      }
    }
  }
  console.log(v.name + ': ' + covered + '/' +
    units.reduce((n, u) => n + u.sentences.length, 0) +
    ' sentences recorded, ' + files.size + ' distinct clips, ' +
    (bytes / 1048576).toFixed(1) + ' MiB');
}
/* Same audio gate: pack samples SHA-pinned, fallback warned. */
failures += require('./verify-voice-pack-es.js').run(ROOT);
console.log(failures ? failures + ' failure(s)' : 'PASS');
process.exit(failures ? 1 : 0);

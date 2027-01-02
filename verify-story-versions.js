#!/usr/bin/env node
'use strict';
/* One story, every version: timings (pasted vs labelled estimate),
   kept ranges closing gaps, gloss density by level, size line
   limits, brief check first failure, SRT + variant JSON export,
   and the collapsed labelled mount in index.html. */
const fs = require('fs');
const path = require('path');
const sv = require(path.join(__dirname, 'app', 'story-versions.js'));

let failures = 0;
function check(name, cond, extra) {
  if (cond) console.log('ok - ' + name);
  else { failures++; console.error('FAIL - ' + name + (extra ? ' :: ' + extra : '')); }
}
function glossCount(captions) {
  return captions.reduce((n, c) =>
    n + c.lines.join(' ').split('(').length - 1, 0);
}

const preset = sv.PRESETS[0];
const base = { text: preset.text, timingsRaw: '', rangesRaw: '',
               level: 'A1', size: '9:16', quotedRaw: 'mercado, naranja',
               maxSeconds: 30 };

/* Estimate path is labelled and deterministic. */
const est = sv.buildVersion(base);
check('estimate builds', est.ok);
check('estimate labelled', est.timingSource === 'estimate' &&
      /estimated timings/.test(est.timingNote), est.timingNote);
check('estimate starts at zero, ends after start',
      est.kept[0].start === 0 && est.check.duration > 5);
const est2 = sv.buildVersion(base);
check('estimate deterministic',
      JSON.stringify(est.captions) === JSON.stringify(est2.captions));

/* Pasted timings are used verbatim; bad pastes fall back labelled. */
const words = sv.tokenize(preset.text);
const pasted = words.map((w, i) =>
  w + ' ' + (i * 0.5).toFixed(1) + ' ' + (i * 0.5 + 0.4).toFixed(1)).join('\n');
const withPasted = sv.buildVersion({ ...base, timingsRaw: pasted });
check('pasted timings accepted', withPasted.timingSource === 'pasted');
check('pasted duration from paste',
      Math.abs(withPasted.check.duration - (words.length * 0.5 - 0.1)) < 0.01,
      String(withPasted.check.duration));
const badPaste = sv.buildVersion({ ...base, timingsRaw: 'hola 0 1' });
check('mismatched paste falls back to labelled estimate',
      badPaste.timingSource === 'estimate' &&
      /timing lines/.test(badPaste.timingNote), badPaste.timingNote);
const backwards = sv.parseTimings('uno 1 2\ndos 1.5 2.5', ['uno', 'dos']);
check('backwards timings refused', !backwards.ok);

/* Kept ranges: captions derive only from kept words, gap closed. */
const cut = sv.buildVersion({ ...base, timingsRaw: pasted,
                              rangesRaw: '1-3, 10-12' });
check('cut keeps 6 words', cut.ok && cut.kept.length === 6);
check('cut words are the kept ranges',
      cut.kept.map(w => w.index).join(',') === '1,2,3,10,11,12');
check('cut timeline re-based to zero', cut.kept[0].start === 0);
check('range gap closed, not preserved',
      cut.kept[3].start < 2.5, 'start=' + cut.kept[3].start);
check('captions contain only kept words',
      cut.captions.every(c => c.words.every(w =>
        cut.kept.some(k => k.word === w))));
const badRange = sv.buildVersion({ ...base, rangesRaw: '1-999' });
check('out-of-range cut refused with reason', !badRange.ok &&
      /outside/.test(badRange.reason), badRange.reason);
const merged = sv.parseRanges('5-8, 1-6', 20);
check('overlapping ranges merge', merged.ok &&
      JSON.stringify(merged.ranges) === '[[1,8]]');

/* Factor: gloss density falls A1 > A2 > B1 on the same cut. */
const gA1 = glossCount(sv.buildVersion({ ...base, level: 'A1' }).captions);
const gA2 = glossCount(sv.buildVersion({ ...base, level: 'A2' }).captions);
const gB1 = glossCount(sv.buildVersion({ ...base, level: 'B1' }).captions);
check('gloss density A1>A2>B1', gA1 > gA2 && gA2 > gB1,
      gA1 + '/' + gA2 + '/' + gB1);
check('unknown word gets no invented gloss',
      sv.displayWord('xqzw', 'A1') === 'xqzw');

/* Factor: size sets the line limit and captions respect it. */
for (const size of Object.keys(sv.SIZES)) {
  const v = sv.buildVersion({ ...base, size });
  check(size + ' lines within ' + sv.SIZES[size].maxLine,
        v.captions.every(c => c.lines.length <= 2 &&
          c.lines.every(l => l.length <= sv.SIZES[size].maxLine)),
        JSON.stringify(v.captions.map(c => c.lines)));
}
const tall = sv.buildVersion({ ...base, size: '9:16' });
const wide = sv.buildVersion({ ...base, size: '16:9' });
check('wide size needs no more captions than tall',
      wide.captions.length <= tall.captions.length);

/* Brief check: pass, and each failure named first in order. */
check('brief passes on preset', est.check.pass, JSON.stringify(est.check));
const missing = sv.buildVersion({ ...base, quotedRaw: 'mercado, elefante',
                                  maxSeconds: 1 });
check('missing quoted word is first failure',
      !missing.check.pass && missing.check.firstFailure.id === 'quoted' &&
      /elefante/.test(missing.check.firstFailure.detail));
const tooLong = sv.buildVersion({ ...base, maxSeconds: 1 });
check('duration failure named', !tooLong.check.pass &&
      tooLong.check.firstFailure.id === 'duration');
const narrow = sv.buildVersion({ ...base, maxLine: 10 });
check('line-length failure named', !narrow.check.pass &&
      narrow.check.firstFailure.id === 'line' &&
      /over the 10 limit/.test(narrow.check.firstFailure.detail),
      narrow.check.firstFailure && narrow.check.firstFailure.detail);
const cutQuoted = sv.buildVersion({ ...base, rangesRaw: '1-3' });
check('quoted word cut away fails the brief',
      !cutQuoted.check.pass && cutQuoted.check.firstFailure.id === 'quoted');

/* Export: SRT shape and variant JSON carry factors + honesty. */
const srt = sv.toSrt(est.captions);
check('SRT numbered with time arrows',
      /^1\n00:00:00,000 --> \d\d:\d\d:\d\d,\d{3}\n/.test(srt), srt.slice(0, 60));
check('SRT has one block per caption',
      srt.trim().split(/\n\n/).length === est.captions.length);
check('srtTime formats', sv.srtTime(3661.5) === '01:01:01,500');
const json = JSON.parse(sv.variantJson(est));
check('variant JSON factors + estimate label + signature',
      json.level === 'A1' && json.size === '9:16' &&
      json.timingSource === 'estimate' && json.signature === 'AnF' &&
      json.check.pass === true && json.captions.length === est.captions.length);

/* Every version: all 9 level x size combos build from one cut. */
let combos = 0;
for (const level of sv.LEVELS) for (const size of Object.keys(sv.SIZES)) {
  const v = sv.buildVersion({ ...base, level, size });
  if (v.ok && v.captions.length) combos++;
}
check('all 9 versions build', combos === 9, String(combos));

/* Mount: collapsed labelled section wired in index.html. */
const index = fs.readFileSync(path.join(__dirname, 'app', 'index.html'), 'utf8');
check('index mounts story-versions', index.includes('id="story-versions"') &&
      index.includes('src="story-versions.js"'));
const src = fs.readFileSync(path.join(__dirname, 'app', 'story-versions.js'), 'utf8');
check('section is a collapsed details with the label',
      src.includes("el('details'") && src.includes('One story, every version') &&
      !src.includes('details.open'));
check('downloads are in-app blobs', src.includes('URL.createObjectURL') &&
      src.includes('.srt') && src.includes('.json'));

if (failures) { console.error(failures + ' failure(s)'); process.exit(1); }
console.log('story-versions: all checks passed');

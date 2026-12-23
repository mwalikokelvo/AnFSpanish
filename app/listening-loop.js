/* Listening loop core — pure decisions, no DOM, original code.
   Sentence loop-N with slowing passes, independent speed/pitch,
   skip-silence gaps, word-timing estimates for synced highlight, and
   accent/typo-insensitive search over the app's own materials.
   Patterns only (repeat-N, skip-silence, synced text, tolerant
   search); no third-party code, text, or look. */
(function (root) {
  'use strict';

  function clamp(v, lo, hi, fallback) {
    v = Number(v);
    if (!isFinite(v)) return fallback;
    return Math.min(hi, Math.max(lo, v));
  }
  /* Speed and pitch are separate knobs: changing one never moves the
     other. Speed 0.5–1.5x; pitch -6..+6 semitones. */
  function clampSpeed(v) { return clamp(v, 0.5, 1.5, 1); }
  function clampPitch(v) { return Math.round(clamp(v, -6, 6, 0)); }
  /* Device-voice pitch (SpeechSynthesisUtterance.pitch, 0–2, 1 =
     natural): semitones convert by the usual equal-temperament ratio,
     independent of utterance rate. */
  function synthPitch(semitones) {
    return clamp(Math.pow(2, clampPitch(semitones) / 12), 0.5, 2, 1);
  }
  /* Recorded clips: playbackRate carries speed and preservesPitch
     keeps the recorded pitch natural at any speed, so speed never
     drags pitch with it. Pitch offset itself is a device-voice knob
     (the UI says so); a clip is never pitch-shifted by stealth. */
  function applyToAudio(audio, speed) {
    if (!audio) return null;
    audio.playbackRate = clampSpeed(speed);
    try { audio.preservesPitch = true; } catch (e) { /* older engines */ }
    try { audio.webkitPreservesPitch = true; } catch (e) { /* ignore */ }
    return audio;
  }

  /* Loop-N plan: N passes (1–10), each pass slower than the last
     (x0.92), never below 0.5x. Pass 1 is the chosen speed. */
  function loopPlan(n, baseSpeed) {
    var count = Math.round(clamp(n, 1, 10, 5));
    var base = clampSpeed(baseSpeed);
    var rates = [];
    for (var i = 0; i < count; i++) {
      rates.push(Math.max(0.5, Math.round(base * Math.pow(0.92, i) * 100) / 100));
    }
    return rates;
  }
  /* Silence between passes/lines: a thinking pause normally, a
     breath when skip-silence is on. */
  function gapMs(skipSilence) { return skipSilence ? 150 : 900; }

  /* Word timings for synced highlight of own/licensed text: each word
     gets time in proportion to its length (plus a beat for sentence
     punctuation), scaled by rate. An estimate — the UI never claims
     studio alignment — but monotonic and covering the whole line. */
  function wordTimings(text, rate) {
    var words = String(text || '').split(/\s+/).filter(Boolean);
    var r = clampSpeed(rate);
    var weights = words.map(function (w) {
      return w.replace(/[^\p{L}\p{N}]/gu, '').length + 2 +
        (/[.!?…]$/.test(w) ? 4 : /[,;:]$/.test(w) ? 2 : 0);
    });
    var totalW = weights.reduce(function (a, b) { return a + b; }, 0) || 1;
    var totalMs = Math.max(600, words.length * 420 / r);
    var at = 0;
    return words.map(function (w, i) {
      var ms = totalMs * weights[i] / totalW;
      var t = { word: w, startMs: Math.round(at), endMs: Math.round(at + ms) };
      at += ms;
      return t;
    });
  }

  /* Accent folding for search: á→a etc., but ñ stays ñ — it is a
     different letter (año is not ano), so it is protected before
     decomposition exactly like the dictionary norm. */
  function fold(s) {
    return String(s || '').normalize('NFC').toLowerCase()
      .replace(/ñ/g, '\uE000')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\uE000/g, 'ñ')
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  /* Bounded edit distance; returns max+1 early once over budget. */
  function editDistance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur[0] = i;
      var best = cur[0];
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1,
          prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (cur[j] < best) best = cur[j];
      }
      if (best > max) return max + 1;
      var t = prev; prev = cur; cur = t;
    }
    return prev[b.length];
  }
  /* A typo may never turn ñ into n or back: año/ano and una/uña are
     different words, not misspellings of each other. */
  function enyeOnlyDifference(a, b) {
    return a.length === b.length &&
      a.replace(/ñ/g, 'n') === b.replace(/ñ/g, 'n') && a !== b;
  }
  function wordMatches(queryWord, textWord) {
    if (queryWord === textWord) return 0; /* exact after folding */
    if (textWord.indexOf(queryWord) === 0 && queryWord.length >= 3) return 1;
    var budget = queryWord.length >= 8 ? 2 : queryWord.length >= 4 ? 1 : 0;
    if (!budget || enyeOnlyDifference(queryWord, textWord)) return -1;
    var d = editDistance(queryWord, textWord, budget);
    return d <= budget ? 1 + d : -1;
  }
  /* Search own materials: items [{es, en, title, ...}] pass through
     untouched in results. Every query word must match some word of
     the Spanish (accent-folded, typo-tolerant) or the English/title
     (folded exact/prefix). Ranked: exact phrase, then word score. */
  function searchMaterials(items, query, limit) {
    var q = fold(query);
    if (!q) return [];
    var qWords = q.split(' ');
    var out = [];
    (items || []).forEach(function (item, idx) {
      if (!item || !item.es) return;
      var esFold = fold(item.es);
      var esWords = esFold.split(' ');
      var otherWords = fold((item.en || '') + ' ' + (item.title || '')).split(' ');
      var score = esFold.indexOf(q) !== -1 ? 0 : 10;
      for (var i = 0; i < qWords.length; i++) {
        var best = -1;
        esWords.concat(otherWords).forEach(function (w) {
          var m = wordMatches(qWords[i], w);
          if (m !== -1 && (best === -1 || m < best)) best = m;
        });
        if (best === -1) return;
        score += best;
      }
      out.push({ item: item, score: score, idx: idx });
    });
    out.sort(function (a, b) { return a.score - b.score || a.idx - b.idx; });
    return out.slice(0, limit || 8).map(function (r) { return r.item; });
  }

  var api = { clampSpeed: clampSpeed, clampPitch: clampPitch,
    synthPitch: synthPitch, applyToAudio: applyToAudio,
    loopPlan: loopPlan, gapMs: gapMs, wordTimings: wordTimings,
    fold: fold, editDistance: editDistance,
    searchMaterials: searchMaterials };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ANF_LOOP = api;
})(typeof window !== 'undefined' ? window : this);

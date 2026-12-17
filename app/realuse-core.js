/* Real-use UX core — pure decisions, no DOM.
   Born from a screen recording of the user actually using the app:
   an A1 profile was offered an Intermediate story as "close to the
   80/20 sweet spot" at 0% known, the word of the day was a rare
   headword, and Listen buttons sat on "Playing…" with no stop and
   no word about which voice was speaking. These functions make those
   decisions in one testable place (verify-realuse-ux.js). */
(function (root) {
  'use strict';
  var LEVELS = ['A1', 'A2', 'B1'];
  function userLevel(v) { return LEVELS.indexOf(v) !== -1 ? v : 'A1'; }

  /* Coverage copy must never contradict its own number. No data is
     said as no data; "sweet spot" is claimed only near it. */
  function coverageCopy(pct, knownCount, level) {
    level = userLevel(level);
    if (!knownCount) {
      return 'No known-word data yet — start here because it is graded ' +
        level + ', not because of a coverage score. Tap words you do not ' +
        'know and the estimate becomes real.';
    }
    if (pct >= 70 && pct <= 90) {
      return 'About ' + pct + '% of its words are ones you already know — ' +
        'near the 80% known / 20% new sweet spot.';
    }
    if (pct > 90) {
      return 'About ' + pct + '% of its words are ones you already know — ' +
        'comfortable reading, good for fluency rather than new words.';
    }
    return 'About ' + pct + '% of its words are ones you already know — ' +
      'that is below the 80/20 sweet spot, so expect to tap words. It is ' +
      'still graded ' + level + ', your level.';
  }

  /* Today's story is graded at the user's level, full stop. Coverage
     only breaks ties inside that level once there is data; a fresh
     profile gets the deterministic daily rotation, never a harder
     story that happens to score closer to 80 by accident. items:
     [{level, pct}], seed: integer. Returns an index or -1. */
  function todayIndex(items, level, knownCount, seed) {
    level = userLevel(level);
    var pool = [];
    (items || []).forEach(function (it, i) { if (it && it.level === level) pool.push(i); });
    if (!pool.length) return -1;
    if (knownCount) {
      pool.sort(function (a, b) {
        return Math.abs(items[a].pct - 80) - Math.abs(items[b].pct - 80);
      });
      pool = pool.slice(0, 3);
    }
    var s = Math.abs(seed | 0);
    return pool[s % pool.length];
  }

  /* Word of the day: the curated beginner pool only, with a real
     example. The old code asked examplesFor(w.es) where w was already
     a string, so the pool was always empty and the fallback picked
     from all ~100k headwords — that is how a rare word reached an A1
     home screen. There is no all-entries fallback here, by design.
     When a frequency list is loaded, A1 prefers words on it, but only
     if enough curated words survive; frequencies are never invented. */
  function wotdCandidates(beginner, hasExample, level, freqWords, norm) {
    var pool = (beginner || []).filter(function (w) {
      return typeof w === 'string' && w && hasExample(w);
    });
    if (userLevel(level) === 'A1' && freqWords && freqWords.length) {
      var on = {};
      freqWords.forEach(function (w) { on[norm ? norm(w) : w] = true; });
      var frequent = pool.filter(function (w) { return on[norm ? norm(w) : w]; });
      if (frequent.length >= 50) return frequent;
    }
    return pool.length ? pool : (beginner || []).slice();
  }

  /* A fresh profile has no word states worth painting: washing nearly
     every word blue teaches nothing and makes the page hostile. */
  function wordState(known, learning, hasData) {
    if (!hasData) return 'plain';
    if (known) return 'known';
    if (learning) return 'learning';
    return 'unknown';
  }

  /* Which voice is actually speaking, in words the button can show.
     Recorded = a pre-generated Piper clip for that exact text.
     Device = the browser's own speechSynthesis voice. On-device =
     a local-only device voice (imported books). Never call a device
     voice the recorded voice, and a fallback changes the label. */
  function playingLabel(engine) {
    if (engine === 'recorded') return 'Stop · recorded voice';
    if (engine === 'local') return 'Stop · on-device voice';
    if (engine === 'device') return 'Stop · device voice';
    if (engine === 'pack-sample') return 'Stop · original pack sample';
    /* A pack voice is picked but no clone engine is in this build:
       the fallback says so on the button itself, never silently. */
    if (engine === 'warned-device') return 'Stop · device voice (not the pack voice)';
    if (engine === 'warned-local') return 'Stop · on-device voice (not the pack voice)';
    return 'Stop';
  }

  /* Best device voice: exact locale first, then any Spanish, natural
     voices preferred, novelty voices refused. localOnly keeps only
     localService voices (imported text never leaves the device). */
  var NOVELTY = /novelty|whisper|zarvox|boing|bubbles|cellos|organ|trinoids|wobble|bells|bad news|good news|jester|superstar/i;
  function pickVoice(voices, lang, localOnly) {
    var want = String(lang || 'es-MX').toLowerCase();
    var base = want.slice(0, 2);
    var best = null, bestScore = -1;
    (voices || []).forEach(function (v) {
      if (!v || !v.lang) return;
      if (localOnly && !v.localService) return;
      if (NOVELTY.test(v.name || '')) return;
      var l = v.lang.toLowerCase().replace('_', '-');
      if (l.slice(0, 2) !== base) return;
      var score = (l === want ? 100 : 10);
      if (/natural|neural|premium|enhanced/i.test(v.name || '')) score += 40;
      if (/google|microsoft/i.test(v.name || '')) score += 10;
      if (v.localService) score += 2;
      if (score > bestScore) { bestScore = score; best = v; }
    });
    return best;
  }

  /* How long an utterance may plausibly run before the button must
     recover even if the browser never fires onend. */
  function utteranceWatchdogMs(text, rate) {
    var words = String(text || '').split(/\s+/).filter(Boolean).length;
    return Math.max(6000, Math.round(words * 700 / (rate || 1)) + 4000);
  }

  var api = { LEVELS: LEVELS, userLevel: userLevel, coverageCopy: coverageCopy,
    todayIndex: todayIndex, wotdCandidates: wotdCandidates,
    wordState: wordState, playingLabel: playingLabel, pickVoice: pickVoice,
    utteranceWatchdogMs: utteranceWatchdogMs };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ANF_REALUSE = api;
})(typeof window !== 'undefined' ? window : this);

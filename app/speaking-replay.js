/* Speaking replay timeline — see one attempt laid out in time.
   A target sentence and what was actually said sit on two lanes of
   the same timeline. Matching words share one link id, so tapping
   either side lights up its partner. Each linked pair carries two
   scalars: a word score and a sound-chunk score. Both are computed
   from the transcript text only (spelling-based estimates) — they
   are practice signals, never a pronunciation measurement, and the
   card says so. Feedback is a separate layer drawn over the base
   timeline: turning it off leaves the base spans untouched.
   Attempts form a small catalog; every entry carries properties
   (level, lesson, score) and the catalog filters on them.
   The spoken cue uses the device voice and is labelled a practice
   cue, not a native recording. Typing is local; browser speech recognition may send audio to its provider.
   Only explicitly saved, non-private attempts stay in localStorage.
   Pure logic is exported for verify-speaking-replay.js; the DOM
   card self-mounts into Pronunciation and hides itself if that
   view is absent. All sentences below are original. */
(function (root) {
  'use strict';

  /* Catalog seed: example attempts so the timeline is explorable
     before the user records anything. `heard` is what a recognizer
     (or the user's own honest typing) made of the attempt. */
  var SEED = [
    { id: 'seed-mercado', level: 'A1', lesson: 'En el mercado',
      target: 'Quiero dos kilos de manzanas, por favor.',
      heard: 'Quiero dos kilos de manzana por favor' },
    { id: 'seed-tren', level: 'A1', lesson: 'Viajes',
      target: 'El tren sale a las ocho de la mañana.',
      heard: 'El tren sale a las ocho de la manana' },
    { id: 'seed-ayer', level: 'A2', lesson: 'Ayer y hoy',
      target: 'Ayer fui al mercado con mi hermana.',
      heard: 'Ayer fue al mercado con mi hermana' },
    { id: 'seed-llave', level: 'A2', lesson: 'En casa',
      target: 'La llave está encima de la mesa.',
      heard: 'La llave esta encima de mesa' },
    { id: 'seed-quiero', level: 'B1', lesson: 'Planes',
      target: 'Cuando termine el curso, quiero viajar por el sur.',
      heard: 'Cuando termine el curso quiero viajar para el sur' },
    { id: 'seed-rio', level: 'B1', lesson: 'Naturaleza',
      target: 'El río baja tranquilo entre los árboles viejos.',
      heard: 'El rio baja tranquilo entre los arboles viejos' }
  ];

  function tokens(text) {
    return String(text || '').toLowerCase()
      .replace(/[¡!¿?.,;:()"«»]/g, ' ').split(/\s+/)
      .filter(function (w) { return w.length > 0; });
  }
  /* Accent-folded form for comparison; ñ is its own letter and is
     never folded to n (año/ano are different words). */
  function fold(word) {
    return word.replace(/ñ/g, '\u0001')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\u0001/g, 'ñ');
  }
  function lev(a, b) {
    var m = a.length, n = b.length, i, j;
    var d = [];
    for (i = 0; i <= m; i++) { d.push([i]); }
    for (j = 1; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1,
        d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    return d[m][n];
  }
  /* Word scalar 0..1. Exact = 1; accent-only difference = 0.9 (the
     word was right, the stress mark was not heard); otherwise
     edit-distance similarity on folded forms. */
  function wordScore(target, heard) {
    if (target === heard) return 1;
    var a = fold(target), b = fold(heard);
    if (a === b) return 0.9;
    return Math.max(0, 1 - lev(a, b) / Math.max(a.length, b.length));
  }
  /* Spanish sound chunks from spelling: digraphs stay together
     (ch, ll, rr, qu, gu before e/i), everything else is one letter.
     An estimate of the sound sequence, labelled as such. */
  function soundChunks(word) {
    var w = fold(word), out = [], i = 0;
    while (i < w.length) {
      var two = w.slice(i, i + 2);
      if (two === 'ch' || two === 'll' || two === 'rr' || two === 'qu' ||
          (two === 'gu' && 'ei'.indexOf(w[i + 2] || '') >= 0)) {
        out.push(two); i += 2;
      } else { out.push(w[i]); i += 1; }
    }
    return out;
  }
  function chunkScore(target, heard) {
    var a = soundChunks(target), b = soundChunks(heard);
    if (!a.length && !b.length) return 1;
    return Math.max(0, 1 - lev(a, b) / Math.max(a.length, b.length));
  }
  /* Align target and heard tokens (dynamic programming). A pair
     earns its word score; skipping a word on either side costs a
     fixed gap, so a missing or extra word stays visible instead of
     dragging every later word out of alignment. */
  function align(target, heard) {
    var m = target.length, n = heard.length, GAP = -0.3, i, j;
    var dp = [], back = [];
    for (i = 0; i <= m; i++) { dp.push(new Array(n + 1).fill(0)); back.push(new Array(n + 1).fill('')); }
    for (i = 1; i <= m; i++) { dp[i][0] = i * GAP; back[i][0] = 't'; }
    for (j = 1; j <= n; j++) { dp[0][j] = j * GAP; back[0][j] = 'h'; }
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      var pair = dp[i - 1][j - 1] + (2 * wordScore(target[i - 1], heard[j - 1]) - 1);
      var skipT = dp[i - 1][j] + GAP, skipH = dp[i][j - 1] + GAP;
      if (pair >= skipT && pair >= skipH) { dp[i][j] = pair; back[i][j] = 'p'; }
      else if (skipT >= skipH) { dp[i][j] = skipT; back[i][j] = 't'; }
      else { dp[i][j] = skipH; back[i][j] = 'h'; }
    }
    var pairs = []; i = m; j = n;
    while (i > 0 || j > 0) {
      var step = back[i][j];
      if (step === 'p') { pairs.unshift({ t: i - 1, h: j - 1 }); i--; j--; }
      else if (step === 't') { pairs.unshift({ t: i - 1, h: -1 }); i--; }
      else { pairs.unshift({ t: -1, h: j - 1 }); j--; }
    }
    return pairs;
  }
  /* Span times: each word gets time proportional to its length.
     The target lane uses a steady practice pace; the user lane
     uses the measured attempt duration when one was captured and
     the same estimate otherwise (flagged via durationEstimated). */
  function spanTimes(words, totalMs) {
    var weights = words.map(function (w) { return 2 + w.length; });
    var sum = weights.reduce(function (a, b) { return a + b; }, 0) || 1;
    var at = 0;
    return words.map(function (w, i) {
      var dur = Math.round(totalMs * weights[i] / sum);
      var span = { startMs: at, endMs: at + dur };
      at += dur;
      return span;
    });
  }
  var TARGET_MS_PER_WORD = 520;
  function buildTimeline(attempt) {
    var target = tokens(attempt && attempt.target);
    var heard = tokens(attempt && attempt.heard);
    var pairs = align(target, heard);
    var targetMs = Math.max(600, target.length * TARGET_MS_PER_WORD);
    var measured = attempt && attempt.durationMs > 0;
    var userMs = measured ? attempt.durationMs
      : Math.max(600, heard.length * TARGET_MS_PER_WORD);
    var tTimes = spanTimes(target, targetMs);
    var hTimes = spanTimes(heard, userMs);
    var targetSpans = [], userSpans = [], extra = 0;
    var scoreSum = 0, chunkSum = 0, linked = 0;
    pairs.forEach(function (p) {
      if (p.t >= 0 && p.h >= 0) {
        var linkId = 'w' + p.t;
        var ws = wordScore(target[p.t], heard[p.h]);
        var cs = chunkScore(target[p.t], heard[p.h]);
        var status = ws >= 0.99 ? 'match' : (ws >= 0.6 ? 'close' : 'different');
        targetSpans.push({ linkId: linkId, lane: 'target', text: target[p.t],
          startMs: tTimes[p.t].startMs, endMs: tTimes[p.t].endMs,
          score: ws, phonemeScore: cs, status: status });
        userSpans.push({ linkId: linkId, lane: 'user', text: heard[p.h],
          startMs: hTimes[p.h].startMs, endMs: hTimes[p.h].endMs,
          score: ws, phonemeScore: cs, status: status });
        scoreSum += ws; chunkSum += cs; linked++;
      } else if (p.t >= 0) {
        targetSpans.push({ linkId: 'w' + p.t, lane: 'target', text: target[p.t],
          startMs: tTimes[p.t].startMs, endMs: tTimes[p.t].endMs,
          score: 0, phonemeScore: 0, status: 'missing' });
      } else {
        userSpans.push({ linkId: 'x' + (extra++), lane: 'user', text: heard[p.h],
          startMs: hTimes[p.h].startMs, endMs: hTimes[p.h].endMs,
          score: 0, phonemeScore: 0, status: 'extra' });
      }
    });
    var denom = Math.max(target.length, 1);
    return {
      targetSpans: targetSpans, userSpans: userSpans,
      durationMs: Math.max(targetMs, userMs),
      durationEstimated: !measured,
      scalars: {
        score: Math.round(100 * scoreSum / denom),
        phonemeScore: Math.round(100 * chunkSum / denom),
        coverage: Math.round(100 * linked / denom),
        paceWpm: userMs > 0 ? Math.round(heard.length * 60000 / userMs) : 0
      }
    };
  }
  /* Feedback layer: annotations computed FROM the base timeline,
     never written into it. Hiding the layer restores the exact
     base view; the base spans are not mutated here. */
  function feedbackLayer(timeline) {
    var notes = [];
    timeline.targetSpans.forEach(function (s) {
      if (s.status === 'missing') {
        notes.push({ linkId: s.linkId, severity: 'missing',
          note: '“' + s.text + '” was not heard — say it on the next try.' });
      } else if (s.status === 'different') {
        var heard = timeline.userSpans.filter(function (u) {
          return u.linkId === s.linkId; })[0];
        notes.push({ linkId: s.linkId, severity: 'different',
          note: 'Target “' + s.text + '”, heard “' + (heard ? heard.text : '') +
            '” — tap the span to hear the practice cue.' });
      } else if (s.status === 'close') {
        notes.push({ linkId: s.linkId, severity: 'close',
          note: '“' + s.text + '” was close — compare the transcript with the target.' });
      }
    });
    timeline.userSpans.forEach(function (s) {
      if (s.status === 'extra') {
        notes.push({ linkId: s.linkId, severity: 'extra',
          note: 'Extra word “' + s.text + '” — the target does not need it.' });
      }
    });
    return notes;
  }
  /* Catalog: every attempt carries level / lesson / score
     properties; score is derived once from its timeline. */
  function catalogEntry(attempt) {
    var tl = buildTimeline(attempt);
    return { id: attempt.id, level: attempt.level || 'A1',
      lesson: attempt.lesson || 'My attempts',
      target: attempt.target, heard: attempt.heard,
      durationMs: attempt.durationMs || 0,
      properties: { level: attempt.level || 'A1',
        lesson: attempt.lesson || 'My attempts',
        score: tl.scalars.score, phonemeScore: tl.scalars.phonemeScore } };
  }
  function filterCatalog(entries, filter) {
    var f = filter || {};
    return entries.filter(function (e) {
      if (f.level && f.level !== 'all' && e.properties.level !== f.level) return false;
      if (f.lesson && f.lesson !== 'all' && e.properties.lesson !== f.lesson) return false;
      if (typeof f.minScore === 'number' && e.properties.score < f.minScore) return false;
      return true;
    });
  }

  var api = { SEED: SEED, tokens: tokens, fold: fold, wordScore: wordScore,
    soundChunks: soundChunks, chunkScore: chunkScore, align: align,
    buildTimeline: buildTimeline, feedbackLayer: feedbackLayer,
    catalogEntry: catalogEntry, filterCatalog: filterCatalog };
  root.ANF_SPEAKING_REPLAY = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;

  /* ---- DOM card (browser only) ---- */
  if (typeof document === 'undefined') return;
  var STORE_KEY = 'anf-replay-attempts-v1';
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function loadSaved() {
    try {
      var raw = root.localStorage && root.localStorage.getItem(STORE_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list.filter(function (a) {
        return a && a.target && a.heard; }).map(function (a) { return Object.assign({}, a, {durationMs: 0}); }) : [];
    } catch (e) { return []; }
  }
  function maySave() {
    try { return !!(root.AnFSpanishSafe && root.AnFSpanishSafe.shouldPersist() === true); } catch (e) { return false; }
  }
  function dialect() {
    try { var v = root.localStorage.getItem('anf-spanish-voice'); return v === 'es' ? 'es-ES' : v === 'ar' ? 'es-AR' : 'es-MX'; } catch (e) { return 'es-MX'; }
  }
  function saveSaved(list) {
    try { root.localStorage.setItem(STORE_KEY, JSON.stringify(list.slice(-30))); return true; }
    catch (e) { return false; }
  }
  function speakCue(text) {
    if (!root.speechSynthesis) return false;
    try {
      var lang = dialect();
      var voice = root.speechSynthesis.getVoices().find(function (v) {
        return v.localService === true && String(v.lang || '').toLowerCase() === lang.toLowerCase();
      });
      if (!voice) return false; // never use an unverified default or remote voice
      root.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.voice = voice; u.lang = lang; u.rate = 0.85;
      root.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  function mount() {
    var view = document.getElementById('view-pronun');
    if (!view || document.getElementById('speaking-replay-card')) return;
    var saved = loadSaved();
    var entries = SEED.concat(saved).map(catalogEntry);
    var selected = entries[0];
    var timeline = buildTimeline(selected);
    var showFeedback = true;
    var playTimer = null;

    var card = el('div', 'card'); card.id = 'speaking-replay-card';
    card.appendChild(el('h3', null, 'Speaking replay timeline'));
    card.appendChild(el('p', 'muted small',
      'One attempt, laid out in time: the target sentence on the top lane, ' +
      'what was heard on the lane below. Matching words share a link — tap ' +
      'either side and its partner lights up. Scores come from the ' +
      'transcript text only; they are practice signals, not a ' +
      'pronunciation measurement.'));

    /* Catalog filters over entry properties. */
    var filterRow = el('div', 'replay-filters');
    function makeSelect(label) {
      var wrap = el('label', 'replay-filter', label);
      var sel = document.createElement('select');
      sel.setAttribute('aria-label', label);
      wrap.appendChild(sel); filterRow.appendChild(wrap);
      return sel;
    }
    var levelSel = makeSelect('Level');
    var lessonSel = makeSelect('Lesson');
    var scoreSel = makeSelect('Score at least');
    [['0', 'Any score'], ['50', '50+'], ['70', '70+'], ['90', '90+']]
      .forEach(function (o) {
        var opt = el('option', null, o[1]); opt.value = o[0];
        scoreSel.appendChild(opt);
      });
    function fillOptions(sel, values) {
      var keep = sel.value;
      sel.innerHTML = '';
      ['all'].concat(values).forEach(function (v) {
        var opt = el('option', null, v === 'all' ? 'All' : v);
        opt.value = v; sel.appendChild(opt);
      });
      sel.value = values.indexOf(keep) >= 0 ? keep : 'all';
    }
    function uniqueSorted(values) {
      var seen = {}, out = [];
      values.forEach(function (v) { if (!seen[v]) { seen[v] = 1; out.push(v); } });
      return out.sort();
    }
    function refreshFilterOptions() {
      fillOptions(levelSel, uniqueSorted(entries.map(function (e) {
        return e.properties.level; })));
      fillOptions(lessonSel, uniqueSorted(entries.map(function (e) {
        return e.properties.lesson; })));
    }
    card.appendChild(filterRow);
    var catalogEl = el('div', 'replay-catalog');
    card.appendChild(catalogEl);

    var scalarsEl = el('p', 'gloss');
    card.appendChild(scalarsEl);
    var lanesEl = el('div', 'replay-lanes');
    card.appendChild(lanesEl);
    var scrub = document.createElement('input');
    scrub.type = 'range'; scrub.min = '0'; scrub.max = '1000'; scrub.value = '0';
    scrub.setAttribute('aria-label', 'Replay position');
    scrub.className = 'replay-scrub';
    card.appendChild(scrub);
    var detail = el('p', 'muted small');
    detail.setAttribute('role', 'status');
    card.appendChild(detail);
    var notesEl = el('ul', 'replay-notes');
    card.appendChild(notesEl);

    var row = el('div', 'drill-field');
    var replayBtn = el('button', 'btn primary', 'Replay timeline');
    replayBtn.type = 'button'; replayBtn.style.minHeight = '44px';
    var cueBtn = el('button', 'btn', 'Hear target (device voice)');
    cueBtn.type = 'button'; cueBtn.style.minHeight = '44px';
    var fbLabel = el('label', 'replay-filter replay-filter-row', 'Feedback layer');
    var fbToggle = document.createElement('input');
    fbToggle.type = 'checkbox'; fbToggle.checked = true;
    fbLabel.appendChild(fbToggle);
    row.appendChild(replayBtn); row.appendChild(cueBtn); row.appendChild(fbLabel);
    card.appendChild(row);
    card.appendChild(el('p', 'muted small',
      'Device voice is a practice cue only — it is not a native recording.'));

    /* New attempt: recognizer when present, honest typing otherwise. */
    card.appendChild(el('h4', null, 'Add your attempt'));
    var targetInput = document.createElement('input');
    targetInput.type = 'text'; targetInput.value = selected.target;
    targetInput.setAttribute('aria-label', 'Target sentence');
    targetInput.className = 'replay-input';
    var heardInput = document.createElement('input');
    heardInput.type = 'text';
    heardInput.placeholder = 'What you said (type it, or use the mic)';
    heardInput.setAttribute('aria-label', 'What you said');
    heardInput.className = 'replay-input';
    card.appendChild(targetInput); card.appendChild(heardInput);
    var addRow = el('div', 'drill-field');
    var micBtn = el('button', 'btn', 'Say it (mic)');
    micBtn.type = 'button'; micBtn.style.minHeight = '44px';
    var SR = root.SpeechRecognition || root.webkitSpeechRecognition;
    if (!SR) { micBtn.disabled = true; micBtn.textContent = 'Mic not available here — type it'; }
    card.appendChild(el('p', 'muted small', 'Typing stays on this device. Browser speech recognition may send audio to its provider. Private practice is not saved; it is not network anonymity.'));
    var saveBtn = el('button', 'btn primary', 'Save attempt');
    saveBtn.type = 'button'; saveBtn.style.minHeight = '44px';
    addRow.appendChild(micBtn); addRow.appendChild(saveBtn);
    card.appendChild(addRow);
    view.appendChild(card);

    function spanButton(span, totalMs) {
      var b = el('button', 'replay-span status-' + span.status, span.text);
      b.type = 'button';
      b.dataset.linkId = span.linkId;
      b.style.left = (100 * span.startMs / totalMs) + '%';
      b.style.width = Math.max(4, 100 * (span.endMs - span.startMs) / totalMs) + '%';
      b.title = span.text + ' · word ' + Math.round(span.score * 100) +
        ' · sounds ' + Math.round(span.phonemeScore * 100);
      b.addEventListener('click', function () { selectSpan(span.linkId, true); });
      return b;
    }
    function lane(label, spans, totalMs) {
      var wrap = el('div', 'replay-lane-wrap');
      wrap.appendChild(el('p', 'replay-lane-label', label));
      var track = el('div', 'replay-lane');
      spans.forEach(function (s) { track.appendChild(spanButton(s, totalMs)); });
      wrap.appendChild(track);
      return wrap;
    }
    function selectSpan(linkId, speak) {
      var found = null;
      Array.prototype.forEach.call(card.querySelectorAll('.replay-span'),
        function (n) {
          var on = n.dataset.linkId === linkId;
          n.classList.toggle('linked', on);
          if (on && !found) found = n;
        });
      var t = timeline.targetSpans.filter(function (s) {
        return s.linkId === linkId; })[0];
      var u = timeline.userSpans.filter(function (s) {
        return s.linkId === linkId; })[0];
      var base = t || u;
      if (!base) return;
      detail.textContent = 'Link ' + linkId + ': target “' +
        (t ? t.text : '—') + '” · heard “' + (u ? u.text : 'not heard') +
        '” · word score ' + Math.round(base.score * 100) +
        ' · sound-chunk score ' + Math.round(base.phonemeScore * 100) +
        ' · ' + base.status;
      if (speak && t && !speakCue(t.text)) detail.textContent += ' · No matching local device voice — read the target aloud instead.';
    }
    function renderTimeline() {
      timeline = buildTimeline(selected);
      var sc = timeline.scalars;
      scalarsEl.textContent = 'Score ' + sc.score + ' · sounds ' +
        sc.phonemeScore + ' · coverage ' + sc.coverage + '% · pace ' +
        sc.paceWpm + ' wpm' +
        (timeline.durationEstimated ? ' (timing estimated)' : '');
      lanesEl.innerHTML = '';
      lanesEl.appendChild(lane('Target', timeline.targetSpans, timeline.durationMs));
      lanesEl.appendChild(lane('You said', timeline.userSpans, timeline.durationMs));
      lanesEl.classList.toggle('feedback-on', showFeedback);
      notesEl.innerHTML = '';
      notesEl.hidden = !showFeedback;
      if (showFeedback) {
        var notes = feedbackLayer(timeline);
        if (!notes.length) {
          notesEl.appendChild(el('li', null, 'Every word landed. Say it once more, a little faster.'));
        }
        notes.forEach(function (n) {
          var li = el('li', 'severity-' + n.severity, n.note);
          li.dataset.linkId = n.linkId;
          notesEl.appendChild(li);
        });
      }
      scrub.value = '0';
      detail.textContent = 'Tap a word on either lane to see its partner.';
    }
    function renderCatalog() {
      var visible = filterCatalog(entries, {
        level: levelSel.value, lesson: lessonSel.value,
        minScore: Number(scoreSel.value) });
      catalogEl.innerHTML = '';
      if (!visible.length) {
        catalogEl.appendChild(el('p', 'muted small',
          'No attempts match those properties. Loosen a filter.'));
      }
      visible.forEach(function (e) {
        var b = el('button', 'replay-entry' +
          (selected && e.id === selected.id ? ' active' : ''));
        b.type = 'button';
        b.appendChild(el('span', 'replay-entry-target', e.target));
        b.appendChild(el('span', 'replay-chip', e.properties.level));
        b.appendChild(el('span', 'replay-chip', e.properties.lesson));
        b.appendChild(el('span', 'replay-chip', 'score ' + e.properties.score));
        b.addEventListener('click', function () {
          selected = e; targetInput.value = e.target;
          renderCatalog(); renderTimeline();
        });
        catalogEl.appendChild(b);
      });
    }
    [levelSel, lessonSel, scoreSel].forEach(function (sel) {
      sel.addEventListener('change', renderCatalog);
    });
    fbToggle.addEventListener('change', function () {
      showFeedback = fbToggle.checked; renderTimeline();
    });
    cueBtn.addEventListener('click', function () {
      if (!speakCue(selected.target)) {
        detail.textContent = 'No matching local device voice — read the target aloud yourself.';
      }
    });
    function setPlayhead(frac) {
      scrub.value = String(Math.round(frac * 1000));
      var atMs = frac * timeline.durationMs;
      var active = null;
      timeline.targetSpans.concat(timeline.userSpans).forEach(function (s) {
        if (atMs >= s.startMs && atMs < s.endMs && s.status !== 'extra') {
          active = s.linkId;
        }
      });
      Array.prototype.forEach.call(card.querySelectorAll('.replay-span'),
        function (n) {
          n.classList.toggle('playing', n.dataset.linkId === active);
        });
    }
    scrub.addEventListener('input', function () {
      setPlayhead(Number(scrub.value) / 1000);
    });
    replayBtn.addEventListener('click', function () {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      if (!speakCue(selected.target)) detail.textContent = 'Visual replay only — no matching local device voice.';
      var started = Date.now();
      playTimer = setInterval(function () {
        var frac = (Date.now() - started) / timeline.durationMs;
        if (frac >= 1) {
          setPlayhead(1); clearInterval(playTimer); playTimer = null;
        } else setPlayhead(frac);
      }, 50);
    });
    function generation() {
      try {
        var value = root.AnFSpanishSafe.privateSessionGeneration();
        return Number.isSafeInteger(value) ? value : null;
      } catch (e) { return null; }
    }
    var micDuration = 0, recognitionEpoch = 0, attemptStarted = false, attemptPrivate = false, attemptGeneration = null;
    function latchPrivacy() {
      if (!maySave() || attemptGeneration === null || generation() !== attemptGeneration) attemptPrivate = true;
    }
    // Only learner input or a mic request begins an attempt. Private
    // visits before a fresh attempt must not make that attempt private.
    function beginAttempt() {
      if (!attemptStarted) {
        attemptStarted = true;
        attemptGeneration = generation();
      }
      latchPrivacy();
    }
    targetInput.addEventListener('input', beginAttempt);
    heardInput.addEventListener('input', beginAttempt);
    micBtn.addEventListener('click', function () {
      if (!SR) return;
      var epoch = ++recognitionEpoch, rec = new SR();
      rec.lang = dialect(); rec.interimResults = false;
      beginAttempt(); micDuration = 0;
      rec.onresult = function (ev) {
        if (epoch !== recognitionEpoch) return;
        heardInput.value = ev.results[0][0].transcript;
        latchPrivacy(); // word timing stays explicitly estimated; recognizer latency is not speech duration
      };
      rec.onerror = function () {
        if (epoch !== recognitionEpoch) return;
        detail.textContent = 'The mic did not catch that — type what you said instead.';
      };
      try { rec.start(); } catch (e) { /* already running */ }
    });
    heardInput.addEventListener('input', function () { micDuration = 0; });
    saveBtn.addEventListener('click', function () {
      var target = targetInput.value.trim(), heard = heardInput.value.trim();
      if (!target || !heard) {
        detail.textContent = 'Write the target and what you said first.';
        return;
      }
      var attempt = { id: 'mine-' + Date.now(),
        level: levelSel.value !== 'all' ? levelSel.value : selected.level,
        lesson: 'My attempts', target: target, heard: heard,
        durationMs: micDuration || 0 };
      latchPrivacy();
      var persisted = attemptStarted && !attemptPrivate && maySave() && saveSaved(saved.concat([attempt]));
      if (persisted) saved.push(attempt);
      entries = SEED.concat(saved).map(catalogEntry);
      selected = catalogEntry(attempt);
      if (!persisted) entries.push(selected);
      recognitionEpoch++; micDuration = 0; heardInput.value = '';
      if (!persisted) targetInput.value = SEED[0].target;
      refreshFilterOptions(); renderCatalog(); renderTimeline();
      detail.textContent = persisted ? 'Attempt saved on this device.' : 'Attempt preview only — not saved.';
      attemptStarted = false; attemptPrivate = false; attemptGeneration = null;
    });

    refreshFilterOptions();
    renderCatalog();
    renderTimeline();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);

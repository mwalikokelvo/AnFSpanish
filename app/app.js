/* AnF Spanish — Spanish–English dictionary app. Original code.
   Dictionary data: FreeDict spa-eng (GPL-2+) + curated core list.
   No ads, no tracking, no account. */
(function () {
  'use strict';

  /* Dictionary data, split into shards (data/dict-*.json): the combined
     dictionary.json is ~27 MB, too large to push through the GitHub API in
     one request, so the app fetches the shards in parallel and merges them.
     The single-file build replaces loadDictionaryShards() with the embedded
     dictionary — see build-single-file.py. */
  var DATA_SHARDS = [
    'data/dict-meta.json',
    'data/dict-entries-1.json', 'data/dict-entries-2.json', 'data/dict-entries-3.json',
    'data/dict-reverse-1.json', 'data/dict-reverse-2.json',
    'data/dict-examples.json',
    'data/dict-inflected-1.json', 'data/dict-inflected-2.json'
  ];
  var state = { entries: [], entryNorms: [], byEs: {}, reverse: {}, wordlists: {}, examples: {}, inflected: {}, loaded: false };

  /* ---------- helpers ---------- */
  /* norm() strips accents for search tolerance, but it must NOT strip ñ:
     ñ is a different letter from n in Spanish — una (a/one) is not uña
     (fingernail), and año (year) is not ano. The ñ is protected with a
     placeholder before NFD decomposition and restored after. */
  function norm(s) {
    /* NFC first: a combining ñ (n + U+0303, as some keyboards send) must
       become the single letter ñ before protection below, or the tilde
       would be stripped as a diacritic and año would grade as ano. */
    return (s || '').normalize('NFC').toLowerCase()
      .replace(/ñ/g, '\uE000')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\uE000/g, 'ñ').replace(/\s+/g, ' ').trim();
  }
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  /* ---------- design gate helpers (tools/design-probe.js) ---------- */
  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  /* One door for every programmatic scroll: smooth normally, an instant
     jump under reduced motion. Auto-scroll during reading playback is
     exactly the vestibular case, so no call site may bypass this. */
  function scrollToEl(node, block) {
    if (!node) return;
    node.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: block || 'start' });
  }
  /* A clickable card/row that is not a <button> still owes the keyboard
     the same door: focusable, Enter/Space, and a button role unless it
     contains real buttons of its own (nested interactive roles confuse
     screen readers, so those keep tabindex + keys only). Keys act only
     when the card itself is focused, never when a child button is. */
  function onActivate(node, fn, role) {
    node.addEventListener('click', fn);
    node.tabIndex = 0;
    if (role !== false) node.setAttribute('role', 'button');
    node.addEventListener('keydown', function (ev) {
      if (ev.target !== node) return;
      if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar') {
        ev.preventDefault();
        fn(ev);
      }
    });
    return node;
  }

  function daySeed(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  /* fetch with a deadline, same AbortController pattern as explain-cloud:
     a hung connection must fail into the caller's existing error path
     instead of spinning forever. Success is unchanged — callers keep
     their own ok/json handling; the timer firing after a completed
     fetch is a no-op. */
  function fetchWithTimeout(url, ms) {
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    if (!ctrl) return fetch(url);
    var timer = setTimeout(function () { ctrl.abort(); }, ms);
    if (timer && timer.unref) timer.unref();
    return fetch(url, { signal: ctrl.signal });
  }
  /* ---------- v5/v6: real audio + voice switch (Mexico / Spain / Argentina) ---------- */
  /* Manifests come from data/audio-manifest*.js (multi-file app only).
     The single-file build drops those scripts, so every manifest is null
     there and every listen button falls back to speech synthesis, with the
     switch only choosing the synthesis language hint (es-MX / es-ES /
     es-AR). Argentina has no recorded clips bundled, so it is honestly
     device-voice only: no manifest is consulted for it, rather than
     playing Mexico or Spain clips under an Argentina label.
     Default voice is Mexico: the app's street content uses Mexico as its
     home base. Choice persists in localStorage as 'anf-spanish-voice'. */
  var AUDIO_ES = (typeof ANF_AUDIO_MANIFEST !== 'undefined') ? ANF_AUDIO_MANIFEST : null;
  var AUDIO_MX = (typeof ANF_AUDIO_MANIFEST_MX !== 'undefined') ? ANF_AUDIO_MANIFEST_MX : null;
  var AUDIO_MX_EXT = (typeof ANF_AUDIO_MANIFEST_MX_EXT !== 'undefined') ? ANF_AUDIO_MANIFEST_MX_EXT : null;
  function currentVoice() {
    try { var v = localStorage.getItem('anf-spanish-voice'); if (v === 'es' || v === 'mx' || v === 'ar') return v; } catch (e) {}
    return 'mx';
  }
  function voiceLang() { var v = currentVoice(); return v === 'es' ? 'es-ES' : v === 'ar' ? 'es-AR' : 'es-MX'; }
  function voiceName() { var v = currentVoice(); return v === 'es' ? 'Spain' : v === 'ar' ? 'Argentina' : 'Mexico'; }
  function audioBase() { return currentVoice() === 'mx' ? 'audio/mx/' : 'audio/'; }
  /* Manifests in lookup order for the selected voice. Mexico: core first
     (stories + 248 words), then the ext manifest (top 2,000 words). */
  function audioManifests() {
    var v = currentVoice();
    if (v === 'ar') return []; /* device voice only, see above */
    if (v === 'mx') return [AUDIO_MX, AUDIO_MX_EXT].filter(Boolean);
    return [AUDIO_ES].filter(Boolean);
  }
  function setVoice(v) {
    if (v !== 'es' && v !== 'mx' && v !== 'ar') return;
    try { localStorage.setItem('anf-spanish-voice', v); } catch (e) {}
    /* Full stop: a voice switch must also end any listen-all sequence,
       or its watchdog would advance into the new voice unasked. */
    stopListenAll();
    syncVoiceSwitch();
  }
  function syncVoiceSwitch() {
    var v = currentVoice();
    ['mx', 'es', 'ar'].forEach(function (k) {
      var b = $('voice-' + k);
      if (b) b.classList.toggle('active', k === v);
    });
    var label = $('voice-current');
    if (label) label.textContent = voiceName();
  }
  function initVoiceSwitch() {
    var mx = $('voice-mx'), es = $('voice-es'), ar = $('voice-ar');
    if (mx) mx.addEventListener('click', function () { setVoice('mx'); });
    if (es) es.addEventListener('click', function () { setVoice('es'); });
    if (ar) ar.addEventListener('click', function () { setVoice('ar'); });
    syncVoiceSwitch();
  }
  var currentAudio = null;
  var playingBtn = null;
  var playingToken = 0;
  /* Engine of the line most recently started. A sequence line ends by
     clearing playingBtn, the next speak() starts with no button to
     label, and only then does onLine re-attach the button — so the
     engine is remembered here and setPlaying applies it, instead of
     honest labels alternating with a bare Stop. */
  var playingEngine = null;
  /* One token per speak() call. A newer speak() or stopListenAll()
     supersedes every older utterance, so a stale onend/onerror/
     watchdog can neither cancel nor advance what is playing now.
     (playingToken cannot do this: onLine bumps it after speak().) */
  var speakToken = 0;
  var preserveHighlight = null;
  function resetStoryListenLabel() {
    var btn = $('story-listen');
    if (!btn) return;
    btn.textContent = 'Listen to the story';
    delete btn.dataset.label;
    btn.classList.remove('playing');
    btn.removeAttribute('aria-busy');
  }
  function setPlaying(btn, on) { window.__anfListening = !!on;
    if (playingBtn && playingBtn !== btn) setPlaying(playingBtn, false);
    if (!btn) { playingBtn = null; return; }
    if (on) {
      if (playingBtn === btn) return; /* sequence line: keep engine label */
      if (!btn.dataset.label) btn.dataset.label = btn.textContent;
      btn.textContent = (window.ANF_REALUSE ? ANF_REALUSE.playingLabel(playingEngine) : 'Stop');
      btn.classList.add('playing');
      btn.setAttribute('aria-busy', 'true'); playingBtn = btn; playingToken++;
    } else {
      if (btn.dataset.label) btn.textContent = btn.dataset.label;
      btn.classList.remove('playing'); btn.removeAttribute('aria-busy');
      if (playingBtn === btn) playingBtn = null;
    }
  }
  /* The playing button is the stop button. Capture phase, so a second
     tap stops audio/synthesis/sequence instead of restarting it, and
     the original handler never runs. Engine label is set by speak(). */
  function labelPlayingEngine(engine) {
    playingEngine = engine;
    if (playingBtn && window.ANF_REALUSE) playingBtn.textContent = ANF_REALUSE.playingLabel(engine);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('button') : null;
    if (!b || b.getAttribute('data-goto') === 'listen') return;
    if (playingBtn === b) {
      e.preventDefault(); e.stopPropagation(); stopListenAll(); return;
    }
    if (/^(Listen|▶|🔊)/.test((b.dataset.label || b.textContent || '').trim())) {
      /* One at a time, both ways: a different Listen first ends any
         listen-all sequence (token bumps make its cancelled line's
         onerror/watchdog a no-op), or that sequence would advance
         and interrupt the line this tap is about to start. */
      stopListenAll();
      if (b.id === 'story-listen') { var ks = $('key-sentences'); if (ks) ks.open = true; }
      setPlaying(b, true);
      setTimeout(function () { var speaking = ('speechSynthesis' in window) && speechSynthesis.speaking; if (playingBtn === b && !currentAudio && !speaking) setPlaying(b, false); }, 4000);
    }
  }, true);
  var speakSeqToken = 0;
  /* Stop a listen-all sequence for good: bumping the token makes its
     pending onend/onerror/watchdog a no-op, so cancelling the current
     line cannot advance it to the next one. Also resets the Playing
     button/highlight state. speak() calls stopAudio() per line, so the
     token bump must never live in stopAudio(); a standalone speak()
     bumps it itself (see inSeq there). */
  function stopListenAll() {
    stopLoop();
    speakSeqToken++;
    playingToken++;
    speakToken++;
    playingEngine = null;
    preserveHighlight = null;
    stopAudio();
    if (playingBtn) setPlaying(playingBtn, false);
  }
  function stopAudio() { window.__anfListening = false;
    /* One player at a time, drills included: end a pattern-drill queue
       for good before cancelling synthesis, or the cancelled line's
       onend/onerror would advance it and the hands-free run would
       resume over whatever stopped it. Their stop never calls back
       here, so this cannot recurse. Absent module = nothing to stop. */
    if (window.ANF_PATTERN_DRILLS && window.ANF_PATTERN_DRILLS.stopAudio) {
      window.ANF_PATTERN_DRILLS.stopAudio();
    }
    try { if (currentAudio) { currentAudio.pause(); currentAudio = null; } } catch (e) {}
    document.querySelectorAll('.sentence-block.playing').forEach(function (x) { if (x !== preserveHighlight) x.classList.remove('playing'); });
    preserveHighlight = null;
    try { speechSynthesis.cancel(); } catch (e) {}
  }
  /* ---------- Español voice pack (voice-pack-core.js) ----------
     Original samples only; no clone engine ships in this build, so
     narrationState() is always asked with engineAvailable=false here.
     The native on-tap-engine slice flips that one argument. Preview
     reuses the Listen machinery above (currentAudio, tokens, the
     playing button is the stop button) — no second player. */
  function packVoiceId() {
    try {
      var v = localStorage.getItem('anf-spanish-pack-voice');
      if (window.ANF_VOICE_PACK && ANF_VOICE_PACK.byId(v)) return v;
    } catch (e) {}
    return null;
  }
  function packState() {
    return window.ANF_VOICE_PACK
      ? ANF_VOICE_PACK.narrationState(packVoiceId(), false)
      : { mode: 'default', voice: null, warned: false, status: '' };
  }
  function playPackPreview(voice) {
    speakSeqToken++;
    var myToken = playingToken;
    var mySpeak = ++speakToken;
    stopAudio();
    var failed = false;
    var fail = function () {
      if (failed || mySpeak !== speakToken) return; failed = true;
      currentAudio = null; window.__anfListening = false;
      if (playingBtn && playingToken === myToken) setPlaying(playingBtn, false);
      var st = $('pack-voice-status');
      if (st) st.textContent = 'The original ' + voice.name + ' sample could ' +
        'not be loaded in this build or connection — no substitute was played.';
    };
    try {
      currentAudio = new Audio(voice.file); window.__anfListening = true;
      labelPlayingEngine('pack-sample');
      currentAudio.addEventListener('ended', function () {
        if (mySpeak !== speakToken) return;
        currentAudio = null; window.__anfListening = false;
        if (playingBtn && playingToken === myToken) setPlaying(playingBtn, false);
      });
      currentAudio.addEventListener('error', fail);
      var pr = currentAudio.play(); if (pr && pr.catch) pr.catch(fail);
    } catch (e) { fail(); }
  }
  function renderPackVoices() {
    var wrap = $('pack-voice-list'), st = $('pack-voice-status');
    if (!wrap || !window.ANF_VOICE_PACK) return;
    wrap.innerHTML = '';
    var picked = packVoiceId();
    function row(id, label, voice) {
      var r = el('div', 'listen-row');
      var lab = el('label', 'check');
      var radio = document.createElement('input');
      radio.type = 'radio'; radio.name = 'pack-voice'; radio.value = id || '';
      radio.checked = (picked || null) === id;
      radio.addEventListener('change', function () {
        try {
          if (id) localStorage.setItem('anf-spanish-pack-voice', id);
          else localStorage.removeItem('anf-spanish-pack-voice');
        } catch (e) {}
        stopListenAll();
        if (st) st.textContent = packState().status;
      });
      lab.appendChild(radio);
      lab.appendChild(document.createTextNode(' ' + label));
      r.appendChild(lab);
      if (voice) {
        var b = el('button', 'btn small', 'Listen: ' + voice.name + ' original sample');
        b.type = 'button';
        b.addEventListener('click', function () { playPackPreview(voice); });
        r.appendChild(b);
      }
      wrap.appendChild(r);
    }
    row(null, 'Recorded clips (default)', null);
    ANF_VOICE_PACK.VOICES.forEach(function (v) {
      row(v.id, v.label + ' · ' + v.seconds + 's', v);
    });
    if (st) st.textContent = packState().status;
  }
  /* Exact-text clip index, built once per voice instead of scanning
     thousands of manifest entries for every line. Words beat story
     sentences, as before; first manifest wins. */
  var audioIndexCache = {};
  function audioFileFor(text) {
    var manifests = audioManifests();
    if (!manifests.length) return null;
    var voice = currentVoice();
    if (!audioIndexCache[voice]) {
      var idx = {};
      manifests.slice().reverse().forEach(function (man) {
        Object.keys(man.stories || {}).forEach(function (id) {
          (man.stories[id] || []).forEach(function (c) { if (c.text) idx[c.text] = c.file; });
        });
      });
      manifests.slice().reverse().forEach(function (man) {
        Object.keys(man.words || {}).forEach(function (k) {
          var w = man.words[k];
          if (w.sentenceText && w.sentenceFile) idx[w.sentenceText] = w.sentenceFile;
          if (w.wordFile) idx[k] = w.wordFile;
        });
      });
      audioIndexCache[voice] = idx;
    }
    return audioIndexCache[voice][(text || '').trim()] || null;
  }
  function playStory(st) {
    var manifests = audioManifests();
    var list = null, m;
    for (m = 0; m < manifests.length; m++) {
      if (manifests[m].stories && manifests[m].stories[st.id]) { list = manifests[m].stories[st.id]; break; }
    }
    if (!list || packState().mode !== 'default') { speak(st.es, voiceLang()); return; }
    stopAudio();
    var i = 0, base = audioBase();
    (function next() {
      if (i >= list.length) { currentAudio = null; window.__anfListening = false; return; }
      var file = list[i].file;
      i++;
      try {
        currentAudio = new Audio(base + file); window.__anfListening = true;
        currentAudio.addEventListener('ended', next);
        currentAudio.play().catch(function () { speak(st.es, voiceLang()); });
      } catch (e) { speak(st.es, voiceLang()); }
    })();
  }

  /* Merged speak: real recorded audio first for Spanish, speech synthesis
     otherwise. rate is honoured for both (clip playbackRate / synth rate).
     onEnd fires when the audio finishes (or at once if speech is
     unavailable), so speakSeq can chain lines. */
  function speak(text, lang, rate, onEnd, localOnly, inSeq, pitch) {
    /* Central one-at-a-time rule: any standalone line (Slow, a word, a
       sentence — buttons the Listen capture handler never sees) ends a
       running sequence, or its watchdog would advance and interrupt
       this line. Sequence lines pass inSeq. NOT stopListenAll(): that
       would clear the button this tap just set playing. */
    if (!inSeq) { speakSeqToken++; stopLoop(); }
    var myToken = playingToken;
    var mySpeak = ++speakToken; /* before stopAudio: its cancel may fire the old onerror */
    stopAudio();
    /* Any Spanish request uses the selected voice: its clips first, then
       synthesis with that voice's language hint (es-MX / es-ES). A
       non-Spanish lang passes through untouched. */
    var effLang = (!lang || lang.slice(0, 2) === 'es') ? voiceLang() : lang;
    /* Pack voice picked, no clone engine in this build: warned device
       Spanish, never the recorded clips wearing the pack name. */
    if (effLang.slice(0, 2) === 'es' && packState().mode === 'warned-device') {
      return speakSynth(text, effLang, rate, onEnd, localOnly, mySpeak, true, pitch);
    }
    if (!localOnly && effLang.slice(0, 2) === 'es' && audioManifests().length) {
      var f = audioFileFor(text);
      if (f) {
        try {
          currentAudio = new Audio(audioBase() + f); window.__anfListening = true;
          labelPlayingEngine('recorded');
          if (window.ANF_LOOP) ANF_LOOP.applyToAudio(currentAudio, rate || 1);
          else if (rate) currentAudio.playbackRate = rate;
          var fellBack = false;
          var fallback = function () { if (fellBack || mySpeak !== speakToken) return; fellBack = true; speakSynth(text, effLang, rate, onEnd, localOnly, mySpeak, false, pitch); };
          currentAudio.addEventListener('ended', function () { if (mySpeak !== speakToken) return; if (playingBtn && playingToken === myToken) setPlaying(playingBtn, false); if (onEnd) onEnd(); });
          currentAudio.addEventListener('error', fallback);
          currentAudio.play().catch(fallback);
          return;
        } catch (e) { /* fall through to synthesis */ }
      }
    }
    return speakSynth(text, effLang, rate, onEnd, localOnly, mySpeak, false, pitch);
  }
  /* localOnly: imported-book text must never leave the device, so only
     a localService voice may speak it; remote (network) voices and an
     unknown default voice are refused honestly. Returns false then. */
  if ('speechSynthesis' in window) {
    try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = function () {}; } catch (e) {}
  }
  function speakSynth(text, lang, rate, onEnd, localOnly, mySpeak, packWarned, pitch) {
    var myToken = playingToken;
    if (mySpeak === undefined) mySpeak = ++speakToken;
    if (!('speechSynthesis' in window)) {
      if (playingBtn) { var nb = playingBtn; setPlaying(nb, false); nb.textContent = 'Voice unavailable'; }
      if (onEnd && !localOnly) onEnd(); return false;
    }
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = rate || 1;
      /* Pitch is its own knob, independent of rate (listening-loop). */
      if (window.ANF_LOOP) u.pitch = ANF_LOOP.synthPitch(pitch || 0);
      /* Exact locale, natural first, novelty refused (realuse-core). */
      var picked = window.ANF_REALUSE
        ? ANF_REALUSE.pickVoice(speechSynthesis.getVoices(), lang, localOnly) : null;
      if (localOnly && !picked) return false; /* no onEnd: caller handles refusal, nothing was read */
      if (picked) u.voice = picked;
      var finished = false;
      var finish = function () {
        if (finished || mySpeak !== speakToken) return; finished = true; clearTimeout(dog);
        if (playingBtn && playingToken === myToken) setPlaying(playingBtn, false);
        if (onEnd) onEnd();
      };
      /* Browsers drop onend on some utterances; the button must recover. */
      var dog = setTimeout(function () {
        if (mySpeak !== speakToken) return; /* superseded: never cancel a later line */
        try { speechSynthesis.cancel(); } catch (e) {}
        finish();
      }, window.ANF_REALUSE ? ANF_REALUSE.utteranceWatchdogMs(text, rate) : 30000);
      u.onend = finish;
      u.onerror = finish;
      /* Through labelPlayingEngine so a sequence line started with no
         button attached still gets its honest label (imported books:
         on-device voice) when onLine re-attaches it. */
      labelPlayingEngine(packWarned ? (localOnly ? 'warned-local' : 'warned-device')
        : (localOnly ? 'local' : 'device'));
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
      return true;
    } catch (e) { if (onEnd && !localOnly) onEnd(); return false; }
  }
  /* Speak a list of lines in order, calling onLine(i) as each starts and
     onDone() at the end. A watchdog advances the line even if the browser
     never fires onend (headless / no voices), so players never hang. */
  function speakSeq(lines, lang, rate, onLine, onDone, localOnly) {
    if (!lines.length) { if (onDone) onDone(); return; }
    var mySeq = ++speakSeqToken;
    var i = 0, done = false;
    try { speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    function next() {
      if (done || mySeq !== speakSeqToken) return;
      if (i >= lines.length) { done = true; if (onDone) onDone(); return; }
      var line = lines[i];
      var advanced = false;
      function advance() { if (advanced || mySeq !== speakSeqToken) return; advanced = true; clearTimeout(watchdog); i++; next(); }
      var watchdog = setTimeout(advance, Math.max(5000, line.split(/\s+/).length * 700 / (rate || 1)));
      var myIndex = i;
      var started = speak(line, lang, rate, advance, localOnly, true);
      if (started === false && localOnly) {
        /* Refused (no on-device voice): nothing was read, so onLine
           must not fire and no progress may be marked. */
        done = true; clearTimeout(watchdog); if (onDone) onDone(false); return;
      }
      /* Synchronous advance (no speechSynthesis) already moved on:
         firing onLine now would mark a wrong, later index as read. */
      if (!advanced && !done && onLine) onLine(myIndex);
    }
    next();
  }

  /* ---------- listening loop: sentence loop-N (listening-loop.js) ----------
     Tap Loop on any key sentence: it plays N passes, slowing each
     pass, words lighting in time, with a visible pass count and a
     one-tap Stop. Speed and pitch are separate knobs; pitch offsets
     the device voice, recorded clips keep their natural pitch at any
     speed (preservesPitch). Skip-silence shortens the pause between
     passes. Search covers only the app's own original stories —
     never imported books, never scraped text. */
  var loopToken = 0, loopTimers = [], loopBlock = null, loopWordSpans = null;
  function loopSettings() {
    var d = { n: 5, speed: 1, pitch: 0, skip: false };
    try {
      var saved = JSON.parse(localStorage.getItem('anf-spanish-loop') || 'null');
      if (saved) { d.n = saved.n; d.speed = saved.speed; d.pitch = saved.pitch; d.skip = !!saved.skip; }
    } catch (e) { /* defaults stand */ }
    if (window.ANF_LOOP) {
      d.n = ANF_LOOP.loopPlan(d.n, d.speed).length;
      d.speed = ANF_LOOP.clampSpeed(d.speed);
      d.pitch = ANF_LOOP.clampPitch(d.pitch);
    }
    return d;
  }
  function loopStatus(text, showStop) {
    var st = $('loop-status'); if (st) st.textContent = text;
    var stop = $('loop-stop'); if (stop) stop.hidden = !showStop;
  }
  function clearLoopWords() {
    loopTimers.forEach(clearTimeout); loopTimers = [];
    if (loopWordSpans) loopWordSpans.forEach(function (w) { w.classList.remove('loop-word-on'); });
    loopWordSpans = null;
  }
  function stopLoop() {
    loopToken = (loopToken || 0) + 1;
    clearLoopWords();
    if (loopBlock) loopBlock.classList.remove('playing');
    loopBlock = null;
    loopStatus('');
  }
  function lightWords(block, text, rate) {
    clearLoopWords();
    var wEl = block ? block.querySelector('.w') : null;
    if (!wEl || !window.ANF_LOOP) return;
    if (!wEl.dataset.loopSplit) {
      wEl.dataset.loopSplit = '1';
      var words = wEl.textContent.split(/(\s+)/);
      wEl.textContent = '';
      words.forEach(function (tok) {
        if (/^\s+$/.test(tok) || !tok) { wEl.appendChild(document.createTextNode(tok)); return; }
        var sp = el('span', 'loop-word', tok);
        wEl.appendChild(sp);
      });
    }
    loopWordSpans = Array.prototype.slice.call(wEl.querySelectorAll('.loop-word'));
    var timings = ANF_LOOP.wordTimings(text, rate);
    timings.forEach(function (t, i) {
      loopTimers.push(setTimeout(function () {
        if (loopWordSpans) loopWordSpans.forEach(function (w, j) {
          w.classList.toggle('loop-word-on', j === i);
        });
      }, t.startMs));
    });
  }
  function startLoop(block, text, lang) {
    if (!window.ANF_LOOP || !text) return;
    stopListenAll(); /* ends any sequence/loop; token set after */
    var my = ++loopToken;
    var set = loopSettings();
    var rates = ANF_LOOP.loopPlan(set.n, set.speed);
    var localOnly = !!(typeof currentStory !== 'undefined' && currentStory && currentStory.imported);
    loopBlock = block;
    document.querySelectorAll('.sentence-block.playing').forEach(function (x) { x.classList.remove('playing'); });
    if (block) { block.classList.add('playing'); preserveHighlight = block; }
    var pass = 0;
    (function nextPass() {
      if (my !== loopToken) return;
      if (pass >= rates.length) { stopLoop(); loopStatus('Loop done — ' + rates.length + ' passes.'); setTimeout(function () { if (my + 1 === loopToken) loopStatus(''); }, 4000); return; }
      loopStatus('Pass ' + (pass + 1) + ' of ' + rates.length + ' · ' + rates[pass].toFixed(2) + '×', true);
      lightWords(block, text, rates[pass]);
      var advanced = false;
      var advance = function () {
        if (advanced || my !== loopToken) return;
        advanced = true; clearLoopWords(); pass++;
        loopTimers.push(setTimeout(nextPass, ANF_LOOP.gapMs(set.skip)));
      };
      var started = speak(text, lang || 'es-ES', rates[pass], advance, localOnly, true, set.pitch);
      if (started === false && localOnly) {
        stopLoop();
        loopStatus('No on-device voice for your imported book.');
        return;
      }
      /* Watchdog: a dropped onend must never trap the loop. */
      loopTimers.push(setTimeout(advance,
        Math.max(6000, text.split(/\s+/).length * 800 / rates[pass])));
    })();
  }
  /* One Loop button per key sentence, whichever reader rendered it
     (story, graded, series, imported own book). */
  function enhanceLoopBlocks() {
    document.querySelectorAll('#story-sentences .sentence-block').forEach(function (block) {
      if (block.dataset.loopWired) return;
      var row = block.querySelector('.listen-row');
      var wEl = block.querySelector('.w');
      if (!row || !wEl) return;
      block.dataset.loopWired = '1';
      var b = el('button', 'btn small loop-btn', 'Loop');
      b.type = 'button';
      b.title = 'Repeat this sentence, slowing each pass';
      b.addEventListener('click', function () { startLoop(block, wEl.textContent.trim(), block.classList.contains('imported-en-line') ? 'en-US' : 'es-ES'); });
      row.appendChild(b);
    });
  }
  var loopMaterialsCache = null;
  function loopMaterials() {
    if (loopMaterialsCache) return loopMaterialsCache;
    var items = [];
    if (typeof V3 !== 'undefined' && V3.STORIES) {
      V3.STORIES.forEach(function (st) {
        (st.sentences || []).forEach(function (s, i) {
          items.push({ es: s.es, en: s.en, title: st.title, storyId: st.id, idx: i });
        });
      });
    }
    if (typeof GRADED !== 'undefined' && GRADED) {
      GRADED.forEach(function (st) {
        ['A1', 'A2', 'B1'].forEach(function (lv) {
          ((st.levels || {})[lv] || []).forEach(function (s, i) {
            items.push({ es: s.es, en: s.en, title: st.title + ' · ' + lv,
              graded: st, level: lv, idx: i });
          });
        });
      });
    }
    loopMaterialsCache = items;
    return items;
  }
  function initLoopBar() {
    var bar = $('loop-bar');
    if (!bar || bar.dataset.wired) return;
    bar.dataset.wired = '1';
    var set = loopSettings();
    var nSel = $('loop-n'), spSel = $('loop-speed'), piSel = $('loop-pitch'), sk = $('loop-skip');
    if (nSel) nSel.value = String(set.n);
    if (spSel) spSel.value = String(set.speed);
    if (piSel) piSel.value = String(set.pitch);
    if (sk) sk.checked = set.skip;
    function save() {
      try {
        localStorage.setItem('anf-spanish-loop', JSON.stringify({
          n: Number(nSel && nSel.value), speed: Number(spSel && spSel.value),
          pitch: Number(piSel && piSel.value), skip: !!(sk && sk.checked)
        }));
      } catch (e) { /* settings just will not persist */ }
    }
    [nSel, spSel, piSel, sk].forEach(function (c) {
      if (c) c.addEventListener('change', save);
    });
    var stop = $('loop-stop');
    if (stop) stop.addEventListener('click', function () { stopListenAll(); loopStatus('Loop stopped.'); });
    var search = $('loop-search'), results = $('loop-results');
    if (search && results) {
      search.addEventListener('input', function () {
        results.innerHTML = '';
        var q = search.value.trim();
        if (!q || !window.ANF_LOOP) return;
        ANF_LOOP.searchMaterials(loopMaterials(), q, 8).forEach(function (item) {
          var b = el('button', 'btn small loop-result', item.es + ' — ' + item.title);
          b.type = 'button';
          b.addEventListener('click', function () {
            if (item.graded) openGraded(item.graded, item.level, item.idx + 1);
            else openStory(item.storyId);
            var ks = $('key-sentences'); if (ks) ks.open = true;
            enhanceLoopBlocks();
            var blocks = document.querySelectorAll('#story-sentences .sentence-block');
            var target = blocks[item.idx];
            if (target) {
              target.classList.add('playing');
              scrollToEl(target, 'nearest');
            }
          });
          results.appendChild(b);
        });
        if (!results.children.length) {
          results.appendChild(el('p', 'muted small', 'No line in the app stories matches — accents and small typos are forgiven, ñ is not.'));
        }
      });
    }
    var sents = $('story-sentences');
    if (sents && window.MutationObserver) {
      new MutationObserver(enhanceLoopBlocks).observe(sents, { childList: true });
    }
    enhanceLoopBlocks();
  }

  /* ---------- speaking check (Web Speech API, on-device only) ---------- */
  /* "Say it and see if it heard you." No server, no key, nothing uploaded
     and nothing recorded off-device — the browser's built-in recognition.
     Grading is loose: case- and accent-insensitive (norm() already strips
     accents but keeps ñ), three states — correct, close (one word off or
     ≥80% of the expected words heard), or not matching. One hard rule:
     ñ is a different letter from n, so a word that differs only by ñ ↔ n
     (año heard as ano) is always wrong, never "close", no matter how many
     other words match. The heard text is always shown back. Where the
     browser has no SpeechRecognition the button is replaced with a short
     note — never an error, never a dead button. Every call is
     feature-detected and guarded (onerror/onend, microphone-denied,
     start() throwing). */
  function speechRecogCtor() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }
  function gradeSpoken(heard, expected) {
    var clean = function (s) {
      return norm(s || '').replace(/[¿?¡!.,;:«»""''()]/g, ' ').replace(/\s+/g, ' ').trim();
    };
    var h = clean(heard).split(' ').filter(Boolean);
    var e = clean(expected).split(' ').filter(Boolean);
    if (!h.length || !e.length) return 'no';
    if (h.join(' ') === e.join(' ')) return 'correct';
    /* ñ is a different letter from n (año is a year, ano is not): if any
       word differs from its counterpart only by ñ ↔ n, the answer is
       wrong — never "close" — regardless of the word-match score. This
       runs before the loose scoring below, and norm() keeps ñ intact
       (placeholder through NFD), so the comparison sees the difference. */
    if (enyeMismatch(h, e)) return 'no';
    var common = 0;
    e.forEach(function (w) { if (h.indexOf(w) !== -1) common++; });
    if (common >= e.length - 1 || common / e.length >= 0.8) return 'close';
    return 'no';
  }
  /* True when some word in one list is the ñ ↔ n twin of a word in the
     other list — e.g. expected "año" heard as "ano", or expected "una"
     heard as "uña". Both directions count: the heard word may carry the
     ñ and the expected word the plain n. */
  function enyeMismatch(h, e) {
    var i, w, plain;
    for (i = 0; i < e.length; i++) {
      w = e[i];
      plain = w.replace(/ñ/g, 'n');
      if (plain !== w && h.indexOf(plain) !== -1) return true;
    }
    for (i = 0; i < h.length; i++) {
      w = h[i];
      plain = w.replace(/ñ/g, 'n');
      if (plain !== w && e.indexOf(plain) !== -1) return true;
    }
    return false;
  }
  /* Builds the check UI for one expected Spanish line (or an array of
     acceptable lines — role-play replies). opts:
       label — button text (default 'Check my speaking')
       quiet — when true, the check shows no verdict of its own; the
         caller reports the outcome through onResult instead
       onResult(heard, grade) — called with the best-heard alternative
     Returns a div. If recognition is unavailable the div holds only a
     muted note. */
  function makeSpeakingCheck(expected, opts) {
    opts = opts || {};
    var expectedList = Array.isArray(expected) ? expected : [expected];
    var box = el('div', 'speak-check');
    var SR = speechRecogCtor();
    if (!SR) {
      box.appendChild(el('p', 'muted small', 'Speaking check needs a browser with speech recognition (Chrome or Edge) — this browser does not offer it, so say the line aloud and check it yourself.'));
      return box;
    }
    var result = el('p', 'gloss speak-check-result', '');
    var btn = el('button', 'btn small', opts.label || 'Check my speaking');
    btn.type = 'button';
    btn.addEventListener('click', function () {
      var rec;
      try {
        rec = new SR();
        rec.lang = voiceLang();
        rec.interimResults = false;
        rec.maxAlternatives = 3;
      } catch (e) {
        result.textContent = 'Speech recognition could not start here — type your answer instead.';
        return;
      }
      btn.disabled = true;
      btn.textContent = 'Listening… speak now';
      result.textContent = '';
      var finished = false;
      function finish(heard, grade) {
        if (finished) return;
        finished = true;
        btn.disabled = false;
        btn.textContent = opts.label || 'Check my speaking';
        if (!opts.quiet) {
          if (grade === 'correct') {
            result.textContent = '✓ Correct — heard: “' + heard + '”';
            result.className = 'gloss speak-check-result correct';
          } else if (grade === 'close') {
            result.textContent = 'Close — heard: “' + heard + '”. One word off — try again.';
            result.className = 'gloss speak-check-result close';
          } else {
            result.textContent = 'Not quite — heard: “' + heard + '”. Try again.';
            result.className = 'gloss speak-check-result wrong';
          }
        }
        if (opts.onResult) opts.onResult(heard, grade);
      }
      rec.onresult = function (ev) {
        var best = '', bestGrade = 'no';
        try {
          var alts = ev.results[0];
          for (var a = 0; a < alts.length; a++) {
            for (var e2 = 0; e2 < expectedList.length; e2++) {
              var g = gradeSpoken(alts[a].transcript, expectedList[e2]);
              if (g === 'correct') { best = alts[a].transcript; bestGrade = 'correct'; break; }
              if (g === 'close' && bestGrade !== 'close') { best = alts[a].transcript; bestGrade = 'close'; }
              if (!best) { best = alts[a].transcript; bestGrade = g; }
            }
            if (bestGrade === 'correct') break;
          }
        } catch (e) { best = ''; bestGrade = 'no'; }
        finish(best, bestGrade);
      };
      rec.onerror = function (ev) {
        var err = ev && ev.error;
        if (err === 'not-allowed' || err === 'service-not-allowed') {
          result.textContent = 'Microphone access was denied — allow the microphone in your browser settings and try again.';
        } else if (err === 'no-speech') {
          result.textContent = 'Nothing heard — speak a little louder and try again.';
        } else {
          result.textContent = 'Speech recognition did not work here — type your answer instead.';
        }
        result.className = 'gloss speak-check-result';
        btn.disabled = false;
        btn.textContent = opts.label || 'Check my speaking';
        finished = true;
      };
      rec.onend = function () {
        if (!finished) {
          finished = true;
          btn.disabled = false;
          btn.textContent = opts.label || 'Check my speaking';
          if (!result.textContent) result.textContent = 'Nothing heard — try again.';
        }
      };
      try { rec.start(); } catch (e) {
        result.textContent = 'Speech recognition could not start here — type your answer instead.';
        btn.disabled = false;
        btn.textContent = opts.label || 'Check my speaking';
        finished = true;
      }
    });
    box.appendChild(btn);
    box.appendChild(result);
    return box;
  }
  function storeGet(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function storeSet(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* ignore */ }
    if (typeof WIDGET_KEYS !== 'undefined' && WIDGET_KEYS && WIDGET_KEYS[key]) scheduleWidgetSnapshot();
  }

  /* ----- home-screen widget snapshot (Android native only) -----
     The Android widget cannot read WebView localStorage, so the app writes
     it a small deliberate snapshot: counts, dates and due epochs only
     (app/widget-snapshot.js is the contract; docs/home-screen-widget.md).
     Web/PWA and desktop Tauri: no-op (there is no desktop widget, and
     desktop data_dir() is a shared root; Rust also no-ops off Android,
     which is the authoritative gate). Private session: nothing is written, so the
     widget keeps the older snapshot and its Updated footer stays true.
     Android refreshes widgets at most every ~30 minutes, so this is never
     presented as instant. */
  var WIDGET_KEYS = { 'anf-spanish-streaks': 1, 'anf-spanish-fsrs': 1,
    'anf-spanish-today': 1, 'anf-spanish-points': 1, 'anf-spanish-challenge': 1 };
  var widgetTimer = null;
  function publishWidgetSnapshot() {
    var core = window.__TAURI__ && window.__TAURI__.core;
    if (!core || !core.invoke || !window.AnFWidgetSnapshot) return;
    if (!/Android/i.test(navigator.userAgent || '')) return; // desktop: do not even invoke
    if (window.AnFSpanishSafe && !window.AnFSpanishSafe.shouldPersist()) return;
    var snap = window.AnFWidgetSnapshot.build({
      streaks: storeGet('anf-spanish-streaks', {}),
      fsrs: storeGet('anf-spanish-fsrs', {}),
      today: storeGet('anf-spanish-today', {}),
      points: storeGet('anf-spanish-points', {}),
      challenge: storeGet('anf-spanish-challenge', {})
    }, Date.now());
    /* Failure is logged, never faked as success; the widget's Updated
       footer keeps showing the last snapshot that really landed. */
    core.invoke('write_widget_snapshot', { snapshot: JSON.stringify(snap) })
      .catch(function (err) { console.warn('Widget snapshot not written:', err); });
  }
  function scheduleWidgetSnapshot() {
    if (!window.__TAURI__) return;
    if (widgetTimer) clearTimeout(widgetTimer);
    widgetTimer = setTimeout(function () { widgetTimer = null; publishWidgetSnapshot(); }, 800);
  }

  /* ---------- Fun (redesign v1): points, streak chip, daily challenge,
     celebrations, today progress ring ----------
     JS-created elements use only the shared-contract ids/classes
     (#points-chip, #streak-chip, #daily-challenge, .win-banner,
     .confetti-piece, #today-ring) and the token palette via CSS variables —
     no hardcoded palette colours here. Colours for confetti come from the
     token variables (--accent, --good, --amber) plus system blue. */

  /* ----- points: store anf-spanish-points {total, today, date} ----- */
  function pointsGet() {
    var p = storeGet('anf-spanish-points', { total: 0, today: 0, date: '' });
    if (!p || typeof p.total !== 'number') p = { total: 0, today: 0, date: '' };
    if (p.date !== todayKey()) p = { total: p.total || 0, today: 0, date: todayKey() };
    return p;
  }
  function renderPointsChip() {
    var c = $('points-chip');
    if (!c) { ensureChips(); return; }
    var total = pointsGet().total; c.textContent = '★ ' + total; c.hidden = !total;
    renderLevelChip();
  }
  /* Level chip — "Lv 3 · Conversador". Lives in the same topbar chip row
     as the points chip. It is in index.html now (so the topbar keeps its
     final width from first paint — creating it here after load wrapped the
     voice switch and shifted the whole page, CLS ~0.2); renderLevelChip
     still creates it if the HTML ever lacks it, and updates the text. */
  function renderLevelChip() {
    var c = $('level-chip');
    if (!c) {
      var pc = $('points-chip');
      if (!pc || !pc.parentNode) return;
      c = el('span', 'topchip');
      c.id = 'level-chip';
      c.setAttribute('aria-label', 'Level');
      pc.parentNode.insertBefore(c, pc);
    }
    var lv = levelFor(pointsGet().total);
    c.textContent = 'Lv ' + lv.level + ' · ' + lv.title;
  }
  function renderStreakChip(s) {
    var c = $('streak-chip');
    if (!c) return;
    s = s || streaksGet();
    c.textContent = '🔥 ' + s.attend + ' · 🎯 ' + s.retrieval; c.hidden = !(s.attend || s.retrieval);
  }
  /* Build the topbar chips dynamically if the HTML does not have them yet
     (the design worker adds them to index.html; either way this is safe). */
  function ensureChips() {
    var bar = document.querySelector('.topbar-inner') || document.querySelector('.topbar');
    if (!bar) return;
    if (!$('points-chip')) {
      var pc = el('span', 'chip');
      pc.id = 'points-chip';
      pc.setAttribute('aria-label', 'Points');
      bar.appendChild(pc);
    }
    if (!$('streak-chip')) {
      var sc = el('span', 'chip');
      sc.id = 'streak-chip';
      sc.setAttribute('aria-label', 'Streaks');
      bar.appendChild(sc);
    }
    var c = $('points-chip');
    if (c) { var t0 = pointsGet().total; c.textContent = '★ ' + t0; c.hidden = !t0; }
    renderStreakChip();
    renderLevelChip();
  }
  /* Every points award is now visible: the weekly tally moves, a "+N"
     float pops by the chip, and any level-up / new badge is announced
     once on the progress card. */
  function awardPoints(n) {
    var p = pointsGet();
    p.total += n;
    p.today += n;
    p.date = todayKey();
    storeSet('anf-spanish-points', p);
    var w = weekGet();
    w.points += n;
    w.days[todayKey()] = (w.days[todayKey()] || 0) + n;
    storeSet('anf-spanish-week', w);
    renderPointsChip();
    showPointsFloat(n);
    refreshProgress(true);
    return p;
  }
  /* "+10" that pops by the points chip and drifts up, then removes itself.
     Inline styles only — no stylesheet change. Skipped under
     prefers-reduced-motion. */
  function showPointsFloat(n) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var chip = $('points-chip');
    if (!chip) return;
    var f = el('span', 'points-float', '+' + n);
    f.setAttribute('aria-hidden', 'true');
    f.style.cssText = 'position:fixed;z-index:60;pointer-events:none;font-weight:700;font-size:13px;color:var(--good, #34C759);transition:transform 1.1s ease-out,opacity 1.1s ease-out;opacity:1;';
    var r = chip.getBoundingClientRect();
    f.style.left = Math.max(4, r.left + r.width / 2 - 12) + 'px';
    f.style.top = (r.bottom + 2) + 'px';
    document.body.appendChild(f);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { f.style.transform = 'translateY(-18px)'; f.style.opacity = '0'; });
    });
    setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 1200);
  }

  /* ----- celebrations: confetti + win banner ----- */
  var CONFETTI_COLORS = ['var(--accent, #C1272D)', 'var(--good, #34C759)', 'var(--amber, #FF9500)', '#0A84FF'];
  function celebrate(container) {
    if (!container) container = document.body;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.getComputedStyle(container).position === 'static') container.style.position = 'relative';
    var pieces = [];
    for (var i = 0; i < 36; i++) {
      var piece = el('div', 'confetti-piece');
      piece.style.left = (Math.random() * 100) + '%';
      piece.style.backgroundColor = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      piece.style.animationDelay = (Math.random() * 0.25) + 's';
      piece.style.transform = 'rotate(' + Math.floor(Math.random() * 360) + 'deg)';
      container.appendChild(piece);
      pieces.push(piece);
    }
    setTimeout(function () {
      pieces.forEach(function (p) { if (p.parentNode) p.parentNode.removeChild(p); });
    }, 1800);
  }
  /* Green check + text — never colour alone. Replaces any older banner in
     the same container so wins never stack. */
  function showWinBanner(container, text) {
    if (!container) return null;
    var old = container.querySelector('.win-banner');
    if (old) old.parentNode.removeChild(old);
    var b = el('div', 'win-banner', '✓ ' + text);
    container.insertBefore(b, container.firstChild);
    return b;
  }

  /* ----- daily challenge: 5 multiple-choice questions, seeded by day ----- */
  function challengeGet() { return storeGet('anf-spanish-challenge', { date: '', done: false, score: 0 }); }
  function challengeQuestions() {
    var rnd = mulberry32(daySeed('challenge-' + todayKey()));
    /* Common words with example sentences first — the question can show a
       real sentence; fall back to any beginner entry if that pool is short. */
    var pool = (state.wordlists.beginner || []).filter(function (w) {
      var e = state.byEs[norm(w)];
      return e && examplesFor(w).length > 0;
    });
    if (pool.length < 5) {
      pool = (state.wordlists.beginner || []).filter(function (w) { return state.byEs[norm(w)]; });
    }
    var qs = [], used = {};
    while (qs.length < 5 && pool.length) {
      var w = pool[Math.floor(rnd() * pool.length)];
      if (used[norm(w)]) continue;
      used[norm(w)] = true;
      var entry = state.byEs[norm(w)];
      if (!entry) continue;
      var opts = [entry.en];
      /* Distractors from the beginner/common pool first, so the wrong
         answers are plausible words (round 1 drew from all 101k entries
         and produced absurd options like "creodont" — the right answer
         was the only normal-looking word). Fall back to the full list
         only if the common pool is short. */
      var distPool = (state.wordlists.beginner || []).map(function (bw) {
        var be = state.byEs[norm(bw)];
        return be ? be.en : null;
      }).filter(function (g) { return g && g !== entry.en; });
      var guard = 0;
      while (opts.length < 4 && guard++ < 200) {
        var d;
        if (distPool.length) d = distPool[Math.floor(rnd() * distPool.length)];
        else {
          var de = state.entries[Math.floor(rnd() * state.entries.length)];
          d = de ? de.en : null;
        }
        if (d && opts.indexOf(d) === -1) opts.push(d);
      }
      while (opts.length < 4) {
        var d2 = state.entries[Math.floor(rnd() * state.entries.length)];
        if (d2 && opts.indexOf(d2.en) === -1 && d2.en !== entry.en) opts.push(d2.en);
      }
      opts.sort(function () { return rnd() - 0.5; });
      qs.push({ es: w, en: entry.en, opts: opts });
    }
    return qs;
  }
  function renderDailyChallenge() {
    var card = $('daily-challenge');
    if (!card) {
      card = el('div', 'card');
      card.id = 'daily-challenge';
      var today = $('today-card');
      if (today && today.parentNode) today.parentNode.insertBefore(card, today.nextSibling);
      else { var main = document.querySelector('main') || document.body; main.appendChild(card); }
    }
    card.innerHTML = '';
    var head = el('div', 'challenge-head');
    head.appendChild(el('p', 'kicker', 'Daily challenge'));
    head.appendChild(el('h3', null, 'Five words, five meanings'));
    card.appendChild(head);
    var saved = challengeGet();
    if (saved.date === todayKey() && saved.done) {
      var doneLine = 'Done — you scored ' + saved.score + ' / 5 today.';
      var lvDone = levelsGet();
      if (lvDone.bestChallenge) doneLine += ' Best: ' + lvDone.bestChallenge + ' / 5.';
      if (saved.score === 5) doneLine += ' Perfect score!';
      var sDone = streaksGet();
      if (sDone.attend > 1) doneLine += ' Day ' + sDone.attend + ' of your streak — keep it going.';
      doneLine += ' Tomorrow brings 5 fresh words — same challenge, new words.';
      card.appendChild(el('p', null, doneLine));
      return;
    }
    var qs = challengeQuestions();
    if (!qs.length) {
      card.appendChild(el('p', null, 'The challenge will appear once the dictionary has loaded.'));
      return;
    }
    var ch = { i: 0, score: 0 };
    var prog = el('p', 'challenge-progress gloss', '0/5');
    card.appendChild(prog);
    function renderQ() {
      var old = card.querySelector('.challenge-q');
      if (old) old.parentNode.removeChild(old);
      var q = qs[ch.i];
      var box = el('div', 'challenge-q');
      box.appendChild(el('p', null, (ch.i + 1) + '. What does “' + q.es + '” mean?'));
      var grid = el('div', 'challenge-opts quiz-opts');
      q.opts.forEach(function (opt) {
        var b = el('button', null, opt);
        b.type = 'button';
        b.addEventListener('click', function () {
          if (b.disabled) return;
          var correct = opt === q.en;
          if (correct) { b.classList.add('correct'); ch.score++; awardPoints(10); }
          else { b.classList.add('wrong'); }
          Array.prototype.forEach.call(grid.children, function (c) {
            c.disabled = true;
            if (c.textContent === q.en) c.classList.add('correct');
          });
          prog.textContent = (ch.i + 1) + '/5';
          var next = el('button', 'btn', ch.i + 1 >= qs.length ? 'See result' : 'Next');
          next.type = 'button';
          next.addEventListener('click', function () {
            ch.i++;
            if (ch.i >= qs.length) {
              storeSet('anf-spanish-challenge', { date: todayKey(), done: true, score: ch.score });
              awardPoints(20);
              /* Best-score memory (never invented: only a score actually
                 earned today, or a previous best already stored). */
              var lvC = levelsGet();
              if (ch.score > (lvC.bestChallenge || 0)) {
                lvC.bestChallenge = ch.score;
                lvC.bestChallengeDate = todayKey();
                storeSet('anf-spanish-levels', lvC);
              }
              awardBadge('first-challenge');
              if (ch.score === 5) awardBadge('perfect-challenge');
              card.innerHTML = '';
              card.appendChild(head);
              card.appendChild(el('p', 'challenge-progress gloss', '5/5'));
              var doneMsg = 'Challenge complete — you scored ' + ch.score + ' / 5.';
              if (ch.score === 5) doneMsg += ' Perfect!';
              else if (ch.score >= 4) doneMsg += ' Nearly perfect!';
              card.appendChild(el('p', null, doneMsg));
              showWinBanner(card, 'Daily challenge complete — ' + ch.score + ' / 5!');
              /* Confetti is earned, not automatic: a 2/5 finish gets the
                 banner and the points, but the full celebration is for a
                 strong result (4+). Round 1 celebrated every finish. */
              if (ch.score >= 4) celebrate(card);
            } else {
              renderQ();
            }
          });
          box.appendChild(next);
          next.focus();
        });
        grid.appendChild(b);
      });
      box.appendChild(grid);
      card.appendChild(box);
    }
    renderQ();
  }

  /* ----- today progress ring: --p is 0–100 = done steps / 3 ----- */
  var todayWinShownFor = '';
  function updateTodayRing() {
    var card = $('today-card');
    if (!card) return;
    var ring = $('today-ring');
    if (!ring) {
      ring = el('div', 'today-ring');
      ring.id = 'today-ring';
      ring.setAttribute('role', 'img');
      var kicker = card.querySelector('.kicker');
      if (kicker) card.insertBefore(ring, kicker.nextSibling);
      else card.insertBefore(ring, card.firstChild);
    }
    var done = todayDone();
    var n = [1, 2, 3].filter(function (k) { return done[k]; }).length;
    ring.style.setProperty('--p', Math.round(n / 3 * 100));
    ring.setAttribute('aria-label', n + ' of 3 today steps done');
    ring.textContent = n + '/3';
  }

  /* ---------- Round 2 fun: levels, badges, weekly goal, progress card
     Stores: anf-spanish-levels {badges: {id: date}, bestChallenge,
     bestChallengeDate, level, seen}, anf-spanish-week {week (Monday),
     points, days: {date: points}}, anf-spanish-lookups {words: {norm: true}},
     anf-spanish-stories {opened: {id: date}}.
     Every badge is earned from data the app already tracks (or from a real
     action recorded here — a lookup that resolved, a story actually opened).
     Nothing is ever granted for progress the user has not earned. ---------- */

  var POINT_LEVELS = [
    { at: 0, title: 'Principiante' },
    { at: 100, title: 'Explorador' },
    { at: 250, title: 'Conversador' },
    { at: 500, title: 'Narrador' },
    { at: 1000, title: 'Fluido' },
    { at: 2000, title: 'Maestro' },
    { at: 4000, title: 'Leyenda' }
  ];
  var WEEK_GOAL = 150; /* points per week — reachable in ~2 active days */
  function levelFor(total) {
    var cur = POINT_LEVELS[0], next = null;
    for (var i = 0; i < POINT_LEVELS.length; i++) {
      if (total >= POINT_LEVELS[i].at) cur = POINT_LEVELS[i];
      else { next = POINT_LEVELS[i]; break; }
    }
    var idx = POINT_LEVELS.indexOf(cur);
    return {
      level: idx + 1, title: cur.title, at: cur.at,
      nextAt: next ? next.at : null, nextTitle: next ? next.title : null,
      into: total - cur.at, span: next ? next.at - cur.at : 0
    };
  }
  function levelsGet() {
    var v = storeGet('anf-spanish-levels', null);
    if (!v || typeof v !== 'object') v = {};
    if (!v.badges) v.badges = {};
    if (typeof v.bestChallenge !== 'number') v.bestChallenge = 0;
    if (typeof v.level !== 'number') v.level = 1;
    return v;
  }
  /* Monday of the current week, as a date key — the weekly goal resets
     every Monday by construction. */
  function mondayKey() {
    var d = new Date();
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function weekGet() {
    var w = storeGet('anf-spanish-week', { week: '', points: 0, days: {} });
    /* Persist the Monday reset on first sight: without this the reset
       only lived in memory and the stale week (with last week's points)
       stayed in localStorage until the next points award. */
    if (!w || w.week !== mondayKey()) { w = { week: mondayKey(), points: 0, days: {} }; storeSet('anf-spanish-week', w); }
    if (!w.days) w.days = {};
    if (typeof w.points !== 'number') w.points = 0;
    return w;
  }
  /* Unique words actually looked up (a lookup that resolved, Spanish or
     English side). Only the normalized query is kept — no history. */
  function recordLookup(q, write) {
    var l = storeGet('anf-spanish-lookups', { words: {} });
    if (!l.words) l.words = {};
    var k = norm(q || '');
    if (!k || l.words[k]) return;
    l.words[k] = true;
    if (write) { if (!write('anf-spanish-lookups', l)) return; }
    else storeSet('anf-spanish-lookups', l);
    refreshProgress(true); /* a new word can complete the 100-word badge */
  }
  function lookupCount() {
    var l = storeGet('anf-spanish-lookups', { words: {} });
    return Object.keys((l && l.words) || {}).length;
  }
  /* Stories opened. There is no "story finished" event in the app, so the
     badge is honestly "first story opened", not "finished". */
  function recordStoryOpen(id) {
    var s = storeGet('anf-spanish-stories', { opened: {} });
    if (!s.opened) s.opened = {};
    if (s.opened[id]) return;
    s.opened[id] = todayKey();
    storeSet('anf-spanish-stories', s);
    refreshProgress(true); /* a first story can complete the story badge */
  }
  function storiesOpenedCount() {
    var s = storeGet('anf-spanish-stories', { opened: {} });
    return Object.keys((s && s.opened) || {}).length;
  }

  /* Badges. `test` badges are derived from stores the app already keeps;
     event badges (first-challenge, perfect-challenge, drill-master,
     crossword-star) are recorded at the moment they happen via awardBadge()
     so they are never back-filled from stale state. */
  var BADGES = [
    { id: 'first-challenge', label: 'First challenge', event: true },
    { id: 'perfect-challenge', label: 'Perfect challenge (5/5)', event: true },
    { id: 'drill-master', label: 'Drill master (80%+)', event: true },
    { id: 'crossword-star', label: 'Crossword complete', event: true },
    { id: 'streak-7', label: '7-day streak', test: function () { return streaksGet().attend >= 7; } },
    { id: 'retrieval-7', label: '7-day retrieval streak', test: function () { return streaksGet().retrieval >= 7; } },
    { id: 'lookups-100', label: '100 words looked up', test: function () { return lookupCount() >= 100; } },
    { id: 'story-first', label: 'First story opened', test: function () { return storiesOpenedCount() >= 1; } },
    { id: 'today-hero', label: 'Today complete (3/3 steps)', test: function () { var d = todayDone(); return !!(d[1] && d[2] && d[3]); } }
  ];
  /* Derived badges only: returns the ones newly earned this call. Event
     badges never pass through here. */
  function checkBadges() {
    var lv = levelsGet();
    var newly = [];
    BADGES.forEach(function (b) {
      if (b.event || lv.badges[b.id] || !b.test) return;
      var earned = false;
      try { earned = !!b.test(); } catch (e) { earned = false; }
      if (earned) { lv.badges[b.id] = todayKey(); newly.push(b); }
    });
    if (newly.length) storeSet('anf-spanish-levels', lv);
    return newly;
  }
  /* Record an event badge. Announcement happens through refreshProgress so
     a level-up and several badges earned at once share one banner. */
  function awardBadge(id) {
    var lv = levelsGet();
    if (lv.badges[id]) return;
    lv.badges[id] = todayKey();
    storeSet('anf-spanish-levels', lv);
    refreshProgress(true);
  }

  /* The progress card: level + bar to the next level, badges, weekly goal.
     Created in Explore right after the daily challenge card. Re-rendered
     on every points award, so the bars move as the user plays. */
  function renderProgress() {
    var card = $('progress-card');
    if (!card) {
      card = el('div', 'card');
      card.id = 'progress-card';
      var anchor = $('daily-challenge') || $('today-card');
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(card, anchor.nextSibling);
      else { var main = document.querySelector('main') || document.body; main.appendChild(card); }
    }
    /* A win banner lives on this card (level-up / badge). The card is
       re-rendered on every points award, so keep the latest banner text
       across the rebuild instead of wiping the celebration the next
       award arrives. */
    var keepBanner = null;
    var oldBanner = card.querySelector('.win-banner');
    if (oldBanner) keepBanner = oldBanner.textContent.replace(/^✓\s*/, '');
    card.innerHTML = '';
    var p = pointsGet();
    var lv = levelFor(p.total);
    card.appendChild(el('p', 'kicker', 'Your progress'));
    card.appendChild(el('h3', null, 'Level ' + lv.level + ' · ' + lv.title));
    var ptsLine = p.total + ' points';
    if (lv.nextAt !== null) ptsLine += ' — ' + (lv.nextAt - p.total) + ' more to Level ' + (lv.level + 1) + ' · ' + lv.nextTitle;
    else ptsLine += ' — top level reached!';
    card.appendChild(el('p', 'gloss', ptsLine));
    var bar = el('div', 'progress');
    var fill = el('div', 'progress-fill');
    fill.style.width = (lv.nextAt === null ? 100 : Math.min(100, Math.round(lv.into / lv.span * 100))) + '%';
    bar.appendChild(fill);
    card.appendChild(bar);
    /* Badges: earned ones show a check, locked ones are dimmed text —
       never colour alone, and never a badge the user has not earned. */
    var earned = levelsGet().badges;
    card.appendChild(el('p', 'gloss', 'Badges — ' + Object.keys(earned).length + ' of ' + BADGES.length));
    var row = el('div', 'badge-row');
    row.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px;';
    BADGES.forEach(function (b) {
      var has = !!earned[b.id];
      var chip = el('span', 'badge-chip', (has ? '✓ ' : '') + b.label);
      chip.style.cssText = 'background:var(--fill, #E9E9EE);color:var(--ink, #000);border-radius:999px;padding:4px 10px;font-size:12px;font-weight:600;' + (has ? '' : 'opacity:.45;');
      chip.setAttribute('aria-label', b.label + (has ? ' — earned' : ' — not yet earned'));
      row.appendChild(chip);
    });
    card.appendChild(row);
    /* Weekly goal: points this week against 150, plus days active. */
    var w = weekGet();
    var daysActive = Object.keys(w.days).length;
    card.appendChild(el('p', 'gloss', 'This week — ' + w.points + ' / ' + WEEK_GOAL + ' points · ' + daysActive + ' day' + (daysActive === 1 ? '' : 's') + ' active'));
    var wbar = el('div', 'progress');
    var wfill = el('div', 'progress-fill');
    wfill.style.width = Math.min(100, Math.round(w.points / WEEK_GOAL * 100)) + '%';
    wbar.appendChild(wfill);
    card.appendChild(wbar);
    card.appendChild(el('p', 'gloss', w.points >= WEEK_GOAL
      ? 'Weekly goal reached — nice week!'
      : (WEEK_GOAL - w.points) + ' more points to reach this week’s goal.'));
    if (keepBanner) showWinBanner(card, keepBanner);
  }
  /* Re-render the progress card and, when announce is true, celebrate
     anything newly earned (level-up and/or badges). Notes are coalesced
     through a 30ms flush so one user action that earns several things
     (e.g. a drill finish that also levels up) gets one banner and one
     confetti burst, not one per event. First run syncs the stored level
     silently so progress earned before round 2 is recognised, not
     re-celebrated. */
  var pendingProgressNotes = [];
  var progressFlushScheduled = false;
  function queueProgressNote(note) {
    if (pendingProgressNotes.indexOf(note) === -1) pendingProgressNotes.push(note);
  }
  function flushProgressNotes() {
    progressFlushScheduled = false;
    if (!pendingProgressNotes.length) return;
    var notes = pendingProgressNotes.slice();
    pendingProgressNotes = [];
    var card = $('progress-card');
    if (card) {
      showWinBanner(card, notes.join(' '));
      celebrate(card);
    }
  }
  function refreshProgress(announce) {
    renderProgress();
    var lv = levelsGet();
    var cur = levelFor(pointsGet().total).level;
    if (!lv.seen) {
      lv.level = cur;
      lv.seen = true;
      storeSet('anf-spanish-levels', lv);
    } else if (cur > (lv.level || 1)) {
      lv.level = cur;
      storeSet('anf-spanish-levels', lv);
      queueProgressNote('Level up — Level ' + cur + ' · ' + levelFor(pointsGet().total).title + '!');
    }
    var newly = checkBadges();
    newly.forEach(function (b) { queueProgressNote('Badge earned — ' + b.label + '!'); });
    if (!announce || !pendingProgressNotes.length) return;
    if (!progressFlushScheduled) {
      progressFlushScheduled = true;
      setTimeout(flushProgressNotes, 30);
    }
  }

  /* ---------- data ---------- */
  function mergeInto(dst, src) {
    Object.keys(src).forEach(function (k) { dst[k] = src[k]; });
  }

  function loadDictionaryShards() {
    return Promise.all(DATA_SHARDS.map(function (u) {
      return fetchWithTimeout(u, 30000).then(function (r) {
        if (!r.ok) throw new Error('dictionary shard failed to load: ' + u);
        return r.json();
      });
    })).then(function (parts) {
      var d = { entries: [], reverse: {}, examples: {}, inflected: {}, meta: {}, wordlists: {} };
      parts.forEach(function (p) {
        if (p.entries) d.entries = d.entries.concat(p.entries);
        if (p.reverse) mergeInto(d.reverse, p.reverse);
        if (p.examples) mergeInto(d.examples, p.examples);
        if (p.inflected) mergeInto(d.inflected, p.inflected);
        if (p.meta) d.meta = p.meta;
        if (p.wordlists) d.wordlists = p.wordlists;
      });
      return d;
    });
  }

  function loadData() {
    return loadDictionaryShards().then(function (d) {
      state.entries = d.entries;
      state.reverse = d.reverse;
      state.wordlists = d.wordlists;
      state.examples = d.examples || {};
      // v4: inflected forms arrive grouped by lemma ("hablar": "hablo,hablas…");
      // expand to a form -> lemma map for lookup.
      state.inflected = {};
      Object.keys(d.inflected || {}).forEach(function (lemma) {
        d.inflected[lemma].split(',').forEach(function (f) { state.inflected[f] = lemma; });
      });
      state.entries.forEach(function (e) { state.byEs[norm(e.es)] = e; });
      state.entryNorms = state.entries.map(function (e) { return norm(e.es); });
      state.loaded = true;
      initAfterLoad();
      /* v6: frequency deck loads alongside the dictionary — multi-file mode
         only. The single-file build embeds it as window.__FREQ_RANK__, so
         do not fetch (it would 404 against the single file's location). */
      if (typeof window.__FREQ_RANK__ === 'undefined') {
        fetchWithTimeout('data/freq-rank.json', 15000).then(function (r) { return r.json(); }).then(function (d) {
          FREQ = freqNormalize(d);
          /* The word of the day was rendered before this fetch landed;
             re-pool with the frequency list and show the real pick. */
          WOTD_POOL = null;
          renderWotd();
          if ($('view-freq').classList.contains('active')) renderFreq();
        }).catch(function () { /* deck unavailable — the view explains itself */ });
      }
    }).catch(function (err) {
      $('result-empty').innerHTML = '<p>Could not load the dictionary data. Check the connection and reload.</p>';
      console.error(err);
    });
  }

  /* ---------- search ---------- */
  function lookupSpanish(q) { return state.byEs[norm(q)] || null; }

  /* v4: rule-based lemmatization for regular forms, so "hablo" finds
     "hablar" and "casas" finds "casa" without storing every form.
     Irregular forms come from state.inflected (Wiktionary tables). */
  var VERB_ENDINGS = {
    ar: { present: ['o', 'as', 'a', 'amos', 'ais', 'an'], preterite: ['e', 'aste', 'o', 'amos', 'asteis', 'aron'], imperfect: ['aba', 'abas', 'aba', 'abamos', 'abais', 'aban'], subjunctive: ['e', 'es', 'e', 'emos', 'eis', 'en'], imperative: ['a', 'e', 'emos', 'ad', 'en'], gerund: 'ando', participle: 'ado' },
    er: { present: ['o', 'es', 'e', 'emos', 'eis', 'en'], preterite: ['i', 'iste', 'io', 'imos', 'isteis', 'ieron'], imperfect: ['ia', 'ias', 'ia', 'iamos', 'iais', 'ian'], subjunctive: ['a', 'as', 'a', 'amos', 'ais', 'an'], imperative: ['e', 'a', 'amos', 'ed', 'an'], gerund: 'iendo', participle: 'ido' },
    ir: { present: ['o', 'es', 'e', 'imos', 'is', 'en'], preterite: ['i', 'iste', 'io', 'imos', 'isteis', 'ieron'], imperfect: ['ia', 'ias', 'ia', 'iamos', 'iais', 'ian'], subjunctive: ['a', 'as', 'a', 'amos', 'ais', 'an'], imperative: ['e', 'a', 'amos', 'id', 'an'], gerund: 'iendo', participle: 'ido' }
  };
  /* Persons in the order VERB_ENDINGS lists them: yo, tú, él/ella,
     nosotros/as, vosotros/as, ellos/ellas. */
  var TENSE_PERSONS = ['yo', 'tú', 'él/ella', 'nosotros/as', 'vosotros/as', 'ellos/ellas'];
  /* Tense of a conjugated form, given its infinitive — the fallback when a
     story has no verb note for the word. Returns { tense, person } or null
     when the form cannot be matched (stem-changing verbs like quiero, or a
     word that is not a verb at all). Tenses are tried in order present,
     preterite, imperfect, subjunctive, imperative; the first tense that
     matches wins. Person is reported only when the ending belongs to
     exactly one person — hablo is present yo, but hablaba is shared by yo
     and él/ella, so its person is null, not guessed. Accents are stripped
     by norm(), so hablo is also genuinely ambiguous (present yo /
     preterite él/ella for -ar verbs) and present wins as the more common
     reading in the app's beginner stories; the story verb note is
     authoritative whenever it exists. */
  function detectTense(form, infinitive) {
    var f = norm(form), inf = norm(infinitive || '');
    if (!f || !inf) return null;
    var cls = inf.slice(-2);
    if (cls !== 'ar' && cls !== 'er' && cls !== 'ir') return null;
    if (f === inf) return { tense: 'infinitive', person: null };
    var stem = inf.slice(0, -2), E = VERB_ENDINGS[cls];
    function matchEndings(list, tense, persons) {
      var hits = [];
      for (var i = 0; i < list.length; i++) {
        if (f === stem + list[i]) hits.push((persons || TENSE_PERSONS)[i]);
      }
      if (!hits.length) return null;
      return { tense: tense, person: hits.length === 1 ? hits[0] : null };
    }
    if (f === stem + E.gerund) return { tense: 'gerund', person: null };
    /* Agreement replaces the participle's final vowel: hablado → hablada,
       hablados, habladas (never "adoa"). Masculine singular is unchanged. */
    var pstem = E.participle.slice(0, -1);
    var part = [E.participle, pstem + 'a', pstem + 'os', pstem + 'as'];
    for (var p = 0; p < part.length; p++) { if (f === stem + part[p]) return { tense: 'participle', person: null }; }
    /* Future / conditional are built on the full infinitive, not the stem. */
    if (f.slice(0, inf.length) === inf) {
      var rest = f.slice(inf.length);
      var fut = ['e', 'as', 'a', 'emos', 'eis', 'an'];
      var cond = ['ia', 'ias', 'ia', 'iamos', 'iais', 'ian'];
      for (var c = 0; c < cond.length; c++) { if (rest === cond[c]) return { tense: 'conditional', person: c === 0 || c === 2 ? null : TENSE_PERSONS[c] }; }
      for (var u = 0; u < fut.length; u++) { if (rest === fut[u]) return { tense: 'future', person: TENSE_PERSONS[u] }; }
    }
    var found = matchEndings(E.present, 'present') || matchEndings(E.preterite, 'preterite') ||
      matchEndings(E.imperfect, 'imperfect') || matchEndings(E.subjunctive, 'subjunctive') ||
      matchEndings(E.imperative, 'imperative', ['tú', 'usted', 'nosotros/as', 'vosotros/as', 'ustedes']);
    return found;
  }
  function lemmatizeForm(q, force) {
    var nq = norm(q);
    if (!nq) return null;
    if (!force && state.byEs[nq]) return null;
    var lemma = state.inflected[nq];
    if (lemma) { var e0 = state.byEs[norm(lemma)]; if (e0) return { entry: e0, formOf: lemma }; }
    function tryLemma(l) { var e = state.byEs[norm(l)]; return e ? { entry: e, formOf: l } : null; }
    var found = null;
    ['ar', 'er', 'ir'].forEach(function (t) {
      if (found) return;
      var E = VERB_ENDINGS[t];
      ['present', 'preterite', 'imperfect', 'subjunctive', 'imperative'].forEach(function (tense) {
        if (found) return;
        E[tense].forEach(function (suf) {
          if (found) return;
          if (nq.length > suf.length + 1 && nq.slice(-suf.length) === suf) {
            found = tryLemma(nq.slice(0, -suf.length) + t);
          }
        });
      });
      if (found) return;
      // Future / conditional are built on the full infinitive.
      ['e', 'as', 'a', 'emos', 'eis', 'an', 'ia', 'ias', 'ia', 'iamos', 'iais', 'ian'].forEach(function (suf) {
        if (found) return;
        if (nq.length > suf.length + 2 && nq.slice(-suf.length) === suf) {
          var stem = nq.slice(0, -suf.length);
          if (stem.slice(-2) === t) found = tryLemma(stem);
        }
      });
      if (found) return;
      // Gerund / participle (incl. feminine/plural participle: agreement
      // replaces the final vowel, hablado → hablada, never "adoa").
      var pstem = E.participle.slice(0, -1);
      [E.gerund, E.participle, pstem + 'a', pstem + 'os', pstem + 'as'].forEach(function (suf) {
        if (found) return;
        if (nq.length > suf.length + 1 && nq.slice(-suf.length) === suf) {
          found = tryLemma(nq.slice(0, -suf.length) + t);
        }
      });
    });
    if (found) return found;
    // Plurals and gender variants.
    var plurals = pluralLemmas(nq);
    return plurals.length ? plurals[0] : null;
  }
  /* All plural/gender-variant lemmas for a form (a form can be both a
     verb form and a plural: "casas" is the plural of "casa" and the
     tú-form of "casar"). Returns every candidate, deduped by lemma. */
  function pluralLemmas(nq) {
    function tryLemma(l) { var e = state.byEs[norm(l)]; return e ? { entry: e, formOf: l } : null; }
    var out = [], seen = {};
    function add(c) { if (c && !seen[c.formOf]) { seen[c.formOf] = true; out.push(c); } }
    if (nq.slice(-2) === 'es') { add(tryLemma(nq.slice(0, -2))); add(tryLemma(nq.slice(0, -2) + 'z')); }
    if (nq.slice(-1) === 's') add(tryLemma(nq.slice(0, -1)));
    if (nq.slice(-1) === 'a') add(tryLemma(nq.slice(0, -1) + 'o'));
    if (nq.slice(-2) === 'as') add(tryLemma(nq.slice(0, -2) + 'os'));
    return out;
  }
  /* Every lemma a form can belong to, most likely intent first: a lemma
     from the curated core (the 248 most common words) outranks the rest,
     so "casas" resolves to "casa" (curated) over "casar", while "hablas"
     still resolves to "hablar" (curated) over "habla". */
  function lemmatizeAll(q, force) {
    var first = lemmatizeForm(q, force);
    if (!first) return [];
    var out = [first], seen = {};
    seen[first.formOf] = true;
    pluralLemmas(norm(q)).forEach(function (c) {
      if (!seen[c.formOf]) { seen[c.formOf] = true; out.push(c); }
    });
    out.sort(function (a, b) {
      var ac = a.entry.src === 'curated' ? 0 : 1, bc = b.entry.src === 'curated' ? 0 : 1;
      return ac - bc;
    });
    return out;
  }
  function lookupWithForm(q) {
    var e = lookupSpanish(q);
    if (e) {
      // A proper-noun entry ("Casas" the surname) must not shadow the
      // inflected form ("casas", plural of "casa"). Use the full candidate
      // list, not just the first lemmatized form, so the curated lemma
      // ("casa") still outranks the verb ("casar") and shows in "also".
      if (e.pos === 'name') {
        var all = lemmatizeAll(q, true);
        if (all.length) { var top = all[0]; return { entry: top.entry, formOf: top.formOf, also: all.slice(1) }; }
      }
      return { entry: e, formOf: null };
    }
    var all = lemmatizeAll(q);
    if (!all.length) return null;
    var top = all[0];
    return { entry: top.entry, formOf: top.formOf, also: all.slice(1) };
  }
  function lookupEnglish(q) {
    var list = state.reverse[norm(q)];
    return list ? list.slice() : [];
  }
  function suggestionsFor(q) {
    var nq = norm(q), out = [];
    if (!nq) return out;
    for (var i = 0; i < state.entries.length && out.length < 5; i++) {
      if (state.entryNorms[i].indexOf(nq) === 0) out.push({ w: state.entries[i].es, dir: 'ES → EN' });
    }
    var keys = Object.keys(state.reverse);
    for (var j = 0; j < keys.length && out.length < 10; j++) {
      if (keys[j].indexOf(nq) === 0) out.push({ w: keys[j], dir: 'EN → ES' });
    }
    return out;
  }
  function relatedWords(entry) {
    /* Lemma family only: shared stem of at least 4 letters (or the whole
       short word), never proper nouns. hermoso -> hermosura, not Hera. */
    var base = norm(entry.es).replace(/[^a-zñ]/g, '');
    if (base.length < 4 || /^[A-ZÁÉÍÓÚÜÑ]/.test(entry.es)) return out0();
    function out0() { return []; }
    var stem = base.replace(/(ando|iendo|ado|ada|ados|adas|ar|er|ir|os|as|o|a|e|es)$/, '');
    if (stem.length < 4) return [];
    var suffixes = ['', 'o','a','os','as','e','es','ar','er','ir','ando','iendo','ado','ada','ura','mente','ito','ita','itos','itas','ero','era','eros','eras','oso','osa','osos','osas'];
    var out = [];
    for (var i = 0; i < state.entries.length && out.length < 6; i++) {
      var e = state.entries[i];
      if (e.es === entry.es || /^[A-ZÁÉÍÓÚÜÑ]/.test(e.es)) continue;
      var n = state.entryNorms[i].replace(/[^a-zñ]/g, '');
      if (n.indexOf(stem) === 0 && suffixes.indexOf(n.slice(stem.length)) !== -1) out.push(e);
    }
    return out;
  }

  /* Example sentences for a word — the curated example first, then
     Tatoeba sentences. Story sentences are NOT used here: dictionary
     examples must be real examples, not lines recycled from our stories. */
  function examplesFor(word) {
    var out = [];
    var ex = state.examples[norm(word)];
    if (Array.isArray(ex)) {
      ex.forEach(function (p) {
        out.push({ es: p[0], en: p[1], src: p[2] === 'curated' ? 'example' : 'tatoeba' });
      });
    } else if (ex) {
      out.push({ es: ex.es, en: ex.en, src: 'example' });
    }
    return out;
  }

  function showResult(entry, direction, formOf) {
    var box = $('result');
    box.innerHTML = '';
    box.hidden = false;
    $('result-empty').hidden = true;
    var h = el('h2', null, entry.es);
    box.appendChild(h);
    box.appendChild(el('p', 'pos', direction === 'en-es' ? 'English → Spanish' : 'Spanish → English'));
    if (entry.pos) box.appendChild(el('p', 'pos', entry.pos));
    if (formOf) {
      var f = el('p', 'muted small', '“' + $('search-input').value.trim() + '” is a form of ' + formOf + '.');
      box.appendChild(f);
    }
    box.appendChild(el('p', 'translation', entry.en));
    var listen = el('button', 'btn small', 'Listen');
    listen.type = 'button';
    listen.addEventListener('click', function () { speak(entry.es, 'es-ES'); });
    box.appendChild(listen);
    var saveBtn = el('button', 'btn small', 'Save to Review');
    saveBtn.type = 'button';
    saveBtn.addEventListener('click', function () {
      fsrsAdd(entry.es, entry.en);
      saveBtn.textContent = 'Saved to Review ✓';
      saveBtn.disabled = true;
    });
    box.appendChild(saveBtn);
    var exs = (entry.user ? entry.examples : []).concat(examplesFor(entry.es));
    if (exs.length) {
      var exBox = el('div', 'examples');
      exBox.appendChild(el('p', 'muted small', 'Examples:'));
      exs.forEach(function (ex) {
        var row = el('div', 'example-row');
        row.appendChild(el('p', null, ex.es));
        row.appendChild(el('p', 'muted small', ex.en));
        /* Every example carries its source, so a line from our own
           content can never again sit under a Tatoeba credit. */
        row.appendChild(el('p', 'muted small', ex.src === 'tatoeba' ? 'Tatoeba (CC BY 2.0 FR) — tatoeba.org' : ex.src === 'user' ? 'Your own example' : 'Written for this app'));
        var l2 = el('button', 'btn small', 'Listen');
        l2.type = 'button';
        l2.addEventListener('click', function () { speak(ex.es, 'es-ES'); });
        row.appendChild(l2);
        exBox.appendChild(row);
      });
      box.appendChild(exBox);
    }
    var srcText = { user: 'Your own word (saved on this device)', curated: 'Core vocabulary (written for this app)', wiktionary: 'Wiktionary (CC BY-SA 4.0) — wiktionary.org', freedict: 'FreeDict Spanish–English (GPL-2+)' };
    box.appendChild(el('p', 'src', srcText[entry.src] || 'Wiktionary (CC BY-SA 4.0)'));
    var rel = relatedWords(entry);
    if (rel.length) {
      var r = el('div', 'related');
      r.appendChild(el('p', 'muted small', 'Related:'));
      rel.forEach(function (e) {
        var b = el('button', 'chip', e.es);
        b.type = 'button';
        b.addEventListener('click', function () { doSearch(e.es); });
        r.appendChild(b);
      });
      box.appendChild(r);
    }
  }

  function showEnglishResults(word, spanishList) {
    var box = $('result');
    box.innerHTML = '';
    box.hidden = false;
    $('result-empty').hidden = true;
    box.appendChild(el('h2', null, word));
    box.appendChild(el('p', 'pos', 'English → Spanish'));
    spanishList.slice(0, 8).forEach(function (es) {
      var e = state.byEs[norm(es)];
      var p = el('p', 'translation', es + (e ? ' — ' + e.en : ''));
      box.appendChild(p);
    });
    var listen = el('button', 'btn small', 'Listen');
    listen.type = 'button';
    listen.addEventListener('click', function () { speak(spanishList[0], 'es-ES'); });
    box.appendChild(listen);
    box.appendChild(el('p', 'src', 'Wiktionary (CC BY-SA 4.0) · FreeDict (GPL-2+) · core vocabulary'));
  }

  function showNotFound(q) {
    var box = $('result');
    box.innerHTML = '';
    box.hidden = false;
    $('result-empty').hidden = true;
    box.appendChild(el('h2', null, q));
    box.appendChild(el('p', null, 'Not in the offline dictionary (' + state.entries.length.toLocaleString() + ' words).'));
    var b = el('button', 'btn', 'Try online translation');
    b.type = 'button';
    b.addEventListener('click', function () { onlineTranslate(q, b); });
    box.appendChild(b);
    box.appendChild(el('p', 'src', 'Online translation uses the free MyMemory API and needs internet.'));
  }

  function onlineTranslate(q, btn) {
    btn.disabled = true;
    btn.textContent = 'Translating…';
    var dir = /[áéíóúñ¿¡]/.test(q) || lookupSpanish(q) ? 'es|en' : 'en|es';
    fetchWithTimeout('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(q) + '&langpair=' + dir, 15000)
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var t = j && j.responseData && j.responseData.translatedText;
        var box = $('result');
        if (t && norm(t) !== norm(q)) {
          var p = el('p', 'translation', t);
          box.appendChild(p);
          box.appendChild(el('div', 'notice', 'Online translation (MyMemory, free tier) — not from the offline dictionary.'));
        } else {
          box.appendChild(el('div', 'notice', 'No online translation found for that.'));
        }
        btn.remove();
      })
      .catch(function (e) {
        btn.disabled = false;
        btn.textContent = 'Try online translation';
        var box = $('result');
        var timedOut = e && e.name === 'AbortError';
        box.appendChild(el('div', 'notice', timedOut
          ? 'The translation service took too long to answer — check your connection and try again.'
          : 'Could not reach the translation service — check your connection.'));
      });
  }

  function doSearch(q) {
    q = (q || '').trim();
    if (!q) return;
    $('search-input').value = q;
    hideSuggestions();
    var found = lookupWithForm(q);
    if (found) {
      // Loanwords ("house" = house music) shadow English lookups: if the
      // Spanish hit's gloss just restates the query and the English side
      // has a different, better answer, show the English results instead.
      // Cognates ("normal") are protected: their English list starts with
      // the query itself, so the Spanish entry stands.
      var enList = lookupEnglish(q);
      if (enList.length && found.entry.src !== 'curated' && norm(q).length >= 3
          && norm(enList[0]) !== norm(q)
          && norm(found.entry.en).indexOf(norm(q)) === 0) {
        showEnglishResults(q, enList); return;
      }
      showResult(found.entry, 'es-en', found.formOf);
      recordLookup(q);
      (found.also || []).forEach(function (alt) {
        var p = el('p', 'muted small', '“' + q + '” is also a form of ');
        var b = el('button', 'linklike', alt.entry.es);
        b.type = 'button';
        b.addEventListener('click', function () { doSearch(alt.entry.es); });
        p.appendChild(b);
        p.appendChild(document.createTextNode(' — ' + alt.entry.en.split(';')[0]));
        $('result').appendChild(p);
      });
      return;
    }
    var en = lookupEnglish(q);
    if (en.length) { showEnglishResults(q, en); recordLookup(q); return; }
    showNotFound(q);
  }

  function showSuggestions() {
    var q = $('search-input').value.trim();
    var box = $('suggestions');
    var list = suggestionsFor(q);
    box.innerHTML = '';
    if (!list.length) { box.hidden = true; return; }
    list.forEach(function (s) {
      var b = el('button', null, s.w);
      b.type = 'button';
      var d = el('span', 'dir', s.dir);
      b.appendChild(d);
      b.addEventListener('click', function () { doSearch(s.w); });
      box.appendChild(b);
    });
    box.hidden = false;
  }
  function hideSuggestions() { $('suggestions').hidden = true; }

  /* ---------- word of the day / random ---------- */
  function wordOfTheDay() {
    return wordOfTheDayFor(todayKey());
  }
  /* Word-of-day Listen: a lone short recorded clip (otro = 0.27s) is
     unclear on phone speakers / WebView start latency. Speak the
     Spanish word, then its example sentence (or the word again),
     slower — never the English gloss. */
  function speakWordClear(word) {
    var ex = examplesFor(word)[0];
    speakSeq([word, ex ? ex.es : word], voiceLang(), 0.9);
  }
  function renderWotd() {
    var w = wordOfTheDay();
    $('wotd-word').textContent = w.es;
    $('wotd-gloss').textContent = w.en;
    var ex = examplesFor(w.es)[0];
    var exEs = $('r2-wotd-example'), exEn = $('r2-wotd-example-en');
    if (exEs) exEs.textContent = ex ? '“' + ex.es + '”' : '';
    if (exEn) exEn.textContent = ex ? ex.en : '';
    $('wotd-date').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    $('wotd-listen').onclick = function () { speakWordClear(w.es); };
  }
  function randomWord() {
    /* Useful words only: beginner pool first, never obscure headwords. */
    var pool = (state.wordlists && state.wordlists.beginner) || [];
    var w = null, tries = 0;
    while (!w && tries++ < 20 && pool.length) {
      var cand = pool[Math.floor(Math.random() * pool.length)];
      var e = state.byEs[norm(cand)];
      if (e && e.en && cand.length <= 14) w = e;
    }
    if (!w && pool.length) { var any = pool[Math.floor(Math.random() * pool.length)]; w = state.byEs[norm(any)] || { es: any, en: '' }; }
    if (!w) return;
    $('random-out').textContent = w.es + ' — ' + w.en;
  }

  /* ---------- puzzle of the day ---------- */
  function renderPuzzle() {
    var rnd = mulberry32(daySeed('puzzle-' + todayKey()));
    var pool = state.wordlists.beginner.slice();
    var qs = [], used = {};
    while (qs.length < 5 && pool.length) {
      var w = pool[Math.floor(rnd() * pool.length)];
      if (used[norm(w)]) continue;
      used[norm(w)] = true;
      qs.push(w);
    }
    var body = $('puzzle-body');
    body.innerHTML = '';
    var score = 0, answered = 0;
    qs.forEach(function (esWord, qi) {
      var entry = state.byEs[norm(esWord)];
      if (!entry) return;
      var opts = [entry.en];
      while (opts.length < 4) {
        var d = state.entries[Math.floor(rnd() * state.entries.length)];
        if (opts.indexOf(d.en) === -1 && d.en !== entry.en) opts.push(d.en);
      }
      opts.sort(function () { return rnd() - 0.5; });
      var q = el('div', 'quiz-q');
      q.appendChild(el('p', null, (qi + 1) + '. What does “' + esWord + '” mean?'));
      var grid = el('div', 'quiz-opts');
      opts.forEach(function (opt) {
        var b = el('button', null, opt);
        b.type = 'button';
        b.addEventListener('click', function () {
          if (b.disabled) return;
          var correct = opt === entry.en;
          if (correct) { b.classList.add('correct'); score++; awardPoints(10); }
          else { b.classList.add('wrong'); }
          Array.prototype.forEach.call(grid.children, function (c) {
            c.disabled = true;
            if (c.textContent === entry.en) c.classList.add('correct');
          });
          answered++;
          if (answered === qs.length) {
            var done = el('p', null, 'Done — you got ' + score + ' out of ' + qs.length + '.');
            body.appendChild(done);
            if (score === qs.length && score === 5) {
              showWinBanner(body, 'Perfect — 5 out of 5!');
              celebrate(body);
            }
          }
        });
        grid.appendChild(b);
      });
      q.appendChild(grid);
      body.appendChild(q);
    });
  }

  /* ---------- lessons ---------- */
  var LESSONS = [
    { id: 'l1', title: '1. Say hello', body: 'Greetings open every conversation.',
      phrases: [['Hola', 'Hello'], ['Buenos días', 'Good morning'], ['¿Cómo estás?', 'How are you?'], ['Muy bien, gracias', 'Very well, thank you'], ['Mucho gusto', 'Nice to meet you']],
      quiz: [['How do you say “Hello”?', 'Hola', ['Adiós', 'Gracias', 'Por favor']], ['“Mucho gusto” means…', 'Nice to meet you', ['Good morning', 'Thank you', 'Goodbye']]] },
    { id: 'l2', title: '2. My name is…', body: 'Introduce yourself and ask about the other person.',
      phrases: [['Me llamo…', 'My name is…'], ['¿Cómo te llamas?', 'What is your name?'], ['Soy de Kenia', 'I am from Kenya'], ['¿De dónde eres?', 'Where are you from?'], ['Vivo en…', 'I live in…']],
      quiz: [['How do you ask “What is your name?”', '¿Cómo te llamas?', ['¿De dónde eres?', '¿Cómo estás?', '¿Qué tal?']], ['“Soy de Kenia” means…', 'I am from Kenya', ['I live in Kenya', 'I like Kenya', 'I am Kenyan food']]] },
    { id: 'l3', title: '3. Please and thank you', body: 'Small words that carry a conversation.',
      phrases: [['Por favor', 'Please'], ['Gracias', 'Thank you'], ['De nada', 'You’re welcome'], ['Lo siento', 'I’m sorry'], ['Perdón', 'Excuse me']],
      quiz: [['How do you say “Thank you”?', 'Gracias', ['Perdón', 'Hola', 'Adiós']], ['“De nada” means…', 'You’re welcome', ['Please', 'I’m sorry', 'Goodbye']]] }
  ];
  /* Levels 2–48 live in ANF_LEARN_LEVELS (data/learn-levels.js): 3
     mini-lessons each, same shape as the Level 1 LESSONS, same progress
     store ('anf-spanish-lessons'), ids l<n>-<1..3>. renderLevelLessons(n)
     renders any level into the level card; renderLessons() re-renders the
     currently open one. */
  var currentLevel = 1;
  function levelLessons(n) {
    if (n === 1) return LESSONS;
    var lvl = (typeof ANF_LEARN_LEVELS !== 'undefined') ? ANF_LEARN_LEVELS[n] : null;
    return lvl ? lvl.lessons : null;
  }
  function lessonProgress() {
    var done = storeGet('anf-spanish-lessons', {});
    return done && typeof done === 'object' && !Array.isArray(done) ? done : {};
  }
  function lessonDone(done, id) {
    return Object.prototype.hasOwnProperty.call(done, id) && done[id] === true;
  }
  function lessonSaveGeneration() {
    var safe = window.AnFSpanishSafe;
    try {
      return safe && typeof safe.privateSessionGeneration === 'function' &&
        typeof safe.shouldPersist === 'function' && safe.shouldPersist()
        ? safe.privateSessionGeneration() : null;
    } catch (e) { return null; }
  }
  function renderLevelLessons(n) {
    var lessons = levelLessons(n);
    if (!lessons) return;
    currentLevel = n;
    var done = lessonProgress(), generation = lessonSaveGeneration();
    var wrap = $('lessons');
    wrap.innerHTML = '';
    var count = lessons.filter(function (l) { return lessonDone(done, l.id); }).length;
    $('lesson-progress-label').textContent = count + '/' + lessons.length + ' lessons';
    $('lesson-progress-bar').style.width = (count / lessons.length * 100) + '%';
    $('level-card-kicker').textContent = 'Level ' + n;
    $('level-card-title').textContent = LEVELS[n - 1];
    if (n > 1) {
      var lvl = ANF_LEARN_LEVELS[n];
      wrap.appendChild(el('p', 'gloss', 'Speaking drill — say this aloud from memory before moving on: ' + lvl.practice));
    }
    lessons.forEach(function (lesson) {
      var box = el('div', 'lesson');
      var receipt = el('p', 'muted small', generation === null ? 'Private practice: answers and completion are not saved.' : '');
      receipt.setAttribute('role', 'status');
      function maySave() {
        return wrap.contains(box) && generation !== null && generation === lessonSaveGeneration();
      }
      var h = el('h4', null, lesson.title + (lessonDone(done, lesson.id) ? ' ✓' : ''));
      if (lessonDone(done, lesson.id)) h.classList.add('done');
      box.appendChild(h);
      box.appendChild(el('p', 'muted small', lesson.body));
      lesson.phrases.forEach(function (p) {
        box.appendChild(el('p', null, p[0] + ' — ' + p[1]));
      });
      var quizBox = el('div');
      lesson.quiz.forEach(function (q, qi) {
        var qd = el('div', 'quiz-q');
        qd.appendChild(el('p', null, 'Q' + (qi + 1) + ': ' + q[0]));
        var grid = el('div', 'quiz-opts');
        var opts = [q[1]].concat(q[2]).sort(function () { return Math.random() - 0.5; });
        opts.forEach(function (opt) {
          var b = el('button', null, opt);
          b.type = 'button';
          b.addEventListener('click', function () {
            if (b.disabled) return;
            if (opt === q[1]) {
              b.classList.add('correct');
              if (maySave()) awardPoints(10);
              else receipt.textContent = 'Private or earlier practice: answer shown, points not saved.';
            } else b.classList.add('wrong');
            Array.prototype.forEach.call(grid.children, function (c) {
              c.disabled = true;
              if (c.textContent === q[1]) c.classList.add('correct');
            });
          });
          grid.appendChild(b);
        });
        qd.appendChild(grid);
        quizBox.appendChild(qd);
      });
      box.appendChild(quizBox);
      var mark = el('button', 'btn small', lessonDone(done, lesson.id) ? 'Completed ✓' : (generation === null ? 'Mark complete (not saved)' : 'Mark lesson complete'));
      mark.type = 'button';
      mark.disabled = lessonDone(done, lesson.id);
      mark.addEventListener('click', function () {
        if (!maySave()) {
          receipt.textContent = 'Private or earlier practice: completion not saved. Reopen the lesson for new ordinary practice.';
          mark.textContent = 'Not saved';
          mark.disabled = true;
          return;
        }
        var latest = lessonProgress();
        latest[lesson.id] = true;
        storeSet('anf-spanish-lessons', latest);
        renderLessons();
        renderStartingPoint();
      });
      box.appendChild(mark);
      box.appendChild(receipt);
      wrap.appendChild(box);
    });
  }
  function renderLessons() { renderLevelLessons(currentLevel); }

  /* ---------- vocabulary ---------- */
  var vocabState = { list: 'beginner', filter: '' };
  function learnedSet() { return storeGet('anf-spanish-learned', {}); }
  function renderVocab() {
    var list = state.wordlists[vocabState.list] || [];
    var learned = learnedSet();
    var f = norm(vocabState.filter);
    var ul = $('vocab-list');
    ul.innerHTML = '';
    var shown = 0, learnedCount = 0;
    list.forEach(function (es) {
      var e = state.byEs[norm(es)];
      if (!e) return;
      if (learned[norm(es)]) learnedCount++;
      if (f && norm(es).indexOf(f) === -1 && norm(e.en).indexOf(f) === -1) return;
      shown++;
      if (shown > 200) return;
      var li = el('li', learned[norm(es)] ? 'learned' : '');
      var left = el('span');
      left.style.cursor = 'pointer';
      onActivate(left, function () { openSheet(es, null, left); });
      left.appendChild(el('span', 'w', es));
      left.appendChild(document.createTextNode(' — '));
      left.appendChild(el('span', 't', e.en));
      li.appendChild(left);
      var m = el('button', 'mark' + (learned[norm(es)] ? ' done' : ''), learned[norm(es)] ? '✓' : '○');
      m.type = 'button';
      m.setAttribute('aria-label', 'Mark learned: ' + es);
      m.addEventListener('click', function () {
        var s = learnedSet();
        if (s[norm(es)]) delete s[norm(es)]; else s[norm(es)] = true;
        storeSet('anf-spanish-learned', s);
        renderVocab();
      });
      li.appendChild(m);
      ul.appendChild(li);
    });
    $('vocab-learned').textContent = learnedCount;
    if (shown > 200) {
      var more = el('p', 'muted small', 'Showing the first 200 matches — use the filter to narrow it down.');
      ul.parentNode.appendChild(more);
    }
  }
  function renderVocabQuiz(wordList) {
    var list = (wordList || state.wordlists[vocabState.list] || []).slice();
    var box = $('vocab-quiz-box');
    box.innerHTML = '';
    box.hidden = false;
    var score = 0, answered = 0, total = 0;
    for (var qi = 0; qi < 10 && list.length; qi++) {
      var es = list.splice(Math.floor(Math.random() * list.length), 1)[0];
      var entry = state.byEs[norm(es)];
      if (!entry) continue;
      total++;
      var opts = [entry.en];
      while (opts.length < 4) {
        var d = state.entries[Math.floor(Math.random() * state.entries.length)];
        if (opts.indexOf(d.en) === -1 && d.en !== entry.en) opts.push(d.en);
      }
      opts.sort(function () { return Math.random() - 0.5; });
      (function (entry, opts) {
        var q = el('div', 'quiz-q');
        q.appendChild(el('p', null, 'What does “' + entry.es + '” mean?'));
        var grid = el('div', 'quiz-opts');
        opts.forEach(function (opt) {
          var b = el('button', null, opt);
          b.type = 'button';
          b.addEventListener('click', function () {
            if (b.disabled) return;
            if (opt === entry.en) { b.classList.add('correct'); score++; awardPoints(10); } else { b.classList.add('wrong'); }
            Array.prototype.forEach.call(grid.children, function (c) {
              c.disabled = true;
              if (c.textContent === entry.en) c.classList.add('correct');
            });
            answered++;
            if (answered === total) {
              box.appendChild(el('p', null, 'Score: ' + score + ' / ' + total));
            }
          });
          grid.appendChild(b);
        });
        q.appendChild(grid);
        box.appendChild(q);
      })(entry, opts);
    }
  }

  /* ---------- conjugator ---------- */
  var PRONOUNS = ['yo', 'tú', 'él/ella/Ud.', 'nosotros', 'vosotros', 'ellos/ellas/Uds.'];
  var ENDINGS = {
    ar: {
      present: ['o', 'as', 'a', 'amos', 'áis', 'an'],
      preterite: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'],
      imperfect: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'],
      subjunctive: ['e', 'es', 'e', 'emos', 'éis', 'en'],
      imperative: [null, 'a', 'e', 'emos', 'ad', 'en'],
      gerund: 'ando', participle: 'ado'
    },
    er: {
      present: ['o', 'es', 'e', 'emos', 'éis', 'en'],
      preterite: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
      imperfect: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
      subjunctive: ['a', 'as', 'a', 'amos', 'áis', 'an'],
      imperative: [null, 'e', 'a', 'amos', 'ed', 'an'],
      gerund: 'iendo', participle: 'ido'
    },
    ir: {
      present: ['o', 'es', 'e', 'imos', 'ís', 'en'],
      preterite: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
      imperfect: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
      subjunctive: ['a', 'as', 'a', 'amos', 'áis', 'an'],
      imperative: [null, 'e', 'a', 'amos', 'id', 'an'],
      gerund: 'iendo', participle: 'ido'
    }
  };
  /* Preterite / gerund endings for -er / -ir verbs whose stem ends in a
     vowel: the í carries the accent (leíste, leímos — the í is a separate
     syllable from the stem vowel) and the 3rd person -ió → -yó,
     -ieron → -yeron, gerund -iendo → -yendo (leer → leyó, leyeron,
     leyendo; creer → creyó; oír → oyó; construir → construyó).
     Verbs in -eír (reír, freír) change the stem itself instead
     (specialClassForms below: rio / rieron / riendo, never reyó /
     reyendo). Verbs in -guir are excluded too: the
     u is silent (seguir → seguí, seguiste), not a stem vowel.
     Content round 16: -uir verbs are excluded from the accent as well
     — the stem-final u + i is a diphthong, not a hiatus, so tú /
     nosotros / vosotros take no accent (construiste, construimos,
     construisteis; huiste, huimos, huisteis), the same -u exclusion
     round 14 applied to participles. Yo and 3rd person keep the
     vowel-stem endings (construí, construyó, construyeron). */
  function preteriteEndings(type, stem, verb) {
    if (type === 'ir' && /u$/.test(stem) && verb.slice(-4) !== 'guir') {
      return ['í', 'iste', 'yó', 'imos', 'isteis', 'yeron'];
    }
    /* verb arrives norm()ed, so -eír is 'eir' here; its preterite is
       served verbatim by specialClassForms (rio, not reyó). */
    if ((type === 'er' || type === 'ir') && /[aeiouáéíóú]$/.test(stem) && verb.slice(-3) !== 'eir' && verb.slice(-4) !== 'guir') {
      if (verb.slice(-3) === 'uir') return ['í', 'iste', 'yó', 'imos', 'isteis', 'yeron'];
      return ['í', 'íste', 'yó', 'ímos', 'ísteis', 'yeron'];
    }
    return ENDINGS[type].preterite;
  }
  function gerundForm(type, stem, verb) {
    if (verb.slice(-3) === 'eir') return stem.slice(0, -1) + 'iendo'; /* riendo, sonriendo */
    if ((type === 'er' || type === 'ir') && /[aeiouáéíóú]$/.test(stem) && verb.slice(-4) !== 'guir') return stem + 'yendo';
    return stem + ENDINGS[type].gerund;
  }
  /* Special vowel-stem classes the regular derivation gets wrong in the
     present / subjunctive / imperative (verified against the RAE
     conjugation models for construir, oír and sonreír, and the DPD
     entry for reír(se); golden paradigms in
     verify-conjugator-golden.js):
     - -uir (not -guir, whose u is silent: seguir → sigo): y before
       a/e/o — construyo, construyes, construye, construimos,
       construís, construyen; subjunctive construya … construyamos;
       imperative construye / construya / construyamos / construid /
       construyan. Preterite/gerund already carry the y (construyó,
       construyendo). -güir keeps its pronounced ü, so argüir → arguyo
       (the raw spelling is checked because norm() strips the ü).
     - oír and compounds: oigo, oyes, oye, oímos, oís, oyen;
       subjunctive oiga …; imperative oye / oiga / oigamos / oíd /
       oigan. Preterite/gerund already right (oyó, oyendo).
     - -eír (reír, sonreír, freír, desleír …): the stem e drops before
       i — río, ríes, ríe, reímos, reís, ríen; subjunctive ría, rías,
       ría, riamos, riais, rían (vosotros keeps the accent only when
       the form has another syllable: sonriáis); preterite reí, reíste,
       rio, reímos, reísteis, rieron (rio/frio are monosyllabic, no
       accent since the 2010 orthography; sonrió/deslió keep it);
       gerund riendo; imperative ríe / ría / riamos / reíd / rían.
     - caer and compounds: caigo in the yo form and the whole
       subjunctive (caiga …), the rest regular (caes, cae, caemos);
       imperative cae / caiga / caigamos / caed / caigan.
     Returns null for every other verb. Person order is the 6-person
     table order: yo, tú, él, nosotros, vosotros, ellos. */
  function specialClassForms(v, raw) {
    var stem = v.slice(0, -2);
    if ((v.slice(-3) === 'uir' && v.slice(-4) !== 'guir') || /üir$/.test(raw || '')) {
      return { kind: 'uir',
        present: [stem + 'yo', stem + 'yes', stem + 'ye', stem + 'imos', stem + 'ís', stem + 'yen'],
        subjunctive: [stem + 'ya', stem + 'yas', stem + 'ya', stem + 'yamos', stem + 'yáis', stem + 'yan'],
        imperative: [null, stem + 'ye', stem + 'ya', stem + 'yamos', stem + 'id', stem + 'yan'],
        preterite: [stem + 'í', stem + 'iste', stem + 'yó', stem + 'imos', stem + 'isteis', stem + 'yeron'],
        gerund: stem + 'yendo' };
    }
    if (v.slice(-3) === 'oir') {
      var p = v.slice(0, -3);
      return { kind: 'oir',
        present: [p + 'oigo', p + 'oyes', p + 'oye', p + 'oímos', p + 'oís', p + 'oyen'],
        subjunctive: [p + 'oiga', p + 'oigas', p + 'oiga', p + 'oigamos', p + 'oigáis', p + 'oigan'],
        imperative: [null, p + 'oye', p + 'oiga', p + 'oigamos', p + 'oíd', p + 'oigan'] };
    }
    if (v.slice(-3) === 'eir') {
      var root = stem.slice(0, -1);
      var poly = /[aeiou]/.test(root); /* sonr-/desl- vs r-/fr- */
      return { kind: 'eir',
        present: [root + 'ío', root + 'íes', root + 'íe', stem + 'ímos', stem + 'ís', root + 'íen'],
        subjunctive: [root + 'ía', root + 'ías', root + 'ía', root + 'iamos', root + (poly ? 'iáis' : 'iais'), root + 'ían'],
        imperative: [null, root + 'íe', root + 'ía', root + 'iamos', stem + 'íd', root + 'ían'],
        preterite: [stem + 'í', stem + 'íste', root + (poly ? 'ió' : 'io'), stem + 'ímos', stem + 'ísteis', root + 'ieron'],
        gerund: root + 'iendo' };
    }
    if (v.slice(-4) === 'caer') {
      var cp = v.slice(0, -4);
      return { kind: 'caer',
        present: [cp + 'caigo', stem + 'es', stem + 'e', stem + 'emos', stem + 'éis', stem + 'en'],
        subjunctive: [cp + 'caiga', cp + 'caigas', cp + 'caiga', cp + 'caigamos', cp + 'caigáis', cp + 'caigan'],
        imperative: [null, stem + 'e', cp + 'caiga', cp + 'caigamos', stem + 'ed', cp + 'caigan'] };
    }
    return null;
  }
  /* Pronominal (se) verbs: levantarse, dormirse, irse … The pronoun
     matches the person (me, te, se, nos, os, se), stands before the
     conjugated verb, and attaches to the affirmative imperative and
     the gerund (levántate, levantándose). Nosotros drops its final
     -s before nos (levantémonos; irse: vámonos) and vosotros drops
     its -d before os (levantaos; irse keeps it: idos). */
  var REFLEXIVE_PRONOUNS = ['me', 'te', 'se', 'nos', 'os', 'se'];
  function pronominalBase(v) {
    if (!v || v.slice(-2) !== 'se') return null;
    var base = v.slice(0, -2);
    return (base.length >= 2 && /(ar|er|ir)$/.test(base)) ? base : null;
  }
  function vowelGroups(word) {
    var groups = [], cur = null;
    for (var i = 0; i < word.length; i++) {
      var ch = word.charAt(i);
      if ('aeiouáéíóúü'.indexOf(ch) === -1) { cur = null; continue; }
      var prev = cur ? word.charAt(cur.end - 1) : '';
      var split = cur && (('aeoáéó'.indexOf(prev) !== -1 && 'aeoáéó'.indexOf(ch) !== -1) ||
        'íú'.indexOf(prev) !== -1 || 'íú'.indexOf(ch) !== -1);
      if (!cur || split) { cur = { start: i, end: i + 1 }; groups.push(cur); }
      else cur.end = i + 1;
    }
    return groups;
  }
  /* Attach a reflexive pronoun to an imperative/gerund form, keeping
     the stress on the same vowel: a written accent appears when the
     stressed syllable becomes antepenultimate or earlier
     (levanta + te → levántate, levantando + se → levantándose), and
     a stressed i/u next to another vowel keeps its accent
     (dormid → dormíos). Person index is the 6-person table order. */
  function attachReflexive(form, pronoun, personIdx) {
    if (!form || form === '—') return form;
    var groups = vowelGroups(form);
    if (!groups.length) return form + pronoun;
    var stressed = -1, gi;
    for (gi = 0; gi < form.length; gi++) {
      if ('áéíóú'.indexOf(form.charAt(gi)) !== -1) { stressed = gi; break; }
    }
    if (stressed === -1) {
      var last = form.charAt(form.length - 1);
      var group = ('aeiouáéíóúns'.indexOf(last) !== -1 && groups.length > 1)
        ? groups[groups.length - 2] : groups[groups.length - 1];
      stressed = group.end - 1;
      for (gi = group.start; gi < group.end; gi++) {
        if ('aeo'.indexOf(form.charAt(gi)) !== -1) stressed = gi;
      }
    }
    var base = form;
    if (personIdx === 3 && base.slice(-1) === 's') base = base.slice(0, -1);
    if (personIdx === 4 && base.slice(-1) === 'd' && base !== 'id') base = base.slice(0, -1);
    var attached = base + pronoun;
    var aGroups = vowelGroups(attached), sGroup = -1;
    for (gi = 0; gi < aGroups.length; gi++) {
      if (stressed >= aGroups[gi].start && stressed < aGroups[gi].end) sGroup = gi;
    }
    var ch = attached.charAt(stressed);
    var neighbourVowel = (stressed > 0 && 'aeiouáéíóú'.indexOf(attached.charAt(stressed - 1)) !== -1) ||
      (stressed + 1 < attached.length && 'aeiouáéíóú'.indexOf(attached.charAt(stressed + 1)) !== -1);
    var needsAccent = (sGroup !== -1 && aGroups.length - 1 - sGroup >= 2) ||
      ((ch === 'i' || ch === 'u') && neighbourVowel);
    if (needsAccent && 'aeiou'.indexOf(ch) !== -1) {
      attached = attached.slice(0, stressed) + 'áéíóú'.charAt('aeiou'.indexOf(ch)) + attached.slice(stressed + 1);
    }
    return attached;
  }
  /* Imperfect subjunctive, both series: -ra (hablara, comiera,
     fuera) and -se (hablase, comiese, fuese) mean the same and are
     built on the 3rd-person plural preterite minus -ron, so every
     preterite irregularity carries over (pidieron -> pidiera /
     pidiese, condujeron -> condujera / condujese, rieron -> riera /
     riese, fueron -> fuera / fuese). Nosotros/vosotros stress the
     stem vowel itself (habl-Á-ramos / habl-Á-semos, habl-A-rais /
     habl-A-seis), so the stem's final vowel drops before those two
     endings. The ending vowel is the stem's final vowel, not the
     verb class: an irregular -ar preterite stem can end in e
     (anduvie- -> anduvi-É-ramos / anduvi-É-semos). Person order is
     the 6-person table order. */
  function impSubjForms(preterite3pl, series) {
    var base = preterite3pl.slice(0, -3);
    var aStem = base.slice(-1) === 'a';
    var ends = series === 'se'
      ? (aStem ? ['se', 'ses', 'se', 'ásemos', 'aseis', 'sen']
               : ['se', 'ses', 'se', 'ésemos', 'eseis', 'sen'])
      : (aStem ? ['ra', 'ras', 'ra', 'áramos', 'arais', 'ran']
               : ['ra', 'ras', 'ra', 'éramos', 'erais', 'ran']);
    return ends.map(function (e, i) {
      return (i === 3 || i === 4 ? base.slice(0, -1) : base) + e;
    });
  }
  /* Stem-change helpers — shared with the drill (STEM_CHANGE and
     DRILL_PRET_OVERRIDES below). The present-tense changed stem applies
     to every person except nosotros/vosotros; -ir verbs raise the vowel
     again in the 3rd-person preterite (e → i, o → u: pedir → pidió,
     dormir → durmió), in the gerund (pidiendo, durmiendo) and in the
     nosotros/vosotros present subjunctive (pidamos, durmamos). */
  function raisedStem(changed) {
    return changed.replace('ie', 'i').replace('ue', 'u');
  }
  /* Spelling adjustments where the stem meets an ending. The stem-final
     letter stands for one sound, and the spelling has to keep it:
     - before -e / -é, g → gu (-gar verbs: pagar → pague, pagué;
       jugar → juegue; the g of -gir verbs is /x/ and stays g:
       corregir → corrige), z → c (-zar verbs: empezar → empiece,
       empecé) and c → qu (-car verbs: tocar → toque, toqué;
       buscar → busque, busqué);
     - before -a / -o, -guir drops its silent u (seguir → sigo, siga)
       and -gir writes its /x/ as j (corregir → corrijo, corrija).
     - before -a / -o, -cer writes its /s/ as z and -ger writes its /x/
       as j (coger → cojo, coja; proteger → protejo, proteja) — cycle 10.
       -cir verbs insert the z too (conducir → conduzco, conduzca) —
       cycle 16, except the decir family, which is genuinely
       irregular (digo).
       Most -cer verbs insert the z before the c (conocer → conozco,
       conozca; nacer → nazco; parecer → parezco); the small -zo family
       — vencer, convencer, ejercer, torcer, cocer, mecer and their
       compounds — replaces the c with z instead (venzo, venza;
       ejerzo, ejerza). The preterite yo is untouched by this: its
       ending starts with -í, so no rule here fires (vencí, cogí).
       Hacer is excluded: it is genuinely irregular (hago, haga),
       not a -zco verb.
     Used on the stem-change path and on the regular path (present,
     subjunctive, preterite yo, imperative) — the regular -gar / -zar
     / -car fix. */
  function adjStem(stem, ending, verb) {
    if (!ending) return stem;
    var first = ending.charAt(0);
    if (first === 'á') first = 'a';
    else if (first === 'é') first = 'e';
    else if (first === 'ó') first = 'o';
    if (first === 'e') {
      if (stem.slice(-1) === 'g' && verb.slice(-3) === 'gar') return stem + 'u';
      if (stem.slice(-1) === 'z') return stem.slice(0, -1) + 'c';
      if (stem.slice(-1) === 'c' && verb.slice(-3) === 'car') return stem.slice(0, -1) + 'qu';
    }
    if (first === 'a' || first === 'o') {
      if (verb.slice(-4) === 'guir' && stem.slice(-2) === 'gu') return stem.slice(0, -1);
      if (verb.slice(-3) === 'gir' && stem.slice(-1) === 'g') return stem.slice(0, -1) + 'j';
      if (verb !== 'hacer' && verb.slice(-3) === 'cer' && stem.slice(-1) === 'c') {
        /* -zo family (suffix match, so compounds are covered: convencer,
           retorcer, escocer): replace the c with z. Every other -cer
           verb inserts z before the c: conozco, nazco, parezco. */
        var zo = ['vencer', 'ejercer', 'torcer', 'cocer', 'mecer'];
        for (var zi = 0; zi < zo.length; zi++) {
          if (verb.slice(-zo[zi].length) === zo[zi]) return stem.slice(0, -1) + 'z';
        }
        return stem.slice(0, -1) + 'zc';
      }
      /* -cir verbs take z before -a / -o, like most -cer verbs
         (conducir → conduzco, conduzca; traducir, producir,
         reducir the same). Consonant + c replaces the c with z
         (fruncir → frunzo, esparcir → esparzo), like the -zo rule
         for -cer verbs above; vowel + c inserts z (conducir →
         conduzco, lucir → luzco). Decir and its compounds
         (bendecir, maldecir, predecir) are excluded: genuinely
         irregular (digo, diga), UI-routed like hacer. */
      if (verb.slice(-5) !== 'decir' && verb.slice(-3) === 'cir' && stem.slice(-1) === 'c') {
        if (/[aeiouáéíóú]/.test(stem.slice(-2, -1))) return stem.slice(0, -1) + 'zc';
        return stem.slice(0, -1) + 'z';
      }
      if (verb.slice(-3) === 'ger' && stem.slice(-1) === 'g') return stem.slice(0, -1) + 'j';
    }
    return stem;
  }
  /* 'e → ie' / 'o → ue' / 'e → i' / 'u → ue' for the label, derived
     from the plain stem and the changed stem. */
  function stemChangeLabel(stem, changed) {
    var i = 0;
    while (i < stem.length && i < changed.length && stem[i] === changed[i]) i++;
    if (i >= stem.length) return null;
    var dip = changed.slice(i, i + 2);
    if ((dip === 'ie' && stem[i] === 'e') || (dip === 'ue' && (stem[i] === 'o' || stem[i] === 'u'))) {
      if (changed.slice(i + 2) === stem.slice(i + 1)) return stem[i] + ' → ' + dip;
    }
    if (changed.length === stem.length) return stem[i] + ' → ' + changed[i];
    if (changed[i] === 'e' && i > 0 && stem[i - 1] === 'u' && changed.slice(i + 1) === stem.slice(i)) {
      return 'u → ue';
    }
    return null;
  }
  /* Content round 10: the irregular stems whose compounds share the
     base preterite — prefix + base table (detener -> detuve,
     componer -> compuse, convenir -> convine, bendecir -> bendije,
     deshacer -> deshice, atraer -> atraje, desandar -> desanduve).
     Satisfacer is the one exception: its preterite is satisfice,
     not satisf- + hice, so it is excluded here and stays nulled for
     the imperfect subjunctive below. */
  var COMPOUND_IRREG_STEMS = ['tener', 'poner', 'venir', 'decir', 'hacer', 'traer', 'andar'];
  /* Round 31: compounds of the yo-go bases follow the base verb outside
     the preterite too (round 12 did this for hacer / traer only):
     prefix + base present (detengo, compongo, convengo, predigo),
     subjunctive from the base yo stem (detenga), the short future /
     conditional stem (detendré, compondría, convendré; decir compounds
     keep the regular future / conditional they already had: predeciré,
     bendeciré),
     the accented tú imperative (detén, compón, convén; decir compounds
     take the él present: predice, bendice), prefix + base participle
     (compuesto, predicho — bendecir / maldecir keep bendecido /
     maldecido) and gerund (conviniendo, prediciendo). Andar compounds
     stay on the regular derivation (desando). */
  var YO_GO_COMPOUND_BASES = ['tener', 'poner', 'venir', 'decir', 'hacer', 'traer'];
  var COMPOUND_FUTURE_STEMS = { hacer: 'har', tener: 'tendr', poner: 'pondr', venir: 'vendr' };
  var COMPOUND_TU_IMPERATIVE = { hacer: 'haz', tener: 'tén', poner: 'pón', venir: 'vén' };
  function yoGoCompoundBase(v) {
    var s = compoundIrregStem(v);
    return (s && YO_GO_COMPOUND_BASES.indexOf(s) >= 0) ? s : null;
  }
  function compoundParticiple(v) {
    var s = yoGoCompoundBase(v);
    if (!s || v === 'bendecir' || v === 'maldecir') return null;
    if (typeof ANF_V3 === 'undefined' || !ANF_V3.IRREGULAR[s] || !ANF_V3.IRREGULAR[s].participle) return null;
    return v.slice(0, -s.length) + ANF_V3.IRREGULAR[s].participle;
  }
  function compoundIrregStem(v) {
    if (v === 'satisfacer') return null;
    for (var i = 0; i < COMPOUND_IRREG_STEMS.length; i++) {
      var s = COMPOUND_IRREG_STEMS[i];
      if (v.length > s.length && v.slice(-s.length) === s) return s;
    }
    return null;
  }
  function conjugate(verb) {
    var v = norm(verb);
    var type = null, stem = '';
    if (v.length > 2 && v.slice(-2) === 'ar') { type = 'ar'; stem = v.slice(0, -2); }
    else if (v.length > 2 && v.slice(-2) === 'er') { type = 'er'; stem = v.slice(0, -2); }
    else if (v.length > 2 && v.slice(-2) === 'ir') { type = 'ir'; stem = v.slice(0, -2); }
    else return null;
    var E = ENDINGS[type];
    function table(endings, base) {
      return endings.map(function (e, i) { return e === null ? '—' : (base || stem) + e; });
    }
    var futureBase = v, condBase = v;
    /* Stem-change routing: the same tables the drill uses (STEM_CHANGE
       and DRILL_PRET_OVERRIDES, defined below — read at call time, so
       order in the file does not matter). Before this fix the conjugator
       applied plain regular rules here, so jugar → jugo and pedir → pedo. */
    var sc = (typeof STEM_CHANGE !== 'undefined') ? STEM_CHANGE[v] : null;
    var scChanged = sc ? sc.changed : null;
    var scRaised = scChanged ? raisedStem(scChanged) : null;
    var scLabel = sc ? stemChangeLabel(stem, scChanged) : null;
    var present = E.present.map(function (e, i) {
      var base = (sc && i !== 3 && i !== 4) ? scChanged : stem;
      /* The regular path applies adjStem too (cycle 10): without it the
         -cer / -ger rule above never fires in the present (venco, cogo),
         and neither do the existing -gir / -guir ones (dirigo for
         dirigir, conseguo for conseguir). -gar / -zar / -car are
         unaffected before o/a — their rules only fire before e. */
      return adjStem(base, e, v) + e;
    });
    var pretEnds = preteriteEndings(type, stem, v);
    var preterite = pretEnds.map(function (e, i) {
      /* -ducir verbs take the j-stem preterite (conduje, condujo,
         traduje, produje — the same pattern as decir → dije). The
         whole table is irregular, so per-person overrides alone
         would leave vosotros wrong (the override map has no
         vosotros person); the DRILL_PRET_OVERRIDES entries below
         exist so drillForm agrees for the five drill persons. */
      if (v.slice(-5) === 'ducir') {
        return v.slice(0, -5) + 'duj' + ['e', 'iste', 'o', 'imos', 'isteis', 'eron'][i];
      }
      /* Content round 10: andar / traer / caber carry their preterite
         verbatim in IRREG_TENSES (anduve, traje, cupe — the regular
         derivation would give andé, tray-, cab-), and the same lookup
         corrects the 16 irregulars here too (tener -> tuve, not
         tení; renderConjugation already served them from the table,
         so nothing visible changes for them). Compounds take prefix
         + base preterite via compoundIrregStem above. */
      var irTPret = (typeof IRREG_TENSES !== 'undefined') ? IRREG_TENSES[v] : null;
      if (irTPret && irTPret.preterite) return irTPret.preterite[i];
      var compStem = compoundIrregStem(v);
      if (compStem) return v.slice(0, -compStem.length) + IRREG_TENSES[compStem].preterite[i];
      /* Drill preterite overrides first (spelling: empecé, jugué;
         -ir 3rd person: pidió, durmió). Drill person index: 0 yo,
         1 tú, 2 él/ella, 3 nosotros, 4 ellos — vosotros (i = 4 here)
         has no drill person, so it never matches an override. */
      var dpi = i === 5 ? 4 : (i === 4 ? -1 : i);
      var over = (dpi >= 0 && typeof DRILL_PRET_OVERRIDES !== 'undefined')
        ? DRILL_PRET_OVERRIDES[v + '|' + dpi] : null;
      if (over) return over;
      if (sc && type === 'ir' && (i === 2 || i === 5)) {
        return scRaised + preteriteEndings(type, scRaised, v)[i];
      }
      /* Regular path, and stem-changers outside the -ir 3rd person:
         the spelling rule applies to the yo -é ending too
         (pagar → pagué, buscar → busqué, tocar → toqué; -er / -ir
         yo ends in -í, so adjStem leaves those alone). */
      return adjStem(stem, e, v) + e;
    });
    var gerund = (v === 'poder') ? 'pudiendo' /* the one -er verb whose gerund raises o → u; the UI shows the same form from ANF_V3.IRREGULAR */
      : (sc && type === 'ir') ? scRaised + 'iendo' : gerundForm(type, stem, v);
    var subjunctive = E.subjunctive.map(function (e, i) {
      if (!sc) return adjStem(stem, e, v) + e;
      var base = (i === 3 || i === 4) ? (type === 'ir' ? scRaised : stem) : scChanged;
      return adjStem(base, e, v) + e;
    });
    /* Special vowel-stem classes (-uir, oír, -eír, caer): the regular
       derivation above gives construo / construá, oo / oa, reo / rea
       and cao / caa, and the imperative below would inherit the
       error. The verified paradigms replace present, subjunctive,
       imperative and (for -eír) preterite/gerund; the imperfect
       subjunctive then derives from the corrected preterite
       (rieron → riera). No compound base below overlaps these. */
    var special = specialClassForms(v, String(verb || '').toLowerCase());
    if (special) {
      present = special.present;
      subjunctive = special.subjunctive;
      if (special.preterite) preterite = special.preterite;
      if (special.gerund) gerund = special.gerund;
    }
    /* Content round 12: compounds of hacer / traer take prefix +
       base present/subjunctive/future/conditional — the regular
       derivation gets them wrong (deshazco, deshazca, deshaceré;
       atrao, atraa). Content round 16 extends the same rule to the
       compounds of tener / poner / venir / decir (deteno, deteneré,
       detenería, detena for detengo, detendré, detendría, detenga;
       compono for compongo; predeco for predigo). The base tables
       come from ANF_V3.IRREGULAR (hago/traigo, traiga; tener's
       subjunctive is tenga). Poner/venir/decir carry no subjunctive
       table, so theirs is built from the yo stem (pongo -> pong-,
       vengo -> veng-, digo -> dig-) + -a endings, the same fallback
       hacer uses. Future/conditional take the short stems (hacer
       har-, tener tendr-, poner pondr-, venir vendr-, decir dir-).
       Preterite and imperfect subjunctive are already right via the
       round-10 compound preterite rule above, and traer compounds
       keep their regular future (atraeré). The imperative below is
       built from present/subjunctive, so it follows automatically.
       Andar compounds keep their existing derivation. */
    var compBase = compoundIrregStem(v);
    var COMP_FUT_STEMS = { hacer: 'har', tener: 'tendr', poner: 'pondr', venir: 'vendr', decir: 'dir' };
    if ((compBase === 'hacer' || compBase === 'traer' || compBase === 'tener' || compBase === 'poner' || compBase === 'venir' || compBase === 'decir') && typeof ANF_V3 !== 'undefined' && ANF_V3.IRREGULAR[compBase]) {
      var compPrefix = v.slice(0, -compBase.length);
      var basePres = ANF_V3.IRREGULAR[compBase].present;
      present = basePres.map(function (f) { return compPrefix + f; });
      var baseSubj = ANF_V3.IRREGULAR[compBase].subjunctive;
      if (baseSubj) {
        subjunctive = baseSubj.map(function (f) { return compPrefix + f; });
      } else {
        /* hacer / poner / venir / decir carry no subjunctive table:
           stem from the yo form (hago -> hag-, pongo -> pong-,
           vengo -> veng-, digo -> dig-) + -a endings, as
           renderConjugation does. */
        var subjStem = (compPrefix + basePres[0]).slice(0, -1);
        subjunctive = ['a', 'as', 'a', 'amos', 'áis', 'an'].map(function (e) { return subjStem + e; });
      }
      /* Bendecir / maldecir keep the regular future and conditional
         (bendeciré, bendeciría — RAE DPD). Gerunds follow the base
         (conviniendo, prediciendo, bendiciendo), not conveniendo. */
      if (COMP_FUT_STEMS[compBase] && v !== 'bendecir' && v !== 'maldecir') { futureBase = compPrefix + COMP_FUT_STEMS[compBase]; condBase = compPrefix + COMP_FUT_STEMS[compBase]; }
      if (ANF_V3.IRREGULAR[compBase].gerund) gerund = compPrefix + ANF_V3.IRREGULAR[compBase].gerund;
    }
    /* Imperfect subjunctive, -ra and -se series side by side
       (impSubjForms above). The 16 irregulars carry their -ra forms
       verbatim in IRREG_TENSES; their -se forms derive from the same
       corrected preterite (fueron -> fuese, tuvieron -> tuviese).
       -eír verbs derive from the corrected preterite too (rieron ->
       riera / riese). Satisfacer stays nulled in both series, as
       before: null means "not shown", never a wrong form. */
    var impSubjunctive = impSubjForms(preterite[5], 'ra');
    var impSubjunctiveSe = impSubjForms(preterite[5], 'se');
    var irTImp = (typeof IRREG_TENSES !== 'undefined') ? IRREG_TENSES[v] : null;
    if (irTImp && irTImp.impSubjunctive) impSubjunctive = irTImp.impSubjunctive;
    else if (v === 'satisfacer') { impSubjunctive = null; impSubjunctiveSe = null; }
    var imperative = E.imperative.map(function (e, i) {
      if (e === null) return '—';
      /* Content round 12: hacer/traer compounds take their imperative
         from the (fixed) subjunctive for usted/nosotros/ustedes, as
         stem-changers do below — the regular derivation gives deshazca
         / atraa there. The tú form of hacer compounds is the irregular
         haz (prefix + haz); traer compounds keep the regular tú form
         (atrae), which is already right. Content round 16 extends the
         same routing to the tener/poner/venir/decir compounds: their
         usted/nosotros/ustedes forms come from the fixed subjunctive
         (detenga, componga, convenga, prediga), and their tú form is
         prefix + tén/pón/vén (detén, compón, convén) — except decir
         compounds, whose tú imperative is the él present form
         (predice, bendice), like stem-changers below. */
      if (!sc) {
        if (compBase === 'hacer' && i === 1) return v.slice(0, -compBase.length) + 'haz';
        if (compBase === 'tener' && i === 1) return v.slice(0, -compBase.length) + 'tén';
        if (compBase === 'poner' && i === 1) return v.slice(0, -compBase.length) + 'pón';
        if (compBase === 'venir' && i === 1) return v.slice(0, -compBase.length) + 'vén';
        if (compBase === 'decir' && i === 1) return present[2];
        if ((compBase === 'hacer' || compBase === 'traer' || compBase === 'tener' || compBase === 'poner' || compBase === 'venir' || compBase === 'decir') && (i === 2 || i === 3 || i === 5)) return subjunctive[i];
        return adjStem(stem, e, v) + e;
      }
      /* The usted / nosotros / ustedes forms come from the subjunctive
         (same spelling rule: pague, paguemos, paguen), and vosotros
         takes the same endings for -er / -ir verbs. */
      if (i === 1) return present[2];
      if (i === 2 || i === 3 || i === 5) return subjunctive[i];
      return adjStem(stem, e, v) + e; /* vosotros: regular even for stem-changers */
    });
    if (special) {
      imperative = special.imperative.map(function (f) { return f === null ? '—' : f; });
    }
    /* Content round 13: hacer/traer compounds take prefix + base
       participle (deshecho, atraído) — the regular derivation gives
       deshacido / atraido (no accent). The base participle comes from
       ANF_V3.IRREGULAR (hecho/traído), the same source the bare verbs
       are served from in the UI. Content round 16 adds the poner/decir
       compounds (compuesto, predicho — the regular derivation gives
       componido / predecido). Bendecir and maldecir are the exception:
       they follow decir everywhere else, but their participle is
       regular (bendecido, maldecido — bendito/maldito live only as
       adjectives, never in the perfect), so they keep the regular
       derivation. Tener/venir compounds keep the regular derivation
       too: their participles are regular (detenido, convenido).
       Only these bases: other compounds keep the regular
       derivation. */
    /* Content round 14: -er / -ir verbs whose stem ends in a vowel
       carry the accent on the participle ending (leer -> leído,
       creer -> creído, caer -> caído, oír -> oído) — the same
       vowel-accent rule drillParticiple() already had. Stems ending
       in u (-uir verbs: construir, huir) are excluded: their -uido
       is a diphthong, not a hiatus, so construido / huido take no
       accent. The hacer/traer compound override below still wins
       for those verbs (deshecho, atraído). */
    var participle = ((type === 'er' || type === 'ir') && /[aeioáéíó]$/.test(stem))
      ? stem + 'ído' : stem + E.participle;
    if ((compBase === 'hacer' || compBase === 'traer' || compBase === 'poner' || (compBase === 'decir' && v !== 'bendecir' && v !== 'maldecir')) && typeof ANF_V3 !== 'undefined' && ANF_V3.IRREGULAR[compBase] && ANF_V3.IRREGULAR[compBase].participle) {
      participle = v.slice(0, -compBase.length) + ANF_V3.IRREGULAR[compBase].participle;
    }
    if (v === 'morir') participle = 'muerto'; /* irregular participle, like abrir/escribir in the drill map */
    return {
      verb: v, type: type, stem: stem,
      stemChange: scLabel,
      special: special ? special.kind : null,
      present: present,
      preterite: preterite,
      imperfect: table(E.imperfect),
      future: table(['é', 'ás', 'á', 'emos', 'éis', 'án'], futureBase),
      conditional: table(['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'], condBase),
      subjunctive: subjunctive,
      impSubjunctive: impSubjunctive,
      impSubjunctiveSe: impSubjunctiveSe,
      imperative: imperative,
      gerund: gerund,
      participle: participle
    };
  }
  /* v6: preterite / imperfect / future / conditional forms of the 16
     irregular verbs, from data/irregular-tenses.js (ANF_IRREGULAR_TENSES)
     when it loaded — plus andar, traer and caber (content round 10)
     and a preterite/imperfect/future/conditional-only entry for
     satisfacer (content round 11; no impSubjunctive on purpose).
     Cycle 25: the imperfect subjunctive (-ra forms)
     tables live in the same file.
     The fallback below mirrors that file exactly, so the drill and the
     conjugator still work if the data file is missing (e.g. a single-file
     build made before the build script learned to inline it) — the data
     file always wins when present. */
  var IRREG_TENSES_FALLBACK = {
    ser: { preterite: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'], imperfect: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'], future: ['seré', 'serás', 'será', 'seremos', 'seréis', 'serán'], conditional: ['sería', 'serías', 'sería', 'seríamos', 'seríais', 'serían'], impSubjunctive: ['fuera', 'fueras', 'fuera', 'fuéramos', 'fuerais', 'fueran'] },
    estar: { preterite: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'], imperfect: ['estaba', 'estabas', 'estaba', 'estábamos', 'estabais', 'estaban'], future: ['estaré', 'estarás', 'estará', 'estaremos', 'estaréis', 'estarán'], conditional: ['estaría', 'estarías', 'estaría', 'estaríamos', 'estaríais', 'estarían'], impSubjunctive: ['estuviera', 'estuvieras', 'estuviera', 'estuviéramos', 'estuvierais', 'estuvieran'] },
    ir: { preterite: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'], imperfect: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'], future: ['iré', 'irás', 'irá', 'iremos', 'iréis', 'irán'], conditional: ['iría', 'irías', 'iría', 'iríamos', 'iríais', 'irían'], impSubjunctive: ['fuera', 'fueras', 'fuera', 'fuéramos', 'fuerais', 'fueran'] },
    haber: { preterite: ['hube', 'hubiste', 'hubo', 'hubimos', 'hubisteis', 'hubieron'], imperfect: ['había', 'habías', 'había', 'habíamos', 'habíais', 'habían'], future: ['habré', 'habrás', 'habrá', 'habremos', 'habréis', 'habrán'], conditional: ['habría', 'habrías', 'habría', 'habríamos', 'habríais', 'habrían'], impSubjunctive: ['hubiera', 'hubieras', 'hubiera', 'hubiéramos', 'hubierais', 'hubieran'] },
    tener: { preterite: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'], imperfect: ['tenía', 'tenías', 'tenía', 'teníamos', 'teníais', 'tenían'], future: ['tendré', 'tendrás', 'tendrá', 'tendremos', 'tendréis', 'tendrán'], conditional: ['tendría', 'tendrías', 'tendría', 'tendríamos', 'tendríais', 'tendrían'], impSubjunctive: ['tuviera', 'tuvieras', 'tuviera', 'tuviéramos', 'tuvierais', 'tuvieran'] },
    saber: { preterite: ['supe', 'supiste', 'supo', 'supimos', 'supisteis', 'supieron'], imperfect: ['sabía', 'sabías', 'sabía', 'sabíamos', 'sabíais', 'sabían'], future: ['sabré', 'sabrás', 'sabrá', 'sabremos', 'sabréis', 'sabrán'], conditional: ['sabría', 'sabrías', 'sabría', 'sabríamos', 'sabríais', 'sabrían'], impSubjunctive: ['supiera', 'supieras', 'supiera', 'supiéramos', 'supierais', 'supieran'] },
    poder: { preterite: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'], imperfect: ['podía', 'podías', 'podía', 'podíamos', 'podíais', 'podían'], future: ['podré', 'podrás', 'podrá', 'podremos', 'podréis', 'podrán'], conditional: ['podría', 'podrías', 'podría', 'podríamos', 'podríais', 'podrían'], impSubjunctive: ['pudiera', 'pudieras', 'pudiera', 'pudiéramos', 'pudierais', 'pudieran'] },
    querer: { preterite: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron'], imperfect: ['quería', 'querías', 'quería', 'queríamos', 'queríais', 'querían'], future: ['querré', 'querrás', 'querrá', 'querremos', 'querréis', 'querrán'], conditional: ['querría', 'querrías', 'querría', 'querríamos', 'querríais', 'querrían'], impSubjunctive: ['quisiera', 'quisieras', 'quisiera', 'quisiéramos', 'quisierais', 'quisieran'] },
    hacer: { preterite: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'], imperfect: ['hacía', 'hacías', 'hacía', 'hacíamos', 'hacíais', 'hacían'], future: ['haré', 'harás', 'hará', 'haremos', 'haréis', 'harán'], conditional: ['haría', 'harías', 'haría', 'haríamos', 'haríais', 'harían'], impSubjunctive: ['hiciera', 'hicieras', 'hiciera', 'hiciéramos', 'hicierais', 'hicieran'] },
    decir: { preterite: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'], imperfect: ['decía', 'decías', 'decía', 'decíamos', 'decíais', 'decían'], future: ['diré', 'dirás', 'dirá', 'diremos', 'diréis', 'dirán'], conditional: ['diría', 'dirías', 'diría', 'diríamos', 'diríais', 'dirían'], impSubjunctive: ['dijera', 'dijeras', 'dijera', 'dijéramos', 'dijerais', 'dijeran'] },
    venir: { preterite: ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'], imperfect: ['venía', 'venías', 'venía', 'veníamos', 'veníais', 'venían'], future: ['vendré', 'vendrás', 'vendrá', 'vendremos', 'vendréis', 'vendrán'], conditional: ['vendría', 'vendrías', 'vendría', 'vendríamos', 'vendríais', 'vendrían'], impSubjunctive: ['viniera', 'vinieras', 'viniera', 'viniéramos', 'vinierais', 'vinieran'] },
    poner: { preterite: ['puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron'], imperfect: ['ponía', 'ponías', 'ponía', 'poníamos', 'poníais', 'ponían'], future: ['pondré', 'pondrás', 'pondrá', 'pondremos', 'pondréis', 'pondrán'], conditional: ['pondría', 'pondrías', 'pondría', 'pondríamos', 'pondríais', 'pondrían'], impSubjunctive: ['pusiera', 'pusieras', 'pusiera', 'pusiéramos', 'pusierais', 'pusieran'] },
    salir: { preterite: ['salí', 'saliste', 'salió', 'salimos', 'salisteis', 'salieron'], imperfect: ['salía', 'salías', 'salía', 'salíamos', 'salíais', 'salían'], future: ['saldré', 'saldrás', 'saldrá', 'saldremos', 'saldréis', 'saldrán'], conditional: ['saldría', 'saldrías', 'saldría', 'saldríamos', 'saldríais', 'saldrían'], impSubjunctive: ['saliera', 'salieras', 'saliera', 'saliéramos', 'salierais', 'salieran'] },
    dar: { preterite: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'], imperfect: ['daba', 'dabas', 'daba', 'dábamos', 'dabais', 'daban'], future: ['daré', 'darás', 'dará', 'daremos', 'daréis', 'darán'], conditional: ['daría', 'darías', 'daría', 'daríamos', 'daríais', 'darían'], impSubjunctive: ['diera', 'dieras', 'diera', 'diéramos', 'dierais', 'dieran'] },
    ver: { preterite: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'], imperfect: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'], future: ['veré', 'verás', 'verá', 'veremos', 'veréis', 'verán'], conditional: ['vería', 'verías', 'vería', 'veríamos', 'veríais', 'verían'], impSubjunctive: ['viera', 'vieras', 'viera', 'viéramos', 'vierais', 'vieran'] },
    conocer: { preterite: ['conocí', 'conociste', 'conoció', 'conocimos', 'conocisteis', 'conocieron'], imperfect: ['conocía', 'conocías', 'conocía', 'conocíamos', 'conocíais', 'conocían'], future: ['conoceré', 'conocerás', 'conocerá', 'conoceremos', 'conoceréis', 'conocerán'], conditional: ['conocería', 'conocerías', 'conocería', 'conoceríamos', 'conoceríais', 'conocerían'], impSubjunctive: ['conociera', 'conocieras', 'conociera', 'conociéramos', 'conocierais', 'conocieran'] },
    andar: { preterite: ['anduve', 'anduviste', 'anduvo', 'anduvimos', 'anduvisteis', 'anduvieron'], imperfect: ['andaba', 'andabas', 'andaba', 'andábamos', 'andabais', 'andaban'], future: ['andaré', 'andarás', 'andará', 'andaremos', 'andaréis', 'andarán'], conditional: ['andaría', 'andarías', 'andaría', 'andaríamos', 'andaríais', 'andarían'], impSubjunctive: ['anduviera', 'anduvieras', 'anduviera', 'anduviéramos', 'anduvierais', 'anduvieran'] },
    traer: { preterite: ['traje', 'trajiste', 'trajo', 'trajimos', 'trajisteis', 'trajeron'], imperfect: ['traía', 'traías', 'traía', 'traíamos', 'traíais', 'traían'], future: ['traeré', 'traerás', 'traerá', 'traeremos', 'traeréis', 'traerán'], conditional: ['traería', 'traerías', 'traería', 'traeríamos', 'traeríais', 'traerían'], impSubjunctive: ['trajera', 'trajeras', 'trajera', 'trajéramos', 'trajerais', 'trajeran'] },
    caber: { preterite: ['cupe', 'cupiste', 'cupo', 'cupimos', 'cupisteis', 'cupieron'], imperfect: ['cabía', 'cabías', 'cabía', 'cabíamos', 'cabíais', 'cabían'], future: ['cabré', 'cabrás', 'cabrá', 'cabremos', 'cabréis', 'cabrán'], conditional: ['cabría', 'cabrías', 'cabría', 'cabríamos', 'cabríais', 'cabrían'], impSubjunctive: ['cupiera', 'cupieras', 'cupiera', 'cupiéramos', 'cupierais', 'cupieran'] },
    satisfacer: { preterite: ['satisfice', 'satisficiste', 'satisfizo', 'satisficimos', 'satisficisteis', 'satisficieron'], imperfect: ['satisfacía', 'satisfacías', 'satisfacía', 'satisfacíamos', 'satisfacíais', 'satisfacían'], future: ['satisfaré', 'satisfarás', 'satisfará', 'satisfaremos', 'satisfaréis', 'satisfarán'], conditional: ['satisfaría', 'satisfarías', 'satisfaría', 'satisfaríamos', 'satisfaríais', 'satisfarían'] } /* no impSubjunctive on purpose — see data/irregular-tenses.js */
  };
  var IRREG_TENSES = (typeof ANF_IRREGULAR_TENSES !== 'undefined') ? ANF_IRREGULAR_TENSES : IRREG_TENSES_FALLBACK;
  function conjugationTables(q) {
    q = String(q || '').trim();
    if (!q) return null;
    /* Pronominal verbs (levantarse, dormirse, irse, reírse): conjugate
       the base verb, then put the matching pronoun before every
       conjugated form and attach it to the affirmative imperative
       and gerund. The participle takes no pronoun (me he levantado). */
    var pronBase = pronominalBase(norm(q));
    if (pronBase) {
      var baseData = conjugationTables(pronBase);
      if (!baseData) return null;
      var pronGerund = attachReflexive(baseData.gerund, 'se', 2);
      var pronTables = baseData.tables.map(function (t) {
        var isImperative = t[0].indexOf('Imperative') === 0;
        return [t[0], t[1].map(function (form, i) {
          if (form === '—') return form;
          return isImperative
            ? attachReflexive(form, REFLEXIVE_PRONOUNS[i], i)
            : REFLEXIVE_PRONOUNS[i] + ' ' + form;
        })];
      });
      return {
        heading: 'Pronominal verb · gerund: ' + pronGerund + ' · past participle: ' + baseData.participle,
        notes: ['The pronoun matches the person — me, te, se, nos, os, se — before the conjugated verb, attached to the affirmative imperative and the gerund.'].concat(baseData.notes),
        tables: pronTables,
        gerund: pronGerund,
        participle: baseData.participle,
        pronominal: true
      };
    }
    var notes = [];
    /* v3: the 19 most common irregular verbs — present tense + gerund/participle.
       v6: preterite, imperfect, future and conditional tables come from IRREG_TENSES. */
    var ir = (typeof ANF_V3 !== 'undefined') ? ANF_V3.IRREGULAR[norm(q)] : null;
    if (ir) {
      var heading = 'Irregular verb · gerund: ' + ir.gerund + ' · past participle: ' + ir.participle;
      notes.push(ir.note);
      var irTables = [['Present', ir.present]];
      var irT = IRREG_TENSES[norm(q)];
      if (irT) {
        irTables.push(['Preterite', irT.preterite], ['Imperfect', irT.imperfect], ['Future', irT.future]);
        if (irT.conditional) irTables.push(['Conditional', irT.conditional]);
        if (irT.impSubjunctive) irTables.push(['Imperfect subjunctive (–ra forms)', irT.impSubjunctive],
          ['Imperfect subjunctive (–se forms)', impSubjForms(irT.preterite[5], 'se')]);
      }
      /* Content round 11: satisfacer has no impSubjunctive on purpose,
         so say so — the same note the regular path shows — instead of
         silently omitting the table. Only satisfacer lacks it today. */
      if (irT && !irT.impSubjunctive) notes.push('Imperfect subjunctive (–ra and –se forms) not shown: this verb has an irregular preterite stem.');
      /* Cycle 19: the subjunctive comes from conjugate() when its yo
         form agrees with the irregular table's yo form. The subjunctive
         is built from that stem, so agreement means the stem is right
         (conocer → conozca, poder → pueda, querer → quiera). When they
         disagree (hacer → haco vs hago, decir → deco vs digo) the
         conjugator's subjunctive would be wrong, so it stays hidden. */
      /* Cycle 23: the irregular table carries the subjunctive verbatim
         for ser, estar, ir, haber, saber, dar, tener, ver — their
         subjunctive is not built from the yo stem (sea, esté, vaya…),
         so the conjugate() agreement check below never fires for them.
         The table wins when present; the paths below still cover the
         other irregulars (conocer, poder, querer, …) and hacer/decir. */
      var hasSubj = !!(ir.subjunctive && ir.subjunctive.length === 6);
      if (hasSubj) irTables.push(['Present subjunctive', ir.subjunctive]);
      var cc = conjugate(q);
      if (!hasSubj) {
        hasSubj = !!(cc && cc.present && cc.present[0] === ir.present[0]);
        if (hasSubj) irTables.push(['Present subjunctive', cc.subjunctive]);
      }
      /* Cycle 20: hacer/decir — conjugate()'s yo is wrong (haco/deco),
         so the agreement check above never fires, but the irregular
         table's yo form gives the right subjunctive stem (hago → hag-,
         digo → dig-): both are -er/-ir verbs, so the subjunctive is
         stem + -a endings (haga, diga). The same yo-stem rule covers
         the other -go irregulars whose subjunctive was missing
         (venir → venga, poner → ponga, salir → salga); the verbs
         whose subjunctive is not built from the yo stem (ser, estar,
         ir, haber, saber, dar, tener, ver) carry it in the table
         itself since cycle 23 (sea, esté, vaya…). */
      var subjForms = null;
      if (hasSubj) {
        subjForms = irTables[irTables.length - 1][1];
      } else if (/(go|zco)$/.test(ir.present[0])) {
        var subjStem = ir.present[0].slice(0, -1);
        subjForms = ['a', 'as', 'a', 'amos', 'áis', 'an'].map(function (e) { return subjStem + e; });
        irTables.push(['Present subjunctive', subjForms]);
        hasSubj = true;
      }
      if (!hasSubj) notes.push('Subjunctive forms for this verb are not in the app yet.');
      /* Imperative (affirmative) for the irregulars, previously not
         shown at all: tú is the short form where one exists (ten,
         pon, sal, ven, di, haz, ve, sé), otherwise the él present
         form; usted / nosotros / ustedes take the subjunctive
         (ir keeps vamos for nosotros); vosotros is the infinitive
         stem + -ad / -ed / -id (sed, id, dad, ved). Pronominal
         display (irse, ponerse) attaches the pronoun to these. */
      if (subjForms) {
        var shortTu = { tener: 'ten', poner: 'pon', salir: 'sal', venir: 'ven', decir: 'di', hacer: 'haz', ir: 've', ser: 'sé' };
        var baseV = norm(q);
        var vosEnding = baseV.slice(-2) === 'ar' ? 'ad' : (baseV.slice(-2) === 'er' ? 'ed' : 'id');
        irTables.push(['Imperative (affirmative)', [
          '—',
          shortTu[baseV] || ir.present[2],
          subjForms[2],
          baseV === 'ir' ? 'vamos' : subjForms[3],
          baseV.slice(0, -2) + vosEnding,
          subjForms[5]
        ]]);
      }
      return { heading: heading, notes: notes, tables: irTables, gerund: ir.gerund, participle: ir.participle };
    }
    var c = conjugate(q);
    if (!c) return null;
    var specialLabel = {
      uir: 'Verb in -uir (y-insertion: construyo, construya)',
      oir: 'Verb like oír (oigo, oyes; subjunctive oiga)',
      eir: 'Verb in -eír (e → i: río, rio, riendo)',
      caer: 'Verb like caer (caigo; subjunctive caiga)'
    }[c.special];
    var heading2 = (specialLabel || (c.stemChange ? 'Stem-changing -' + c.type + ' verb (' + c.stemChange + ')' : 'Regular -' + c.type + ' verb')) + ' · gerund: ' + c.gerund + ' · past participle: ' + c.participle;
    if (!c.impSubjunctive) notes.push('Imperfect subjunctive (–ra and –se forms) not shown: this verb has an irregular preterite stem.');
    var tables = [['Present', c.present], ['Preterite', c.preterite], ['Imperfect', c.imperfect], ['Future', c.future], ['Conditional', c.conditional], ['Present subjunctive', c.subjunctive], ['Imperfect subjunctive (–ra forms)', c.impSubjunctive], ['Imperfect subjunctive (–se forms)', c.impSubjunctiveSe], ['Imperative (affirmative)', c.imperative]].filter(function (t) { return t[1]; });
    return { heading: heading2, notes: notes, tables: tables, gerund: c.gerund, participle: c.participle };
  }
  function appendConjTables(out, tables) {
    tables.forEach(function (t) {
      out.appendChild(el('h4', null, t[0]));
      var tbl = el('table', 'conj-table');
      t[1].forEach(function (form, i) {
        var tr = el('tr');
        tr.appendChild(el('td', null, PRONOUNS[i]));
        tr.appendChild(el('td', null, form));
        tbl.appendChild(tr);
      });
      out.appendChild(tbl);
    });
  }
  /* Same tables as the Grammar conjugator, on the flashcard back:
     present up front, the rest one tap away. Verb detection lives in
     radar-slices.js so a noun like lugar never gets a table. */
  function appendCardConjugation(ans, node) {
    var R = window.ANF_RADAR;
    if (!R || !node) return;
    var known = (typeof ANF_V3 !== 'undefined') ? ANF_V3.IRREGULAR : null;
    var vb = R.verbBase(node.lemma, node.en, known);
    if (!vb) return;
    var data = conjugationTables(vb.base + (vb.reflexive ? 'se' : ''));
    if (!data || !data.tables.length) return;
    var wrap = el('div', 'card-conj');
    wrap.appendChild(el('p', 'kicker', 'Conjugation · ' + vb.base + (vb.reflexive ? ' (reflexive: me, te, se…)' : '')));
    wrap.appendChild(el('p', 'muted small', data.heading));
    appendConjTables(wrap, data.tables.slice(0, 1));
    if (data.tables.length > 1) {
      var more = el('details');
      more.appendChild(el('summary', 'muted small', 'More tenses (' + (data.tables.length - 1) + ')'));
      appendConjTables(more, data.tables.slice(1));
      data.notes.forEach(function (n) { more.appendChild(el('p', 'muted small', n)); });
      wrap.appendChild(more);
    }
    ans.appendChild(wrap);
  }
  /* Explain My Answer button: free, on-device, never gated. */
  function appendExplainAnswer(box, input) {
    var R = window.ANF_RADAR;
    if (!R) return;
    var btn = el('button', 'btn small', 'Explain my answer — free');
    btn.type = 'button';
    var out = el('div', 'explain-answer');
    btn.addEventListener('click', function () {
      out.innerHTML = '';
      out.appendChild(el('p', 'kicker', 'Explain my answer · free, on this device, no key'));
      R.explainAnswer(input).lines.forEach(function (line) {
        out.appendChild(el('p', 'muted small', line));
      });
      btn.hidden = true;
    });
    box.appendChild(btn);
    box.appendChild(out);
  }
  function renderConjugation() {
    var q = $('conj-input').value.trim();
    var out = $('conj-out');
    out.innerHTML = '';
    if (!q) return;
    var data = conjugationTables(q);
    if (!data) {
      out.appendChild(el('div', 'notice', '“' + q + '” doesn’t look like a regular -ar, -er or -ir verb. Try hablar, comer or vivir — a pronominal verb like levantarse — or an irregular like tener, ser or ir.'));
      return;
    }
    out.appendChild(el('p', null, data.heading));
    data.notes.forEach(function (n) { out.appendChild(el('p', 'muted small', n)); });
    appendConjTables(out, data.tables);
  }

  /* ---------- v2: grammar curriculum ---------- */
  var GRAMMAR = [
    { group: 'Beginner', topics: [
      { n: 'Articles', lessons: 6, intro: 'El, la, los, las — and un, una, unos, unas. The little word before a noun has to match it in gender and number: el libro, la casa, los libros, las casas.' },
      { n: 'Nouns', lessons: 6, intro: 'Every Spanish noun is masculine or feminine. Most nouns ending in -o are masculine (el libro) and most ending in -a are feminine (la casa). The article has to match: el / un for masculine, la / una for feminine.', note: 'Plurals add -s after a vowel (casa → casas) and -es after a consonant (papel → papeles). Nouns ending in -z change to -c: lápiz → lápices.' },
      { n: 'Subject Pronouns', lessons: 6, intro: 'Yo, tú, él, ella, usted, nosotros, vosotros, ellos. Spanish often drops the pronoun, because the verb ending already says who is acting: hablo means “I speak” on its own.' },
      { n: 'Alphabet and Syllables', lessons: 6, intro: '27 letters, five clear vowel sounds, and syllables that break cleanly between consonants. Spanish is spelled almost exactly as it sounds — learn the letters and you can read almost anything.' },
      { n: 'Present', lessons: 7, intro: 'The present tense covers what happens now and what happens regularly. Regular verbs follow patterns by ending; the most common verbs break them.', note: 'Drop the -ar / -er / -ir ending and add: for -ar verbs, -o, -as, -a, -amos, -áis, -an (hablo, hablas, habla…). For -er, -o, -es, -e, -emos, -éis, -en. For -ir, -o, -es, -e, -imos, -ís, -en. Try the conjugator above with any regular verb.' },
      { n: 'Present Progressive', lessons: 6, intro: 'Estar + the gerund (-ando / -iendo): what is happening right now. Estoy hablando — I am speaking. Están comiendo — they are eating.' },
      { n: 'Direct Object Pronouns', lessons: 6, intro: 'Me, te, lo, la, nos, os, los, las — the words that stand in for the thing receiving the action. Lo veo (I see it), la compro (I buy it). They usually go before the verb.' },
      { n: 'Indirect Object Pronouns', lessons: 6, intro: 'Me, te, le, nos, os, les — the words for the person something is done for or given to. Le escribo (I write to him), me das (you give me).' },
      { n: 'Asking Questions', lessons: 6, intro: 'Qué, dónde, cuándo, cómo, por qué, quién, cuánto. Question words carry accents, and a statement turns into a question by raising the voice — or by swapping the order: ¿Vienes tú?' },
      { n: 'Ser vs. Estar', lessons: 6, intro: 'Both mean “to be”. Ser is for what something is: identity, origin, traits, time. Estar is for how or where something is: states, feelings, locations.', note: 'Ser: Soy de Kenia (I am from Kenya), Es lunes (It is Monday). Estar: Estoy cansado (I am tired), Estoy en casa (I am at home).' },
      { n: 'Conjunctions and Contractions', lessons: 6, intro: 'Y (and), o (or), pero (but), porque (because), aunque (although). Plus the only two contractions in Spanish: al (a + el) and del (de + el).' },
      { n: 'Negation', lessons: 6, intro: 'No, nunca, nadie, nada, ningún, tampoco. Spanish often uses two negatives in one sentence — and that is correct: No veo a nadie (I don’t see anybody).' },
      { n: 'Infinitives', lessons: 6, intro: 'The -ar, -er, -ir form is the dictionary form of the verb. It follows other verbs (quiero comer) and prepositions (antes de salir).' },
      { n: 'Cardinal Numbers', lessons: 6, intro: 'Uno, dos, tres… all the way to the thousands. Watch the few that change: uno becomes un before a masculine noun, and the hundreds agree in gender — doscientos libros, doscientas casas.' },
      { n: 'Telling Time', lessons: 6, intro: '¿Qué hora es? Son las tres. Es la una. The clock runs on ser, with y for minutes past and menos for minutes to: Son las tres y diez, son las cuatro menos cinco.' },
      { n: 'Adverbs', lessons: 6, intro: 'Words that say how, when or where: muy, bien, mal, hoy, ayer, siempre, nunca. Many adverbs are made from adjectives by adding -mente: rápido → rápidamente.' },
      { n: 'False Cognates', lessons: 6, intro: 'Embarazada does not mean embarrassed — it means pregnant. Éxito is success, not exit. The look-alikes that trip up English speakers, and how to remember them.' },
      { n: 'Verbal Periphrasis', lessons: 6, intro: 'Two-verb phrases: ir a + infinitive for the near future (voy a comer), acabar de + infinitive for “just did” (acabo de comer), and seguir + gerund for “keep doing” (sigo estudiando).' },
      { n: 'Hay and Haber', lessons: 3, intro: 'Hay means there is and there are — one form for both. Había is the past, habrá the future, haya the subjunctive; haber is also the helper verb of every perfect tense.' },
      { n: 'The Personal A', lessons: 3, intro: 'The direct object is a person? Put an a in front of it: Veo a María, Conozco a tu hermano. Things never take it — Veo la casa — and neither do tener and haber: Tengo dos hermanos.' },
      { n: 'Verbs of Motion', lessons: 3, intro: 'Ir and venir, llevar and traer, salir, llegar and volver: six verbs for movement, split into pairs by direction — away from the speaker or towards them.' },
      { n: 'Qué vs Cuál', lessons: 3, intro: 'Qué asks what something is (¿Qué es esto? — Es un diccionario); cuál asks which one (¿Cuál es tu libro? — El rojo). Before a noun, only qué goes there: ¿Qué libro lees?' },
      { n: 'Tardar: How Long It Takes', lessons: 3, intro: '¿Cuánto tardas en llegar? Tardar + time + en + infinitive says how long something takes: Tardo diez minutos en llegar, El tren tarda tres horas, Se tarda una hora en preparar la cena.' },
      { n: 'Dar Expressions: Dar Miedo, Dar Igual', lessons: 3, intro: 'Me da miedo (it scares me), Me da igual (I don’t care), Me da vergüenza (I’m embarrassed) — dar + a noun says how something makes you feel, with the person as the indirect object, just like gustar.' },
      { n: 'Fractions and Percentages', lessons: 3, intro: 'Un tercio, dos tercios, el 50 por ciento: fractions use ordinals (un tercio, un cuarto, un onceavo) and percentages say por ciento — with the verb agreeing either way.' }
    ]},
    { group: 'Intermediate', topics: [
      { n: 'Gender: Nouns and Pronouns', lessons: 6, intro: 'Beyond -o and -a: nouns ending in -dad, -tad, -ción and -sión are usually feminine; -ma nouns like el problema are masculine. Pronouns have to match too: este libro, esta casa.' },
      { n: 'Gender: Adjectives', lessons: 6, intro: 'Adjectives agree with the noun in gender and number: un libro interesante, una casa interesante, dos libros interesantes. Most change -o to -a; some, like interesante, only change in number.' },
      { n: 'Simple and Informal Future', lessons: 6, intro: 'Two ways to talk about tomorrow: ir a + infinitive (voy a viajar — I’m going to travel) for plans, and the future tense itself (viajaré — I will travel).' },
      { n: 'Conditional', lessons: 6, intro: 'The “would” tense: viajaría, comería, viviría. For wishes, polite requests, and what would happen if…' },
      { n: 'Comparatives and Superlatives', lessons: 6, intro: 'Más… que (more… than), menos… que (less… than), tan… como (as… as), and the superlative el más… de (the most… of). Plus the irregulars: mejor, peor, mayor, menor.' },
      { n: 'Imperfect', lessons: 6, intro: 'The past of habits and backgrounds: what used to happen, what was going on. Cuando era niño, jugaba en el parque.' },
      { n: 'Preterite', lessons: 7, intro: 'The past of finished actions: what happened, once, and done. Ayer comí paella. Fuimos a Madrid.' },
      { n: 'More Ser vs. Estar', lessons: 6, intro: 'The hard cases: estar for temporary states, but ser for the location of events (La fiesta es en mi casa); and how the adjective changes meaning with the verb — ser aburrido (to be boring) vs. estar aburrido (to be bored).' },
      { n: 'Possessive Adjectives and Pronouns', lessons: 6, intro: 'Mi, tu, su, nuestro, vuestro — and the long forms mío, tuyo, suyo. Short forms go before the noun (mi casa); long forms go after, or stand alone (la casa es mía).' },
      { n: 'Demonstrative Adjectives & Pronouns', lessons: 6, intro: 'Este, ese, aquel — this, that, that over there. Distance matters: este libro (here), ese libro (there), aquel libro (way over there).' },
      { n: 'Prepositions', lessons: 6, intro: 'A, de, en, con, por, para, sin, sobre, entre — small words, big differences. En is “in” or “on”; a marks direction, and the personal a before people.' },
      { n: 'Ordinal Numbers', lessons: 6, intro: 'Primero, segundo, tercero… tenth is décimo. Primero and tercero drop the -o before a masculine singular noun: el primer día.' },
      { n: 'Por vs. Para', lessons: 6, intro: 'The classic pair. Por: through, by, because of, in exchange. Para: for, in order to, destination, deadline. Por la mañana, para mañana.' },
      { n: 'Preterite vs. Imperfect', lessons: 6, intro: 'Two pasts, one story: the preterite moves the plot forward (llegó, salió), the imperfect paints the background (hacía sol, eran las tres).' },
      { n: 'Prepositional Pronouns', lessons: 6, intro: 'After prepositions, the pronouns change: para mí, sin ti, con él — except conmigo and contigo, which fuse with con.' },
      { n: 'Commands', lessons: 6, intro: 'Telling someone what to do: the affirmative tú command is the él form (habla, come, escribe); negatives use the subjunctive (no hables). Formal commands use usted forms.' },
      { n: 'Reflexive Verbs and Pronouns', lessons: 6, intro: 'Me, te, se, nos, os, se — actions done to oneself: me levanto (I get up), se lava (he washes himself). The pronoun goes before the conjugated verb, or attached to the infinitive.' },
      { n: 'Reciprocal Pronouns', lessons: 6, intro: 'Nos, os, se — when two people do something to each other: nos queremos (we love each other), se abrazan (they hug each other).' },
      { n: 'Direct and Indirect Object Pronouns', lessons: 6, intro: 'Both together: me lo, te la, se lo. When le/les meets lo/la, le becomes se: se lo doy (I give it to him). Word order: indirect first, then direct.' },
      { n: 'Tener Expressions', lessons: 6, intro: 'Tener + noun does the work of “to be” + adjective: tener hambre (to be hungry), tener frío (to be cold), tener sueño (to be sleepy), tener prisa (to be in a hurry).' },
      { n: 'Saber vs. Conocer', lessons: 6, intro: 'Both mean “to know”. Saber is for facts and skills (sé nadar — I know how to swim); conocer is for people and places (conozco Madrid).' },
      { n: 'Verbs Like Gustar', lessons: 6, intro: 'Me gusta, me encanta, me duele: verbs where the thing is the subject and the person is the indirect object. Me gusta el café — literally, “the coffee pleases me”.' },
      { n: 'Tricky Verbs', lessons: 6, intro: 'Llevar vs. traer, pedir vs. preguntar, quedar vs. quedarse, echar — the verbs whose English twin is not what you think.' },
      { n: 'Time Expressions with Hacer', lessons: 6, intro: 'Hace + time: Hace dos años que vivo aquí (I’ve lived here for two years). Hace sol, hace frío — weather runs on hacer too.' },
      { n: 'Speak Real Spanish', lessons: 8, intro: 'Talk the way people actually talk: ten phrases that build whole stories, the shortcuts that make pronunciation click, and a one-hour daily routine. No jargon — just the pieces that get you speaking fast.' },
      { n: 'Se for Accidents', lessons: 3, intro: 'Se me cayó el vaso — the glass fell, and nobody is to blame. Se + me/te/le/nos/os/les + the verb, agreeing with the thing: the accidents that happen to you.' },
      { n: 'Verbs of Becoming', lessons: 2, intro: 'Ponerse, hacerse, volverse, quedarse — four verbs for becoming, and each picks a different kind of change: sudden, earned, deep, or final.' },
      { n: 'Adjective Position', lessons: 2, intro: 'Most adjectives go after the noun, but a few change meaning when they move in front: un gran hombre is a great man, un hombre grande is a big man.' },
      { n: 'Diminutives and Augmentatives', lessons: 2, intro: '-ito makes things small or dear (casita, abuelita, cafecito); -ón and -ote make them big (grandón, grandote). The ending is often about feeling, not size.' },
      { n: 'Indefinite Pronouns and Adjectives', lessons: 2, intro: 'Alguien, nadie, algo, nada, alguno, ninguno, cualquiera: the words for unknown people and things — and the double negative that goes with nadie and nada.' },
      { n: 'Quantifiers', lessons: 2, intro: 'Mucho, poco, bastante, demasiado, tanto, todo, cada: how much of something there is. As adjectives they agree (muchos libros, mucha agua); as adverbs they never change (come mucho).' },
      { n: 'Expressing Obligation', lessons: 2, intro: 'Tener que, deber, hay que, es necesario: four ways to say somebody has to do something — and the trap, deber de, which means probably, not must.' },
      { n: 'The Neutral Lo', lessons: 2, intro: 'Lo + adjective makes a noun out of it: lo bueno (the good thing), lo mejor (the best thing), lo antes posible, lo de Juan (Juan’s matter). Lo has no gender and no number.' },
      { n: 'Verbs with Prepositions', lessons: 2, intro: 'Pensar en, soñar con, depender de, acordarse de — each verb takes its own preposition, and it is rarely the one English uses. Learn them as a pair.' },
      { n: 'Expressing Opinions', lessons: 2, intro: 'Creo que, me parece que, en mi opinión — the frames for saying what you think, and the trap: No creo que takes the subjunctive.' },
      { n: 'Exclamations with Qué and Cuánto', lessons: 2, intro: '¡Qué bonito! ¡Cuántas flores! ¡Cuánto te quiero! How Spanish exclaims about how much, how many, and how wonderful.' },
      { n: 'Causative Hacer', lessons: 2, intro: 'Hacer + infinitive makes someone do something: Me hizo reír (He made me laugh). When the infinitive has its own object, the person becomes le: Le hizo limpiar la casa.' },
      { n: 'The Verb Quedar: Uses and Meanings', lessons: 2, intro: 'One verb, five jobs: to remain (Quedamos en casa), to be left (Me quedan dos euros), to meet (Quedamos a las tres), to suit (Te queda bien), to be located (¿Dónde queda el hotel?).' },
      { n: 'Estar a Punto De: About To', lessons: 2, intro: 'Estoy a punto de salir — I’m about to leave. Estar a punto de + infinitive is the moment just before something happens.' },
      { n: 'Recordar vs Acordarse', lessons: 2, intro: 'Recuerdo su nombre and Me acuerdo de su nombre mean the same thing — but recordar takes a direct object and acordarse takes de. The same split works for olvidar and olvidarse.' },
      { n: 'Fillers: Pues, Bueno, O Sea', lessons: 2, intro: 'Pues, bueno, o sea, a ver, vamos, mira — the little words that buy thinking time and make you sound like a real speaker, not a textbook.' },
      { n: 'Verbs of Perception', lessons: 2, intro: 'Lo vi salir (I saw him leave — the whole action) vs Lo vi saliendo (I saw him leaving — in progress). Ver, oír, mirar, escuchar and sentir take the infinitive or the gerund.' },
      { n: 'The Impersonal Uno', lessons: 2, intro: 'Uno nunca sabe (One never knows) — uno is people in general, including the speaker, always with the third person singular; a woman says una.' },
      { n: 'The -ra Subjunctive for Politeness', lessons: 2, intro: 'Quisiera un café, por favor — the -ra subjunctive (quisiera, debiera, pudiera) softens a request or a wish into polite form.' }
    ]},
    { group: 'Advanced', topics: [
      { n: 'Past Perfect', lessons: 6, intro: 'Había + past participle: what had happened before something else. Ya había comido cuando llegaste.' },
      { n: 'Present Participles', lessons: 6, intro: 'The -ando / -iendo form: the gerund. Used with estar for progressives, and on its own for “by doing”: hablando, comiendo, viviendo.' },
      { n: 'Past Participles', lessons: 6, intro: 'The -ado / -ido form: hablado, comido, vivido — plus the irregulars: hecho, visto, escrito, dicho, puesto, roto, vuelto.' },
      { n: 'Present Perfect', lessons: 6, intro: 'He, has, ha, hemos, han + past participle: what has happened. He comido — I have eaten. Still connected to now.' },
      { n: 'Future Perfect', lessons: 6, intro: 'Habré + past participle: what will have happened. Para mañana ya habré terminado.' },
      { n: 'Impersonal Se and Passive Se', lessons: 6, intro: 'Se dice, se vende, se habla español: the se that makes a sentence general, with no one in particular doing it.' },
      { n: 'Passive Voice', lessons: 6, intro: 'Ser + past participle: La casa fue construida en 1990. Used less than in English — Spanish prefers se.' },
      { n: 'Relative Pronouns', lessons: 6, intro: 'Que, quien, el que, lo que, cuyo: the words that link a clause to a noun. El libro que leo, la mujer a quien vi.' },
      { n: 'Conditional Perfect', lessons: 6, intro: 'Habría + past participle: what would have happened. Habría venido si hubiera podido.' },
      { n: 'Subjunctive', lessons: 6, intro: 'The mood of wishes, doubts and feelings: quiero que vengas, dudo que sea verdad. It lives in subordinate clauses.' },
      { n: 'More Subjunctive', lessons: 6, intro: 'Subjunctive after expressions of emotion, doubt, denial and the unknown: es raro que, no creo que, ojalá que.' },
      { n: 'Subjunctive vs. Indicative', lessons: 6, intro: 'Same sentence, different mood, different meaning: busco un libro que tiene… (I know it exists) vs. busco un libro que tenga… (maybe it doesn’t).' },
      { n: 'Present Perfect Subjunctive', lessons: 6, intro: 'Haya + past participle: the perfect subjunctive for what may have happened. Espero que hayas dormido bien.' },
      { n: 'Imperfect Subjunctive', lessons: 6, intro: 'The past subjunctive: -ra / -se forms built on the preterite stem. Si tuviera dinero, viajaría.' },
      { n: 'Past Perfect Subjunctive', lessons: 6, intro: 'Hubiera + past participle: the deepest “if only”. Si hubiera sabido, habría venido.' },
      { n: 'Imperfect Progressive', lessons: 6, intro: 'Estaba + gerund: what was happening. Estaba leyendo cuando llamaste.' },
      { n: 'Preterite Progressive', lessons: 6, intro: 'Estuvo + gerund: what was happening, finished. Estuvo hablando una hora.' },
      { n: 'Future Progressive', lessons: 6, intro: 'Estará + gerund: what will be happening. A esta hora mañana estaré volando.' },
      { n: 'Conditional Progressive', lessons: 6, intro: 'Estaría + gerund: what would be happening. Estaría durmiendo si no fuera por el ruido.' },
      { n: 'Si Clauses', lessons: 2, intro: 'Si + present for real conditions (Si llueve, nos quedamos), si + imperfect subjunctive + conditional for the hypothetical (Si tuviera dinero, viajaría), si + pluperfect subjunctive + conditional perfect for the past that never happened.' },
      { n: 'Reported Speech', lessons: 2, intro: 'Dice que viene — reporting what people say. Present reporting keeps the tense; past reporting shifts it back: dijo que estaba, dijo que había comido, dijo que vendría.' },
      { n: 'Starting Verbs', lessons: 2, intro: 'Empezar a just starts; echarse a, romper a and ponerse a burst or settle in: Se echó a llorar (He burst into tears), Me pongo a estudiar (I get down to studying).' },
      { n: 'Emphasis: Es Que and Cleft Sentences', lessons: 2, intro: 'Es que… (the thing is…), lo que pasa es que…, and the cleft — Fue María quien llamó (It was María who called). How Spanish points at the important part.' },
      { n: 'Soler: What You Used To Do', lessons: 2, intro: 'Soler + infinitive is usually doing something — suelo desayunar a las siete — and in the imperfect it is used to: De niño, solía jugar en el parque. A verb with no preterite at all.' },
      { n: 'Future of Probability', lessons: 2, intro: 'The future also guesses about the present: Serán las tres (It must be about three), Estará en casa (He is probably at home). Probably, not certainly.' },
      { n: 'Leísmo, Laísmo and Loísmo', lessons: 2, intro: 'In Spain, Le vi (I saw him) is accepted leísmo for a masculine person; La dije and Lo dije for the indirect object are not — the indirect object is always le.' },
      { n: 'Concessive Clauses: A Pesar De Que', lessons: 2, intro: 'A pesar de que llueve, salimos; Si bien es caro, vale la pena; Por más que estudio, no apruebo — although, even if, no matter how much.' },
      { n: 'The Historic Present', lessons: 2, intro: 'En 1492, Colón llega a América — the present tense telling a past story, to make it feel alive, as if it is happening now.' },
      { n: 'The Pretérito Anterior', lessons: 2, intro: 'Hube terminado, hubo llegado — the literary past perfect: an action finished just before another past action, after apenas, en cuanto, tan pronto como.' },
      { n: 'Apposition', lessons: 2, intro: 'El poeta García Lorca, Madrid, capital de España — two nouns side by side, the second explaining the first; commas add extra information, no commas identify.' },
      { n: 'The Future Subjunctive', lessons: 2, intro: 'Cantare, fuere, viniere — the rarest tense, alive in laws and set phrases: Sea lo que fuere, Adonde fueres, haz lo que vieres.' },
      { n: 'Tener + Past Participle', lessons: 2, intro: 'Tengo la carta escrita — tener + participle states the result, with the participle agreeing; llevo + participle counts progress so far.' },
      { n: 'De Modo Que and De Manera Que', lessons: 2, intro: 'De modo que + subjunctive is purpose (so that); de modo que + indicative is result (so). The mood tells you which job it is doing.' },
      { n: 'Dudas de Uso: Usage Doubts', lessons: 14, intro: 'The small doubts even native speakers argue about: ir a por, deber vs deber de, plural haber (habían), dequeísmo, sino / si no, porque / por qué / porqué / por que, the diacritic accent (tú/tu, sí/si, solo, guion), leísmo (lo vi / le vi), and a ver / haber — each with the Academies’ advice and a three-question quiz.' }
    ]},
    { group: 'Regional Spanish', topics: [
      { n: 'Mexican', lessons: 6, intro: 'Órale, güey, ¿qué onda? Common words and sounds of Mexico — including the clear “s” and the friendly diminutives.' },
      { n: 'Spain', lessons: 6, intro: 'The “th” sound for z and c before e/i, vosotros, and words like vale, tío and ordenador.' },
      { n: 'Argentine', lessons: 5, intro: 'Vos instead of tú, the “sh” sound for ll and y, and the unmistakable che.' },
      { n: 'Caribbean', lessons: 5, intro: 'Dropped final -s, a fast rhythm, and words like chévere from Cuba, Puerto Rico and the Dominican Republic.' },
      { n: 'Colombian', lessons: 5, intro: 'Clear consonants, usted even with friends, and the famous ¿qué más?' },
      { n: 'Panamanian', lessons: 5, intro: 'Chombo, fren, ¿qué xopá? The sounds and words of Panama.' }
    ]}
  ];
  var GLESS = (typeof ANF_GRAMMAR_LESSONS !== 'undefined') ? ANF_GRAMMAR_LESSONS : {};
  function grammarDone() { return storeGet('anf-spanish-grammar', {}); }
  function renderGrammar() {
    var wrap = $('grammar-groups');
    wrap.innerHTML = '';
    var done = grammarDone();
    GRAMMAR.forEach(function (g) {
      var grp = el('div', 'topic-group');
      grp.appendChild(el('h3', null, g.group));
      g.topics.forEach(function (t) {
        var lessons = GLESS[t.n] || [];
        var doneCount = lessons.filter(function (l) { return done[l.id]; }).length;
        var card = el('div', 'topic');
        card.appendChild(el('h4', null, t.n));
        card.appendChild(el('p', 'tcount', lessons.length ? doneCount + '/' + lessons.length + ' lessons' : '0/' + t.lessons + ' lessons'));
        var body = el('div', 'tbody');
        body.hidden = true;
        body.appendChild(el('p', null, t.intro));
        if (t.note) body.appendChild(el('p', null, t.note));
        if (lessons.length) {
          var list = el('div', 'lesson-list');
          lessons.forEach(function (ls) {
            var row = el('button', 'lesson-row' + (done[ls.id] ? ' done' : ''), ls.title + (done[ls.id] ? ' ✓' : ''));
            row.type = 'button';
            row.addEventListener('click', function (ev) {
              ev.stopPropagation();
              openGrammarLesson(body, ls);
            });
            list.appendChild(row);
          });
          body.appendChild(list);
          body.appendChild(el('div', 'lesson-detail'));
        } else {
          body.appendChild(el('p', 'muted small', t.lessons + ' lessons in this topic · 0 complete · full lessons coming soon.'));
        }
        card.appendChild(body);
        card.setAttribute('aria-expanded', 'false');
        onActivate(card, function () { body.hidden = !body.hidden; card.setAttribute('aria-expanded', String(!body.hidden)); }, false);
        grp.appendChild(card);
      });
      wrap.appendChild(grp);
    });
  }
  function openGrammarLesson(body, ls) {
    var done = grammarDone();
    var detail = body.querySelector('.lesson-detail');
    if (!detail) return;
    detail.innerHTML = '';
    detail.appendChild(el('h4', null, ls.title));
    detail.appendChild(el('p', null, ls.body));
    ls.examples.forEach(function (ex) {
      var row = el('div', 'listen-row');
      row.appendChild(el('span', 'w', ex.es));
      row.appendChild(el('span', 't', '— ' + ex.en));
      var lb = el('button', 'btn small', 'Listen');
      lb.type = 'button';
      lb.addEventListener('click', function (ev) { ev.stopPropagation(); speak(ex.es, 'es-ES'); });
      row.appendChild(lb);
      detail.appendChild(row);
    });
    ls.quiz.forEach(function (q, qi) {
      var qd = el('div', 'quiz-q');
      qd.appendChild(el('p', null, 'Q' + (qi + 1) + ': ' + q.q));
      var grid = el('div', 'quiz-opts');
      var why = el('p', 'muted small');
      q.options.forEach(function (opt, oi) {
        var b = el('button', null, opt);
        b.type = 'button';
        b.addEventListener('click', function (ev) {
          ev.stopPropagation();
          if (b.disabled) return;
          if (oi === q.a) { b.classList.add('correct'); awardPoints(10); } else b.classList.add('wrong');
          Array.prototype.forEach.call(grid.children, function (c) {
            c.disabled = true;
            if (c.textContent === q.options[q.a]) c.classList.add('correct');
          });
          why.textContent = q.why;
        });
        grid.appendChild(b);
      });
      qd.appendChild(grid);
      qd.appendChild(why);
      detail.appendChild(qd);
    });
    var mark = el('button', 'btn small', done[ls.id] ? 'Completed ✓' : 'Mark lesson complete');
    mark.type = 'button';
    mark.disabled = !!done[ls.id];
    mark.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var d = grammarDone();
      d[ls.id] = true;
      storeSet('anf-spanish-grammar', d);
      renderGrammar();
    });
    detail.appendChild(mark);
    var back = el('button', 'btn small', '← Back to lessons');
    back.type = 'button';
    back.addEventListener('click', function (ev) { ev.stopPropagation(); detail.innerHTML = ''; });
    detail.appendChild(back);
    scrollToEl(detail, 'start');
  }

  /* ---------- v2: learn roadmap ---------- */
  var LEVELS = [
    'Introduce Yourself', 'Introduce Your Friends', 'Describe Your Home',
    'Talk About Dates', 'Talk About Travel', 'Plan a Trip', 'Book a Trip',
    'Catch a Train', 'Ask for Clarification', 'Greet People', 'Plan a Party',
    'Get Dressed', 'Get Ready', 'Celebrate a Birthday', 'Talk About Skills',
    'Tell Time', 'Talk About the Weather', 'Tidy Up', 'Go Shopping',
    'Go to the Market', 'Order at a Restaurant', 'Have a Barbecue',
    'Make Small Talk', 'Talk About Future Plans', 'Talk About School',
    'Do a Job Interview', 'Find an Apartment', 'Talk on the Phone',
    'Describe Your Symptoms', 'Get Tickets', 'Check In', 'Get Help',
    'Get What You Need', 'Ask for Directions', 'Visit the Doctor',
    'Rent a Car', 'Go to the Bank', 'Send a Package', 'Talk About Your Family',
    'Plan a Weekend', 'Describe Your Job', 'Make a Reservation',
    'Go to the Beach', 'Talk About Hobbies', 'Talk About the Past',
    'Celebrate a Holiday', 'Review Everything', 'Say Goodbye'
  ];
  function openLearnLevel(n) {
    if (!levelLessons(n)) return;
    renderLevelLessons(n);
    scrollToEl($('level1-card'), 'start');
  }
  function renderStartingPoint() {
    var roadmap = $('levels');
    if (!roadmap) return;
    var card = $('learn-starting-point');
    if (!card) {
      card = el('details', 'card');
      card.id = 'learn-starting-point';
      var summary = el('summary', null, 'Find a starting point');
      summary.style.minHeight = '48px'; summary.style.display = 'list-item';
      card.appendChild(summary);
      card.appendChild(el('p', 'muted small', 'Already know some Spanish? Choose where to practise. This is a suggestion, not a placement test or CEFR result. Nothing is marked complete.'));
      var body = el('div');
      body.id = 'learn-starting-resume';
      card.appendChild(body);
      var choices = [
        [1, 'Start with introductions', 'Try saying your name and asking someone theirs.'],
        [3, 'Describe a home', 'Try naming two things in a room and saying where one is.'],
        [9, 'Ask for clarification', 'Try asking a station worker to explain an unfamiliar word.'],
        [23, 'Make small talk', 'Try asking a neighbour about their weekend plans.'],
        [34, 'Ask for directions', 'Try giving someone two turns to reach a nearby shop.'],
        [45, 'Talk about the past', 'Try explaining what you did yesterday and why.']
      ];
      choices.forEach(function (choice) {
        if (!levelLessons(choice[0])) return;
        var row = el('div', 'lesson');
        row.style.padding = '6px 0';
        var cue = el('p', 'muted small', choice[2]);
        cue.style.margin = '0 0 4px';
        row.appendChild(cue);
        var button = el('button', 'btn small', 'Level ' + choice[0] + ' · ' + choice[1]);
        button.type = 'button'; button.style.minHeight = '48px';
        button.addEventListener('click', function () { openLearnLevel(choice[0]); });
        row.appendChild(button); card.appendChild(row);
      });
      roadmap.parentNode.insertBefore(card, roadmap);
    }
    var done = lessonProgress(), highest = 0, complete = false;
    for (var n = 1; n <= LEVELS.length; n++) {
      var lessons = levelLessons(n);
      if (lessons && lessons.some(function (l) { return lessonDone(done, l.id); })) {
        highest = n;
        complete = lessons.every(function (l) { return lessonDone(done, l.id); });
      }
    }
    var resume = $('learn-starting-resume');
    resume.replaceChildren();
    if (!highest) {
      resume.appendChild(el('p', 'muted small', 'No saved completed lessons yet. Pick any topic below, or use the full roadmap.'));
      return;
    }
    var target = highest;
    if (complete && highest < LEVELS.length && levelLessons(highest + 1)) target++;
    var label = complete && highest === LEVELS.length
      ? 'The last level has saved completions. Revisit it; gaps elsewhere remain as they are.'
      : 'Suggested from the highest level with saved completed lessons, not your last visit.';
    resume.appendChild(el('p', 'muted small', label));
    var button = el('button', 'btn', (complete && highest === LEVELS.length ? 'Revisit' : 'Continue at') + ' level ' + target + ' · ' + LEVELS[target - 1]);
    button.type = 'button'; button.style.minHeight = '48px';
    button.addEventListener('click', function () { openLearnLevel(target); });
    resume.appendChild(button);
  }
  function renderRoadmap() {
    var done = lessonProgress();
    var wrap = $('levels');
    wrap.innerHTML = '';
    var volBox = null;
    LEVELS.forEach(function (name, i) {
      if (i % 12 === 0) {
        volBox = el('details', 'card declutter-group roadmap-volume');
        if (i === 0) volBox.open = true;
        var vs = el('summary', null, 'Volume ' + (i / 12 + 1) + ' · Levels ' + (i + 1) + '–' + Math.min(i + 12, LEVELS.length));
        vs.style.minHeight = '48px';
        volBox.appendChild(vs); wrap.appendChild(volBox);
      }
      var n = i + 1;
      var lessons = levelLessons(n);
      var open = !!lessons;
      var allDone = open && lessons.every(function (l) { return lessonDone(done, l.id); });
      var row = el('div', 'level' + (open ? ' open' : ' locked') + (allDone ? ' done' : ''));
      row.appendChild(el('span', 'num', allDone ? '✓' : String(n)));
      row.appendChild(el('span', 'lname', name));
      var stat = open
        ? (lessons.filter(function (l) { return lessonDone(done, l.id); }).length + '/' + lessons.length + ' lessons')
        : '🔒 Coming soon';
      row.appendChild(el('span', 'lstat', stat));
      if (open) {
        onActivate(row, function () {
          renderLevelLessons(n);
          var card = $('level1-card');
          scrollToEl(card, 'start');
        });
      }
      volBox.appendChild(row);
    });
  }

  /* ---------- v2: themed vocabulary lists ---------- */
  var THEMED_LISTS = [
    { id: 'body', title: 'Parts of the Body', hook: 'Memory hook model: el ojo (eye) — picture a huge eye shouting “¡OJO!” — “look out!”', words: ['cabeza', 'cara', 'ojo', 'oreja', 'nariz', 'boca', 'lengua', 'cuello', 'hombro', 'brazo', 'mano', 'dedo', 'pecho', 'espalda', 'pierna', 'rodilla', 'labio', 'frente', 'ceja', 'muñeca', 'codo', 'tobillo', 'corazón', 'cerebro', 'piel', 'hueso', 'músculo', 'estómago', 'garganta', 'pie', 'pelo', 'diente', 'uña', 'pestaña', 'barbilla', 'cabello'] },
    { id: 'adjectives', title: 'Descriptive Adjectives', hook: 'Memory hook model: grande (big) — picture a grand palace, so big it is grand-e.', words: ['grande', 'pequeño', 'alto', 'bajo', 'bueno', 'malo', 'bonito', 'feo', 'nuevo', 'viejo', 'joven', 'rápido', 'lento', 'fuerte', 'débil', 'feliz', 'triste', 'fácil', 'difícil', 'importante', 'interesante', 'aburrido', 'rico', 'pobre', 'caliente', 'frío', 'dulce', 'amargo', 'largo', 'corto', 'ancho', 'estrecho', 'limpio', 'sucio', 'claro', 'oscuro', 'seguro', 'peligroso', 'tranquilo', 'nervioso'] },
    { id: 'food', title: 'Food and Drink', hook: 'Memory hook model: el pan (bread) — picture a loaf of bread baking in a pan.', words: ['pan', 'arroz', 'pollo', 'carne', 'huevo', 'leche', 'queso', 'agua', 'café', 'té', 'cerveza', 'vino', 'fruta', 'manzana', 'naranja', 'plátano', 'tomate', 'patata', 'cebolla', 'azúcar', 'mantequilla', 'ensalada', 'sopa', 'postre', 'chocolate', 'desayuno', 'almuerzo', 'cena', 'pescado', 'ajo', 'sal', 'helado'] }
  ];
  function renderThemedLists() {
    var wrap = $('themed-lists');
    wrap.innerHTML = '';
    THEMED_LISTS.forEach(function (list) {
      var present = list.words.filter(function (w) { return state.byEs[norm(w)]; });
      var card = el('div', 'card');
      card.appendChild(el('p', 'kicker', 'Themed list'));
      card.appendChild(el('h3', null, list.title));
      card.appendChild(el('p', 'muted small', present.length + ' words'));
      if (list.hook) card.appendChild(el('p', 'muted small', list.hook));
      var rows = el('ul', 'word-list');
      rows.hidden = true;
      present.forEach(function (es) {
        var e = state.byEs[norm(es)];
        var li = el('li');
        li.style.cursor = 'pointer';
        onActivate(li, function () { openSheet(es, null, li); }, false); /* contains a Listen button */
        var left = el('span');
        left.appendChild(el('span', 'w', es));
        left.appendChild(document.createTextNode(' — '));
        left.appendChild(el('span', 't', e.en));
        li.appendChild(left);
        var listen = el('button', 'listen', 'Listen');
        listen.type = 'button';
        listen.addEventListener('click', function (ev) { ev.stopPropagation(); speak(es, 'es-ES'); });
        li.appendChild(listen);
        rows.appendChild(li);
      });
      card.appendChild(rows);
      var toggle = el('button', 'btn small', 'Show words');
      toggle.type = 'button';
      toggle.addEventListener('click', function () {
        rows.hidden = !rows.hidden;
        toggle.textContent = rows.hidden ? 'Show words' : 'Hide words';
      });
      card.appendChild(toggle);
      var quiz = el('button', 'btn small', 'Quiz (10)');
      quiz.type = 'button';
      quiz.addEventListener('click', function () {
        renderVocabQuiz(present);
        scrollToEl($('vocab-quiz-box'), 'start');
      });
      card.appendChild(quiz);
      wrap.appendChild(card);
    });
  }

  /* ---------- v2: conjugation drill ---------- */
  /* v3: irregular present forms — 6 persons, from ANF_V3.IRREGULAR when the
     v3 content file loaded, else the small built-in fallback. */
  var IRREG_PRESENT = (typeof ANF_V3 !== 'undefined')
    ? (function () {
        var out = {};
        Object.keys(ANF_V3.IRREGULAR).forEach(function (v) { out[v] = ANF_V3.IRREGULAR[v].present; });
        return out;
      })()
    : {
        ser: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
        estar: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
        ir: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
        haber: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'],
        saber: ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'],
        tener: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen']
      };
  var STEM_CHANGE = {
    pensar: { type: 'ar', changed: 'piens' }, querer: { type: 'er', changed: 'quier' },
    preferir: { type: 'ir', changed: 'prefier' }, cerrar: { type: 'ar', changed: 'cierr' },
    empezar: { type: 'ar', changed: 'empiez' }, entender: { type: 'er', changed: 'entiend' },
    poder: { type: 'er', changed: 'pued' }, dormir: { type: 'ir', changed: 'duerm' },
    pedir: { type: 'ir', changed: 'pid' }, jugar: { type: 'ar', changed: 'jueg' },
    /* Added for the conjugator (cycle 3): stem-changing verbs the app's
       own story verb notes already document (same 'changed' pattern).
       -eír verbs (reír, freír, sonreír) stay out — specialClassForms
       serves their paradigm instead. */
    servir: { type: 'ir', changed: 'sirv' }, seguir: { type: 'ir', changed: 'sigu' },
    /* vestir / morir: the pronominal pair vestirse / morirse was
       served regular (me vesto, me moro) before these entries. */
    vestir: { type: 'ir', changed: 'vist' }, morir: { type: 'ir', changed: 'muer' },
    sentir: { type: 'ir', changed: 'sient' }, sentar: { type: 'ar', changed: 'sient' },
    volver: { type: 'er', changed: 'vuelv' }, costar: { type: 'ar', changed: 'cuest' },
    colgar: { type: 'ar', changed: 'cuelg' }, encontrar: { type: 'ar', changed: 'encuentr' },
    mostrar: { type: 'ar', changed: 'muestr' }, recomendar: { type: 'ar', changed: 'recomiend' },
    recordar: { type: 'ar', changed: 'recuerd' }, regar: { type: 'ar', changed: 'rieg' },
    despertar: { type: 'ar', changed: 'despiert' }, acostar: { type: 'ar', changed: 'acuest' },
    asentir: { type: 'ir', changed: 'asient' }, corregir: { type: 'ir', changed: 'corrig' },
    despedir: { type: 'ir', changed: 'despid' },
    /* Added for the conjugator (cycle 13, PR #4 reviewer follow-up):
       the other e → i -gir verbs. Without these the head gave elejo /
       rejo / colejo (present yo), eleja (subjunctive), elegió
       (preterite 3rd) and elegiendo (gerund). The changed stem keeps
       its g (elig, like corregir → corrig): adjStem turns it into j
       before o/a (elijo, elija, elijamos) and it stays g before e/i
       (eliges) and in the preterite (eligió). */
    elegir: { type: 'ir', changed: 'elig' }, regir: { type: 'ir', changed: 'rig' },
    colegir: { type: 'ir', changed: 'colig' },
    /* Added for the conjugator (cycle 10): comenzar / volcar / trocar
       were missing here, so the conjugator showed comenzo / volco /
       troco and subjunctive comence. The preterite yo was already right
       (comencé via the z → c rule in adjStem, volqué / troqué via
       c → qu) and stays right: -ar stem-changers are regular in the
       preterite. */
    comenzar: { type: 'ar', changed: 'comienz' }, volcar: { type: 'ar', changed: 'vuelc' },
    trocar: { type: 'ar', changed: 'truec' },
    /* Added for the conjugator (cycle 10): the other e → i -guir verbs.
       The present path now applies adjStem, which drops the silent u
       before o/a — without these entries conseguir came out as consego
       instead of consigo. The changed stem keeps its u (consigu, like
       seguir → sigu): adjStem drops it only before a/o, and it stays
       before e/i (consigues) and in the preterite (consiguió).
       (Distinguir and extinguir are regular -guir verbs and need no
       entry.) */
    conseguir: { type: 'ir', changed: 'consigu' }, perseguir: { type: 'ir', changed: 'persigu' },
    proseguir: { type: 'ir', changed: 'prosigu' },
    /* Added for the conjugator (cycle 16): torcer / cocer are o → ue
       stem-changers (tuerzo, cuezo). The -zo spelling rule in adjStem
       already turned their stems into torz- / coz- (torzo, cozo);
       with the changed stems it now gives tuerzo / cuezo, and the
       preterite stays regular (-er verbs do not raise: torció,
       coció). */
    torcer: { type: 'er', changed: 'tuerc' }, cocer: { type: 'er', changed: 'cuec' }
  };
  /* Drill persons, indexed by drill pi: 0 yo, 1 tú, 2 él/ella/Ud.,
     3 nosotros, 4 ellos/ellas/Uds., 5 vosotros (content round 15).
     Note the order differs from the 6-person conjugation tables,
     which put vosotros at index 4 and ellos at index 5 — drillForm()
     maps pi to the table index, so the two orders must not be
     confused. */
  var DRILL_PRONOUNS = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'ellos / ellas / ustedes', 'vosotros'];
  var DRILL_TENSES = { present: 'present tense', preterite: 'preterite', imperfect: 'imperfect', future: 'future', conditional: 'conditional', perfect: 'present perfect', subjunctive: 'present subjunctive', impSubjunctive: 'imperfect subjunctive (–ra forms)', impSubjunctiveSe: 'imperfect subjunctive (–se forms)' };
  /* v6: preterite forms the regular endings do NOT produce, for verbs in
     the drill. -ir stem-changers change only in the 3rd person preterite
     (pedir → pidió/pidieron, dormir → durmió/durmieron,
     preferir → prefirió/prefirieron); -ar/-er stem-changers are regular
     in the preterite. Spelling changes: empezar → empecé, jugar → jugué
     (yo only). (Leer needs none: the vowel-stem preterite endings in
     preteriteEndings() already give leyó/leyeron.) Key is verb +
     pronoun index (0 yo, 1 tú, 2 él/ella/Ud., 3 nosotros,
     4 ellos/Uds., 5 vosotros). No |5 entries except the -ducir verbs
     below: the vosotros preterite is regular for every other verb here
     (pedisteis, dormisteis — no stem change, no spelling change), so
     vosotros falls through to the regular derivation below. */
  var DRILL_PRET_OVERRIDES = {
    'empezar|0': 'empecé', 'jugar|0': 'jugué',
    'pedir|2': 'pidió', 'pedir|4': 'pidieron',
    'vestir|2': 'vistió', 'vestir|4': 'vistieron',
    'morir|2': 'murió', 'morir|4': 'murieron',
    'dormir|2': 'durmió', 'dormir|4': 'durmieron',
    'preferir|2': 'prefirió', 'preferir|4': 'prefirieron',
    /* Added for the conjugator (cycle 3): the same -ir 3rd-person rule
       for the stem-changers added to STEM_CHANGE, plus the -gar
       spelling change in yo (colgué, regué). */
    'servir|2': 'sirvió', 'servir|4': 'sirvieron',
    'seguir|2': 'siguió', 'seguir|4': 'siguieron',
    'asentir|2': 'asintió', 'asentir|4': 'asintieron',
    'corregir|2': 'corrigió', 'corregir|4': 'corrigieron',
    'despedir|2': 'despidió', 'despedir|4': 'despidieron',
    /* Added for the conjugator (cycle 13): the same -ir 3rd-person
       rule for elegir / regir / colegir (eligió, rigió, coligió). */
    'elegir|2': 'eligió', 'elegir|4': 'eligieron',
    'regir|2': 'rigió', 'regir|4': 'rigieron',
    'colegir|2': 'coligió', 'colegir|4': 'coligieron',
    'colgar|0': 'colgué', 'regar|0': 'regué',
    /* Added for the conjugator (cycle 16): the -ducir preterite for
       drillForm, matching the j-stem rule in conjugate() (conduje,
       condujo; traduje; produje). */
    'conducir|0': 'conduje', 'conducir|1': 'condujiste', 'conducir|2': 'condujo',
    'conducir|3': 'condujimos', 'conducir|4': 'condujeron',
    'traducir|0': 'traduje', 'traducir|1': 'tradujiste', 'traducir|2': 'tradujo',
    'traducir|3': 'tradujimos', 'traducir|4': 'tradujeron',
    'producir|0': 'produje', 'producir|1': 'produjiste', 'producir|2': 'produjo',
    'producir|3': 'produjimos', 'producir|4': 'produjeron',
    /* Content round 15: the vosotros preterite for the -ducir verbs
       (condujisteis, tradujisteis, produjisteis). The regular
       derivation gives conducisteis, so vosotros needs its own entry
       like the other five persons. */
    'conducir|5': 'condujisteis', 'traducir|5': 'tradujisteis',
    'producir|5': 'produjisteis'
  };
  /* drillForm(verb, pi, tense) — the conjugated form for one drill
     question. pi is 0 yo, 1 tú, 2 él/ella/Ud., 3 nosotros,
     4 ellos/ellas/Uds., 5 vosotros (content round 15). tense defaults to
     'present'. Returns null when the verb has no table for the tense
     (only if the irregular-tenses data failed to load) — callers skip
     such questions rather than showing a wrong answer. */
  /* Past participles the regular -ado / -ido rule does NOT produce,
     for verbs in the drill: the 16 irregulars plus escribir and abrir,
     which are regular -ir verbs with irregular participles. The
     ANF_V3.IRREGULAR check below is a second source for the same forms
     if this map ever gains a new verb. */
  var DRILL_PARTICIPLES = {
    ser: 'sido', estar: 'estado', ir: 'ido', haber: 'habido',
    tener: 'tenido', saber: 'sabido', poder: 'podido', querer: 'querido',
    hacer: 'hecho', decir: 'dicho', venir: 'venido', poner: 'puesto',
    salir: 'salido', dar: 'dado', ver: 'visto', conocer: 'conocido',
    escribir: 'escrito', abrir: 'abierto', morir: 'muerto'
  };
  var HABER_PRESENT = ['he', 'has', 'ha', 'hemos', 'habéis', 'han'];
  function drillParticiple(verb) {
    var pronP = pronominalBase(norm(verb));
    if (pronP) verb = pronP; /* levantarse -> levantado, irse -> ido */
    if (DRILL_PARTICIPLES[verb]) return DRILL_PARTICIPLES[verb];
    if (typeof ANF_V3 !== 'undefined' && ANF_V3.IRREGULAR[verb]) return ANF_V3.IRREGULAR[verb].participle;
    var v = norm(verb);
    /* Content round 13: hacer/traer compounds take prefix + base
       participle (deshecho, atraído) — the derivation below gives
       deshacido, and atraído only by accident of the vowel-accent
       rule. Same source as the bare verbs (ANF_V3.IRREGULAR).
       Content round 16 adds the poner/decir compounds (compuesto,
       predicho — the derivation below gives componido / predecido).
       Bendecir/maldecir are the exception: their participle is
       regular (bendecido, maldecido — bendito/maldito live only as
       adjectives), so they keep the regular derivation. Tener/venir
       compounds keep the regular derivation: their participles are
       regular (detenido, convenido). */
    var cs = compoundIrregStem(v);
    if ((cs === 'hacer' || cs === 'traer' || cs === 'poner' || (cs === 'decir' && v !== 'bendecir' && v !== 'maldecir')) && typeof ANF_V3 !== 'undefined' && ANF_V3.IRREGULAR[cs] && ANF_V3.IRREGULAR[cs].participle) {
      return v.slice(0, -cs.length) + ANF_V3.IRREGULAR[cs].participle;
    }
    var type = v.slice(-2) === 'ar' ? 'ar' : (v.slice(-2) === 'er' ? 'er' : 'ir');
    var stem = v.slice(0, -2);
    /* -er / -ir verbs whose stem ends in a vowel carry the accent on the
       participle ending: leer -> leído (same rule as the preterite).
       Content round 14: stems ending in u (-uir verbs: construir,
       huir) are excluded — their -uido is a diphthong, not a hiatus,
       so construido / huido take no accent (this line used to serve
       construído / huído). Same exclusion as conjugate(). */
    if ((type === 'er' || type === 'ir') && /[aeioáéíó]$/.test(stem)) return stem + 'ído';
    return stem + ENDINGS[type].participle;
  }
  function drillForm(verb, pi, tense) {
    tense = tense || 'present';
    /* Drill persons are ordered yo, tú, él/ella/Ud., nosotros, ellos/
       Uds., vosotros, but the 6-person tables are ordered yo, tú,
       él/ella/Ud., nosotros, vosotros, ellos/Uds. — so pi 4 (ellos)
       reads table index 5 and pi 5 (vosotros) reads index 4. */
    var idx = pi === 4 ? 5 : (pi === 5 ? 4 : pi);
    /* Imperative (affirmative), every person: served from the same
       tables the conjugator displays, so -uir / oír / -eír / caer,
       the irregulars (ten, ve, sed, id) and pronominal attachment
       (levántate, levantaos, vámonos) can never disagree between
       display and drill. Yo has no imperative: null, never drilled. */
    if (tense === 'imperative') {
      var ctImp = conjugationTables(verb);
      if (!ctImp) return null;
      for (var ti = 0; ti < ctImp.tables.length; ti++) {
        if (ctImp.tables[ti][0].indexOf('Imperative') === 0) {
          var impForm = ctImp.tables[ti][1][idx];
          return impForm === '—' ? null : impForm;
        }
      }
      return null;
    }
    /* Pronominal verbs: conjugate the base, pronoun before the form
       (me levanto, se durmió, me he levantado). */
    var pronB = pronominalBase(norm(verb));
    if (pronB) {
      var baseForm = drillForm(pronB, pi, tense);
      return baseForm ? REFLEXIVE_PRONOUNS[idx] + ' ' + baseForm : null;
    }
    /* Present perfect: haber in the present + past participle. Handled
       before the irregular-tenses lookup, which has no 'perfect' table. */
    if (tense === 'perfect') return HABER_PRESENT[idx] + ' ' + drillParticiple(verb);
    if (tense === 'present') {
      if (IRREG_PRESENT[verb]) return IRREG_PRESENT[verb][idx];
      var v0 = norm(verb);
      var specialP = specialClassForms(v0, String(verb || '').toLowerCase());
      if (specialP) return specialP.present[idx];
      /* Content round 12: hacer/traer compounds take prefix + base
         present (deshago, atraigo) — the regular derivation below
         gives deshazco / atrao. Content round 16 extends the same
         rule to the tener/poner/venir/decir compounds (detengo,
         compongo, convengo, predigo — the regular derivation gives
         deteno / compono / conveno / predeco). Only these six bases:
         the other compound stems keep their existing derivation. */
      var csP = compoundIrregStem(v0);
      if ((csP === 'hacer' || csP === 'traer' || csP === 'tener' || csP === 'poner' || csP === 'venir' || csP === 'decir') && IRREG_PRESENT[csP]) return v0.slice(0, -csP.length) + IRREG_PRESENT[csP][idx];
      var sc = STEM_CHANGE[v0];
      var type0 = sc ? sc.type : (v0.slice(-2) === 'ar' ? 'ar' : (v0.slice(-2) === 'er' ? 'er' : 'ir'));
      var stem0 = v0.slice(0, -2);
      /* Vosotros never stem-changes (pensáis, podéis, pedís), same as
         nosotros — content round 15. */
      if (sc && pi !== 3 && pi !== 5) stem0 = sc.changed;
      /* The present path applies adjStem too (cycle 13, PR #4 reviewer
         follow-up): without it the drill answered venco / cogo /
         conoco / protego / dirigo / ejerco / consiguo while the
         conjugator now says venzo / cojo / conozco / protejo / dirijo /
         ejerzo / consigo. Same pattern as the conjugator's present. */
      return adjStem(stem0, ENDINGS[type0].present[idx], v0) + ENDINGS[type0].present[idx];
    }
    var it = IRREG_TENSES[verb];
    if (it) {
      var tbl = it[tense];
      if (tbl) return tbl[idx];
      /* Present subjunctive is not in IRREG_TENSES; serve the same
         table the conjugator displays (venga, ponga, salga, vaya)
         so drill and display agree, pronominal verbs included via
         the base-verb recursion above. */
      if (tense === 'impSubjunctiveSe' && it.preterite && verb !== 'satisfacer') {
        return impSubjForms(it.preterite[5], 'se')[idx];
      }
      if (tense === 'subjunctive') {
        var ctSubj = conjugationTables(verb);
        if (ctSubj) {
          for (var si = 0; si < ctSubj.tables.length; si++) {
            if (ctSubj.tables[si][0] === 'Present subjunctive') return ctSubj.tables[si][1][idx];
          }
        }
      }
      return null;
    }
    var v = norm(verb);
    var type = v.slice(-2) === 'ar' ? 'ar' : (v.slice(-2) === 'er' ? 'er' : 'ir');
    var stem = v.slice(0, -2);
    /* Content round 12: hacer compounds take the short future /
       conditional stem (desharé, desharía), not the full infinitive
       (deshaceré). Traer compounds keep the regular future/conditional
       (atraeré, atraería), so only hacer is overridden here. Content
       round 16 adds the tener/poner/venir/decir compounds, same
       pattern (detendré, compondré, convendré, prediré). */
    /* Bendecir / maldecir keep the regular future / conditional (bendeciré). */
    var COMP_FUT_STEMS = { hacer: 'har', tener: 'tendr', poner: 'pondr', venir: 'vendr', decir: 'dir' };
    if (tense === 'future') {
      var csF = compoundIrregStem(v);
      if (COMP_FUT_STEMS[csF] && v !== 'bendecir' && v !== 'maldecir') return v.slice(0, -csF.length) + COMP_FUT_STEMS[csF] + ['é', 'ás', 'á', 'emos', 'éis', 'án'][idx];
      return v + ['é', 'ás', 'á', 'emos', 'éis', 'án'][idx];
    }
    if (tense === 'conditional') {
      var csC = compoundIrregStem(v);
      if (COMP_FUT_STEMS[csC] && v !== 'bendecir' && v !== 'maldecir') return v.slice(0, -csC.length) + COMP_FUT_STEMS[csC] + ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'][idx];
      return v + ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'][idx];
    }
    if (tense === 'subjunctive') {
      var specialS = specialClassForms(v, String(verb || '').toLowerCase());
      if (specialS) return specialS.subjunctive[idx];
      /* Content round 12: hacer/traer compounds take prefix + base
         subjunctive, built from the base yo form (hago -> hag-,
         traigo -> traig-) + -a endings — the derivation below gives
         deshazca / atraa. Bare hacer/traer never reach here (their
         IRREG_TENSES entry returns null above, so they are skipped).
         Content round 16 extends the same rule to the tener/poner/
         venir/decir compounds (tengo -> teng-, pongo -> pong-,
         vengo -> veng-, digo -> dig-: detenga, componga, convenga,
         prediga — the derivation below gives detena / compona /
         convena / predeca). */
      var csS = compoundIrregStem(v);
      if (csS === 'hacer' || csS === 'traer' || csS === 'tener' || csS === 'poner' || csS === 'venir' || csS === 'decir') {
        var yoS = IRREG_PRESENT[csS] && IRREG_PRESENT[csS][0];
        if (yoS) return v.slice(0, -csS.length) + yoS.slice(0, -1) + ENDINGS[type].subjunctive[idx];
      }
      /* Present subjunctive, from the conjugator's rules: the changed
         stem except nosotros (plain stem for -ar/-er, raised stem for
         -ir: pidamos, durmamos), spelling via adjStem (jugar -> juegue,
         empezar -> empiece, buscar would be busque). Irregular verbs
         never reach here — the IRREG_TENSES check above returns null
         for them, so they are skipped, never drilled wrong. */
      var scS = STEM_CHANGE[v];
      var baseS = stem;
      if (scS) {
        /* Vosotros follows the nosotros pattern (content round 15):
           plain stem for -ar/-er (penséis), raised stem for -ir
           (pidáis, durmáis, sigáis). */
        if (pi === 3 || pi === 5) baseS = (type === 'ir') ? raisedStem(scS.changed) : stem;
        else baseS = scS.changed;
      }
      var endS = ENDINGS[type].subjunctive[idx];
      return adjStem(baseS, endS, v) + endS;
    }
    if (tense === 'impSubjunctive' || tense === 'impSubjunctiveSe') {
      /* Imperfect subjunctive, -ra and -se series: built on the 3rd-person
         plural preterite minus -ron, so the stem carries every preterite
         irregularity (pidieron -> pidiera, condujeron -> condujera,
         leyeron -> leyera, jugaron -> jugara). The nosotros and
         vosotros forms stress the stem vowel itself, so its final
         vowel drops (habla- -> habl- + áramos / arais). Irregular verbs never reach here —
         the IRREG_TENSES check above returns their table, so they are
         drilled from the verified forms, never derived. -eír verbs
         derive from the corrected preterite (rieron → riera / riese). */
      /* Same guard as conjugate(): only satisfacer still has a wrong
         preterite stem (satisfhice for satisfice), so only it stays
         nulled — null means "skipped", never drilled wrong. The bare
         andar / traer / caber come from their IRREG_TENSES tables
         above; compounds derive from the corrected preterite (the
         preterite branch below), so their -ra forms are right. No
         drill verb is affected. */
      if (v === 'satisfacer') return null;
      var p3 = drillForm(verb, 4, 'preterite');
      if (!p3) return null;
      return impSubjForms(p3, tense === 'impSubjunctiveSe' ? 'se' : 'ra')[idx];
    }
    if (tense === 'preterite') {
      var over = DRILL_PRET_OVERRIDES[verb + '|' + pi];
      if (over) return over;
      /* Content round 10: compounds of the irregular stems take
         prefix + base preterite (detener -> detuve), matching the
         rule in conjugate(); satisfacer is excluded in
         compoundIrregStem (satisfice, not satisfhice). The bare
         andar / traer / caber are served by the IRREG_TENSES lookup
         above, so they never reach here. */
      var cs = compoundIrregStem(v);
      if (cs) return v.slice(0, -cs.length) + IRREG_TENSES[cs].preterite[idx];
      var specialT = specialClassForms(v, String(verb || '').toLowerCase());
      if (specialT && specialT.preterite) return specialT.preterite[idx];
      return stem + preteriteEndings(type, stem, v)[idx];
    }
    return stem + ENDINGS[type][tense][idx];
  }
  var DRILL_VERBS = [
    { v: 'hablar', cat: 'ar', frames: [{ p: 0, s: 'Yo ___ (hablar) español con mi familia.' }, { p: 3, s: 'Nosotros ___ (hablar) de fútbol después de clase.' }, { p: 1, s: '¿___ (hablar) español conmigo si tuvieras tiempo?', t: ['conditional'] }, { p: 0, s: 'Yo ya ___ (hablar) con el profesor hoy.', t: ['perfect'] }, { p: 1, s: 'Quiero que tú ___ (hablar) más despacio.', t: ['subjunctive'] } , { p: 0, s: 'Si yo ___ (hablar) español mejor, viajaría más.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (hablar) español en clase todos los días.' } ] },
    { v: 'trabajar', cat: 'ar', frames: [{ p: 2, s: 'Mi padre ___ (trabajar) en un hospital.' }, { p: 1, s: '¿Dónde ___ (trabajar) tú?' }, { p: 2, s: 'Ella ___ (trabajar) menos si pudiera.', t: ['conditional'] }, { p: 1, s: '¿___ (trabajar) tú esta semana?', t: ['perfect'] }, { p: 2, s: 'Espero que ella ___ (trabajar) menos esta semana.', t: ['subjunctive'] } , { p: 2, s: 'Si mi padre ___ (trabajar) menos, tendría más tiempo.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (trabajar) en la misma oficina.' } ] },
    { v: 'estudiar', cat: 'ar', frames: [{ p: 2, s: 'Elena ___ (estudiar) medicina en Madrid.' }, { p: 3, s: 'Nosotros ___ (estudiar) español todos los días.' }, { p: 0, s: 'Yo ___ (estudiar) medicina si tuviera dinero.', t: ['conditional'] }, { p: 3, s: 'Nosotros ___ (estudiar) mucho esta semana.', t: ['perfect'] }, { p: 0, s: 'Ojalá yo ___ (estudiar) más este año.', t: ['subjunctive'] } , { p: 0, s: 'Ojalá yo ___ (estudiar) medicina en Madrid.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (estudiar) español con vuestro profesor.' } ] },
    { v: 'mirar', cat: 'ar', frames: [{ p: 0, s: 'Yo ___ (mirar) la televisión por la noche.' }, { p: 4, s: 'Ellos ___ (mirar) el partido en el bar.' }, { p: 4, s: 'Ellos ___ (mirar) la película si tuvieran tiempo.', t: ['conditional'] }, { p: 2, s: 'Ella ya ___ (mirar) el documental.', t: ['perfect'] }, { p: 4, s: 'Es importante que ellos ___ (mirar) el mapa antes de salir.', t: ['subjunctive'] } , { p: 4, s: 'Era importante que ellos ___ (mirar) el mapa antes de salir.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (mirar) el partido en casa de Pablo.' } ] },
    { v: 'escuchar', cat: 'ar', frames: [{ p: 1, s: 'Tú ___ (escuchar) música en el coche.' }, { p: 3, s: 'Nosotros ___ (escuchar) al profesor.' }, { p: 1, s: '¿___ (escuchar) tú este disco si te lo prestara?', t: ['conditional'] }, { p: 3, s: 'Nosotros ___ (escuchar) el podcast hoy.', t: ['perfect'] }, { p: 3, s: 'El profesor quiere que nosotros ___ (escuchar) con atención.', t: ['subjunctive'] } , { p: 3, s: 'El profesor quería que nosotros ___ (escuchar) con atención.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (escuchar) música en el autobús.' } ] },
    { v: 'comprar', cat: 'ar', frames: [{ p: 2, s: 'María ___ (comprar) pan en el mercado.' }, { p: 4, s: 'Ellos ___ (comprar) los billetes en línea.' }, { p: 2, s: 'María ___ (comprar) una casa si tuviera dinero.', t: ['conditional'] }, { p: 4, s: 'Ellos ya ___ (comprar) los billetes.', t: ['perfect'] }, { p: 2, s: 'No creo que María ___ (comprar) la casa este año.', t: ['subjunctive'] } , { p: 2, s: 'Si María ___ (comprar) una casa, viviría en el campo.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (comprar) el pan en la panadería del barrio.' } ] },
    { v: 'cocinar', cat: 'ar', frames: [{ p: 2, s: 'Mi abuela ___ (cocinar) paella los domingos.' }, { p: 0, s: 'Yo ___ (cocinar) arroz con pollo.' }, { p: 0, s: 'Yo ___ (cocinar) paella si tuviera azafrán.', t: ['conditional'] }, { p: 2, s: 'Mi abuela ya ___ (cocinar) la cena.', t: ['perfect'] }, { p: 0, s: 'Mi madre quiere que yo ___ (cocinar) la cena hoy.', t: ['subjunctive'] } , { p: 0, s: 'Mi madre quería que yo ___ (cocinar) la cena hoy.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (cocinar) la cena los viernes.' } ] },
    { v: 'bailar', cat: 'ar', frames: [{ p: 3, s: 'Nosotros ___ (bailar) salsa en la fiesta.' }, { p: 2, s: 'Ella ___ (bailar) muy bien.' }, { p: 3, s: 'Nosotros ___ (bailar) toda la noche si no estuviéramos cansados.', t: ['conditional'] }, { p: 2, s: 'Ella ___ (bailar) mucho esta semana.', t: ['perfect'] }, { p: 3, s: 'Ojalá nosotros ___ (bailar) en la fiesta de mañana.', t: ['subjunctive'] } , { p: 3, s: 'Ojalá nosotros ___ (bailar) en la fiesta de mañana.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (bailar) muy bien en las fiestas.' } ] },
    { v: 'cantar', cat: 'ar', frames: [{ p: 4, s: 'Los niños ___ (cantar) en el coro.' }, { p: 0, s: 'Yo ___ (cantar) en la ducha.' }, { p: 0, s: 'Yo ___ (cantar) en el coro si supiera cantar.', t: ['conditional'] }, { p: 4, s: 'Los niños ___ (cantar) tres canciones hoy.', t: ['perfect'] }, { p: 4, s: 'Espero que los niños ___ (cantar) en el coro el domingo.', t: ['subjunctive'] } , { p: 4, s: 'Esperaba que los niños ___ (cantar) en el coro el domingo.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (cantar) en el coro de la iglesia.' } ] },
    { v: 'caminar', cat: 'ar', frames: [{ p: 4, s: 'Ellos ___ (caminar) al parque cada mañana.' }, { p: 1, s: 'Tú ___ (caminar) demasiado rápido.' }, { p: 1, s: '¿___ (caminar) tú hasta el centro si hiciera buen tiempo?', t: ['conditional'] }, { p: 4, s: 'Ellos ___ (caminar) mucho hoy.', t: ['perfect'] }, { p: 1, s: 'Te pido que tú ___ (caminar) más despacio.', t: ['subjunctive'] } , { p: 1, s: 'Te pedí que tú ___ (caminar) más despacio.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (caminar) al colegio todas las mañanas.' } ] },
    { v: 'comer', cat: 'er', frames: [{ p: 3, s: 'Nosotros ___ (comer) en casa a las dos.' }, { p: 2, s: 'Ella ___ (comer) una ensalada.' }, { p: 3, s: 'Nosotros ___ (comer) fuera si no lloviera.', t: ['conditional'] }, { p: 2, s: 'Ella ya ___ (comer) hoy.', t: ['perfect'] }, { p: 2, s: 'Es importante que ella ___ (comer) más verduras.', t: ['subjunctive'] } , { p: 2, s: 'Era importante que ella ___ (comer) más verduras.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (comer) en casa de vuestros abuelos los domingos.' } ] },
    { v: 'beber', cat: 'er', frames: [{ p: 0, s: 'Yo ___ (beber) agua después de correr.' }, { p: 4, s: '¿Qué ___ (beber) ustedes en la fiesta?' }, { p: 0, s: 'Yo ___ (beber) un café si me lo ofrecieras.', t: ['conditional'] }, { p: 4, s: '¿Qué ___ (beber) ustedes hoy?', t: ['perfect'] }, { p: 0, s: 'El médico quiere que yo ___ (beber) más agua.', t: ['subjunctive'] } , { p: 0, s: 'El médico quería que yo ___ (beber) más agua.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (beber) agua antes de correr.' } ] },
    { v: 'leer', cat: 'er', frames: [{ p: 1, s: 'Tú ___ (leer) el periódico cada mañana.' }, { p: 4, s: 'Ellos ___ (leer) un libro interesante.' }, { p: 1, s: '¿___ (leer) tú este libro si te lo prestara?', t: ['conditional'] }, { p: 4, s: 'Ellos ___ (leer) el periódico hoy.', t: ['perfect'] }, { p: 4, s: 'Espero que ellos ___ (leer) el libro antes del viernes.', t: ['subjunctive'] } , { p: 4, s: 'Esperaba que ellos ___ (leer) el libro antes del viernes.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (leer) el periódico en la biblioteca.' } ] },
    { v: 'aprender', cat: 'er', frames: [{ p: 3, s: 'Nosotros ___ (aprender) español este año.' }, { p: 2, s: 'Ella ___ (aprender) a cocinar.' }, { p: 2, s: 'Ella ___ (aprender) francés si viviera en París.', t: ['conditional'] }, { p: 3, s: 'Nosotros ___ (aprender) mucho esta semana.', t: ['perfect'] }, { p: 3, s: 'Ojalá nosotros ___ (aprender) español más rápido.', t: ['subjunctive'] } , { p: 3, s: 'Ojalá nosotros ___ (aprender) español más rápido.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (aprender) mucho en este curso.' } ] },
    { v: 'vender', cat: 'er', frames: [{ p: 2, s: 'La tienda ___ (vender) libros usados.' }, { p: 4, s: 'Ellos ___ (vender) su coche.' }, { p: 2, s: 'La tienda ___ (vender) más si bajara los precios.', t: ['conditional'] }, { p: 4, s: 'Ellos ___ (vender) su coche esta semana.', t: ['perfect'] }, { p: 2, s: 'No creo que la tienda ___ (vender) el coche esta semana.', t: ['subjunctive'] } , { p: 2, s: 'Si la tienda ___ (vender) más, ganaría más dinero.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (vender) vuestros libros usados.' } ] },
    { v: 'vivir', cat: 'ir', frames: [{ p: 0, s: 'Yo ___ (vivir) en California.' }, { p: 4, s: 'Ellos ___ (vivir) cerca de la playa.' }, { p: 0, s: 'Yo ___ (vivir) en México si pudiera.', t: ['conditional'] }, { p: 4, s: 'Ellos ___ (vivir) en Madrid tres años.', t: ['perfect'] }, { p: 0, s: 'Ojalá yo ___ (vivir) cerca de la playa.', t: ['subjunctive'] } , { p: 0, s: 'Si yo ___ (vivir) en México, hablaría español cada día.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (vivir) cerca de la playa.' } ] },
    { v: 'escribir', cat: 'ir', frames: [{ p: 2, s: 'Ella ___ (escribir) una carta a su amiga.' }, { p: 3, s: 'Nosotros ___ (escribir) en español.' }, { p: 2, s: 'Ella ___ (escribir) una novela si tuviera tiempo.', t: ['conditional'] }, { p: 3, s: 'Nosotros ___ (escribir) tres cartas hoy.', t: ['perfect'] }, { p: 2, s: 'El profesor quiere que ella ___ (escribir) la carta hoy.', t: ['subjunctive'] } , { p: 2, s: 'El profesor quería que ella ___ (escribir) la carta hoy.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (escribir) cartas a vuestros amigos.' } ] },
    { v: 'abrir', cat: 'ir', frames: [{ p: 2, s: 'El profesor ___ (abrir) la puerta.' }, { p: 0, s: 'Yo ___ (abrir) la ventana por la mañana.' }, { p: 2, s: 'El profesor ___ (abrir) la ventana si hiciera calor.', t: ['conditional'] }, { p: 0, s: 'Yo ya ___ (abrir) la ventana hoy.', t: ['perfect'] }, { p: 0, s: 'Me pide que yo ___ (abrir) la ventana por la mañana.', t: ['subjunctive'] } , { p: 0, s: 'Me pidió que yo ___ (abrir) la ventana por la mañana.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (abrir) las ventanas de la clase.' } ] },
    { v: 'pensar', cat: 'stem', frames: [{ p: 0, s: 'Yo ___ (pensar) en ti.' }, { p: 1, s: '¿Qué ___ (pensar) tú de la película?' }, { p: 0, s: 'Yo ___ (pensar) en ti si estuvieras lejos.', t: ['conditional'] }, { p: 1, s: '¿___ (pensar) tú en eso hoy?', t: ['perfect'] }, { p: 0, s: 'Mi madre quiere que yo ___ (pensar) en mi futuro.', t: ['subjunctive'] } , { p: 0, s: 'Si yo ___ (pensar) en mi futuro, estudiaría más.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (pensar) en vuestro futuro.' } ] },
    { v: 'querer', cat: 'stem', frames: [{ p: 2, s: 'Ella ___ (querer) un café.' }, { p: 3, s: 'Nosotros ___ (querer) viajar a México.' }, { p: 2, s: 'Ella ___ (querer) un café si no fuera tan tarde.', t: ['conditional'] }, { p: 3, s: 'Nosotros ___ (querer) viajar este año.', t: ['perfect'] }, { p: 2, s: 'Si ella ___ (querer) un café, lo prepararía.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (querer) viajar a México.' } ] },
    { v: 'preferir', cat: 'stem', frames: [{ p: 0, s: 'Yo ___ (preferir) el té al café.' }, { p: 4, s: 'Ellos ___ (preferir) quedarse en casa.' }, { p: 0, s: 'Yo ___ (preferir) el té si no hubiera café.', t: ['conditional'] }, { p: 4, s: 'Ellos ___ (preferir) quedarse en casa hoy.', t: ['perfect'] }, { p: 4, s: 'Espero que ellos ___ (preferir) quedarse en casa.', t: ['subjunctive'] } , { p: 4, s: 'Si ellos ___ (preferir) quedarse en casa, no saldrían.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (preferir) el té al café.' } ] },
    { v: 'cerrar', cat: 'stem', frames: [{ p: 2, s: 'La tienda ___ (cerrar) a las nueve.' }, { p: 0, s: 'Yo ___ (cerrar) la puerta con llave.' }, { p: 2, s: 'La tienda ___ (cerrar) antes si no hubiera clientes.', t: ['conditional'] }, { p: 0, s: 'Yo ya ___ (cerrar) la puerta hoy.', t: ['perfect'] }, { p: 2, s: 'Es importante que la tienda ___ (cerrar) a tiempo.', t: ['subjunctive'] } , { p: 2, s: 'Era importante que la tienda ___ (cerrar) a tiempo.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (cerrar) la puerta con llave.' } ] },
    { v: 'empezar', cat: 'stem', frames: [{ p: 2, s: 'La clase ___ (empezar) a las ocho.' }, { p: 3, s: 'Nosotros ___ (empezar) el proyecto hoy.' }, { p: 3, s: 'Nosotros ___ (empezar) antes si pudiéramos.', t: ['conditional'] }, { p: 2, s: 'La clase ya ___ (empezar).', t: ['perfect'] }, { p: 3, s: 'Ojalá nosotros ___ (empezar) el proyecto hoy.', t: ['subjunctive'] } , { p: 3, s: 'Ojalá nosotros ___ (empezar) el proyecto hoy.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (empezar) las clases a las ocho.' } ] },
    { v: 'entender', cat: 'stem', frames: [{ p: 1, s: 'Tú ___ (entender) muy bien.' }, { p: 4, s: 'Ellos no ___ (entender) la pregunta.' }, { p: 1, s: '¿___ (entender) tú mejor si hablara más despacio?', t: ['conditional'] }, { p: 4, s: 'Ellos no ___ (entender) la pregunta hoy.', t: ['perfect'] }, { p: 1, s: 'Espero que tú ___ (entender) la pregunta.', t: ['subjunctive'] } , { p: 1, s: 'Si tú ___ (entender) la pregunta, responderías.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (entender) muy bien al profesor.' } ] },
    { v: 'poder', cat: 'stem', frames: [{ p: 0, s: 'Yo no ___ (poder) ir mañana.', t: ['present', 'imperfect', 'future'] }, { p: 1, s: '¿___ (poder) ayudarme, por favor?' }, { p: 0, s: 'Yo ___ (poder) ir mañana si no trabajara.', t: ['conditional'] }, { p: 1, s: '¿___ (poder) tú terminar hoy?', t: ['perfect'] }, { p: 0, s: 'Si yo ___ (poder) ir mañana, iría contigo.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros no ___ (poder) salir esta noche.' } ] },
    { v: 'dormir', cat: 'stem', frames: [{ p: 2, s: 'El bebé ___ (dormir) toda la noche.' }, { p: 3, s: 'Nosotros ___ (dormir) ocho horas.' }, { p: 2, s: 'El bebé ___ (dormir) mejor si no hubiera ruido.', t: ['conditional'] }, { p: 3, s: 'Nosotros ___ (dormir) poco esta semana.', t: ['perfect'] }, { p: 2, s: 'Ojalá el bebé ___ (dormir) toda la noche.', t: ['subjunctive'] } , { p: 2, s: 'Ojalá el bebé ___ (dormir) toda la noche.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (dormir) ocho horas cada noche.' } ] },
    { v: 'pedir', cat: 'stem', frames: [{ p: 2, s: 'Ella ___ (pedir) una ensalada.' }, { p: 3, s: 'Nosotros ___ (pedir) la cuenta.' }, { p: 2, s: 'Ella ___ (pedir) la cuenta si no tuviera prisa.', t: ['conditional'] }, { p: 3, s: 'Nosotros ya ___ (pedir) la cuenta.', t: ['perfect'] }, { p: 3, s: 'Espero que nosotros ___ (pedir) la cuenta pronto.', t: ['subjunctive'] } , { p: 3, s: 'Esperaba que nosotros ___ (pedir) la cuenta pronto.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (pedir) la cuenta al final de la cena.' } ] },
    { v: 'jugar', cat: 'stem', frames: [{ p: 4, s: 'Los niños ___ (jugar) en el parque.' }, { p: 0, s: 'Yo ___ (jugar) al fútbol los sábados.' }, { p: 4, s: 'Los niños ___ (jugar) fuera si no lloviera.', t: ['conditional'] }, { p: 0, s: 'Yo ___ (jugar) al fútbol esta semana.', t: ['perfect'] }, { p: 0, s: 'Mi madre quiere que yo ___ (jugar) menos y estudie más.', t: ['subjunctive'] } , { p: 0, s: 'Mi madre quería que yo ___ (jugar) menos y estudiara más.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (jugar) al fútbol los sábados.' } ] },
    { v: 'ser', cat: 'irreg', frames: [{ p: 0, s: 'Yo ___ (ser) de Kenia.', t: ['present', 'imperfect', 'future'] }, { p: 4, s: 'Ellos ___ (ser) estudiantes.' }, { p: 0, s: 'Yo ___ (ser) feliz si viviera en México.', t: ['conditional'] }, { p: 2, s: 'Ella ___ (ser) profesora durante diez años.', t: ['perfect'] }, { p: 0, s: 'Si yo ___ (ser) rico, viajaría por el mundo.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (ser) estudiantes de español.' } ] },
    { v: 'estar', cat: 'irreg', frames: [{ p: 0, s: 'Yo ___ (estar) cansado hoy.' }, { p: 2, s: '¿Dónde ___ (estar) las llaves?' }, { p: 0, s: 'Yo ___ (estar) contento si vinieras.', t: ['conditional'] }, { p: 0, s: 'Yo ___ (estar) enfermo esta semana.', t: ['perfect'] }, { p: 0, s: 'Si yo ___ (estar) contento, cantaría.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (estar) cansados después del viaje.' } ] },
    { v: 'ir', cat: 'irreg', frames: [{ p: 3, s: 'Nosotros ___ (ir) a la playa mañana.', t: ['present', 'future'] }, { p: 2, s: 'Ella ___ (ir) al mercado.' }, { p: 3, s: 'Nosotros ___ (ir) a la playa si hiciera sol.', t: ['conditional'] }, { p: 3, s: 'Nosotros ___ (ir) a Madrid dos veces este año.', t: ['perfect'] }, { p: 3, s: 'Si nosotros ___ (ir) a la playa, nadaríamos.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (ir) a la playa con vuestros amigos.' } ] },
    { v: 'haber', cat: 'irreg', frames: [{ p: 0, s: 'Yo ya ___ (haber) terminado.', t: ['present', 'imperfect', 'future'] }, { p: 4, s: 'Ellos ___ (haber) visto la película.', t: ['present', 'imperfect', 'future'] }, { p: 0, s: 'Yo ___ (haber) terminado antes si no fuera tan tarde.', t: ['conditional'] }, { p: 2, s: 'Este año ___ (haber) muchos cambios en la empresa.', t: ['perfect'] }, { p: 2, s: 'Si ___ (haber) más tiempo, estudiaría más.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ya ___ (haber) terminado el trabajo.', t: ['present', 'imperfect', 'future'] } ] },
    { v: 'saber', cat: 'irreg', frames: [{ p: 2, s: 'Adriana ___ (saber) cómo cocinar paella.' }, { p: 0, s: 'Yo no ___ (saber) la respuesta.' }, { p: 2, s: 'Adriana ___ (saber) la respuesta si estudiara más.', t: ['conditional'] }, { p: 0, s: 'Yo ___ (saber) la verdad desde el lunes.', t: ['perfect'] }, { p: 2, s: 'Si Adriana ___ (saber) la respuesta, la diría.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (saber) cómo cocinar paella.' } ] },
    { v: 'tener', cat: 'irreg', frames: [{ p: 2, s: 'Ella ___ (tener) dos hermanos.' }, { p: 3, s: 'Nosotros ___ (tener) una casa grande.' }, { p: 2, s: 'Ella ___ (tener) más tiempo si no trabajara tanto.', t: ['conditional'] }, { p: 3, s: 'Nosotros ___ (tener) una casa grande desde 2020.', t: ['perfect'] }, { p: 2, s: 'Si ella ___ (tener) más tiempo, viajaría.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (tener) dos hermanos.' } ] },
    /* -uir drill, full paradigm: present and subjunctive now carry
       the y (construyo, construya) in every person, so frames drill
       yo/tú/él/ellos present and the subjunctive too — the round-16
       frames avoided those persons because the forms were wrong. */
    { v: 'construir', cat: 'ir', frames: [{ p: 0, s: 'Yo ___ (construir) casas de madera en el pueblo.', t: ['present'] }, { p: 2, s: 'El albañil ___ (construir) una casa nueva.', t: ['present'] }, { p: 3, s: 'Nosotros ___ (construir) una casa nueva en el pueblo.' }, { p: 5, s: 'Vosotros ___ (construir) un puente sobre el río.' }, { p: 1, s: '¿___ (construir) tú la casa el año pasado?', t: ['preterite'] }, { p: 2, s: 'El albañil ___ (construir) la casa en 2020.', t: ['preterite'] }, { p: 0, s: 'Yo ___ (construir) una casa si tuviera dinero.', t: ['conditional'] }, { p: 4, s: 'Ellos ya ___ (construir) el puente.', t: ['perfect'] }, { p: 1, s: 'Quiero que tú ___ (construir) la casa conmigo.', t: ['subjunctive'] }, { p: 4, s: 'Espero que ellos ___ (construir) el puente este año.', t: ['subjunctive'] }, { p: 0, s: 'Si yo ___ (construir) una casa, viviría en el campo.', t: ['impSubjunctive'] } ] },
    { v: 'huir', cat: 'ir', frames: [{ p: 0, s: 'Yo ___ (huir) del ruido de la ciudad.', t: ['present'] }, { p: 4, s: 'Ellos ___ (huir) de la tormenta.', t: ['present'] }, { p: 3, s: 'Nosotros ___ (huir) de la tormenta.' }, { p: 5, s: 'Vosotros ___ (huir) del peligro.' }, { p: 1, s: '¿___ (huir) tú de casa cuando eras joven?', t: ['preterite'] }, { p: 2, s: 'El ladrón ___ (huir) de la policía anoche.', t: ['preterite'] }, { p: 0, s: 'Yo ___ (huir) si pudiera.', t: ['conditional'] }, { p: 4, s: 'Ellos ya ___ (huir) del pueblo.', t: ['perfect'] }, { p: 1, s: 'No quiero que tú ___ (huir) de los problemas.', t: ['subjunctive'] }, { p: 0, s: 'Si yo ___ (huir) de aquí, iría a México.', t: ['impSubjunctive'] } ] },
    /* oír / reír / sonreír / caer: the special vowel-stem classes,
       drilled in the persons the regular derivation used to get
       wrong (oigo, río, rio, caigo). */
    { v: 'oír', cat: 'irreg', frames: [{ p: 0, s: 'Yo ___ (oír) un ruido en la calle.', t: ['present'] }, { p: 1, s: '¿___ (oír) tú la música desde aquí?', t: ['present'] }, { p: 5, s: 'Vosotros ___ (oír) las noticias cada mañana.', t: ['present'] }, { p: 2, s: 'Él ___ (oír) el trueno anoche.', t: ['preterite'] }, { p: 3, s: 'Espero que nosotros ___ (oír) la noticia pronto.', t: ['subjunctive'] }, { p: 4, s: 'Si ellos ___ (oír) la alarma, saldrían de casa.', t: ['impSubjunctive'] } ] },
    { v: 'reír', cat: 'irreg', frames: [{ p: 0, s: 'Yo ___ (reír) mucho con tus chistes.', t: ['present'] }, { p: 1, s: 'Tú ___ (reír) con cada historia de la abuela.', t: ['present'] }, { p: 2, s: 'Ayer él ___ (reír) mucho con el chiste.', t: ['preterite'] }, { p: 4, s: 'Ellos ___ (reír) durante toda la película anoche.', t: ['preterite'] }, { p: 3, s: 'Espero que nosotros ___ (reír) más este año.', t: ['subjunctive'] } ] },
    { v: 'sonreír', cat: 'irreg', frames: [{ p: 2, s: 'Ella ___ (sonreír) cuando ve a su familia.', t: ['present'] }, { p: 0, s: 'Yo ___ (sonreír) al ver la foto.', t: ['present'] }, { p: 2, s: 'Ella ___ (sonreír) al recibir la carta ayer.', t: ['preterite'] } ] },
    { v: 'caer', cat: 'irreg', frames: [{ p: 0, s: 'Yo ___ (caer) en la trampa cada vez.', t: ['present'] }, { p: 2, s: 'El vaso ___ (caer) de la mesa ayer.', t: ['preterite'] }, { p: 3, s: 'Espero que nosotros no ___ (caer) en el mismo error.', t: ['subjunctive'] } ] },
    /* Pronominal (se) verbs: the answer carries its pronoun
       (me levanto, te llamas, se durmió, nos vamos). */
    { v: 'levantarse', cat: 'se', frames: [{ p: 0, s: 'Yo ___ (levantarse) a las seis cada día.', t: ['present'] }, { p: 1, s: '¿A qué hora ___ (levantarse) tú los domingos?', t: ['present'] }, { p: 3, s: 'Nosotros ___ (levantarse) temprano para la clase.', t: ['present'] }, { p: 5, s: 'Vosotros ___ (levantarse) tarde los sábados.', t: ['present'] }, { p: 2, s: 'Ayer ella ___ (levantarse) antes del amanecer.', t: ['preterite'] }, { p: 4, s: 'Espero que ellos ___ (levantarse) temprano mañana.', t: ['subjunctive'] }, { p: 0, s: 'Yo ya ___ (levantarse), gracias.', t: ['perfect'] } ] },
    { v: 'llamarse', cat: 'se', frames: [{ p: 0, s: 'Yo ___ (llamarse) Ana.', t: ['present'] }, { p: 1, s: '¿Cómo ___ (llamarse) tú?', t: ['present'] }, { p: 2, s: 'Ella ___ (llamarse) María.', t: ['present'] } ] },
    { v: 'dormirse', cat: 'se', frames: [{ p: 0, s: 'Yo ___ (dormirse) tarde los viernes.', t: ['present'] }, { p: 2, s: 'El bebé ___ (dormirse) en el coche anoche.', t: ['preterite'] }, { p: 3, s: 'Espero que nosotros ___ (dormirse) pronto esta noche.', t: ['subjunctive'] } ] },
    { v: 'irse', cat: 'se', frames: [{ p: 0, s: 'Yo ___ (irse) a casa ahora.', t: ['present'] }, { p: 3, s: 'Nosotros ___ (irse) mañana por la mañana.', t: ['present'] }, { p: 4, s: 'Ellos ___ (irse) de la fiesta anoche.', t: ['preterite'] } ] },
    { v: 'caerse', cat: 'se', frames: [{ p: 0, s: 'Yo ___ (caerse) de la bicicleta a veces.', t: ['present'] }, { p: 2, s: 'Él ___ (caerse) de la escalera ayer.', t: ['preterite'] } ] },
    { v: 'vestirse', cat: 'se', frames: [{ p: 0, s: 'Yo ___ (vestirse) rápido por la mañana.', t: ['present'] }, { p: 2, s: 'Ella ___ (vestirse) de rojo para la fiesta ayer.', t: ['preterite'] }, { p: 3, s: 'Espero que nosotros ___ (vestirse) a tiempo.', t: ['subjunctive'] } ] },
    { v: 'morirse', cat: 'se', frames: [{ p: 0, s: 'Yo ___ (morirse) de risa con tus chistes.', t: ['present'] }, { p: 2, s: 'El personaje ___ (morirse) al final de la película.', t: ['preterite'] }, { p: 4, s: 'Si ellos ___ (morirse) de hambre, pedirían comida.', t: ['impSubjunctive'] } ] },
    /* Content round 16: tener/poner/venir/decir compound drill — the
       verbs whose present/future/conditional/subjunctive/participle
       the round-16 compound rule fixes. */
    { v: 'detener', cat: 'irreg', frames: [{ p: 2, s: 'El guardia ___ (detener) el tráfico en el cruce.' }, { p: 3, s: 'Nosotros ___ (detener) las obras por la lluvia.' }, { p: 2, s: 'El guardia ___ (detener) el tráfico si hubiera un accidente.', t: ['conditional'] }, { p: 3, s: 'Nosotros ya ___ (detener) las obras esta semana.', t: ['perfect'] }, { p: 2, s: 'Espero que el guardia ___ (detener) el tráfico a tiempo.', t: ['subjunctive'] }, { p: 2, s: 'Era importante que el guardia ___ (detener) el tráfico.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (detener) el autobús en la parada.' } ] },
    { v: 'componer', cat: 'irreg', frames: [{ p: 2, s: 'Ella ___ (componer) una canción nueva.' }, { p: 0, s: 'Yo ___ (componer) música por las noches.' }, { p: 2, s: 'Ella ___ (componer) una canción si tuviera tiempo.', t: ['conditional'] }, { p: 0, s: 'Yo ya ___ (componer) tres canciones este año.', t: ['perfect'] }, { p: 0, s: 'Espero que yo ___ (componer) una canción para la fiesta.', t: ['subjunctive'] }, { p: 0, s: 'Si yo ___ (componer) una canción, la cantaría.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (componer) canciones en el coro.' } ] },
    { v: 'suponer', cat: 'irreg', frames: [{ p: 0, s: 'Yo ___ (suponer) que mañana lloverá.' }, { p: 2, s: 'Ella ___ (suponer) que el tren llega tarde.' }, { p: 2, s: 'Ella ___ (suponer) lo peor si no llamas.', t: ['conditional'] }, { p: 3, s: 'Nosotros ya ___ (suponer) el resultado.', t: ['perfect'] }, { p: 2, s: 'No creo que ella ___ (suponer) la verdad.', t: ['subjunctive'] }, { p: 2, s: 'Si ella ___ (suponer) la verdad, nos lo diría.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (suponer) que el examen es fácil.' } ] },
    { v: 'predecir', cat: 'irreg', frames: [{ p: 2, s: 'El astrólogo ___ (predecir) el futuro.' }, { p: 3, s: 'Nosotros ___ (predecir) lluvia para mañana.' }, { p: 2, s: 'El astrólogo ___ (predecir) el futuro si le preguntaras.', t: ['conditional'] }, { p: 3, s: 'Nosotros ya ___ (predecir) la tormenta.', t: ['perfect'] }, { p: 2, s: 'Espero que el astrólogo ___ (predecir) buenas noticias.', t: ['subjunctive'] }, { p: 2, s: 'Si el astrólogo ___ (predecir) lluvia, llevaría paraguas.', t: ['impSubjunctive'] }, { p: 5, s: 'Vosotros ___ (predecir) el resultado del partido.' } ] }
  ];
  var drillState = null;
  function startDrill() {
    var cats = [];
    document.querySelectorAll('.drill-cat:checked').forEach(function (c) { cats.push(c.value); });
    var pros = [];
    document.querySelectorAll('.drill-pro:checked').forEach(function (c) { pros.push(parseInt(c.value, 10)); });
    var tenses = [];
    document.querySelectorAll('.drill-tense:checked').forEach(function (c) { tenses.push(c.value); });
    var n = parseInt($('drill-length').value, 10) || 10;
    if (!cats.length || !pros.length || !tenses.length) {
      $('drill-run').hidden = false;
      $('drill-run').innerHTML = '';
      $('drill-run').appendChild(el('p', null, 'Choose at least one category, one pronoun and one tense first.'));
      return;
    }
    var pool = [];
    DRILL_VERBS.forEach(function (vb) {
      if (cats.indexOf(vb.cat) === -1) return;
      vb.frames.forEach(function (f) {
        if (pros.indexOf(f.p) === -1) return;
        tenses.forEach(function (t) {
          /* Frames may opt out of a tense (t: ['present', 'future']) when
             the sentence would contradict it — "mañana" with a past
             tense, or haber as a preterite auxiliary. A frame with no t
             list applies to the original four tenses only (present,
             preterite, imperfect, future): conditional, present
             perfect, present subjunctive and imperfect subjunctive need
             a frame written for them, so a sentence like "Nosotros vamos
             a la playa mañana" never drills "iríamos", "vayamos" or
             "fuéramos". A verb with no table for the tense is skipped,
             never drilled wrong. */
          if (!f.t && (t === 'conditional' || t === 'perfect' || t === 'subjunctive' || t === 'impSubjunctive' || t === 'impSubjunctiveSe')) return;
          /* -se frames are the impSubjunctive frames: the two series
             mean the same, so a si-clause frame drills either. */
          if (f.t && f.t.indexOf(t) === -1 &&
              !(t === 'impSubjunctiveSe' && f.t.indexOf('impSubjunctive') !== -1)) return;
          if (drillForm(vb.v, f.p, t) === null) return;
          pool.push({ verb: vb.v, p: f.p, s: f.s, tense: t });
        });
      });
    });
    var qs = [];
    while (qs.length < n && pool.length) {
      var shuffled = pool.slice().sort(function () { return Math.random() - 0.5; });
      while (shuffled.length && qs.length < n) qs.push(shuffled.pop());
    }
    drillState = { qs: qs, i: 0, score: 0 };
    $('drill-setup').hidden = true;
    $('drill-run').hidden = false;
    renderDrillQuestion();
  }
  function renderDrillQuestion() {
    var box = $('drill-run');
    box.innerHTML = '';
    var st = drillState;
    if (!st || st.i >= st.qs.length) {
      box.appendChild(el('h3', null, 'Drill complete!'));
      box.appendChild(el('p', 'gloss', 'Score: ' + st.score + ' / ' + st.qs.length));
      if (st && st.qs.length && st.score / st.qs.length >= 0.8) {
        showWinBanner(box, 'Drill complete — ' + st.score + ' / ' + st.qs.length + '!');
        celebrate(box);
        /* Finish bonus, once per drill — the per-answer +10s are the
           grind, this is the win. Guarded so a re-render never pays twice. */
        if (!st.bonusAwarded) { st.bonusAwarded = true; awardPoints(10); }
        awardBadge('drill-master');
      }
      var again = el('button', 'btn primary', 'Drill again');
      again.type = 'button';
      again.addEventListener('click', startDrill);
      box.appendChild(again);
      var back = el('button', 'btn', 'Change settings');
      back.type = 'button';
      back.addEventListener('click', function () {
        $('drill-run').hidden = true;
        $('drill-setup').hidden = false;
      });
      box.appendChild(back);
      return;
    }
    var q = st.qs[st.i];
    box.appendChild(el('p', 'kicker', 'Question ' + (st.i + 1) + ' of ' + st.qs.length + ' · Score ' + st.score));
    box.appendChild(el('p', 'drill-hint', 'Fill in the blank — ' + (DRILL_TENSES[q.tense] || 'present tense') + ', ' + DRILL_PRONOUNS[q.p] + '.'));
    var parts = q.s.split('___');
    var p = el('p', 'drill-q');
    p.appendChild(document.createTextNode(parts[0]));
    var input = document.createElement('input');
    input.type = 'text';
    input.name = 'cloze-answer';
    input.setAttribute('aria-label', 'Your answer');
    input.setAttribute('autocomplete', 'off');
    p.appendChild(input);
    p.appendChild(document.createTextNode(parts[1] || ''));
    box.appendChild(p);
    var feedback = el('p', null, '');
    box.appendChild(feedback);
    var check = el('button', 'btn primary', 'Check');
    check.type = 'button';
    check.addEventListener('click', function () {
      var correct = drillForm(q.verb, q.p, q.tense);
      var ok = norm(input.value) === norm(correct);
      input.disabled = true;
      check.disabled = true;
      if (ok) {
        input.classList.add('correct');
        feedback.textContent = 'Correct! ' + DRILL_PRONOUNS[q.p] + ' ' + correct + '.';
        st.score++;
        awardPoints(10);
      } else {
        input.classList.add('wrong');
        feedback.textContent = 'Not quite — the answer is “' + correct + '”.';
      }
      appendExplainAnswer(box, { typed: input.value, expected: correct,
        context: q.s.replace('___', correct),
        note: (DRILL_TENSES[q.tense] || 'present tense') + ', ' + DRILL_PRONOUNS[q.p] + ' form of ' + q.verb + '.' });
      var next = el('button', 'btn', st.i + 1 >= st.qs.length ? 'See score' : 'Next');
      next.type = 'button';
      next.addEventListener('click', function () { st.i++; renderDrillQuestion(); });
      box.appendChild(next);
      next.focus();
    });
    box.appendChild(check);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check.click(); });
    input.focus();
  }

  /* ---------- v2: pronunciation ---------- */
  var PRONUN_LETTERS = [
    { l: 'A', sound: '“Ah”, like the a in “father”.', ex: [['casa', 'house'], ['mapa', 'map']] },
    { l: 'B', sound: 'Soft “b”, lips together — the same sound as V in Spanish.', ex: [['boca', 'mouth'], ['libro', 'book']] },
    { l: 'C', sound: 'Before a, o, u: “k” (casa). Before e, i: “s” in Latin America, “th” in Spain (cena).', ex: [['casa', 'house'], ['cena', 'dinner']] },
    { l: 'D', sound: '“D”, softer between vowels — almost like the “th” in “this”.', ex: [['dedo', 'finger'], ['nada', 'nothing']] },
    { l: 'E', sound: '“Eh”, like the e in “bed”.', ex: [['mesa', 'table'], ['leche', 'milk']] },
    { l: 'F', sound: '“F”, as in English.', ex: [['familia', 'family'], ['foto', 'photo']] },
    { l: 'G', sound: 'Before a, o, u: hard “g” (gato). Before e, i: a throaty “h” (gente).', ex: [['gato', 'cat'], ['gente', 'people']] },
    { l: 'H', sound: 'Silent — never pronounced.', ex: [['hola', 'hello'], ['hombre', 'man']] },
    { l: 'I', sound: '“Ee”, like the ee in “see”.', ex: [['sí', 'yes'], ['libro', 'book']] },
    { l: 'J', sound: 'A throaty “h”, from the back of the throat.', ex: [['jardín', 'garden'], ['ojo', 'eye']] },
    { l: 'K', sound: '“K” — only in words borrowed from other languages.', ex: [['kilo', 'kilo'], ['kiosco', 'kiosk']] },
    { l: 'L', sound: '“L”, as in English.', ex: [['luna', 'moon'], ['lápiz', 'pencil']] },
    { l: 'M', sound: '“M”, as in English.', ex: [['mesa', 'table'], ['mano', 'hand']] },
    { l: 'N', sound: '“N”, as in English.', ex: [['noche', 'night'], ['nada', 'nothing']] },
    { l: 'Ñ', sound: '“Ny”, like the ny in “canyon”.', ex: [['niño', 'boy'], ['mañana', 'tomorrow']] },
    { l: 'O', sound: '“Oh”, short and clear.', ex: [['ojo', 'eye'], ['libro', 'book']] },
    { l: 'P', sound: '“P”, as in English.', ex: [['padre', 'father'], ['pan', 'bread']] },
    { l: 'Q', sound: '“K” — always written with u: que, qui.', ex: [['queso', 'cheese'], ['querer', 'to want']] },
    { l: 'R', sound: 'A single tap of the tongue — like the “tt” in “butter”.', ex: [['pero', 'but'], ['cara', 'face']] },
    { l: 'Rr', sound: 'A rolled r — several quick taps.', ex: [['perro', 'dog'], ['carro', 'car']] },
    { l: 'S', sound: '“S”, as in English.', ex: [['sol', 'sun'], ['casa', 'house']] },
    { l: 'T', sound: '“T”, as in English.', ex: [['taza', 'cup'], ['todo', 'all']] },
    { l: 'U', sound: '“Oo”, like the oo in “moon”.', ex: [['luna', 'moon'], ['uno', 'one']] },
    { l: 'V', sound: 'Sounds like B in Spanish — the two letters share one sound.', ex: [['vaca', 'cow'], ['vino', 'wine']] },
    { l: 'W', sound: '“W”, only in borrowed words.', ex: [['web', 'web'], ['wifi', 'wifi']] },
    { l: 'X', sound: 'Usually “ks” (examen); in some words, like México, an “h”.', ex: [['examen', 'exam'], ['México', 'Mexico']] },
    { l: 'Y', sound: '“Y” like “yes” at the start of a word; “ee” at the end.', ex: [['yo', 'I'], ['hoy', 'today']] },
    { l: 'Z', sound: '“S” in Latin America, “th” in Spain.', ex: [['zapato', 'shoe'], ['zumo', 'juice']] }
  ];
  var PRONUN_PAIRS = [
    { n: 'B – V', intro: 'In Spanish, B and V make exactly the same sound — a soft “b”. Spelling is the only difference, and it has to be memorized.', ex: [['vaca', 'cow'], ['baca', 'roof rack'], ['vino', 'wine'], ['bueno', 'good']] },
    { n: 'C – S', intro: 'Before e and i, C sounds like S in Latin America — so siento (I feel) and ciento (one hundred) sound the same.', ex: [['ciento', 'one hundred'], ['siento', 'I feel'], ['cena', 'dinner'], ['sena', 'sign']] },
    { n: 'C – Z', intro: 'In Latin America, Z sounds like S too. In Spain, Z and C before e/i sound like “th”.', ex: [['caza', 'hunt'], ['casa', 'house'], ['zapato', 'shoe'], ['zumo', 'juice']] },
    { n: 'Ch – C', intro: 'Ch is its own sound — “ch” as in “cheese”. C before a, o, u is “k”.', ex: [['chico', 'boy'], ['mucho', 'much'], ['casa', 'house'], ['coco', 'coconut']] },
    { n: 'D – T', intro: 'D is soft, T is crisp. Between vowels, D nearly disappears.', ex: [['tía', 'aunt'], ['día', 'day'], ['toma', 'take'], ['doma', 'taming']] },
    { n: 'G – J', intro: 'G before e and i sounds just like J — a throaty “h”.', ex: [['gente', 'people'], ['jefe', 'boss'], ['gitano', 'gypsy'], ['jirafa', 'giraffe']] },
    { n: 'G(u)e / G(u)i', intro: 'The u in gue and gui is silent — guerra has a hard g. The two dots (ü) bring the u back: pingüino.', ex: [['guerra', 'war'], ['guitarra', 'guitar'], ['pingüino', 'penguin'], ['vergüenza', 'shame']] },
    { n: 'H – Ch', intro: 'H is silent; Ch is a strong “ch”.', ex: [['hola', 'hello'], ['hombre', 'man'], ['chico', 'boy'], ['mucho', 'much']] },
    { n: 'L – Ll', intro: 'L is a plain “l”. Ll sounds like “y” in most of Latin America — and like “sh” in Argentina.', ex: [['luna', 'moon'], ['lápiz', 'pencil'], ['lluvia', 'rain'], ['llave', 'key']] },
    { n: 'N – Ñ', intro: 'N is “n”; Ñ is “ny”. The difference changes the word completely — año (year) is not ano.', ex: [['cuna', 'cradle'], ['cuña', 'wedge'], ['mono', 'monkey'], ['moño', 'bun']] },
    { n: 'Q – C', intro: 'Qu always sounds like “k”, and it is always written with u.', ex: [['queso', 'cheese'], ['querer', 'to want'], ['casa', 'house'], ['kilo', 'kilo']] },
    { n: 'R – Rr', intro: 'One r is a tap; two r’s are a roll. Pero (but) and perro (dog) are different words.', ex: [['pero', 'but'], ['perro', 'dog'], ['cara', 'face'], ['carro', 'car']] },
    { n: 'U – Ü', intro: 'Normally the u in gue/gui is silent. With two dots (ü) it is pronounced.', ex: [['guerra', 'war'], ['pingüino', 'penguin'], ['vergüenza', 'shame'], ['antigüedad', 'antiquity']] },
    { n: 'Z – S', intro: 'In Latin America, Z and S sound the same: vez (time, occasion) and ves (you see). In Spain, Z is “th”.', ex: [['vez', 'time'], ['ves', 'you see'], ['zapato', 'shoe'], ['sol', 'sun']] }
  ];
  var PRONUN_SECTIONS = [
    { id: 'sounds', title: 'Common Sounds', intro: 'The sound of every letter, A to Z — with examples you can listen to.' },
    { id: 'diphthongs', title: 'Diphthongs and Hiatuses', intro: 'Two vowels together: in one syllable (a diphthong) or in two (a hiatus).' },
    { id: 'stress', title: 'Syllables and Stress', intro: 'Where the stress falls, and how to count syllables.' },
    { id: 'pairs', title: 'Tricky Pairs', intro: 'The letter pairs that sound alike — or almost alike.' },
    { id: 'useful', title: 'Useful Words and Phrases', intro: 'Days, months and everyday words, with listen buttons.' },
    { id: 'extra', title: 'Extra Practice', intro: 'Small challenges for the sounds that need a second look.' }
  ];
  function listenBtn(word) {
    var b = el('button', 'btn small', 'Listen: ' + word);
    b.type = 'button';
    b.addEventListener('click', function () { speak(word, 'es-ES'); });
    return b;
  }
  function exRows(box, examples) {
    examples.forEach(function (pair) {
      var row = el('div', 'listen-row');
      row.appendChild(el('span', 'w', pair[0]));
      row.appendChild(el('span', 't', '— ' + pair[1]));
      row.appendChild(listenBtn(pair[0]));
      box.appendChild(row);
    });
  }
  function renderPronun() {
    var home = $('pronun-home');
    home.innerHTML = '';
    $('pronun-detail').hidden = true;
    home.hidden = false;
    PRONUN_SECTIONS.forEach(function (s) {
      var card = el('div', 'card pronun-card');
      card.appendChild(el('h4', null, s.title));
      card.appendChild(el('p', 'muted small', s.intro));
      onActivate(card, function () { showPronunSection(s.id); });
      home.appendChild(card);
    });
  }
  function pronunBack(label, fn) {
    var b = el('button', 'btn small back', '← ' + label);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }
  function showPronunSection(id) {
    var home = $('pronun-home');
    var detail = $('pronun-detail');
    home.hidden = true;
    detail.hidden = false;
    detail.innerHTML = '';
    detail.appendChild(pronunBack('Pronunciation', renderPronun));
    if (id === 'sounds') {
      detail.appendChild(el('h3', null, 'Common Sounds'));
      detail.appendChild(el('p', 'muted small', 'Tap a letter to hear how it sounds.'));
      var grid = el('div', 'letter-grid');
      PRONUN_LETTERS.forEach(function (L) {
        var b = el('button', null, L.l);
        b.type = 'button';
        b.addEventListener('click', function () { showLetter(L); });
        grid.appendChild(b);
      });
      detail.appendChild(grid);
    } else if (id === 'diphthongs') {
      detail.appendChild(el('h3', null, 'Diphthongs and Hiatuses'));
      detail.appendChild(el('p', null, 'A diphthong is two vowels in one syllable — one strong vowel (a, e, o) and one weak vowel (i, u). A hiatus is two vowels in separate syllables — often a weak vowel with an accent, or two strong vowels together.'));
      detail.appendChild(el('h4', null, 'Diphthongs'));
      exRows(detail, [['aire', 'air'], ['reina', 'queen'], ['hoy', 'today'], ['aula', 'classroom'], ['Europa', 'Europe'], ['piano', 'piano'], ['tierra', 'land'], ['radio', 'radio'], ['ciudad', 'city'], ['agua', 'water'], ['bueno', 'good'], ['cuido', 'I take care'], ['cuota', 'fee']]);
      detail.appendChild(el('h4', null, 'Hiatuses'));
      exRows(detail, [['país', 'country'], ['baúl', 'trunk'], ['raíz', 'root'], ['maíz', 'corn'], ['oído', 'heard'], ['leído', 'read'], ['héroe', 'hero'], ['poeta', 'poet']]);
    } else if (id === 'stress') {
      detail.appendChild(el('h3', null, 'Syllables and Stress'));
      detail.appendChild(el('p', null, 'Where the stress falls: words ending in a vowel, n or s stress the second-to-last syllable (casa, hablan, examen). Words ending in other consonants stress the last syllable (papel, comer, ciudad). A written accent marks the exceptions (teléfono, lápiz, café).'));
      detail.appendChild(el('h4', null, 'Agudas — stress on the last syllable'));
      exRows(detail, [['camión', 'truck'], ['café', 'coffee']]);
      detail.appendChild(el('h4', null, 'Llanas — stress on the second-to-last syllable'));
      exRows(detail, [['casa', 'house'], ['árbol', 'tree']]);
      detail.appendChild(el('h4', null, 'Esdrújulas — stress on the third-to-last syllable, always accented'));
      exRows(detail, [['teléfono', 'phone'], ['médico', 'doctor'], ['sábado', 'Saturday']]);
      detail.appendChild(el('h4', null, 'Sobreesdrújulas — stress even earlier'));
      exRows(detail, [['dímelo', 'tell me'], ['cómpramelo', 'buy it for me']]);
      detail.appendChild(el('h4', null, 'Counting syllables'));
      exRows(detail, [['sol', 'sun — 1 syllable'], ['casa', 'house — 2'], ['ventana', 'window — 3'], ['teléfono', 'phone — 4'], ['universidad', 'university — 5']]);
      detail.appendChild(el('p', 'muted small', 'Tricky consonants: see Tricky Pairs — the same sounds, in pairs.'));
    } else if (id === 'pairs') {
      detail.appendChild(el('h3', null, 'Tricky Pairs'));
      PRONUN_PAIRS.forEach(function (pr) {
        var card = el('div', 'card');
        card.appendChild(el('h4', null, pr.n));
        card.appendChild(el('p', null, pr.intro));
        exRows(card, pr.ex);
        detail.appendChild(card);
      });
    } else if (id === 'useful') {
      detail.appendChild(el('h3', null, 'Useful Words and Phrases'));
      detail.appendChild(el('h4', null, 'Days of the week'));
      exRows(detail, [['lunes', 'Monday'], ['martes', 'Tuesday'], ['miércoles', 'Wednesday'], ['jueves', 'Thursday'], ['viernes', 'Friday'], ['sábado', 'Saturday'], ['domingo', 'Sunday']]);
      detail.appendChild(el('h4', null, 'Months'));
      exRows(detail, [['enero', 'January'], ['febrero', 'February'], ['marzo', 'March'], ['abril', 'April'], ['mayo', 'May'], ['junio', 'June'], ['julio', 'July'], ['agosto', 'August'], ['septiembre', 'September'], ['octubre', 'October'], ['noviembre', 'November'], ['diciembre', 'December']]);
      detail.appendChild(el('h4', null, 'Common words'));
      exRows(detail, [['hola', 'hello'], ['gracias', 'thank you'], ['por favor', 'please'], ['buenos días', 'good morning'], ['hasta luego', 'see you later']]);
    } else if (id === 'extra') {
      detail.appendChild(el('h3', null, 'Extra Practice'));
      var items = [
        { n: 'Alliteration', intro: 'Traditional tongue-twisters (trabalenguas) that drill one sound at a time — say each one slowly, then faster.', stub: false, ex: [['Tres tristes tigres tragan trigo en un trigal.', 'Three sad tigers gulp wheat in a wheat field.'], ['Pablito clavó un clavito en la calva de un calvito.', 'Little Pablo hammered a little nail on the bald head of a little bald man.'], ['Como poco coco como, poco coco compro.', 'As I eat little coconut, I buy little coconut.'], ['Erre con erre, guitarra; erre con erre, barril.', 'R with r, guitar; r with r, barrel.']] },
        { n: 'Articles and Vowels', intro: 'El agua, la mano, el día — when the article and the noun don’t seem to match.', stub: false, ex: [['el agua', 'water — feminine, but el before a stressed a'], ['la mano', 'hand — feminine, ends in -o'], ['el día', 'day — masculine, ends in -a'], ['el mapa', 'map — masculine, ends in -a'], ['el problema', 'problem — masculine, ends in -ma'], ['la foto', 'photo — feminine, ends in -o'], ['el clima', 'weather — masculine, ends in -ma'], ['la moto', 'motorbike — feminine, ends in -o'], ['el águila', 'eagle — feminine, but el before a stressed a']] },
        { n: 'Augmentatives', intro: '-ón, -ona and -azo make things bigger: casa → casona, gol → golazo.', stub: false, ex: [['casona', 'big house'], ['golazo', 'great goal'], ['perrazo', 'big dog']] },
        { n: 'Diminutives', intro: '-ito, -ita make things small or dear: casa → casita, perro → perrito.', stub: false, ex: [['casita', 'little house'], ['perrito', 'little dog'], ['abuelita', 'granny']] },
        { n: 'Hay / Ahí / Ay', intro: 'Hay = there is / there are. Ahí = there (place). Ay = ouch! Three words, one sound.', stub: false, ex: [['hay', 'there is'], ['ahí', 'there'], ['ay', 'ouch']] },
        { n: 'Numbers', intro: 'One to twenty, out loud.', stub: false, ex: [['uno', '1'], ['dos', '2'], ['tres', '3'], ['cuatro', '4'], ['cinco', '5'], ['seis', '6'], ['siete', '7'], ['ocho', '8'], ['nueve', '9'], ['diez', '10'], ['once', '11'], ['doce', '12'], ['trece', '13'], ['catorce', '14'], ['quince', '15'], ['dieciséis', '16'], ['diecisiete', '17'], ['dieciocho', '18'], ['diecinueve', '19'], ['veinte', '20']] },
        { n: 'Por Qué / Porque / Porqué', intro: '¿Por qué? = why? (two words, a question). Porque = because (one word, the answer). Porqué = the reason (a noun: el porqué).', stub: false, ex: [['por qué', 'why?'], ['porque', 'because'], ['porqué', 'the reason']] },
        { n: 'Questions, Exclamations and Statements', intro: '¿Cómo? ¡Qué bien! The marks that frame a sentence — Spanish opens them as well as closing them.', stub: false, ex: [['qué', 'what'], ['dónde', 'where'], ['cuándo', 'when'], ['cómo', 'how'], ['por qué', 'why'], ['quién', 'who'], ['cuánto', 'how much'], ['¿Qué hora es?', 'What time is it?'], ['¿Vienes tú?', 'Are you coming?'], ['¡Qué bien!', 'How great!'], ['¡Buenos días!', 'Good morning!']] },
        { n: 'Regionalisms: Mexico', intro: 'Words you’ll hear in Mexico — from the Mexican lessons in Regional Spanish (Grammar).', stub: false, ex: [['órale', 'right on / come on'], ['güey', 'dude (between friends)'], ['¿qué onda?', 'what’s up?'], ['qué padre', 'how cool'], ['qué chido', 'how cool'], ['ahorita', 'right now / in a minute'], ['tantito', 'a little bit'], ['cafecito', 'a little coffee'], ['¿mande?', 'pardon? (polite)'], ['platicar', 'to chat'], ['manejar', 'to drive']] },
        { n: 'Regionalisms: Spain', intro: 'Words you’ll hear in Spain — from the Spain lessons in Regional Spanish (Grammar).', stub: false, ex: [['vale', 'okay, right'], ['tío', 'mate, dude'], ['venga', 'come on, let’s go'], ['ordenador', 'computer (Latin America: computadora)'], ['móvil', 'mobile phone (elsewhere: celular)'], ['piso', 'flat, apartment'], ['coche', 'car (much of Latin America: carro)'], ['zumo', 'juice (elsewhere: jugo)']] },
        { n: 'Words That Rhyme 1', intro: 'Pairs that rhyme, to train the ear.', stub: false, ex: [['casa', 'house — rhymes with masa'], ['masa', 'dough — rhymes with casa'], ['gato', 'cat — rhymes with pato'], ['pato', 'duck — rhymes with gato'], ['carro', 'car — rhymes with barro'], ['barro', 'mud — rhymes with carro'], ['luna', 'moon — rhymes with cuna'], ['cuna', 'cradle — rhymes with luna']] },
        { n: 'Words That Rhyme 2', intro: 'More rhyming pairs, a little harder.', stub: false, ex: [['camión', 'truck — rhymes with avión'], ['avión', 'plane — rhymes with camión'], ['amor', 'love — rhymes with color'], ['color', 'color — rhymes with amor'], ['luz', 'light — rhymes with cruz'], ['cruz', 'cross — rhymes with luz'], ['sol', 'sun — rhymes with col'], ['col', 'cabbage — rhymes with sol']] }
      ];
      items.forEach(function (it) {
        var card = el('div', 'card');
        card.appendChild(el('h4', null, it.n));
        card.appendChild(el('p', null, it.intro));
        if (it.stub) card.appendChild(el('p', 'muted small', 'Practice lessons coming soon.'));
        else exRows(card, it.ex);
        detail.appendChild(card);
      });
    }
  }
  function showLetter(L) {
    var detail = $('pronun-detail');
    detail.innerHTML = '';
    detail.appendChild(pronunBack('Common Sounds', function () { showPronunSection('sounds'); }));
    detail.appendChild(el('h3', null, 'The letter ' + L.l));
    detail.appendChild(el('p', null, L.sound));
    exRows(detail, L.ex);
  }

  /* ---------- v2: word of the day archive ---------- */
  /* R2: the Word of the Day should be a word worth learning — one with a real
     example sentence, drawn from the beginner pool. A uniform pick across all
     101k entries used to surface words like "inmunohistoquímica" with no
     example at all, which also left the hero example empty. */
  /* The user's level: the exposure card's choice, A1 until they say
     otherwise. One reader for Today, word of the day and home. */
  function realuseLevel() {
    var s = storeGet('anf-spanish-exposure-v1', {});
    return window.ANF_REALUSE ? ANF_REALUSE.userLevel(s && s.level) : 'A1';
  }
  function knownWordCount() {
    return Object.keys(learnedSet()).length + Object.keys(fsrsGet()).length;
  }
  var WOTD_POOL = null;
  function wotdPool() {
    if (WOTD_POOL) return WOTD_POOL;
    /* Curated beginner pool only — see realuse-core for the string bug
       that used to send an A1 home screen a rare headword. Never cached
       before the frequency list arrives (initAfterLoad renders first
       on web), or the frequency preference would be dead all session. */
    var freq = freqDeck();
    var pool = window.ANF_REALUSE
      ? ANF_REALUSE.wotdCandidates(state.wordlists.beginner, function (w) {
          return !!state.byEs[norm(w)] && examplesFor(w).length > 0;
        }, realuseLevel(), freq, norm)
      : state.wordlists.beginner.slice();
    if (freq) WOTD_POOL = pool;
    return pool;
  }
  function wordOfTheDayFor(dateKey) {
    var rnd = mulberry32(daySeed(dateKey));
    var pool = wotdPool();
    /* No all-entries fallback in the caller either: scan the curated
       pool from the day's index for a word with a real entry. */
    var start = pool.length ? Math.floor(rnd() * pool.length) : 0;
    for (var i = 0; i < pool.length; i++) {
      var e = state.byEs[norm(pool[(start + i) % pool.length])];
      if (e) return e;
    }
    return { es: '—', en: '' };
  }
  function renderWotdArchive() {
    var w = wordOfTheDay();
    $('wotd2-word').textContent = w.es;
    $('wotd2-gloss').textContent = w.en;
    $('wotd2-date').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    $('wotd2-listen').onclick = function () { speakWordClear(w.es); };
    var ul = $('wotd-archive');
    ul.innerHTML = '';
    for (var d = 1; d <= 30; d++) {
      var dt = new Date();
      dt.setDate(dt.getDate() - d);
      var key = dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
      var e = wordOfTheDayFor(key);
      var li = el('li', 'wotd-archive-row');
      var left = el('span');
      left.appendChild(el('span', 't', dt.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ' · '));
      left.appendChild(el('span', 'w', e.es));
      left.appendChild(document.createTextNode(' — '));
      left.appendChild(el('span', 't', e.en));
      li.appendChild(left);
      (function (word) {
        var listen = el('button', 'listen', 'Listen');
        listen.type = 'button';
        listen.addEventListener('click', function () { speakWordClear(word); });
        li.appendChild(listen);
      })(e.es);
      ul.appendChild(li);
    }
  }

  /* ---------- v2: crossword ---------- */
  var XW = { N: 13, data: null, inputs: {}, sel: -1 };
  function xwWords() {
    var out = [];
    state.wordlists.beginner.forEach(function (es) {
      var n = norm(es);
      if (/^[a-z]+$/.test(n) && n.length >= 4 && n.length <= 8) {
        var e = state.byEs[n];
        if (e) out.push({ es: n, en: e.en });
      }
    });
    return out;
  }
  function buildCrossword(seedStr) {
    var rnd = mulberry32(daySeed(seedStr));
    var words = xwWords();
    var N = XW.N;
    for (var attempt = 0; attempt < 6; attempt++) {
      var grid = [];
      for (var r = 0; r < N; r++) grid.push(new Array(N).fill(null));
      var placed = [];
      var used = {};
      function canPlace(word, row, col, dir) {
        var dr = dir === 'D' ? 1 : 0, dc = dir === 'A' ? 1 : 0;
        var endR = row + dr * (word.length - 1), endC = col + dc * (word.length - 1);
        if (endR >= N || endC >= N) return false;
        var bR = row - dr, bC = col - dc, aR = endR + dr, aC = endC + dc;
        if (bR >= 0 && bC >= 0 && grid[bR][bC]) return false;
        if (aR < N && aC < N && grid[aR][aC]) return false;
        var crosses = 0;
        for (var k = 0; k < word.length; k++) {
          var rr = row + dr * k, cc = col + dc * k;
          var cell = grid[rr][cc];
          if (cell) {
            if (cell !== word[k]) return false;
            crosses++;
          } else {
            var p1r = rr + dc, p1c = cc + dr, p2r = rr - dc, p2c = cc - dr;
            if (p1r < N && p1c < N && grid[p1r][p1c]) return false;
            if (p2r >= 0 && p2c >= 0 && grid[p2r][p2c]) return false;
          }
        }
        if (placed.length > 0 && crosses === 0) return false;
        return true;
      }
      function doPlace(w, row, col, dir) {
        var dr = dir === 'D' ? 1 : 0, dc = dir === 'A' ? 1 : 0;
        for (var k = 0; k < w.es.length; k++) grid[row + dr * k][col + dc * k] = w.es[k];
        placed.push({ word: w.es, en: w.en, row: row, col: col, dir: dir });
        used[w.es] = true;
      }
      words.sort(function () { return rnd() - 0.5; });
      var first = words[0];
      doPlace(first, Math.floor(N / 2), Math.floor((N - first.es.length) / 2), 'A');
      for (var wi = 1; wi < words.length && placed.length < 8; wi++) {
        var w = words[wi];
        if (used[w.es]) continue;
        var options = [];
        placed.forEach(function (p) {
          for (var k = 0; k < w.es.length; k++) {
            for (var j = 0; j < p.word.length; j++) {
              if (w.es[k] !== p.word[j]) continue;
              var nr, nc, ndir;
              if (p.dir === 'A') { ndir = 'D'; nr = p.row - k; nc = p.col + j; }
              else { ndir = 'A'; nr = p.row + j; nc = p.col - k; }
              if (nr < 0 || nc < 0) continue;
              options.push({ row: nr, col: nc, dir: ndir });
            }
          }
        });
        options.sort(function () { return rnd() - 0.5; });
        for (var oi = 0; oi < options.length; oi++) {
          if (canPlace(w.es, options[oi].row, options[oi].col, options[oi].dir)) {
            doPlace(w, options[oi].row, options[oi].col, options[oi].dir);
            break;
          }
        }
      }
      if (placed.length >= 5) return { grid: grid, placed: placed, N: N };
    }
    return null;
  }
  function xwNumbering(data) {
    var nums = {}, n = 0;
    var starts = {};
    data.placed.forEach(function (p) { starts[p.row + ',' + p.col + ':' + p.dir] = true; });
    for (var r = 0; r < data.N; r++) {
      for (var c = 0; c < data.N; c++) {
        if (!data.grid[r][c]) continue;
        if (starts[r + ',' + c + ':A'] || starts[r + ',' + c + ':D']) nums[r + ',' + c] = ++n;
      }
    }
    data.placed.forEach(function (p) { p.num = nums[p.row + ',' + p.col]; });
    return nums;
  }
  function xwCellsOf(p) {
    var out = [];
    for (var k = 0; k < p.word.length; k++) {
      out.push((p.dir === 'D' ? p.row + k : p.row) + ',' + (p.dir === 'A' ? p.col + k : p.col));
    }
    return out;
  }
  function renderCrossword(seedStr) {
    var data = buildCrossword(seedStr);
    var wrap = $('crossword-wrap');
    var clues = $('crossword-clues');
    wrap.innerHTML = '';
    clues.innerHTML = '';
    $('crossword-score').textContent = '';
    XW.inputs = {};
    XW.sel = -1;
    XW.awarded = {};
    XW.celebrated = false;
    if (!data) {
      wrap.appendChild(el('p', null, 'Could not build a crossword today — try the daily puzzle instead.'));
      return;
    }
    XW.data = data;
    var nums = xwNumbering(data);
    var tbl = el('table', 'xw-table');
    for (var r = 0; r < data.N; r++) {
      var tr = el('tr');
      for (var c = 0; c < data.N; c++) {
        var td = el('td');
        if (!data.grid[r][c]) {
          td.className = 'block';
        } else {
          var key = r + ',' + c;
          if (nums[key]) {
            var num = el('span', 'xw-num', String(nums[key]));
            td.appendChild(num);
          }
          var input = document.createElement('input');
          input.type = 'text';
          input.name = 'xw-' + key;
          input.maxLength = 1;
          input.setAttribute('aria-label', 'Crossword letter row ' + (r + 1) + ' column ' + (c + 1));
          (function (key, input) {
            input.addEventListener('focus', function () { xwSelectCell(key); });
            input.addEventListener('click', function () { xwSelectCell(key, true); });
            input.addEventListener('input', function () {
              input.value = input.value.replace(/[^a-zA-Z]/g, '').toUpperCase();
              if (input.value) xwAdvance(key, 1);
            });
            input.addEventListener('keydown', function (e) {
              if (e.key === 'Backspace' && !input.value) { e.preventDefault(); xwAdvance(key, -1, true); }
              else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                xwArrow(key, e.key);
              }
            });
          })(key, input);
          XW.inputs[key] = input;
          td.appendChild(input);
        }
        tr.appendChild(td);
      }
      tbl.appendChild(tr);
    }
    wrap.appendChild(tbl);
    ['A', 'D'].forEach(function (dir) {
      var list = data.placed.filter(function (p) { return p.dir === dir; });
      if (!list.length) return;
      clues.appendChild(el('h4', null, dir === 'A' ? 'Across' : 'Down'));
      var ul = el('ul', 'clue-list');
      list.forEach(function (p) {
        var li = el('li');
        li.appendChild(el('span', 'cnum', String(p.num) + '.'));
        li.appendChild(document.createTextNode(p.en));
        onActivate(li, function () { xwSelectPlacement(data.placed.indexOf(p)); });
        li.setAttribute('data-xw', data.placed.indexOf(p));
        ul.appendChild(li);
      });
      clues.appendChild(ul);
    });
  }
  function xwSelectPlacement(idx) {
    XW.sel = idx;
    var data = XW.data;
    if (!data) return;
    document.querySelectorAll('.xw-table td').forEach(function (td) { td.classList.remove('sel'); });
    document.querySelectorAll('.clue-list li').forEach(function (li) { li.classList.remove('sel'); });
    var p = data.placed[idx];
    xwCellsOf(p).forEach(function (key) {
      var input = XW.inputs[key];
      if (input && input.parentNode) input.parentNode.classList.add('sel');
    });
    var li = document.querySelector('.clue-list li[data-xw="' + idx + '"]');
    if (li) li.classList.add('sel');
  }
  function xwSelectCell(key, toggle) {
    var data = XW.data;
    if (!data) return;
    var parts = key.split(',');
    var r = parseInt(parts[0], 10), c = parseInt(parts[1], 10);
    var matches = [];
    data.placed.forEach(function (p, i) {
      if (xwCellsOf(p).indexOf(key) !== -1) matches.push(i);
    });
    if (!matches.length) return;
    var cur = XW.sel;
    if (toggle && matches.length > 1 && matches.indexOf(cur) !== -1) {
      xwSelectPlacement(matches[(matches.indexOf(cur) + 1) % matches.length]);
    } else if (matches.indexOf(cur) === -1) {
      xwSelectPlacement(matches[0]);
    }
    if (XW.sel === -1) xwSelectPlacement(matches[0]);
  }
  function xwAdvance(key, dir, clearFirst) {
    var data = XW.data;
    if (!data || XW.sel < 0) return;
    var p = data.placed[XW.sel];
    var cells = xwCellsOf(p);
    var i = cells.indexOf(key);
    if (i === -1) return;
    var next = i + dir;
    if (next < 0) next = 0;
    if (next >= cells.length) next = cells.length - 1;
    var input = XW.inputs[cells[next]];
    if (!input) return;
    if (clearFirst && dir < 0) input.value = '';
    input.focus();
    if (input.setSelectionRange) { try { input.setSelectionRange(1, 1); } catch (e) { /* ignore */ } }
  }
  function xwArrow(key, arrow) {
    var data = XW.data;
    if (!data || XW.sel < 0) return;
    var p = data.placed[XW.sel];
    var step = (arrow === 'ArrowRight' || arrow === 'ArrowDown') ? 1 : -1;
    if ((p.dir === 'A' && (arrow === 'ArrowUp' || arrow === 'ArrowDown')) ||
        (p.dir === 'D' && (arrow === 'ArrowLeft' || arrow === 'ArrowRight'))) {
      xwSelectCell(key, true);
      return;
    }
    xwAdvance(key, step);
  }
  function xwCheck() {
    var data = XW.data;
    if (!data) return;
    var correctWords = 0;
    XW.awarded = XW.awarded || {};
    data.placed.forEach(function (p, pi) {
      var cells = xwCellsOf(p);
      var ok = true;
      cells.forEach(function (key, k) {
        var input = XW.inputs[key];
        var val = input.value.trim().toLowerCase();
        var want = p.word[k];
        if (val === want) {
          input.parentNode.classList.add('ok');
          input.parentNode.classList.remove('bad');
        } else {
          input.parentNode.classList.add('bad');
          input.parentNode.classList.remove('ok');
          ok = false;
        }
      });
      if (ok) {
        correctWords++;
        if (!XW.awarded[pi]) { XW.awarded[pi] = true; awardPoints(5); }
      }
    });
    $('crossword-score').textContent = correctWords + ' of ' + data.placed.length + ' words correct.';
    if (correctWords === data.placed.length && data.placed.length && !XW.celebrated) {
      XW.celebrated = true;
      showWinBanner($('crossword-wrap'), 'Crossword complete — every word correct!');
      celebrate($('crossword-wrap'));
      awardPoints(10); /* completion bonus, on top of the +5 per word */
      awardBadge('crossword-star');
    }
  }
  function xwReveal() {
    var data = XW.data;
    if (!data) return;
    data.placed.forEach(function (p) {
      xwCellsOf(p).forEach(function (key, k) {
        XW.inputs[key].value = p.word[k].toUpperCase();
        XW.inputs[key].parentNode.classList.remove('bad');
      });
    });
    $('crossword-score').textContent = 'Revealed — ' + data.placed.length + ' words.';
  }

  /* ---------- v3: stories, FSRS review, cloze, self-talk, hooks, Today ---------- */
  var V3 = (typeof ANF_V3 !== 'undefined') ? ANF_V3 : { STORIES: [], SELF_TALK_PROMPTS: [], IRREGULAR: {} };

  /* ----- word sheet (tap-to-deconstruct) ----- */
  function hooksGet() { return storeGet('anf-spanish-hooks', {}); }
  var sheetOwner = null;
  function closeSheet() {
    sheetOwner = null;
    $('sheet').hidden = true;
    $('sheet-body').textContent = '';
  }
  function sheetVisible(node) {
    return !!(node && node.isConnected && !node.closest('[hidden]') &&
      node.getClientRects().length && getComputedStyle(node).visibility === 'visible');
  }
  function sheetGeneration() {
    var safe = window.AnFSpanishSafe;
    return safe && typeof safe.privateSessionGeneration === 'function'
      ? safe.privateSessionGeneration() : null;
  }
  function sheetCurrent(owner, node) {
    return sheetOwner === owner && document.querySelector('.view.active') === owner.view &&
      sheetVisible(owner.view) && !$('sheet').hidden && $('sheet-body').contains(node) && sheetVisible(node);
  }
  function sheetCanSave(owner, node) {
    var safe = window.AnFSpanishSafe;
    return owner.generation !== null && safe && typeof safe.shouldPersist === 'function' &&
      safe.shouldPersist() && sheetGeneration() === owner.generation &&
      sheetCurrent(owner, node);
  }
  /* The sheet's writes alone report storage failure; other practice paths
     retain their existing interfaces. Never schedule a widget on failure. */
  function sheetWrite(owner, node, key, value) {
    if (!sheetCanSave(owner, node)) return false;
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { return false; }
    if (WIDGET_KEYS[key]) scheduleWidgetSnapshot();
    return true;
  }
  function openSheet(word, story, source) {
    var view = document.querySelector('.view.active');
    if (!view || !sheetVisible(source) ||
        (!view.contains(source) && !($('sheet-body').contains(source) && sheetOwner &&
          sheetCurrent(sheetOwner, source)))) return;
    if (!triageReadingAllowed(story)) return;
    var w = (word || '').trim();
    if (!w) return;
    var key = norm(w);
    /* Tap-any-word lookup (Chimahon idea): resolve inflected story words
       through the same lemmatizer the Explore search uses, so "llegó"
       finds "llegar" instead of reporting "not in the dictionary". */
    var found = lookupWithForm(w);
    var entry = found ? found.entry : null;
    var ann = (story && story.verbs) ? story.verbs[key] : null;
    var body = $('sheet-body');
    closeSheet();
    var owner = { view: view, generation: sheetGeneration() };
    sheetOwner = owner;
    $('sheet').hidden = false;
    body.appendChild(el('h2', null, w));
    if (ann) {
      body.appendChild(el('p', 'gloss', 'Root: ' + ann.inf + ' · ' + ann.tense + ', ' + ann.person));
      body.appendChild(el('p', null, ann.note));
    } else if (entry) {
      if (found.formOf) {
        body.appendChild(el('p', 'muted small', '“' + w + '” is a form of ' + found.formOf + '.'));
      }
      body.appendChild(el('p', 'gloss', entry.en));
    }
    if (!ann && !entry) {
      body.appendChild(el('p', null, (story && story.imported)
        ? 'Not in the offline dictionary. Imported-book words are never sent online.'
        : 'Not in the offline dictionary — try the online translation from Explore.'));
    }
    if (!ann && entry && !found.formOf && entry.pos && entry.pos.split(', ').indexOf('verb') !== -1 && /^(ar|er|ir)$/.test(norm(entry.es).slice(-2)) && entry.es.length > 2) {
      body.appendChild(el('p', 'muted small', 'This is the dictionary form (infinitive) of the verb.'));
    }
    if (!ann && found && found.also && found.also.length) {
      found.also.forEach(function (alt) {
        var p = el('p', 'muted small', '“' + w + '” is also a form of ');
        var b = el('button', 'linklike', alt.entry.es);
        b.type = 'button';
        b.addEventListener('click', function () { if (sheetCurrent(owner, b) && sheetGeneration() === owner.generation) openSheet(alt.entry.es, story, b); });
        p.appendChild(b);
        p.appendChild(document.createTextNode(' — ' + alt.entry.en.split(';')[0]));
        body.appendChild(p);
      });
    }
    if ((ann || entry) && sheetCanSave(owner, body)) recordLookup(ann ? ann.inf : w, function (k, v) { return sheetWrite(owner, body, k, v); });
    var exs = ann ? examplesFor(ann.inf) : (entry ? examplesFor(entry.es) : []);
    if (exs.length) {
      exs.forEach(function (ex) {
        body.appendChild(el('p', null, ex.es));
        body.appendChild(el('p', 'muted small', ex.en));
      });
    }
    var listen = el('button', 'btn small', 'Listen');
    listen.type = 'button';
    listen.addEventListener('click', function () {
      if (!sheetCurrent(owner, listen) || sheetGeneration() !== owner.generation || !triageReadingAllowed(story)) return;
      if (speak(w, 'es-ES', null, null, !!(story && story.imported)) === false && story && story.imported) {
        listen.textContent = 'No on-device voice on this device';
      }
    });
    body.appendChild(listen);
    /* memory hook */
    var canSave = sheetCanSave(owner, body);
    var status = el('p', 'muted small', canSave ? 'Saved hooks and Review words are included if you export progress.' :
      'Practice saving is off. Definitions remain available; reopen outside Private to save.');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    body.appendChild(status);
    var hooks = hooksGet();
    body.appendChild(el('p', 'muted small', 'Your memory hook — a vivid picture that makes this word stick:'));
    var hookInput = document.createElement('input');
    hookInput.type = 'text';
    hookInput.name = 'memory-hook';
    hookInput.value = canSave ? (hooks[key] || '') : '';
    hookInput.disabled = !canSave;
    hookInput.placeholder = 'e.g. el pato → a duck wearing a pot';
    hookInput.setAttribute('aria-label', 'Your memory hook for ' + w);
    body.appendChild(hookInput);
    var saveHook = el('button', 'btn small', 'Save hook');
    saveHook.type = 'button';
    saveHook.disabled = !canSave;
    saveHook.addEventListener('click', function () {
      if (!sheetCanSave(owner, saveHook)) return;
      if (!triageReadingAllowed(story)) { saveHook.textContent = 'Private session — not saved'; return; }
      var h = hooksGet();
      if (hookInput.value.trim()) h[key] = hookInput.value.trim(); else delete h[key];
      if (sheetWrite(owner, saveHook, 'anf-spanish-hooks', h)) {
        status.textContent = 'Hook saved on this device; included if you export progress.';
      } else if (sheetCurrent(owner, saveHook)) {
        status.textContent = 'Hook was not saved. Try again.';
      }
    });
    body.appendChild(saveHook);
    /* save to review — saves the dictionary lemma, not the tapped form,
       so a conjugated story word reviews as its infinitive. */
    /* When the story annotation exists it is authoritative (fueron is ser
       here, even if the lemmatizer would pick ir) — save that infinitive. */
    var annEntry = ann ? lookupSpanish(ann.inf) : null;
    var saveLemma = ann ? ann.inf : (entry ? entry.es : w);
    var saveEn = ann ? (annEntry ? annEntry.en : '') : (entry ? entry.en : '');
    var save = el('button', 'btn primary', 'Save to Review');
    save.type = 'button';
    if (!canSave) save.disabled = true;
    else if (fsrsGet()[norm(saveLemma)]) {
      save.textContent = 'Already in Review ✓';
      save.disabled = true;
    }
    save.addEventListener('click', function () {
      if (!sheetCanSave(owner, save) || !triageReadingAllowed(story)) return;
      var saved = fsrsAdd(saveLemma, saveEn, function (k, v) { return sheetWrite(owner, save, k, v); });
      if (!sheetCurrent(owner, save)) return;
      if (saved) {
        save.textContent = 'Saved — it will show up in Review ✓';
        save.disabled = true;
      } else status.textContent = 'Word was not saved to Review. Try again.';
    });
    body.appendChild(save);
  }

  /* ----- stories ----- */
  var currentStory = null;
  var wordStateCache = null;
  function wordState(w) {
    if (!wordStateCache) {
      var learned = learnedSet(), fsrs = fsrsGet();
      wordStateCache = { learned: learned, fsrs: fsrs,
        hasData: !!(Object.keys(learned).length || Object.keys(fsrs).length) };
    }
    var k = norm(w);
    var f = wordStateCache.fsrs[k];
    var known = !!wordStateCache.learned[k] || !!(f && f.state === 'review' && f.stability >= 3);
    return window.ANF_REALUSE
      ? ANF_REALUSE.wordState(known, !!f, wordStateCache.hasData)
      : (known ? 'known' : f ? 'learning' : 'unknown');
  }
  function storyProgress(st) {
    var saved = storeGet('anf-spanish-story-progress', {});
    return saved[st.id] || { sentence: 0, bookmarked: false };
  }
  // A reader owns its generation from open until leaving. A Private round
  // trip invalidates that owner even if the flag is off by the next tap.
  var builtinStoryOwner = null;
  function builtinStoryGeneration() {
    var safe = window.AnFSpanishSafe;
    try {
      if (safe && typeof safe.privateSessionGeneration === 'function' &&
          typeof safe.shouldPersist === 'function' && safe.shouldPersist()) {
        return safe.privateSessionGeneration();
      }
    } catch (e) {}
    return null;
  }
  function ownBuiltinStory(st, previous) {
    builtinStoryOwner = st;
    st.builtinGeneration = previous ? previous.builtinGeneration : builtinStoryGeneration();
  }
  function builtinStoryCurrent(st) {
    return !!st && st === builtinStoryOwner && st === currentStory &&
      !$('story-reader').hidden && $('view-stories').classList.contains('active');
  }
  function builtinStoryCanSave(st) {
    return builtinStoryCurrent(st) && typeof st.builtinGeneration === 'number' &&
      builtinStoryGeneration() === st.builtinGeneration;
  }
  var updatingBuiltinNotice = false;
  function updateBuiltinStoryNotice() {
    var notice = $('builtin-position-notice');
    if (!notice || updatingBuiltinNotice) return;
    updatingBuiltinNotice = true;
    try {
      notice.hidden = !builtinStoryCurrent(currentStory) || builtinStoryCanSave(currentStory);
      notice.textContent = notice.hidden ? '' :
        'Reading progress and bookmarks are not saved in this reader session. Reopen from Stories outside Private session to resume saving.';
    } finally { updatingBuiltinNotice = false; }
  }
  window.addEventListener('anf-private-session-change', updateBuiltinStoryNotice);
  function saveStoryProgress(st, patch) {
    if (st.imported && !importedReaderCanSave(st)) return storyProgress(st);
    if (!triageReadingAllowed(st)) return storyProgress(st);
    if (!st.imported && !builtinStoryCanSave(st)) return storyProgress(st);
    var saved = storeGet('anf-spanish-story-progress', {});
    saved[st.id] = Object.assign({}, saved[st.id] || { sentence: 0, bookmarked: false }, patch);
    storeSet('anf-spanish-story-progress', saved);
    return saved[st.id];
  }
  function applyReaderSettings() {
    var size = parseInt(storeGet('anf-spanish-reader-size', 20), 10); if (!(size >= 16 && size <= 30)) size = 20;
    document.documentElement.style.setProperty('--reader-size', size + 'px');
    var theme = storeGet('anf-spanish-theme', ''); if (theme !== 'dark' && theme !== 'light') theme = '';
    if (theme) document.documentElement.setAttribute('data-theme', theme);
    var tb = $('reader-theme');
    if (tb) { var dark = theme === 'dark' || (!theme && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
      tb.textContent = dark ? 'Light' : 'Dark'; tb.setAttribute('aria-pressed', dark ? 'true' : 'false'); }
  }
  function wireReaderTools(st) {
    applyReaderSettings();
    var privacyNotice = $('builtin-position-notice');
    if (!privacyNotice) {
      privacyNotice = el('p', 'muted small');
      privacyNotice.id = 'builtin-position-notice';
      privacyNotice.setAttribute('role', 'status');
      $('story-title').after(privacyNotice);
    }
    updateBuiltinStoryNotice();
    var down = $('reader-font-down'), up = $('reader-font-up'), themeBtn = $('reader-theme'), bm = $('story-bookmark');
    if (down) down.onclick = function () { storeSet('anf-spanish-reader-size', Math.max(16, storeGet('anf-spanish-reader-size', 20) - 2)); applyReaderSettings(); };
    if (up) up.onclick = function () { storeSet('anf-spanish-reader-size', Math.min(30, storeGet('anf-spanish-reader-size', 20) + 2)); applyReaderSettings(); };
    if (themeBtn) themeBtn.onclick = function () {
      var cur = document.documentElement.getAttribute('data-theme');
      var dark = cur === 'dark' || (!cur && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
      storeSet('anf-spanish-theme', dark ? 'light' : 'dark'); applyReaderSettings();
    };
    var prog = storyProgress(st);
    if (bm) { bm.textContent = prog.bookmarked ? 'Bookmarked ✓' : 'Bookmark'; bm.setAttribute('aria-pressed', prog.bookmarked ? 'true' : 'false');
      bm.onclick = function () { if (st.imported && !importedReaderCanSave(st)) { importedPrivacyNotice(); return; } if (!st.imported && !builtinStoryCanSave(st)) { updateBuiltinStoryNotice(); return; } var p = saveStoryProgress(st, { bookmarked: !storyProgress(st).bookmarked }); bm.textContent = p.bookmarked ? 'Bookmarked ✓' : 'Bookmark'; bm.setAttribute('aria-pressed', p.bookmarked ? 'true' : 'false'); }; }
    updateStoryProgress(st, prog.sentence || 0);
  }
  function updateStoryProgress(st, sentenceIdx) {
    var total = Math.max(1, st.sentences.length);
    var pct = Math.round(Math.min(sentenceIdx, total) / total * 100);
    var fill = $('story-progress-fill'), label = $('story-progress-label');
    if (fill) fill.style.width = pct + '%';
    if (label) label.textContent = sentenceIdx ? ('Sentence ' + Math.min(sentenceIdx, total) + ' of ' + total + ' · ' + pct + '%') : (total + ' key sentences · tap Listen on any sentence');
  }
  function storyKnownPct(story) {
    var learned = learnedSet();
    var fsrs = fsrsGet();
    var toks = {};
    norm(story.es).replace(/[^a-záéíóúüñ ]/g, ' ').split(/\s+/).forEach(function (t) {
      if (t.length > 2) toks[t] = true;
    });
    var keys = Object.keys(toks), known = 0;
    keys.forEach(function (k) { if (learned[k] || fsrs[k]) known++; });
    return keys.length ? Math.round(known / keys.length * 100) : 0;
  }
  /* Sentence grammar breakdown — the data behind the "Break down" button
     on a story sentence. Pure data: no DOM. For each word it reports the
     dictionary gloss and part of speech, and for verbs the infinitive,
     tense and person — from the story's own verb notes when they exist
     (authoritative), otherwise from the dictionary + detectTense. Words
     the dictionary does not know are reported with an empty gloss, never
     guessed. Returns { words: [...], mainVerb: wordInfo|null }. */
  function sentenceWordInfo(w, story, midSentence) {
    var info = { w: w, en: '', pos: '', verb: null };
    var ann = (story && story.verbs) ? story.verbs[norm(w)] : null;
    if (ann) {
      info.verb = { inf: ann.inf, tense: ann.tense, person: ann.person || null, note: ann.note || '' };
      info.annotated = true;
      var ae = lookupSpanish(ann.inf);
      if (ae) { info.en = ae.en; info.pos = 'verb'; }
      return info;
    }
    /* A capitalized mid-sentence word with no headword entry is a name
       (Lucía, Tomás), not a verb form — do not lemmatize it (Lucía is not
       lucir, Tomás is not tomar). Sentence-initial capitals still resolve,
       since a verb can start a sentence. */
    if (midSentence && /^[A-ZÁÉÍÓÚÜÑ]/.test(w) && !lookupSpanish(w)) return info;
    var r = lookupWithForm(w);
    if (!r) return info;
    info.en = r.entry.en || '';
    info.pos = r.entry.pos || '';
    if (r.entry.pos && r.entry.pos.split(', ').indexOf('verb') !== -1) {
      var t = detectTense(w, r.entry.es);
      info.verb = { inf: r.entry.es, tense: t ? t.tense : null, person: t ? t.person : null, note: '' };
    }
    return info;
  }
  function sentenceBreakdown(s, story) {
    /* The main verb is the first verb from a story verb note when the
       sentence has one, otherwise the first verb found — a name that only
       looks like a verb (Lucía → lucir) must not beat the story's own
       verb (fueron, annotated). */
    var words = [], mainVerb = null, noteVerb = null, idx = 0;
    (s.es || '').split(/\s+/).forEach(function (tok) {
      var m = tok.match(/^([^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]*)([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)([^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]*)$/);
      if (!m) return;
      var info = sentenceWordInfo(m[2], story, idx > 0);
      idx++;
      words.push(info);
      if (info.verb) {
        if (!mainVerb) mainVerb = info;
        if (info.annotated && !noteVerb) noteVerb = info;
      }
    });
    return { words: words, mainVerb: noteVerb || mainVerb };
  }
  /* Toggle the breakdown panel under one key sentence in the story reader.
     The panel shows the main verb first (infinitive, tense, person, note),
     then every word with its gloss and part of speech. */
  function toggleSentenceBreakdown(wrap, s, story, btn) {
    var open = wrap.querySelector('.breakdown');
    if (open) { open.remove(); btn.textContent = 'Break down'; return; }
    var bd = sentenceBreakdown(s, story);
    var panel = el('div', 'breakdown');
    if (bd.mainVerb && bd.mainVerb.verb) {
      var mv = bd.mainVerb.verb;
      var line = 'Main verb: ' + bd.mainVerb.w + ' — ' + mv.inf + (mv.tense ? ', ' + mv.tense + ' tense' : '') + (mv.person ? ' (' + mv.person + ')' : '') + '.';
      panel.appendChild(el('p', 'gloss', line));
      if (mv.note) panel.appendChild(el('p', 'muted small', mv.note));
    }
    bd.words.forEach(function (info) {
      var text = info.w + ' — ' + (info.en || 'not in the dictionary yet');
      if (info.pos) text += ' (' + info.pos + ')';
      if (info.verb && info !== bd.mainVerb) text += ' · verb: ' + info.verb.inf + (info.verb.tense ? ', ' + info.verb.tense : '');
      panel.appendChild(el('p', 'muted small', text));
    });
    if (story && story.imported) {
      /* Imported books never leave the device: no cloud explain, no
         online translation — local dictionary only, stated plainly. */
      var localOnly = el('div', 'explain-box');
      localOnly.appendChild(el('p', 'gloss', 'Explain — local, offline, free'));
      localExplainSentence(s, story).forEach(function (line) {
        localOnly.appendChild(el('p', 'muted small', line));
      });
      localOnly.appendChild(el('p', 'muted small',
        'Your imported book stays on this device, so cloud explain is off for it.'));
      panel.appendChild(localOnly);
    } else {
      panel.appendChild(explainSection(s, story));
    }
    wrap.appendChild(panel);
    btn.textContent = 'Hide breakdown';
  }

  /* Explain this sentence — three tiers, local first.
     Tier 1 (default, offline): deterministic glossary + grammar from the
     breakdown above; unknown words are named, never guessed.
     Tier 2 (optional cloud): the user's own provider key, entered here,
     kept on this device only, never bundled or sent anywhere except the
     chosen provider. Tier A providers (no training / training opt-out)
     may receive private text; Tier B providers (free tiers that may
     train on or review prompts) are public text only. Failover never
     crosses A to B — there is no automatic failover at all: one provider,
     chosen by the user, or the local explanation stays.
     Tier 3 (real Claude) lives outside the app and is untouched. */
  var EXPLAIN_PROVIDERS = [
    { id: 'groq', name: 'Groq', tier: 'A', privacy: 'no training on prompts', url: 'https://api.groq.com/openai/v1/chat/completions', model: 'llama-3.3-70b-versatile' },
    { id: 'cerebras', name: 'Cerebras', tier: 'A', privacy: 'no training on prompts', url: 'https://api.cerebras.ai/v1/chat/completions', model: 'llama-3.3-70b' },
    { id: 'openrouter', name: 'OpenRouter', tier: 'A', privacy: 'only with training opt-out ON in your account', url: 'https://openrouter.ai/api/v1/chat/completions', model: 'openrouter/free' },
    { id: 'gemini', name: 'Gemini (free)', tier: 'B', privacy: 'free tier may train on / review prompts — public text only', url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', model: 'gemini-2.5-flash' },
    { id: 'mistral', name: 'Mistral (free)', tier: 'B', privacy: 'free tier trains unless opt-out toggled — public text only', url: 'https://api.mistral.ai/v1/chat/completions', model: 'mistral-small-latest' },
    { id: 'nvidia', name: 'NVIDIA (trial)', tier: 'B', privacy: 'trial terms, may train — public text only', url: 'https://integrate.api.nvidia.com/v1/chat/completions', model: 'meta/llama-3.3-70b-instruct' }
  ];
  function explainProvider(id) {
    for (var i = 0; i < EXPLAIN_PROVIDERS.length; i++) if (EXPLAIN_PROVIDERS[i].id === id) return EXPLAIN_PROVIDERS[i];
    return null;
  }
  function explainCloudAllowed(provider, isPrivate, optOutConfirmed) {
    if (!provider) return false;
    if (!isPrivate) return true;
    if (provider.tier !== 'A') return false;
    /* OpenRouter is Tier A only with training opt-out ON — private text
       needs the user's attestation, not just the label. */
    if (provider.id === 'openrouter' && !optOutConfirmed) return false;
    return true;
  }
  function localExplainSentence(s, story) {
    var bd = sentenceBreakdown(s, story);
    var lines = [];
    if (s.en) lines.push('Meaning: ' + s.en);
    if (bd.mainVerb && bd.mainVerb.verb) {
      var mv = bd.mainVerb.verb;
      lines.push('Main verb: ' + bd.mainVerb.w + ' (from ' + mv.inf + (mv.tense ? ', ' + mv.tense : '') + (mv.person ? ', ' + mv.person : '') + ').');
      if (mv.note) lines.push(mv.note);
    }
    var gloss = bd.words.map(function (w) { return w.w + ' = ' + (w.en || '?'); }).join(' · ');
    if (gloss) lines.push('Word by word: ' + gloss);
    var unknown = bd.words.filter(function (w) { return !w.en; }).map(function (w) { return w.w; });
    if (unknown.length) lines.push('Not in the dictionary yet: ' + unknown.join(', ') + ' — left unguessed.');
    return lines;
  }
  function buildExplainRequest(provider, key, sentenceEs) {
    return {
      url: provider.url,
      options: {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
        body: JSON.stringify({
          model: provider.model,
          messages: [
            { role: 'system', content: 'Explain this Spanish sentence to a learner in plain English: meaning, main verb and tense, word order, and any idiom. Be brief. Do not invent grammar you are unsure of.' },
            { role: 'user', content: sentenceEs }
          ]
        })
      }
    };
  }
  function fetchExplainCloud(provider, key, sentenceEs, isPrivate, fetchFn, optOutConfirmed) {
    if (window.ANF_AI_CONTROL && !window.ANF_AI_CONTROL.isAllowed('cloudExplain')) {
      return Promise.reject(new Error('AI is switched off in More → AI — your switch. No request was sent; the local explanation above still stands.'));
    }
    if (!explainCloudAllowed(provider, isPrivate, optOutConfirmed)) {
      return Promise.reject(new Error('Private text goes to Tier A providers only. Pick Groq or Cerebras, confirm OpenRouter training opt-out is ON, or untick private for public text.'));
    }
    if (!key) return Promise.reject(new Error('Add your own provider key first — none is bundled with the app.'));
    var req = buildExplainRequest(provider, key, sentenceEs);
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    if (ctrl) {
      req.options.signal = ctrl.signal;
      var timer = setTimeout(function () { ctrl.abort(); }, 30000);
      if (timer && timer.unref) timer.unref();
    }
    return (fetchFn || fetch)(req.url, req.options).then(function (r) {
      if (!r.ok) throw new Error(provider.name + ' answered ' + r.status + ' — local explanation above still stands.');
      return r.json();
    }).catch(function (e) {
      if (e && /local explanation/.test(e.message)) throw e;
      throw new Error(provider.name + ' could not be reached (network, CORS or timeout) — local explanation above still stands.');
    }).then(function (d) {
      var text = d && d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content;
      if (!text) throw new Error(provider.name + ' sent no explanation — local explanation above still stands.');
      return text;
    });
  }
  function explainSection(s, story) {
    var box = el('div', 'explain-box');
    box.appendChild(el('p', 'gloss', 'Explain — local, offline, free'));
    localExplainSentence(s, story).forEach(function (line) { box.appendChild(el('p', 'muted small', line)); });
    var details = el('details', 'explain-cloud');
    details.appendChild(el('summary', 'muted small', 'Optional cloud explain — your own key, labelled by privacy tier'));
    var saved = storeGet('anf-spanish-explain', {});
    if (!saved.keys) saved = { provider: saved.provider || '', keys: {} };
    var select = el('select', 'explain-provider');
    EXPLAIN_PROVIDERS.forEach(function (pr) {
      var o = el('option', null, 'Tier ' + pr.tier + ' · ' + pr.name + ' — ' + pr.privacy);
      o.value = pr.id;
      select.appendChild(o);
    });
    select.setAttribute('aria-label', 'Cloud provider, labelled by privacy tier');
    if (saved.provider && explainProvider(saved.provider)) select.value = saved.provider;
    var keyInput = el('input', 'explain-key');
    keyInput.type = 'password';
    keyInput.placeholder = 'Your provider key (stays on this device)';
    keyInput.autocomplete = 'off';
    keyInput.setAttribute('aria-label', 'Your provider key, stays on this device');
    /* Keys are stored per provider: switching provider must never send
       one provider's key to another. */
    function loadKey() {
      keyInput.value = saved.keys[select.value] || '';
      remember.checked = !!saved.keys[select.value];
    }
    var remember = el('input'); remember.type = 'checkbox';
    var rememberLabel = el('label', 'muted small'); rememberLabel.appendChild(remember);
    rememberLabel.appendChild(document.createTextNode(' Remember key on this device only'));
    var priv = el('input'); priv.type = 'checkbox'; priv.checked = true;
    var privLabel = el('label', 'muted small'); privLabel.appendChild(priv);
    privLabel.appendChild(document.createTextNode(' Treat as private (Tier A only)'));
    var optOut = el('input'); optOut.type = 'checkbox';
    var optOutLabel = el('label', 'muted small'); optOutLabel.appendChild(optOut);
    optOutLabel.appendChild(document.createTextNode(' OpenRouter: training opt-out is ON in my account'));
    var ask = el('button', 'btn small', 'Ask cloud');
    ask.type = 'button';
    var out = el('p', 'muted small explain-out');
    out.setAttribute('aria-live', 'polite');
    select.addEventListener('change', loadKey);
    loadKey();
    ask.addEventListener('click', function () {
      var provider = explainProvider(select.value);
      var key = keyInput.value.trim();
      out.textContent = 'Asking ' + provider.name + ' (Tier ' + provider.tier + ')…';
      ask.disabled = true;
      fetchExplainCloud(provider, key, s.es, priv.checked, null, optOut.checked).then(function (text) {
        if (remember.checked) saved.keys[provider.id] = key; else delete saved.keys[provider.id];
        saved.provider = provider.id;
        storeSet('anf-spanish-explain', saved);
        out.textContent = provider.name + ' (Tier ' + provider.tier + '): ' + text;
      }).catch(function (e) {
        out.textContent = e.message;
      }).then(function () { ask.disabled = false; });
    });
    details.appendChild(select);
    details.appendChild(keyInput);
    details.appendChild(rememberLabel);
    details.appendChild(privLabel);
    details.appendChild(optOutLabel);
    details.appendChild(ask);
    details.appendChild(out);
    box.appendChild(details);
    return box;
  }
  function renderStories() {
    importedOpenToken++;
    builtinStoryOwner = null;
    stopListenAll(); /* leaving the reader for the list ends listen-all */
    var wrap = $('story-list');
    wrap.hidden = false;
    $('story-reader').hidden = true;
    wrap.innerHTML = '';
    /* Reading front door, in the order a reader needs it: continue,
       the measured book, graded stories, then suggestions and shelves.
       The measured series used to sit below Next to Read, Free Reading
       and imports — in real use it was simply not found. */
    renderContinueReading(wrap);
    renderSeries(wrap);
    renderGraded(wrap);
    renderNextToRead(wrap);
    renderImportedBooks(wrap);
    renderFreeReading(wrap);
    wrap.appendChild(el('h3', 'graded-head', 'More stories'));
    V3.STORIES.forEach(function (st) {
      var card = el('div', 'card story-card');
      card.appendChild(el('p', 'kicker', st.level + ' · ' + st.place));
      card.appendChild(el('h3', null, st.title));
      card.appendChild(el('p', 'muted small', st.sentences.length + ' key sentences · tap words to take them apart · break down any sentence · ' + storyKnownPct(st) + '% of its words you already know'));
      onActivate(card, function () { openStory(st.id); });
      wrap.appendChild(card);
    });
  }
  function tokenizeStory(text, story) {
    wordStateCache = null;
    var frag = document.createDocumentFragment();
    text.split(/(\s+)/).forEach(function (tok) {
      if (/^\s+$/.test(tok) || !tok) { frag.appendChild(document.createTextNode(tok)); return; }
      var m = tok.match(/^([^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]*)([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)([^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]*)$/);
      if (!m) { frag.appendChild(document.createTextNode(tok)); return; }
      if (m[1]) frag.appendChild(document.createTextNode(m[1]));
      var b = el('button', 'story-word ' + wordState(m[2]), m[2]);
      b.type = 'button';
      b.title = 'Tap for meaning';
      b.addEventListener('click', function () { openSheet(m[2], story, b); });
      frag.appendChild(b);
      if (m[3]) frag.appendChild(document.createTextNode(m[3]));
    });
    return frag;
  }
  function openStory(id) {
    importedOpenToken++;
    var st = null;
    V3.STORIES.forEach(function (s) { if (s.id === id) st = s; });
    if (!st) return;
    st = Object.assign({}, st); // a fresh owner, never the shared V3 data object
    ownBuiltinStory(st);
    currentStory = st;
    $('story-list').hidden = true;
    var reader = $('story-reader');
    reader.hidden = false;
    if (builtinStoryCanSave(st)) { recordStoryOpen(id); recordActivity('reading', 1); }
    $('graded-levels').hidden = true;
    if ($('graded-vocab')) $('graded-vocab').hidden = true;
    $('graded-extra').hidden = true;
    $('graded-offline').hidden = true;
    $('story-level').textContent = st.level + ' · ' + st.place;
    $('story-title').textContent = st.title;
    var enP = $('story-en');
    enP.textContent = st.en;
    enP.hidden = true;
    $('story-translate').textContent = 'Show English';
    var textP = $('story-text');
    textP.innerHTML = '';
    textP.appendChild(tokenizeStory(st.es, st));
    resetStoryListenLabel();
    $('story-listen').onclick = function () {
      var blocks = document.querySelectorAll('#story-sentences .sentence-block');
      var storyBtn = $('story-listen'); setPlaying(storyBtn, true);
      speakSeq(st.sentences.map(function (s) { return s.es; }), 'es-ES', null, function (i) {
        if (!builtinStoryCurrent(st)) return;
        setPlaying(storyBtn, true);
        blocks.forEach(function (x) { x.classList.remove('playing'); });
        if (blocks[i]) { blocks[i].classList.add('playing'); preserveHighlight = blocks[i]; scrollToEl(blocks[i], 'nearest'); }
        saveStoryProgress(st, { sentence: i + 1 }); updateStoryProgress(st, storyProgress(st).sentence || 0);
      }, function () { blocks.forEach(function (x) { x.classList.remove('playing'); }); if (playingBtn) setPlaying(playingBtn, false); });
    };
    var sents = $('story-sentences');
    sents.innerHTML = '';
    st.sentences.forEach(function (s, sIdx) {
      var wrap = el('div', 'sentence-block');
      var row = el('div', 'listen-row');
      row.appendChild(el('span', 'w', s.es));
      var enSpan = el('span', 't', '— ' + s.en);
      enSpan.hidden = true; /* Spanish first; English is a check */
      row.appendChild(enSpan);
      var eb = el('button', 'btn small', 'EN');
      eb.type = 'button';
      eb.addEventListener('click', function () { enSpan.hidden = !enSpan.hidden; eb.textContent = enSpan.hidden ? 'EN' : 'Hide'; });
      row.appendChild(eb);
      var lb = el('button', 'btn small', 'Listen');
      lb.type = 'button';
      lb.addEventListener('click', function () {
        if (!builtinStoryCurrent(st)) return;
        document.querySelectorAll('.sentence-block.playing').forEach(function (x) { x.classList.remove('playing'); });
        wrap.classList.add('playing'); preserveHighlight = wrap;
        saveStoryProgress(st, { sentence: sIdx + 1 }); updateStoryProgress(st, storyProgress(st).sentence || 0);
        speak(s.es, 'es-ES', null, function () { wrap.classList.remove('playing'); });
      });
      row.appendChild(lb);
      var bb = el('button', 'btn small', 'Break down');
      bb.type = 'button';
      bb.addEventListener('click', function () { toggleSentenceBreakdown(wrap, s, st, bb); });
      row.appendChild(bb);
      wrap.appendChild(row);
      sents.appendChild(wrap);
    });
    wireReaderTools(st);
    scrollToEl(reader, 'start');
  }


  /* ----- graded stories (A1/A2/B1, same plot) -----
     Original stories in data/graded-stories.js. Reuses this reader:
     tokenizeStory word tap -> openSheet (deconstruction + Save to
     Review), speakSeq listen route, story progress store. English is a
     check, not a crutch: per-line reveal + comprehension questions and
     a glossary come before the full translation. */
  var GRADED = (typeof ANF_GRADED !== 'undefined' && Array.isArray(ANF_GRADED)) ? ANF_GRADED : [];
  var GRADED_LEVELS = ['A1', 'A2', 'B1'];
  /* Ten-chapter short story (measured, see VOCAB): data + chapter grouping over the same
     reader, not a second reader. Chapters travel in the same
     data/graded-stories.js file, so the offline check stays truthful. */
  var NOVEL = (typeof ANF_NOVEL !== 'undefined' && ANF_NOVEL && Array.isArray(ANF_NOVEL.chapters)) ? ANF_NOVEL : null;
  var NOVEL_CHAPTERS = NOVEL ? NOVEL.chapters.filter(function (ch) {
    return ch && ch.id && ch.title && ch.levels && GRADED_LEVELS.every(function (lv) {
      return Array.isArray(ch.levels[lv]) && ch.levels[lv].length &&
        ch.levels[lv].every(function (s) { return s && s.es && s.en; });
    });
  }).map(function (ch, i) {
    return { id: 'novel-' + ch.id, title: ch.title, place: NOVEL.place || '',
      hue: (typeof NOVEL.hue === 'number' ? NOVEL.hue : 205), about: ch.about || '',
      questions: ch.questions, glossary: ch.glossary, levels: ch.levels, novelIndex: i };
  }) : [];

  /* ----- graded stories: honest offline state -----
     All graded stories (every level, questions, glossary) travel in one
     small on-device file, data/graded-stories.js, which the service
     worker precaches with the reader shell. So "offline ready" is never
     a stored flag: it is checked live against Cache Storage — every
     file the reader needs to boot must actually be stored on this
     device. "Make available offline" downloads exactly those files
     into a dedicated cache the service worker preserves across shell
     updates, then re-checks before claiming ready. Native shell and
     single-file builds carry the stories inside the app/file itself. */
  var GRADED_OFFLINE_CACHE = 'anf-spanish-offline';
  var GRADED_OFFLINE_CORE = [
    './', 'index.html', 'style.css', 'app.js', 'exposure.js', 'companion.js', 'progress-backup.js', 'free-reading.js', 'free-shelf.js', 'free-shelf-data.js', 'story-circles.js', 'retell.js', 'reading-path.js', 'safe-links.js', 'book-import.js',
    'manifest.webmanifest',
    'data/v3-content.js', 'data/irregular-tenses.js',
    'data/grammar-lessons-1.js', 'data/grammar-lessons-2.js',
    'data/grammar-lessons-3.js', 'data/conjugation-steps.js',
    'data/filler-cloze.js', 'data/audio-manifest.js',
    'data/audio-manifest-mx.js', 'data/audio-manifest-mx-ext.js',
    'data/v6-content.js', 'data/dictation-sets.js', 'data/usage-doubts.js',
    'data/street-fillers.js', 'data/daily-words.js', 'data/learn-levels.js',
    'data/graded-stories.js', 'data/series-valdeluz.js', 'data/vocab-report.js',
    'data/reading-practice.js', 'phrase-frames.js', 'cognate-frames.js', 'keep-talking.js', 'micro-lessons.js', 'realuse-core.js',
    'widget-snapshot.js', 'pattern-drills.js', 'cloze-srs.js', 'voice-pack-core.js', 'graded-library.js'
  ];
  function gradedOfflineKind() {
    if (window.__TAURI__) return 'native';
    if (!document.querySelector('script[src="app.js"]')) return 'single-file';
    /* Cache Storage alone proves nothing: without an active service
       worker nothing intercepts an offline reload, so a cached shell
       would still not open. No worker, no claim. */
    if (!('caches' in window) || !('serviceWorker' in navigator)) return 'uncheckable';
    return 'cache';
  }
  function gradedSwActive() {
    return navigator.serviceWorker.getRegistration().then(function (reg) {
      return !!(reg && reg.active);
    }).catch(function () { return false; });
  }
  var gradedReadyInFlight = null;
  var gradedDownloadInFlight = null;
  function gradedOfflineReady() {
    var kind = gradedOfflineKind();
    if (kind === 'native' || kind === 'single-file') return Promise.resolve(true);
    if (kind !== 'cache') return Promise.resolve(false);
    if (gradedReadyInFlight) return gradedReadyInFlight;
    gradedReadyInFlight = gradedSwActive().then(function (active) {
      if (!active) return false;
      return Promise.all(GRADED_OFFLINE_CORE.map(function (u) {
        return caches.match(u, { ignoreSearch: true });
      })).then(function (hits) {
        if (!hits.every(function (h) { return !!h && h.ok; })) return false;
        /* Existence is not content: a captive portal can store its own
           page under every URL. The stories file must really be it. */
        var stories = hits[GRADED_OFFLINE_CORE.indexOf('data/graded-stories.js')];
        return stories.clone().text().then(function (t) {
          return t.indexOf('ANF_GRADED') !== -1 && t.indexOf('ANF_NOVEL') !== -1;
        });
      });
    }).catch(function () { return false; }).then(function (ready) {
      gradedReadyInFlight = null;
      return ready;
    });
    return gradedReadyInFlight;
  }
  /* Per-file download into the offline cache (Dec 28, 2026 rule:
     one tap starts it in-app; progress, pause, cancel, and resume
     that skips files already stored — the old cache.addAll was
     all-or-nothing, so one failure re-downloaded the whole core).
     control = {paused, cancelled, controller} shared with the UI. */
  function gradedMakeOffline(onProgress, control) {
    if (gradedDownloadInFlight) return gradedDownloadInFlight;
    control = control || {};
    gradedDownloadInFlight = gradedMakeOfflineInner(onProgress, control)
      .then(function (r) { gradedDownloadInFlight = null; return r; },
            function (e) { gradedDownloadInFlight = null; throw e; });
    return gradedDownloadInFlight;
  }
  function gradedMakeOfflineInner(onProgress, control) {
    return caches.open(GRADED_OFFLINE_CACHE).then(function (cache) {
      var doneFiles = 0, doneBytes = 0, total = GRADED_OFFLINE_CORE.length;
      function report(label) {
        if (onProgress) onProgress({ doneFiles: doneFiles, totalFiles: total,
          doneBytes: doneBytes, label: label });
      }
      function next(i) {
        if (control.cancelled) {
          var err = new Error('cancelled'); err.code = 'cancelled'; throw err;
        }
        if (control.paused) {
          var perr = new Error('paused'); perr.code = 'paused'; throw perr;
        }
        if (i >= total) { report('done'); return gradedOfflineReady(); }
        var url = GRADED_OFFLINE_CORE[i];
        return cache.match(url, { ignoreSearch: true }).then(function (hit) {
          if (hit && hit.ok) {
            doneFiles++;
            return hit.clone().blob().then(function (b) {
              doneBytes += b.size; report('already stored');
              return next(i + 1);
            });
          }
          control.controller = typeof AbortController !== 'undefined'
            ? new AbortController() : null;
          return fetch(url, { signal: control.controller
            ? control.controller.signal : undefined }).then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status + ' for ' + url);
            var len = Number(res.headers.get('content-length')) || 0;
            return cache.put(url, res.clone()).then(function () {
              doneFiles++; doneBytes += len; report(url);
              return next(i + 1);
            });
          });
        });
      }
      report('starting');
      return next(0).catch(function (err) {
        if (control.cancelled) { err.code = 'cancelled'; }
        else if (control.paused) { err.code = 'paused'; }
        throw err;
      });
    });
  }
  /* Fill one indicator slot with the checked state. onChange re-renders
     the surrounding surface after a successful download so every story
     flips together — they share the one on-device file. */
  function fillGradedOffline(slot, storyTitle, onChange) {
    var kind = gradedOfflineKind();
    slot.innerHTML = '';
    if (kind === 'native') {
      slot.appendChild(el('span', 'graded-offline-ok', 'On this device ✓ · reads offline'));
      return;
    }
    if (kind === 'single-file') {
      slot.appendChild(el('span', 'graded-offline-ok', 'In this file ✓ · reads offline'));
      return;
    }
    if (kind === 'uncheckable') {
      slot.appendChild(el('span', 'muted small', 'Offline state can’t be checked in this browser'));
      return;
    }
    slot.appendChild(el('span', 'muted small', 'Checking offline state…'));
    navigator.serviceWorker.getRegistration().then(function (reg) {
      if (!reg) {
        /* Registration failed or never ran: offering a download here
           would flip to a ready badge that an offline reload breaks. */
        slot.innerHTML = '';
        slot.appendChild(el('span', 'muted small', 'Offline state can’t be checked in this browser'));
        return;
      }
      if (!reg.active) {
        /* Worker still installing: wait for it (bounded), then check. */
        return Promise.race([
          navigator.serviceWorker.ready,
          new Promise(function (r) { setTimeout(r, 5000); })
        ]).then(function () { fillGradedOffline(slot, storyTitle, onChange); });
      }
      return gradedOfflineReady().then(function (ready) {
      slot.innerHTML = '';
      if (ready) {
        slot.appendChild(el('span', 'graded-offline-ok', 'Offline ready ✓'));
        return;
      }
      var btn = el('button', 'btn small graded-offline-btn',
        'Make available offline (' + GRADED_OFFLINE_CORE.length + ' files, in-app)');
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Make ' + storyTitle + ' available offline');
      var pauseBtn = el('button', 'btn small', 'Pause');
      pauseBtn.type = 'button'; pauseBtn.hidden = true;
      var cancelBtn = el('button', 'btn small', 'Cancel');
      cancelBtn.type = 'button'; cancelBtn.hidden = true;
      var note = el('span', 'muted small', '');
      var control = { paused: false, cancelled: false, controller: null };
      function setRunning(on) {
        btn.disabled = on; pauseBtn.hidden = !on; cancelBtn.hidden = !on;
      }
      pauseBtn.addEventListener('click', function () {
        control.paused = true;
        if (control.controller) control.controller.abort();
      });
      cancelBtn.addEventListener('click', function () {
        control.cancelled = true;
        if (control.controller) control.controller.abort();
      });
      btn.addEventListener('click', function () {
        control.paused = false; control.cancelled = false;
        setRunning(true);
        btn.textContent = 'Downloading in-app…';
        note.textContent = '';
        gradedMakeOffline(function (p) {
          note.textContent = ' ' + p.doneFiles + '/' + p.totalFiles +
            ' files' + (p.doneBytes
              ? ' · ' + (p.doneBytes / 1048576).toFixed(1) + ' MB' : '') + '…';
        }, control).then(function (ok) {
          setRunning(false);
          if (ok) { if (onChange) onChange(); else fillGradedOffline(slot, storyTitle, onChange); return; }
          btn.textContent = 'Retry offline download (resumes)';
          note.textContent = ' Download didn’t finish — retry resumes, ' +
            'files already stored are skipped.';
        }).catch(function (err) {
          setRunning(false);
          if (err && err.code === 'paused') {
            btn.textContent = 'Resume offline download';
            note.textContent = ' Paused — stored files are kept.';
          } else if (err && err.code === 'cancelled') {
            btn.textContent = 'Make available offline';
            note.textContent = ' Cancelled — files already stored are kept.';
          } else {
            btn.textContent = 'Retry offline download (resumes)';
            note.textContent = err && err.name === 'QuotaExceededError'
              ? ' Not enough storage on this device for the download.'
              : ' Download didn’t finish — check the connection and retry; ' +
                'stored files are skipped.';
          }
        });
      });
      slot.appendChild(btn);
      slot.appendChild(pauseBtn);
      slot.appendChild(cancelBtn);
      slot.appendChild(note);
      });
    }).catch(function () {
      slot.innerHTML = '';
      slot.appendChild(el('span', 'muted small', 'Offline state can’t be checked in this browser'));
    });
  }
  function gradedSaved() { var s = storeGet('anf-spanish-graded', {}); return (s && typeof s === 'object' && !Array.isArray(s)) ? s : {}; }
  function gradedPseudo(st, level) {
    var sentences = st.levels[level];
    return { id: 'graded-' + st.id + '-' + level, title: st.title,
      level: level, place: st.place, sentences: sentences,
      es: sentences.map(function (s) { return s.es; }).join(' '),
      en: sentences.map(function (s) { return s.en; }).join(' ') };
  }

  /* Story Circles + 5-second grammar (app/story-circles.js, authored
     metadata in data/reading-practice.js). Thin wiring only: the
     module sequences authored Spanish, it never forms a question
     from a raw sentence, and imported books never reach it. */
  function mountReadingPractice(extra, textP, pseudo) {
    var SC = (typeof ANF_STORY_CIRCLES !== 'undefined') ? ANF_STORY_CIRCLES : null;
    var all = (typeof ANF_READING_PRACTICE !== 'undefined' && ANF_READING_PRACTICE.units) || {};
    if (!SC || !extra || !pseudo) return;
    var practice = all[pseudo.id] || null;
    if (extra.triageGuard) extra.removeEventListener('click', extra.triageGuard, true);
    extra.triageGuard = function (event) {
      if (!triageReadingAllowed(pseudo)) { event.preventDefault(); event.stopImmediatePropagation(); }
    };
    if (pseudo.triageOwned) extra.addEventListener('click', extra.triageGuard, true);
    var deps = { el: el, storeGet: storeGet, storeSet: function (key, value) {
      if (triageReadingAllowed(pseudo)) storeSet(key, value);
    }, todayKey: todayKey,
      speak: function (text) { speak(text, 'es-ES'); },
      speakingCheck: function (onHeard) {
        /* Quiet transcript only: a free retell is never graded
           against an expected line. */
        return makeSpeakingCheck('', { quiet: true, label: 'Say it instead',
          onResult: function (heard) { onHeard(heard); } });
      },
      openFrames: function (frameId) {
        if (typeof framesState !== 'undefined' && framesState) {
          framesState.frame = frameId; framesState.level = 'all';
        }
        showView('frames');
      } };
    if (practice) SC.mountGrammar(textP, practice.grammarSpans || [], deps);
    SC.mountCircles(extra, pseudo.id, practice, deps);
    var RT = (typeof ANF_RETELL !== 'undefined') ? ANF_RETELL : null;
    var retellMeta = (typeof ANF_READING_PRACTICE !== 'undefined' &&
      ANF_READING_PRACTICE.retell || {})[pseudo.id];
    if (RT && retellMeta) RT.mountRetell(extra, pseudo.id, retellMeta, deps);
    var RP = (typeof ANF_READING_PATH !== 'undefined') ? ANF_READING_PATH : null;
    if (RP) RP.mountSignal(extra, pseudo.id, deps);
  }
  /* Next to Read (app/reading-path.js): an honest coverage estimate
     and same-cast ordering over the shelf that really exists, held
     back by the comprehension signal. Imported books are estimated
     on this device only on an explicit tap; their text is never
     uploaded or stored with a result. The older type-based
     storyKnownPct keeps its existing card callers for now — noted
     debt, not quietly redefined here. */
  function renderNextToRead(wrap) {
    var RP = (typeof ANF_READING_PATH !== 'undefined') ? ANF_READING_PATH : null;
    if (!RP) return;
    var sets = RP.knownSets(learnedSet(), fsrsGet());
    var saved = gradedSaved();
    var rankOf = { A1: 0, A2: 1, B1: 2 };
    var current = 0;
    Object.keys(saved).forEach(function (k) {
      var r = saved[k] && rankOf[saved[k].level];
      if (typeof r === 'number' && r > current) current = r;
    });
    /* Free Reading shelf, when present: finished/abandoned demote. */
    var freeShelf = (storeGet('anf-spanish-free-reading-v1', {}) || {}).shelf || {};
    var items = [], order = 0;
    function add(pseudo, title, levelRank, cast, note, open) {
      var total = pseudo.sentences.length;
      var prog = storyProgress(pseudo).sentence || 0;
      var shelf = freeShelf[pseudo.id] || {};
      items.push({ id: pseudo.id, title: title, levelRank: levelRank, cast: cast,
        unfinished: prog < total, finished: prog >= total || shelf.status === 'finished',
        abandoned: shelf.status === 'abandoned', order: order++, note: note, open: open,
        coverage: RP.coverage(pseudo.es, sets) });
    }
    if (SERIES) SERIES.books.forEach(function (book) {
      (book.chapters || []).forEach(function (ch) {
        add(seriesPseudo(book, ch), book.title + ' — ' + ch.title, 0, true,
          'same characters', function () { openSeriesChapter(book, ch); });
      });
    });
    var novelNext = null;
    NOVEL_CHAPTERS.forEach(function (ch) {
      if (novelNext) return;
      var lv = novelChapterLevel(ch, saved);
      if ((storyProgress(gradedPseudo(ch, lv)).sentence || 0) < ch.levels[lv].length) {
        novelNext = { ch: ch, lv: lv };
      }
    });
    if (novelNext) {
      add(gradedPseudo(novelNext.ch, novelNext.lv),
        novelNext.ch.title + ' · ' + novelNext.lv, rankOf[novelNext.lv], true,
        'same characters, next chapter',
        function () { openGraded(novelNext.ch, novelNext.lv); });
    }
    GRADED.forEach(function (st) {
      var lv = (saved[st.id] && GRADED_LEVELS.indexOf(saved[st.id].level) !== -1)
        ? saved[st.id].level : 'A1';
      var pseudo = gradedPseudo(st, lv);
      add(pseudo, st.title + ' · ' + lv, rankOf[lv], false, '',
        function () { openGraded(st, lv); });
      var up = GRADED_LEVELS[rankOf[lv] + 1];
      if (up && (storyProgress(pseudo).sentence || 0) >= pseudo.sentences.length) {
        add(gradedPseudo(st, up), st.title + ' · ' + up, rankOf[up], false,
          'one level up', function () { openGraded(st, up); });
      }
    });
    var signal = RP.latestSignal(storeGet(RP.SIGNAL_KEY, null));
    var picks = RP.nextToRead(items, { currentRank: current, signal: signal, limit: 4 });
    wrap.appendChild(el('h3', 'graded-head', 'Next to Read'));
    wrap.appendChild(el('p', 'muted small',
      'A short list, because the shelf is short: same characters first, ' +
      'then this level by how much of it you have met. Coverage is an ' +
      'estimate — accent-insensitive, surface forms not lemmas, names and ' +
      'numbers counted — and a harder level is suggested only after you ' +
      'say you understood most of a text.'));
    if (!picks.length) {
      wrap.appendChild(el('p', 'muted small',
        'Nothing honest to suggest right now — re-read something you liked, ' +
        'or import a book of your own below.'));
    }
    picks.forEach(function (it) {
      var card = el('div', 'card next-read-card');
      card.appendChild(el('h3', null, it.title));
      card.appendChild(el('p', 'muted small',
        RP.coverageLine(it.coverage) + (it.note ? ' ' + it.note + '.' : '')));
      var b = el('button', 'btn primary small', 'Read this');
      b.type = 'button';
      b.addEventListener('click', it.open);
      card.appendChild(b);
      wrap.appendChild(card);
    });
    var BI = bookImport();
    if (!BI) return;
    var importedHost = el('div', 'next-read-imported');
    var estimate = el('button', 'btn small', 'Estimate my imported books (on this device)');
    estimate.type = 'button';
    estimate.addEventListener('click', function () {
      estimate.disabled = true;
      importedHost.innerHTML = '';
      importedHost.appendChild(el('p', 'muted small', 'Reading your books on this device…'));
      BI.store().list().then(function (metas) {
        importedHost.innerHTML = '';
        if (!metas.length) {
          importedHost.appendChild(el('p', 'muted small', 'No imported books yet.'));
          return null;
        }
        /* Finished / set-aside books rest below the rest here too —
           demoted, never hidden: a re-read is always allowed. */
        if (fr()) metas = fr().sortByShelf(metas, freeShelf);
        /* One book at a time: a phone should not hold a shelf in memory. */
        return metas.reduce(function (chain, meta) {
          return chain.then(function () {
            return BI.store().get(meta.id).then(function (rec) {
              var text = (rec.chapters || []).map(function (ch) {
                return (ch.sentences || []).map(function (s) {
                  return typeof s === 'string' ? s
                    : (s.lang === 'en' || s.lang === 'mixed' ? '' : (s.es || ''));
                }).join(' ');
              }).join(' ');
              var card = el('div', 'card next-read-card');
              card.appendChild(el('h3', null, meta.title));
              var shelfSt = fr() ? fr().shelfStatus({ shelf: freeShelf }, meta.id) : null;
              card.appendChild(el('p', 'muted small',
                RP.coverageLine(RP.coverage(text, sets)) + ' Your book, on this device.' +
                (shelfSt ? ' Shelf: ' + fr().shelfLabel(shelfSt) +
                  (fr().shelfDemoted(shelfSt)
                    ? ' — below your Reading books here; re-read any time.' : '.')
                  : '')));
              var b = el('button', 'btn small', 'Read this');
              b.type = 'button';
              b.addEventListener('click', function () { openImportedBook(meta); });
              card.appendChild(b);
              importedHost.appendChild(card);
            }).catch(function () { /* one unreadable book never blocks the rest */ });
          });
        }, Promise.resolve());
      }).catch(function () {
        importedHost.innerHTML = '';
        importedHost.appendChild(el('p', 'muted small',
          'Imported books could not be read for an estimate here.'));
      }).then(function () { estimate.disabled = false; });
    });
    wrap.appendChild(estimate);
    wrap.appendChild(importedHost);
  }

  function novelChapterLevel(ch, saved) {
    var last = saved[ch.id];
    return (last && GRADED_LEVELS.indexOf(last.level) !== -1) ? last.level : 'A1';
  }
  function novelOverall(saved) {
    var done = 0, total = 0, next = null;
    NOVEL_CHAPTERS.forEach(function (ch) {
      var lv = novelChapterLevel(ch, saved);
      var t = ch.levels[lv].length;
      /* Best progress at any level: peeking at a harder level must
         never regress novel progress or move Continue backwards. */
      var d = 0;
      GRADED_LEVELS.forEach(function (l2) {
        d = Math.max(d, Math.min(Math.max(storyProgress(gradedPseudo(ch, l2)).sentence || 0, 0), t));
      });
      done += d; total += t;
      if (!next && d < t) next = { st: ch, level: lv, done: d, total: t };
    });
    return { done: done, total: total, next: next,
      pct: total ? Math.round(done / total * 100) : 0 };
  }

  /* Measured vocabulary labels. Every count comes from the generated
     app/data/vocab-report.js (tools/analyze-vocab.js) — never type a
     count here. Lemma numbers are labelled estimates; A1/A2/B1 are
     authored sentence-shape levels, not CEFR-checked claims; short
     texts are called short. If the report is missing, labels are
     simply absent rather than guessed. */
  var VOCAB = (typeof ANF_VOCAB_REPORT !== 'undefined' && ANF_VOCAB_REPORT) ? ANF_VOCAB_REPORT : null;
  function vocabNum(n) { return Number(n).toLocaleString('en-US'); }
  function vocabLevel(coll, lv) {
    return (VOCAB && VOCAB[coll] && VOCAB[coll].levels && VOCAB[coll].levels[lv]) || null;
  }
  function vocabLevelLine(coll, lv) {
    var v = vocabLevel(coll, lv);
    if (!v) return null;
    return lv + ' · ' + vocabNum(v.tokens) + ' words · ' + vocabNum(v.uniqueSurface) +
      ' different word forms' +
      (v.lemmaEstimate ? ' (≈' + vocabNum(v.lemmaEstimate) + ' lemmas, estimate)' : '') +
      ' · ' + v.tokensPerForm + ' words per form · ' + v.hapaxPct +
      '% of forms met once · sentences average ' + v.meanSentenceTokens + ' words';
  }
  function vocabMethod(extra) {
    if (!VOCAB) return null;
    var d = el('details', 'vocab-method');
    d.appendChild(el('summary', 'muted small', 'How this was counted — and what we do not know'));
    if (extra) d.appendChild(el('p', 'muted small', extra));
    d.appendChild(el('p', 'muted small', VOCAB.method));
    d.appendChild(el('p', 'muted small', VOCAB.evidence));
    var lib = VOCAB.libraryStories && VOCAB.libraryStories.total;
    if (lib) d.appendChild(el('p', 'muted small',
      'For scale, the ' + vocabNum(lib.stories) + ' library stories below hold ' +
      vocabNum(lib.tokens) + ' running words and ' + vocabNum(lib.uniqueSurface) +
      ' different word forms together — most of the reading in this app today, ' +
      'though not vocabulary-controlled either.'));
    return d;
  }
  function vocabLines(wrap, coll, extra) {
    var any = false;
    GRADED_LEVELS.forEach(function (lv) {
      var line = vocabLevelLine(coll, lv);
      if (line) { wrap.appendChild(el('p', 'muted small vocab-line', line)); any = true; }
    });
    if (any) { var m = vocabMethod(extra); if (m) wrap.appendChild(m); }
  }
  /* Measured series — La oficina de objetos perdidos (data in
     data/series-valdeluz.js, counts in the generated vocab report).
     Paragraphs, not ten sentences; English is one check per paragraph,
     never a translation of every sentence. Same reader, tap-a-word,
     listen route, progress store and offline check as graded stories.
     A pilot is called a pilot everywhere: the finished book's budget is
     stated as what it still owes, and whether this prose is enjoyable
     is the reader's verdict, stored on this device only. */
  var SERIES = (typeof ANF_SERIES !== 'undefined' && ANF_SERIES &&
    Array.isArray(ANF_SERIES.books)) ? ANF_SERIES : null;
  function seriesBookReport(book) {
    return (VOCAB && VOCAB.series && VOCAB.series.books &&
      VOCAB.series.books[book.id]) || null;
  }
  function seriesSentences(ch) {
    var out = [];
    (ch.paragraphs || []).forEach(function (p) {
      (p.es || []).forEach(function (es) { out.push({ es: es, en: '' }); });
    });
    return out;
  }
  function seriesPseudo(book, ch) {
    var sentences = seriesSentences(ch);
    return { id: 'graded-series-' + ch.id, title: ch.title,
      level: 'Level ' + book.level, place: book.place || '', sentences: sentences,
      es: sentences.map(function (s) { return s.es; }).join(' '),
      en: (ch.paragraphs || []).map(function (p) { return p.en; }).join('\n\n') };
  }
  function seriesMeasuredLine(book, ch) {
    var r = seriesBookReport(book);
    if (!r) return null;
    var u = ch && (r.units || []).filter(function (x) { return x.id === ch.id; })[0];
    var m = u || r;
    return (u ? 'This chapter: ' : 'Measured so far: ') + vocabNum(m.tokens) +
      ' words · ' + vocabNum(m.uniqueSurface) + ' different word forms · ' +
      (u ? '' : r.tokensPerForm + ' words per form · ') + m.hapaxPct +
      '% of forms met once · sentences average ' + m.meanSentenceTokens + ' words';
  }
  function seriesTargetsLine(book, ch) {
    var r = seriesBookReport(book);
    var u = r && (r.units || []).filter(function (x) { return x.id === ch.id; })[0];
    if (!u || !(ch.targets || []).length) return null;
    return 'Structures this chapter keeps meeting: ' + ch.targets.map(function (t) {
      return t.label + ' ×' + ((u.structures || {})[t.structure] || 0);
    }).join(' · ') + '.';
  }
  function renderSeries(wrap) {
    if (!SERIES) return;
    SERIES.books.forEach(function (book) {
      if (!book || !(book.chapters || []).length) return;
      var r = seriesBookReport(book);
      var pilot = book.status !== 'complete';
      wrap.appendChild(el('h3', 'graded-head',
        'Measured series · Level ' + book.level + (pilot ? ' · pilot' : '')));
      wrap.appendChild(el('p', 'muted small', SERIES.about));
      var card = el('div', 'novel-card series-card');
      var cover = el('button', 'graded-cover novel-cover', null);
      cover.type = 'button';
      var hue = (typeof book.hue === 'number' ? book.hue : 8);
      cover.style.background = 'linear-gradient(160deg, hsl(' + hue + ',55%,42%), hsl(' +
        ((hue + 40) % 360) + ',60%,26%))';
      cover.appendChild(el('span', 'graded-cover-place', SERIES.title));
      cover.appendChild(el('span', 'graded-cover-title', book.title));
      cover.appendChild(el('span', 'graded-cover-brand',
        'Always&Forever · Level ' + book.level + (pilot ? ' pilot' : '')));
      var next = null;
      book.chapters.forEach(function (ch) {
        var total = seriesSentences(ch).length;
        if (!next && (storyProgress(seriesPseudo(book, ch)).sentence || 0) < total) next = ch;
      });
      next = next || book.chapters[0];
      cover.setAttribute('aria-label', 'Read ' + book.title + ', ' + next.title);
      cover.addEventListener('click', function () { openSeriesChapter(book, next); });
      card.appendChild(cover);
      var body = el('div', 'novel-body');
      body.appendChild(el('p', 'muted small graded-about', book.about || ''));
      if (pilot) body.appendChild(el('p', 'muted small series-pilot',
        'Pilot chapter only — ' + book.chapters.length + ' of ' + book.chaptersPlanned +
        ' planned chapters exist. Read it and judge: the rest of the book is written ' +
        'only if this chapter is worth reading. Level ' + book.level + ' is a measured ' +
        'internal level, not a CEFR claim.'));
      var line = seriesMeasuredLine(book, null);
      if (line) body.appendChild(el('p', 'muted small vocab-line', line + '.'));
      if (r && r.bookBudget) body.appendChild(el('p', 'muted small vocab-line',
        pilot
          ? 'The finished book must land at ' + vocabNum(r.bookBudget.minTokens) + '–' +
            vocabNum(r.bookBudget.maxTokens) + ' words in at most ' +
            vocabNum(r.bookBudget.maxSurface) + ' word forms — it is not there yet, ' +
            'and this card will keep saying so until it is measured there.'
          : 'Complete book — all ' + book.chapters.length + ' chapters, measured ' +
            (r.tokens >= r.bookBudget.minTokens && r.tokens <= r.bookBudget.maxTokens &&
             r.uniqueSurface <= r.bookBudget.maxSurface
               ? 'inside' : 'outside') +
            ' its declared budget of ' + vocabNum(r.bookBudget.minTokens) + '–' +
            vocabNum(r.bookBudget.maxTokens) + ' words in at most ' +
            vocabNum(r.bookBudget.maxSurface) + ' word forms. Level ' + book.level +
            ' is a measured internal level, not a CEFR claim.'));
      var targets = seriesTargetsLine(book, next);
      if (targets) body.appendChild(el('p', 'muted small vocab-line', targets));
      var m = vocabMethod('Series text is counted the same way: Spanish chapter ' +
        'text only, with chapter titles, questions and glossary separate.');
      if (m) body.appendChild(m);
      var prog = storyProgress(seriesPseudo(book, next)).sentence || 0;
      var btn = el('button', 'btn primary novel-continue',
        (prog ? 'Continue — ' : (pilot ? 'Read the pilot — ' : 'Read — ')) + next.title);
      btn.type = 'button';
      btn.addEventListener('click', function () { openSeriesChapter(book, next); });
      body.appendChild(btn);
      var offSlot = el('div', 'graded-offline');
      body.appendChild(offSlot);
      fillGradedOffline(offSlot, book.title, function () { renderStories(); });
      card.appendChild(body);
      wrap.appendChild(card);
    });
  }
  function openSeriesChapter(book, ch) {
    importedOpenToken++;
  }
  function openSeriesChapter(book, ch, previous) {
    if (previous && !builtinStoryCurrent(previous)) return;
    stopListenAll();
    var pseudo = seriesPseudo(book, ch);
    if (!pseudo.sentences.length) return;
    gradedReadPlace = 0;
    ownBuiltinStory(pseudo, previous);
    currentStory = pseudo;
    $('story-list').hidden = true;
    var reader = $('story-reader');
    reader.hidden = false;
    if (builtinStoryCanSave(pseudo)) { recordStoryOpen(pseudo.id); recordActivity('reading', 1); }
    var idx = book.chapters.indexOf(ch);
    $('story-level').textContent = 'Level ' + book.level + ' · ' + SERIES.title +
      ' · chapter ' + (idx + 1) + ' of ' + book.chaptersPlanned +
      (book.status !== 'complete' ? ' planned' : '') +
      (book.status !== 'complete' ? ' · pilot' : '') + ' · Spanish first';
    var offReader = $('graded-offline');
    offReader.hidden = false;
    fillGradedOffline(offReader, book.title, null);
    $('story-title').textContent = book.title + ' — ' + ch.title;
    var enP = $('story-en');
    enP.textContent = pseudo.en;
    enP.hidden = true;
    $('story-translate').textContent = 'Check English translation';
    $('graded-levels').hidden = true;
    var vslot = $('graded-vocab');
    if (vslot) {
      vslot.innerHTML = '';
      var line = seriesMeasuredLine(book, ch);
      if (line) vslot.appendChild(el('p', 'muted small vocab-line', line + '.'));
      var targets = seriesTargetsLine(book, ch);
      if (targets) vslot.appendChild(el('p', 'muted small vocab-line', targets));
      var vm3 = vocabMethod(null); if (vm3) vslot.appendChild(vm3);
      vslot.hidden = !line;
    }
    /* Paragraphs of tappable Spanish; one English check per paragraph,
       revealed only when asked for. */
    var textP = $('story-text');
    textP.innerHTML = '';
    var sentenceNo = 0;
    (ch.paragraphs || []).forEach(function (para, pi) {
      var block = el('span', 'series-para');
      (para.es || []).forEach(function (es) {
        sentenceNo++;
        var line = el('span', 'series-sentence');
        line.setAttribute('data-sentence', String(sentenceNo));
        line.appendChild(tokenizeStory(es, pseudo));
        block.appendChild(line);
        block.appendChild(document.createTextNode(' '));
      });
      var en = el('span', 'series-para-en muted', para.en || '');
      en.hidden = true;
      var reveal = el('button', 'btn small graded-reveal', 'EN');
      reveal.type = 'button';
      reveal.setAttribute('aria-label', 'Show English check for paragraph ' + (pi + 1));
      var upTo = sentenceNo;
      reveal.addEventListener('click', function () {
        if (!builtinStoryCurrent(pseudo)) return;
        en.hidden = !en.hidden;
        reveal.textContent = en.hidden ? 'EN' : 'Hide';
        if (!en.hidden) {
          saveStoryProgress(pseudo,
            { sentence: Math.max(storyProgress(pseudo).sentence || 0, upTo) });
          updateStoryProgress(pseudo, storyProgress(pseudo).sentence);
        }
      });
      block.appendChild(reveal);
      block.appendChild(en);
      textP.appendChild(block);
    });
    if (gradedPlaceObserver) gradedPlaceObserver.disconnect();
    if (window.IntersectionObserver) {
      gradedPlaceObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting || !builtinStoryCurrent(pseudo)) return;
          var n = Number(e.target.getAttribute('data-sentence')) || 0;
          if (n > gradedReadPlace) {
            gradedReadPlace = n;
            if (n > (storyProgress(pseudo).sentence || 0)) {
              saveStoryProgress(pseudo, { sentence: n });
            }
          }
        });
      }, { rootMargin: '-35% 0px -60% 0px' });
      textP.querySelectorAll('.series-sentence').forEach(function (line) {
        gradedPlaceObserver.observe(line);
      });
    }
    var extra = $('graded-extra');
    extra.hidden = false;
    extra.innerHTML = '';
    extra.appendChild(el('h4', null, 'Comprueba — comprehension questions'));
    extra.appendChild(el('p', 'muted small',
      'Answer in Spanish first, then check. The questions use the chapter’s own words.'));
    (ch.questions || []).forEach(function (qa) {
      var row = el('div', 'graded-qa');
      row.appendChild(el('p', null, qa.q));
      var ans = el('p', 'muted small', qa.a);
      ans.hidden = true;
      var b = el('button', 'btn small', 'Show answer');
      b.type = 'button';
      b.addEventListener('click', function () {
        ans.hidden = !ans.hidden;
        b.textContent = ans.hidden ? 'Show answer' : 'Hide answer';
      });
      row.appendChild(b);
      row.appendChild(ans);
      extra.appendChild(row);
    });
    extra.appendChild(el('h4', null, 'Glosario — chapter words'));
    var gloss = el('div', 'graded-glossary');
    (ch.glossary || []).forEach(function (g) {
      var chip = el('button', 'btn small graded-gloss-chip', g.es + ' — ' + g.en);
      chip.type = 'button';
      chip.addEventListener('click', function () { openSheet(g.es, pseudo, chip); });
      gloss.appendChild(chip);
    });
    extra.appendChild(gloss);
    mountReadingPractice(extra, textP, pseudo);
    if (idx < book.chapters.length - 1) {
      var nextCh = book.chapters[idx + 1];
      var nav = el('div', 'novel-nav');
      var nextBtn = el('button', 'btn primary small', 'Next chapter — ' + nextCh.title + ' →');
      nextBtn.type = 'button';
      nextBtn.addEventListener('click', function () {
        saveStoryProgress(pseudo, { sentence: pseudo.sentences.length });
        openSeriesChapter(book, nextCh, pseudo);
      });
      nav.appendChild(nextBtn);
      extra.appendChild(nav);
    } else {
      /* Taste is a gate, not a courtesy. On this device only. */
      extra.appendChild(el('h4', null, book.status === 'complete'
        ? 'That is the book — your verdict' : 'That is the pilot — your verdict'));
      extra.appendChild(el('p', 'muted small',
        'No counter can tell whether constrained prose like this is actually ' +
        'enjoyable for an adult. Say it plainly; it decides ' +
        (book.status === 'complete'
          ? 'whether the next level gets written this way, easier, harder, or not at all. '
          : 'whether the other ' + (book.chaptersPlanned - book.chapters.length) +
            ' chapters get written this way, easier, harder, or not at all. ') +
        'Stored on this device only, sent nowhere.'));
      var verdicts = storeGet('anf-spanish-series-verdict', {});
      if (!verdicts || typeof verdicts !== 'object' || Array.isArray(verdicts)) verdicts = {};
      var row2 = el('div', 'graded-chips series-verdict');
      var said = el('p', 'muted small', '');
      var showVerdict = function () {
        var v = verdicts[book.id];
        said.textContent = v ? 'Your verdict on this device: ' + v.verdict +
          '. Tap another any time to change it.' : '';
        row2.querySelectorAll('button').forEach(function (b) {
          b.classList.toggle('graded-chip-on', !!v && b.textContent === v.verdict);
          b.setAttribute('aria-pressed', v && b.textContent === v.verdict ? 'true' : 'false');
        });
      };
      (book.status === 'complete'
        ? ['Worth the next level', 'Too easy', 'Too hard', 'Too wooden', 'Not for me']
        : ['Worth a whole book', 'Too easy', 'Too hard', 'Too wooden', 'Not for me'])
        .forEach(function (label) {
          var b = el('button', 'btn small graded-chip', label);
          b.type = 'button';
          b.addEventListener('click', function () {
            if (!builtinStoryCanSave(pseudo)) { updateBuiltinStoryNotice(); return; }
            verdicts[book.id] = { verdict: label, at: Date.now() };
            storeSet('anf-spanish-series-verdict', verdicts);
            saveStoryProgress(pseudo, { sentence: pseudo.sentences.length });
            updateStoryProgress(pseudo, pseudo.sentences.length);
            showVerdict();
          });
          row2.appendChild(b);
        });
      extra.appendChild(row2);
      extra.appendChild(said);
      showVerdict();
    }
    resetStoryListenLabel();
    $('story-listen').onclick = function () {
      var blocks = document.querySelectorAll('#story-sentences .sentence-block');
      var storyBtn = $('story-listen'); setPlaying(storyBtn, true);
      speakSeq(pseudo.sentences.map(function (s) { return s.es; }), 'es-ES', null, function (i) {
        if (!builtinStoryCurrent(pseudo)) return;
        setPlaying(storyBtn, true);
        blocks.forEach(function (x) { x.classList.remove('playing'); });
        if (blocks[i]) { blocks[i].classList.add('playing'); preserveHighlight = blocks[i]; scrollToEl(blocks[i], 'nearest'); }
        var done = Math.max(storyProgress(pseudo).sentence || 0, i + 1);
        saveStoryProgress(pseudo, { sentence: done }); updateStoryProgress(pseudo, storyProgress(pseudo).sentence || 0);
      }, function () { blocks.forEach(function (x) { x.classList.remove('playing'); }); if (playingBtn) setPlaying(playingBtn, false); });
    };
    var sents = $('story-sentences');
    sents.innerHTML = '';
    pseudo.sentences.forEach(function (s, sIdx) {
      var wrapB = el('div', 'sentence-block');
      var row = el('div', 'listen-row');
      row.appendChild(el('span', 'w', s.es));
      var lb = el('button', 'btn small', 'Listen');
      lb.type = 'button';
      lb.addEventListener('click', function () {
        if (!builtinStoryCurrent(pseudo)) return;
        document.querySelectorAll('.sentence-block.playing').forEach(function (x) { x.classList.remove('playing'); });
        wrapB.classList.add('playing'); preserveHighlight = wrapB;
        var doneS = Math.max(storyProgress(pseudo).sentence || 0, sIdx + 1);
        saveStoryProgress(pseudo, { sentence: doneS }); updateStoryProgress(pseudo, storyProgress(pseudo).sentence || 0);
        speak(s.es, 'es-ES', null, function () { wrapB.classList.remove('playing'); });
      });
      row.appendChild(lb);
      var bb = el('button', 'btn small', 'Break down');
      bb.type = 'button';
      bb.addEventListener('click', function () { toggleSentenceBreakdown(wrapB, s, pseudo, bb); });
      row.appendChild(bb);
      wrapB.appendChild(row);
      sents.appendChild(wrapB);
    });
    wireReaderTools(pseudo);
    scrollToEl(reader, 'start');
  }
  function renderNovel(wrap, saved) {
    if (!NOVEL || !NOVEL_CHAPTERS.length) return;
    var overall = novelOverall(saved);
    wrap.appendChild(el('h3', 'graded-head',
      'Short story in ' + NOVEL_CHAPTERS.length + ' chapters · A1 → B1'));
    wrap.appendChild(el('p', 'muted small',
      'One continuous story, honestly short: its measured size is on the card, and it is not a vocabulary-controlled novel. Pick a chapter and a level, read in Spanish first, answer the questions, then check the English. Your place is kept across chapters and level switches.'));
    var card = el('div', 'novel-card');
    var cover = el('button', 'graded-cover novel-cover', null);
    cover.type = 'button';
    var novelHue = (typeof NOVEL.hue === 'number' ? NOVEL.hue : 205);
    cover.style.background = 'linear-gradient(160deg, hsl(' + novelHue + ',55%,42%), hsl(' + ((novelHue + 40) % 360) + ',60%,26%))';
    cover.appendChild(el('span', 'graded-cover-place', NOVEL.place || ''));
    cover.appendChild(el('span', 'graded-cover-title', NOVEL.title || 'Short story'));
    cover.appendChild(el('span', 'graded-cover-brand', 'Always&Forever · three levels'));
    var target = overall.next;
    if (!target) {
      /* Finished: reread at the first harder level with an
         unfinished chapter, in chapter order. */
      for (var li = 1; li < GRADED_LEVELS.length && !target; li++) {
        for (var ci = 0; ci < NOVEL_CHAPTERS.length && !target; ci++) {
          var chx = NOVEL_CHAPTERS[ci];
          var dx = storyProgress(gradedPseudo(chx, GRADED_LEVELS[li])).sentence || 0;
          if (dx < chx.levels[GRADED_LEVELS[li]].length) {
            target = { st: chx, level: GRADED_LEVELS[li] };
          }
        }
      }
      if (!target) target = { st: NOVEL_CHAPTERS[0], level: 'B1' };
    }
    cover.setAttribute('aria-label', 'Read ' + NOVEL.title + ', ' + target.st.title + ' at level ' + target.level);
    cover.addEventListener('click', function () { openGraded(target.st, target.level); });
    card.appendChild(cover);
    var body = el('div', 'novel-body');
    body.appendChild(el('p', 'muted small graded-about', NOVEL.about || ''));
    var novelA1 = vocabLevel('novel', 'A1');
    vocabLines(body, 'novel', novelA1 && novelA1.supplementary
      ? 'Titles, about lines, questions and glossary are largely shared across levels (' +
        vocabNum(novelA1.supplementary.tokens) + ' words) and can use words the A1 story ' +
        'itself never used (' + vocabNum(novelA1.supplementary.formsNotInMain) +
        ' forms) — shared, not levelled, until they are rewritten per level.'
      : null);
    body.appendChild(el('p', 'muted small graded-continue',
      overall.done >= overall.total && overall.total
        ? 'Finished · 100% — reread it at a harder level'
        : 'Story progress · ' + overall.done + '/' + overall.total + ' sentences · ' + overall.pct + '%'));
    var bar = el('div', 'progress');
    var fill = el('div', 'progress-fill');
    fill.style.width = overall.pct + '%';
    bar.appendChild(fill);
    body.appendChild(bar);
    var cont = el('button', 'btn primary novel-continue',
      (overall.done ? 'Continue — ' : 'Start — ') + target.st.title + ' · ' + target.level);
    cont.type = 'button';
    cont.addEventListener('click', function () { openGraded(target.st, target.level); });
    body.appendChild(cont);
    var offSlot = el('div', 'graded-offline');
    body.appendChild(offSlot);
    fillGradedOffline(offSlot, NOVEL.title, function () { renderStories(); });
    card.appendChild(body);
    wrap.appendChild(card);
    var list = el('div', 'novel-chapters');
    NOVEL_CHAPTERS.forEach(function (ch) {
      var row = el('div', 'novel-chapter');
      var lv = novelChapterLevel(ch, saved);
      var p = storyProgress(gradedPseudo(ch, lv));
      var t = ch.levels[lv].length;
      var d = Math.min(Math.max(p.sentence || 0, 0), t);
      var head = el('button', 'novel-chapter-head', ch.title);
      head.type = 'button';
      head.setAttribute('aria-label', 'Read ' + ch.title + ' at level ' + lv);
      head.addEventListener('click', function () { openGraded(ch, lv); });
      row.appendChild(head);
      row.appendChild(el('p', 'muted small graded-about', ch.about));
      var chips = el('div', 'graded-chips');
      GRADED_LEVELS.forEach(function (l2) {
        var prog = storyProgress(gradedPseudo(ch, l2));
        var chip = el('button', 'btn small graded-chip',
          l2 + (prog.sentence >= ch.levels[l2].length && prog.sentence ? ' ✓' : ''));
        chip.type = 'button';
        chip.setAttribute('aria-label', 'Read ' + ch.title + ' at level ' + l2);
        chip.addEventListener('click', function () { openGraded(ch, l2); });
        chips.appendChild(chip);
      });
      if (d) row.appendChild(el('p', 'muted small graded-continue',
        (d >= t ? 'Finished ' : 'Continue ') + lv + ' · ' + d + '/' + t + ' · ' +
        Math.round(d / t * 100) + '%'));
      row.appendChild(chips);
      list.appendChild(row);
    });
    wrap.appendChild(list);
  }
  function renderGraded(wrap) {
    if (!GRADED.length && !NOVEL_CHAPTERS.length && !SERIES) return;
    var saved = gradedSaved();
    renderNovel(wrap, saved);
    wrap.appendChild(el('h3', 'graded-head', 'Graded stories · A1 → B1'));
    wrap.appendChild(el('p', 'muted small', 'The same story at three levels. Read in Spanish first, answer the questions, then check the English. Tap any word to take it apart and save it to Review.'));
    vocabLines(wrap, 'gradedStories',
      'All ' + GRADED.length + ' stories together, per level: a first read and tap-a-word work, not a reading dose.');
    wrap.appendChild(el('p', 'muted small graded-offline-note', 'Offline state is checked against what is actually stored on this device — all graded stories travel in one small file, so they become ready together. Making them available downloads the reader once (a few MB). Reading, questions and glossary then work offline; recorded audio and full dictionary lookups still need a connection.'));
    var grid = el('div', 'graded-grid');
    GRADED.forEach(function (st) {
      if (!st || !st.id || !st.title || !st.levels || !Array.isArray(st.levels.A1) || !Array.isArray(st.levels.A2) || !Array.isArray(st.levels.B1)) return;
      var card = el('div', 'graded-card');
      var cover = el('button', 'graded-cover', null);
      cover.type = 'button';
      cover.style.background = 'linear-gradient(160deg, hsl(' + st.hue + ',55%,42%), hsl(' + ((st.hue + 40) % 360) + ',60%,26%))';
      cover.appendChild(el('span', 'graded-cover-place', st.place));
      cover.appendChild(el('span', 'graded-cover-title', st.title));
      cover.appendChild(el('span', 'graded-cover-brand', 'Always&Forever · graded'));
      var last = saved[st.id];
      if (!last || typeof last !== 'object' || GRADED_LEVELS.indexOf(last.level) === -1) last = null;
      cover.addEventListener('click', function () { openGraded(st, (last && last.level) || 'A1'); });
      card.appendChild(cover);
      if (typeof st.hook === 'string' && st.hook.trim()) {
        var hook = el('p', 'small graded-about', 'Antes de leer: ' + st.hook.trim());
        hook.setAttribute('lang', 'es');
        card.appendChild(hook);
      }
      var cardSizes = GRADED_LEVELS.map(function (lv) {
        var v = vocabLevel('gradedStories', lv);
        var u = v && (v.units || []).filter(function (x) { return x.id === st.id; })[0];
        if (!u || !Number.isFinite(u.tokens) || u.tokens <= 0) return null;
        // A fixed pace makes this a rough planning estimate, not a level or speed test.
        return lv + ': ' + u.tokens.toLocaleString('es') + ' palabras (~' +
          Math.ceil(u.tokens / 120) + ' min)';
      }).filter(Boolean);
      if (cardSizes.length) {
        var estimate = el('p', 'muted small vocab-line', 'Lectura estimada: ' + cardSizes.join(' · '));
        estimate.setAttribute('lang', 'es');
        card.appendChild(estimate);
      }
      var previewWords = Array.isArray(st.glossary) ? st.glossary.filter(function (g) {
        return g && typeof g.es === 'string' && g.es.trim() && typeof g.en === 'string' && g.en.trim();
      }).slice(0, 2) : [];
      if (previewWords.length) {
        var preview = el('details', 'small');
        preview.setAttribute('lang', 'es');
        preview.appendChild(el('summary', null, 'Vocabulario previo'));
        previewWords.forEach(function (word) {
          var pair = el('p', 'muted small vocab-line', word.es.trim() + ' — ');
          var meaning = el('span', null, word.en.trim());
          meaning.setAttribute('lang', 'en');
          pair.appendChild(meaning);
          preview.appendChild(pair);
        });
        card.appendChild(preview);
      }
      var chips = el('div', 'graded-chips');
      GRADED_LEVELS.forEach(function (lv) {
        var prog = storyProgress(gradedPseudo(st, lv));
        var chip = el('button', 'btn small graded-chip', lv + (prog.sentence >= st.levels[lv].length && prog.sentence ? ' ✓' : ''));
        chip.type = 'button';
        chip.setAttribute('aria-label', 'Read ' + st.title + ' at level ' + lv);
        chip.addEventListener('click', function () { openGraded(st, lv); });
        chips.appendChild(chip);
      });
      card.appendChild(chips);
      var offSlot = el('div', 'graded-offline');
      card.appendChild(offSlot);
      fillGradedOffline(offSlot, st.title, function () { renderStories(); });
      if (last && last.level) {
        var p = storyProgress(gradedPseudo(st, last.level));
        var total = st.levels[last.level].length;
        card.appendChild(el('p', 'muted small graded-continue',
          (p.sentence >= total ? 'Finished ' : 'Continue ') + last.level + ' · ' +
          Math.min(p.sentence, total) + '/' + total + ' sentences · ' +
          Math.round(Math.min(p.sentence, total) / total * 100) + '%'));
      }
      grid.appendChild(card);
    });
    wrap.appendChild(grid);
  }
  /* One continue card, only when something is really mid-read:
     measured series first, then the graded pick the home loop uses. */
  function renderContinueReading(wrap) {
    var item = null;
    if (SERIES) SERIES.books.forEach(function (book) {
      (book.chapters || []).forEach(function (ch) {
        if (item) return;
        var total = seriesSentences(ch).length;
        var done = storyProgress(seriesPseudo(book, ch)).sentence || 0;
        if (done > 0 && done < total) item = {
          label: book.title + ' — ' + ch.title + ' · Level ' + book.level,
          done: done, total: total,
          open: function () { openSeriesChapter(book, ch); } };
      });
    });
    if (!item) {
      var c = gradedPick().cont;
      if (c) item = { label: c.st.title + ' · ' + c.level, done: c.done,
        total: c.total, open: function () { openGraded(c.st, c.level); } };
    }
    if (!item) return;
    wrap.appendChild(el('h3', 'graded-head', 'Continue reading'));
    var card = el('div', 'card continue-card');
    card.appendChild(el('p', null, item.label));
    card.appendChild(el('p', 'muted small',
      item.done + ' of ' + item.total + ' sentences · ' +
      Math.round(item.done / item.total * 100) + '%'));
    var b = el('button', 'btn primary', 'Continue');
    b.type = 'button';
    b.addEventListener('click', item.open);
    card.appendChild(b);
    wrap.appendChild(card);
  }
  var gradedReadPlace = 0; /* furthest sentence seen this open */
  var gradedPlaceObserver = null;
  function openGraded(st, level, keepSentence) {
    importedOpenToken++;
  }
  function openGraded(st, level, keepSentence, fromTriage) {
    if (fromTriage && !triageMayAct()) { triageReaderNotice(); return; }
    var oldNotice = $('triage-reader-notice'); if (oldNotice) oldNotice.remove();
  }
  function openGraded(st, level, keepSentence, fromTriage, previous) {
    if (previous && !builtinStoryCurrent(previous)) return;
    if (!st || !st.levels || !Array.isArray(st.levels[level])) level = 'A1';
    if (!st || !st.levels || !Array.isArray(st.levels.A1)) return;
    stopListenAll(); /* level switch (or a fresh open) ends listen-all */
    var pseudo = gradedPseudo(st, level);
    if (fromTriage) { ownTriageSession(pseudo); currentStory = pseudo; }
    ownBuiltinStory(pseudo, previous);
    currentStory = pseudo;
    $('story-list').hidden = true;
    var reader = $('story-reader');
    reader.hidden = false;
    gradedReadPlace = Math.min(keepSentence || 0, pseudo.sentences.length - 1);
    if (keepSentence) {
      saveStoryProgress(pseudo, { sentence: Math.max(
        storyProgress(pseudo).sentence || 0,
        Math.min(keepSentence, pseudo.sentences.length - 1)) });
    }
    if (builtinStoryCanSave(pseudo)) {
      recordStoryOpen(pseudo.id);
      var saved = gradedSaved(); saved[st.id] = { level: level, at: Date.now() }; storeSet('anf-spanish-graded', saved);
      recordActivity('reading', 1);
    }
    $('story-level').textContent = level + ' · ' + st.place + ' · ' +
      (typeof st.novelIndex === 'number' ? 'short story · chapter ' + (st.novelIndex + 1) + ' of ' + NOVEL_CHAPTERS.length : 'graded story') +
      ' · Spanish → English';
    var offReader = $('graded-offline');
    offReader.hidden = false;
    fillGradedOffline(offReader, st.title, null); /* refill in place: keep reveals/progress */
    $('story-title').textContent = st.title;
    var enP = $('story-en');
    enP.textContent = pseudo.en;
    enP.hidden = true;
    $('story-translate').textContent = 'Check English translation';
    var bar = $('graded-levels');
    bar.hidden = false;
    bar.innerHTML = '';
    bar.appendChild(el('span', 'muted small', 'Level:'));
    GRADED_LEVELS.forEach(function (lv) {
      var b = el('button', 'btn small graded-chip' + (lv === level ? ' graded-chip-on' : ''), lv);
      b.type = 'button';
      b.setAttribute('aria-pressed', lv === level ? 'true' : 'false');
      b.addEventListener('click', function () {
        if (lv === level || !triageReadingAllowed(pseudo)) return;
        var place = Math.max(storyProgress(pseudo).sentence || 0, gradedReadPlace);
        if (place) saveStoryProgress(pseudo, { sentence: place });
        openGraded(st, lv, place, pseudo.triageOwned, pseudo);
      });
      bar.appendChild(b);
    });
    var vslot = $('graded-vocab');
    if (vslot) {
      vslot.innerHTML = '';
      var vcoll = typeof st.novelIndex === 'number' ? 'novel' : 'gradedStories';
      var v = vocabLevel(vcoll, level);
      var uid = typeof st.novelIndex === 'number' ? st.id.replace(/^novel-/, '') : st.id;
      var unit = v && (v.units || []).filter(function (x) { return x.id === uid; })[0];
      if (v) {
        vslot.appendChild(el('p', 'muted small vocab-line',
          (unit ? 'This ' + (vcoll === 'novel' ? 'chapter' : 'story') + ': ' +
            vocabNum(unit.tokens) + ' words · ' + vocabNum(unit.uniqueSurface) +
            ' different word forms. ' : '') +
          'Whole ' + (vcoll === 'novel' ? 'story' : 'set') + ' — ' + vocabLevelLine(vcoll, level) + '.'));
        var vm2 = vocabMethod(null); if (vm2) vslot.appendChild(vm2);
      }
      vslot.hidden = !v;
    }
    var textP = $('story-text');
    textP.innerHTML = '';
    pseudo.sentences.forEach(function (s, i) {
      var line = el('span', 'graded-line');
      line.appendChild(tokenizeStory(s.es, pseudo));
      var en = el('span', 'graded-en muted', ' — ' + s.en);
      en.hidden = true;
      var reveal = el('button', 'btn small graded-reveal', 'EN');
      reveal.type = 'button';
      reveal.setAttribute('aria-label', 'Show English for sentence ' + (i + 1));
      reveal.addEventListener('click', function () {
        if (!builtinStoryCurrent(pseudo)) return;
        en.hidden = !en.hidden;
        reveal.textContent = en.hidden ? 'EN' : 'Hide';
        if (!en.hidden) {
          saveStoryProgress(pseudo, { sentence: Math.max(storyProgress(pseudo).sentence || 0, i + 1) });
          updateStoryProgress(pseudo, storyProgress(pseudo).sentence);
        }
      });
      line.appendChild(document.createTextNode(' '));
      line.appendChild(reveal);
      line.appendChild(en);
      textP.appendChild(line);
    });
    if (gradedPlaceObserver) gradedPlaceObserver.disconnect();
    if (window.IntersectionObserver) {
      gradedPlaceObserver = new IntersectionObserver(function (entries) {
        if (!triageReadingAllowed(pseudo)) return;
        entries.forEach(function (e) {
          if (!e.isIntersecting || !builtinStoryCurrent(pseudo)) return;
          var n = Number(e.target.getAttribute('data-sentence')) || 0;
          if (n > gradedReadPlace) {
            gradedReadPlace = n;
            /* Persist at once (max-only): tab nav, app close or a
               home-loop open must not lose a Spanish-only reader. */
            if (n > (storyProgress(pseudo).sentence || 0)) {
              saveStoryProgress(pseudo, { sentence: n });
            }
          }
        });
      }, { rootMargin: '-35% 0px -60% 0px' });
      textP.querySelectorAll('.graded-line').forEach(function (line, i) {
        line.setAttribute('data-sentence', String(i + 1));
        gradedPlaceObserver.observe(line);
      });
    }
    var extra = $('graded-extra');
    extra.hidden = false;
    extra.innerHTML = '';
    extra.appendChild(el('h4', null, 'Comprueba — comprehension questions'));
    extra.appendChild(el('p', 'muted small', 'Answer in Spanish first, then check.'));
    (Array.isArray(st.questions) ? st.questions : []).forEach(function (entry) {
      /* Shared {q,a} only where every level supports it; byLevel
         entries resolve to the selected level's own Q/A, so a level
         switch (which reopens here) refreshes differing questions
         while sentence progress is carried by openGraded. */
      var qa = (entry && entry.byLevel && entry.byLevel[level]) || entry;
      if (!qa || !qa.q || !qa.a) return;
      var row = el('div', 'graded-qa');
      row.appendChild(el('p', null, qa.q));
      var ans = el('p', 'muted small', qa.a);
      ans.hidden = true;
      var btn = el('button', 'btn small', 'Show answer');
      btn.type = 'button';
      btn.addEventListener('click', function () {
        ans.hidden = !ans.hidden;
        btn.textContent = ans.hidden ? 'Show answer' : 'Hide answer';
      });
      row.appendChild(btn);
      row.appendChild(ans);
      extra.appendChild(row);
    });
    extra.appendChild(el('h4', null, 'Glosario — chapter words'));
    extra.appendChild(el('p', 'muted small', 'Tap a word for its breakdown and to save it to Review.'));
    var gloss = el('div', 'graded-glossary');
    (Array.isArray(st.glossary) ? st.glossary : []).forEach(function (g) {
      var chip = el('button', 'btn small graded-gloss-chip', g.es + ' — ' + g.en);
      chip.type = 'button';
      chip.addEventListener('click', function () { openSheet(g.es, pseudo, chip); });
      gloss.appendChild(chip);
    });
    extra.appendChild(gloss);
    mountReadingPractice(extra, textP, pseudo);
    if (typeof st.novelIndex === 'number') {
      var nav = el('div', 'novel-nav');
      if (st.novelIndex > 0) {
        var prevCh = NOVEL_CHAPTERS[st.novelIndex - 1];
        var prevBtn = el('button', 'btn small', '← ' + prevCh.title);
        prevBtn.type = 'button';
        prevBtn.addEventListener('click', function () {
          if (!triageReadingAllowed(pseudo)) return;
          var place = Math.max(storyProgress(pseudo).sentence || 0, gradedReadPlace);
          if (place) saveStoryProgress(pseudo, { sentence: place });
          openGraded(prevCh, level, 0, pseudo.triageOwned);
          openGraded(prevCh, level, 0, false, pseudo);
        });
        nav.appendChild(prevBtn);
      }
      if (st.novelIndex < NOVEL_CHAPTERS.length - 1) {
        var nextCh = NOVEL_CHAPTERS[st.novelIndex + 1];
        var nextBtn = el('button', 'btn primary small', 'Next chapter — ' + nextCh.title + ' →');
        nextBtn.type = 'button';
        nextBtn.addEventListener('click', function () {
          if (!triageReadingAllowed(pseudo)) return;
          /* Advancing chapters counts this chapter as read, even
             Spanish-only with no EN reveal or listen. */
          saveStoryProgress(pseudo, { sentence: pseudo.sentences.length });
          openGraded(nextCh, level, 0, pseudo.triageOwned);
          openGraded(nextCh, level, 0, false, pseudo);
        });
        nav.appendChild(nextBtn);
      } else {
        nav.appendChild(el('p', 'muted small graded-continue',
          'Fin — you reached the last chapter. Reread it at a harder level, or pick a graded story below.'));
      }
      extra.appendChild(nav);
    }
    resetStoryListenLabel();
    $('story-listen').onclick = function () {
      if (!triageReadingAllowed(pseudo)) return;
      var blocks = document.querySelectorAll('#story-sentences .sentence-block');
      var storyBtn = $('story-listen'); setPlaying(storyBtn, true);
      speakSeq(pseudo.sentences.map(function (s) { return s.es; }), 'es-ES', null, function (i) {
        if (!builtinStoryCurrent(pseudo)) return; /* level switched mid-listen */
        setPlaying(storyBtn, true);
        blocks.forEach(function (x) { x.classList.remove('playing'); });
        if (blocks[i]) { blocks[i].classList.add('playing'); preserveHighlight = blocks[i]; scrollToEl(blocks[i], 'nearest'); }
        var done = Math.max(storyProgress(pseudo).sentence || 0, i + 1);
        saveStoryProgress(pseudo, { sentence: done }); updateStoryProgress(pseudo, storyProgress(pseudo).sentence || 0);
      }, function () { blocks.forEach(function (x) { x.classList.remove('playing'); }); if (playingBtn) setPlaying(playingBtn, false); });
    };
    var sents = $('story-sentences');
    sents.innerHTML = '';
    pseudo.sentences.forEach(function (s, sIdx) {
      var wrapB = el('div', 'sentence-block');
      var row = el('div', 'listen-row');
      row.appendChild(el('span', 'w', s.es));
      var ten = el('span', 't', '— ' + s.en);
      ten.hidden = true;
      row.appendChild(ten);
      var eb = el('button', 'btn small', 'EN');
      eb.type = 'button';
      eb.addEventListener('click', function () { ten.hidden = !ten.hidden; eb.textContent = ten.hidden ? 'EN' : 'Hide'; });
      row.appendChild(eb);
      var lb = el('button', 'btn small', 'Listen');
      lb.type = 'button';
      lb.addEventListener('click', function () {
        if (!triageReadingAllowed(pseudo)) return;
        if (!builtinStoryCurrent(pseudo)) return;
        document.querySelectorAll('.sentence-block.playing').forEach(function (x) { x.classList.remove('playing'); });
        wrapB.classList.add('playing'); preserveHighlight = wrapB;
        var doneS = Math.max(storyProgress(pseudo).sentence || 0, sIdx + 1);
        saveStoryProgress(pseudo, { sentence: doneS }); updateStoryProgress(pseudo, storyProgress(pseudo).sentence || 0);
        speak(s.es, 'es-ES', null, function () { wrapB.classList.remove('playing'); });
      });
      row.appendChild(lb);
      if (s.lang !== 'en') {
        var bb = el('button', 'btn small', 'Break down');
        bb.type = 'button';
        bb.addEventListener('click', function () { toggleSentenceBreakdown(wrapB, s, pseudo, bb); });
        row.appendChild(bb);
      }
      wrapB.appendChild(row);
      sents.appendChild(wrapB);
    });
    wireReaderTools(pseudo);
    if (keepSentence && keepSentence > 0) {
      /* Level switch keeps the reader's place: same sentence, harder
         (or easier) words, scrolled back into view and marked. */
      var lines = textP.querySelectorAll('.graded-line');
      var here = lines[Math.min(keepSentence, lines.length) - 1];
      if (here) {
        here.classList.add('graded-line-here');
        scrollToEl(here, 'center');
        return;
      }
    }
    scrollToEl(reader, 'start');
  }

  /* ----- personal book import (TXT/EPUB/PDF/MOBI/RTF/FB2, on-device only) -----
     The user's own book file is parsed by app/book-import.js into
     chapters of sentences and stored in IndexedDB on this device.
     Imported text is rendered only via textContent/DOM APIs (never
     innerHTML), never uploaded, and never sent to online translation
     or cloud explain. English help is the book's own translation
     when a bilingual PDF pairs one (labelled "From your book"), else
     the offline dictionary gloss, labelled as word-by-word.
     The parse/storage core is the shared-core candidate for
     AnFBooks; see docs/graded-stories-harvest.md. */
  var importedRenderToken = 0;
  var importedOpenToken = 0;
  // Generation belongs to the whole open reader, not whichever privacy
  // mode happens to be present when a delayed callback runs.
  function importedGeneration() {
    var safe = window.AnFSpanishSafe;
    try {
      return safe && typeof safe.privateSessionGeneration === 'function' &&
        typeof safe.shouldPersist === 'function' && safe.shouldPersist()
        ? safe.privateSessionGeneration() : null;
    } catch (e) { return null; }
  }
  function importedGenerationValid(generation) {
    return typeof generation === 'number' && importedGeneration() === generation;
  }
  function importedReaderCurrent(st) {
    return currentStory === st && st.importedToken === importedOpenToken &&
      !$('story-reader').hidden && $('view-stories').classList.contains('active');
  }
  function importedReaderCanSave(st) {
    return importedReaderCurrent(st) && importedGenerationValid(st.importedGeneration);
  }
  function importedPrivacyNotice() {
    var notice = $('imported-position-notice');
    if (notice && currentStory && currentStory.imported) {
      notice.textContent = importedReaderCanSave(currentStory) ? 'Reading position is kept on this device. A pending library update is skipped if Private starts.'
        : 'Position and bookmark changes are not saved in this reader session. Reopen the book outside Private session to resume saving.';
    }
  }
  window.addEventListener('anf-private-session-change', importedPrivacyNotice);
  var importedProgressTimer = null;
  var importedPendingProgress = {};
  var importedFlushWired = false;
  function flushImportedProgress() {
    if (importedProgressTimer) clearTimeout(importedProgressTimer);
    importedProgressTimer = null;
    if (!bookImport()) return Promise.resolve();
    var pendings = Object.keys(importedPendingProgress).map(function (k) {
      return importedPendingProgress[k];
    });
    importedPendingProgress = {};
    return Promise.all(pendings.map(function (pending) {
      function allowed() { return importedGenerationValid(pending.generation); }
      if (!allowed()) return Promise.resolve();
      // Recheck after the asynchronous IndexedDB read and before its put.
      return bookImport().store().setProgress(pending.id, pending.progress, allowed)
        .catch(function () {});
    }));
  }
  function bookImport() {
    return (typeof AnFBookImport !== 'undefined') ? AnFBookImport : null;
  }
  /* PDF engine: vendored pdf.js, lazy-loaded on the first PDF pick
     only (never precached; see app/vendor/pdfjs-6.5.438/README.md).
     Extraction only — no rendering, no annotation/form/scripting
     layers, so PDF JavaScript never runs. Parsing happens in a real
     module Worker created here and handed to pdf.js as workerPort:
     with a port supplied pdf.js has no fake-worker (main-thread)
     fallback, and if the worker cannot start we fail honestly
     instead of parsing an untrusted file on the main thread. */
  var pdfEnginePromise = null;
  var pdfEngineBust = null;
  function evictPdfEngineCache() {
    /* Awaited eviction: a poisoned/partial engine cache must not
       fail every later import the same way. After an eviction the
       retry URL is cache-busted (stable token), so even a cache
       entry that survived deletion cannot serve the poisoned
       module/worker again. */
    pdfEngineBust = Date.now().toString(36);
    if (!window.caches) return Promise.resolve();
    return caches.delete('anf-spanish-pdf').catch(function () {});
  }
  function pdfEngineUrl(file) {
    var url = new URL('vendor/pdfjs-6.5.438/' + file, document.baseURI);
    if (pdfEngineBust) url.searchParams.set('retry', pdfEngineBust);
    return url.href;
  }
  function pdfUnavailableHere() {
    return !!window.__ANF_SINGLE_FILE__ ||
      !document.querySelector('script[src="app.js"]');
  }
  /* Explicit in-app PDF-engine download (Dec 28, 2026 rule): one
     tap on Import starts it here — size and Apache-2.0 licence are
     named in the status line before bytes move, progress is shown,
     each file is SHA-256-verified against the vendor README pins
     before it enters the preserved cache, and a mismatch caches
     nothing. Native builds bundle the engine, so when Cache Storage
     is absent this is a no-op and the bundled copy loads. */
  var PDF_ENGINE_FILES = [
    { file: 'pdf.min.mjs', bytes: 474284,
      sha256: '3a88402882cfa3e7e72c2c9b5149f52f0f88baf1c5b62aa11a41abdbc2072440' },
    { file: 'pdf.worker.min.mjs', bytes: 1271915,
      sha256: '1e64c8240e54735ec5913b37acd5134747799cb8c6bb3777c70adbc01232d2aa' }
  ];
  function ensurePdfEngineDownloaded() {
    /* Native builds bundle the engine; fetching it into a webview
       cache import() never reads is waste and a failure point. */
    if (window.__TAURI__) return Promise.resolve();
    if (!window.caches || !window.AnFInAppDownload) return Promise.resolve();
    return caches.open('anf-spanish-pdf').then(function (cache) {
      var chain = Promise.resolve();
      PDF_ENGINE_FILES.forEach(function (spec) {
        chain = chain.then(function () {
          var url = pdfEngineUrl(spec.file);
          return cache.match(url, { ignoreSearch: true }).then(function (hit) {
            if (hit && hit.ok) {
              /* Existence is not verification: hash the cached copy
                 every time; a poisoned entry is evicted, not run. */
              return hit.clone().arrayBuffer().then(function (buf) {
                var h = new window.AnFInAppDownload.Sha256();
                h.update(new Uint8Array(buf));
                if (h.hex() === spec.sha256) return null;
                return cache.delete(url, { ignoreSearch: true })
                  .then(function () { return downloadPdfFile(); });
              });
            }
            return downloadPdfFile();
            function downloadPdfFile() {
            var status = importStatusEl();
            if (status) status.textContent =
              'Downloading PDF engine in-app (~1.7 MB, Apache-2.0)…';
            var verifyUrl = url + (url.indexOf('?') === -1 ? '?' : '&') + 'verify=1';
            return fetch(verifyUrl).then(function (res) {
              if (!res.ok) throw new Error('PDF engine download failed (HTTP ' + res.status + ').');
              var hasher = new window.AnFInAppDownload.Sha256();
              var chunks = [], received = 0;
              var reader = res.body && res.body.getReader
                ? res.body.getReader() : null;
              function pump() {
                if (!reader) {
                  return res.arrayBuffer().then(function (buf) {
                    chunks.push(new Uint8Array(buf));
                    received = buf.byteLength;
                  });
                }
                return reader.read().then(function (r) {
                  if (r.done) return null;
                  hasher.update(r.value);
                  chunks.push(r.value); received += r.value.length;
                  if (status) status.textContent =
                    'Downloading PDF engine in-app: ' +
                    Math.round(received / 1024) + ' KB of ' +
                    Math.round(spec.bytes / 1024) + ' KB (' + spec.file + ')…';
                  return pump();
                });
              }
              return pump().then(function () {
                if (!reader) hasher.update(chunks[0]);
                if (hasher.hex() !== spec.sha256) {
                  throw new Error('PDF engine checksum mismatch — ' +
                    'nothing was cached or run.');
                }
                var blob = new Blob(chunks,
                  { type: 'text/javascript' });
                return cache.put(url, new Response(blob, {
                  headers: { 'Content-Type': 'text/javascript' }
                }));
              });
            });
            }
          });
        });
      });
      return chain;
    });
  }
  function loadPdfEngine() {
    if (!pdfEnginePromise) {
      pdfEnginePromise = import(pdfEngineUrl('pdf.min.mjs'))
        .then(function (pdfjs) {
          /* Validate the loaded module shape: a poisoned cache can
             serve a module that imports fine but is not pdf.js.
             GlobalWorkerOptions is a class (function) with static
             properties in pdf.js, not a plain object — accept
             object-or-function, reject primitives/arrays. */
          if (!pdfjs || typeof pdfjs.getDocument !== 'function' ||
              !pdfjs.GlobalWorkerOptions ||
              (typeof pdfjs.GlobalWorkerOptions !== 'object' &&
               typeof pdfjs.GlobalWorkerOptions !== 'function') ||
              Array.isArray(pdfjs.GlobalWorkerOptions)) {
            throw new Error('PDF engine module has unexpected shape');
          }
          return pdfjs;
        })
        .catch(function (e) {
          pdfEnginePromise = null;
          return evictPdfEngineCache().then(function () { throw e; });
        });
    }
    return pdfEnginePromise;
  }
  function extractPdf(bytes, hooks) {
    hooks = hooks || {};
    if (pdfUnavailableHere()) {
      return Promise.reject(new Error(
        'PDF import is unavailable in this build — the single-file ' +
        'build does not include the PDF engine. Import the EPUB or TXT ' +
        'copy here, or use the full app for PDF.'));
    }
    var worker = null, loadingTask = null, passwordNeeded = false;
    var workerFailed = null, pdfjsRef = null;
    function cleanup() {
      if (loadingTask) { try { loadingTask.destroy(); } catch (e) {} }
      if (worker) { try { worker.terminate(); } catch (e) {} }
      /* Never leave a terminated worker registered as the port. */
      if (pdfjsRef && pdfjsRef.GlobalWorkerOptions &&
          pdfjsRef.GlobalWorkerOptions.workerPort === worker) {
        pdfjsRef.GlobalWorkerOptions.workerPort = null;
      }
      worker = null; loadingTask = null;
    }
    function cancelled() {
      var err = new Error('Import cancelled — nothing was saved.');
      err.code = 'cancelled';
      return err;
    }
    function engineStartError() {
      return new Error('The PDF engine could not start on this device. ' +
        'Updating Android System WebView / the browser may fix it; ' +
        'TXT and EPUB import still work.');
    }
    /* Whole-extraction deadline + cancel: EVERY phase (engine
       import, open, metadata, outline, destination resolution,
       each page, each text extraction) races the same guard, so a
       hung worker or a cancel tap always settles the import and
       cleanup terminates the worker. */
    var deadlineMs = hooks.deadlineMs || 5 * 60 * 1000;
    var guardReject = null;
    var guardPromise = new Promise(function (resolve, reject) {
      guardReject = reject;
    });
    guardPromise.catch(function () {}); /* raced below */
    var deadlineTimer = setTimeout(function () {
      guardReject(new Error(
        'That PDF took too long to read and was not imported.'));
    }, deadlineMs);
    var cancelPoll = null;
    if (hooks.cancelPromise) {
      hooks.cancelPromise.then(function () { guardReject(cancelled()); });
    } else if (hooks.isCancelled) {
      cancelPoll = setInterval(function () {
        if (hooks.isCancelled()) guardReject(cancelled());
      }, 200);
    }
    function guard(promise) {
      return Promise.race([promise, guardPromise]);
    }
    function checkCancelled() {
      if (hooks.isCancelled && hooks.isCancelled()) throw cancelled();
    }
    return guard(ensurePdfEngineDownloaded().then(loadPdfEngine)).then(function (pdfjs) {
      pdfjsRef = pdfjs;
      checkCancelled();
      var workerUrl = pdfEngineUrl('pdf.worker.min.mjs');
      try {
        worker = new Worker(workerUrl, { type: 'module' });
      } catch (e) {
        throw engineStartError();
      }
      worker.addEventListener('error', function () {
        if (!workerFailed) workerFailed = engineStartError();
        /* A worker that cannot start may be a poisoned cached
           worker file: evict (awaited) and forget the loaded
           engine so a retry refetches both. */
        pdfEnginePromise = null;
        evictPdfEngineCache().then(function () {
          guardReject(workerFailed);
        });
      });
      /* Setup is engine territory, not document territory: a
         poisoned cache can serve a module that passes the shape
         check yet throws here (frozen options object, a
         getDocument that is not really pdf.js, a bogus loading
         task). Any synchronous setup failure is could-not-start,
         so the catch below evicts the cache and a retry refetches
         a fresh engine. Damaged/password PDFs fail asynchronously
         through loadingTask.promise and never evict. */
      try {
        pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
        pdfjs.GlobalWorkerOptions.workerPort = worker;
        loadingTask = pdfjs.getDocument({
          data: bytes.slice(),
          enableXfa: false,
          disableFontFace: true,
          disableWorkerRendering: true,
          verbosity: 0
          /* isEvalSupported is not an option in pdfjs-dist 6.5.438:
             the eval path behind CVE-2024-4367 was removed upstream. */
        });
        if (!loadingTask || typeof loadingTask !== 'object' ||
            !loadingTask.promise ||
            typeof loadingTask.promise.then !== 'function' ||
            typeof loadingTask.destroy !== 'function') {
          loadingTask = null;
          throw new Error('PDF engine loading task has unexpected shape');
        }
        loadingTask.onPassword = function () {
          /* Reject the race ourselves: destroying the task/worker
             first can leave loadingTask.promise pending forever. */
          passwordNeeded = true;
          guardReject(new Error('password-protected'));
        };
      } catch (e) {
        throw engineStartError();
      }
      return guard(loadingTask.promise).then(function (pdf) {
        checkCancelled();
        var BI = bookImport();
        if (pdf.numPages > BI.LIMITS.pdfPages) {
          throw new Error('That PDF has ' + pdf.numPages + ' pages — over the ' +
            BI.LIMITS.pdfPages + ' page import limit.');
        }
        var metaP = guard(pdf.getMetadata())
          .catch(function (e) {
            if (e && (e.code === 'cancelled' || /took too long/.test(e.message || ''))) throw e;
            return null;
          });
        var outlineP = guard(pdf.getOutline())
          .catch(function (e) {
            if (e && (e.code === 'cancelled' || /took too long/.test(e.message || ''))) throw e;
            return null;
          });
        return Promise.all([metaP, outlineP]).then(function (both) {
          var info = (both[0] && both[0].info) || {};
          var flat = [];
          (function walk(items, depth) {
            if (depth > 10) return; /* outline depth cap */
            (items || []).forEach(function (it) {
              if (flat.length >= 500) return;
              flat.push(it);
              if (it.items && it.items.length) walk(it.items, depth + 1);
            });
          })(both[1], 0);
          var outline = [];
          var chain = Promise.resolve();
          flat.forEach(function (it) {
            chain = chain.then(function () {
              checkCancelled();
              var destP = typeof it.dest === 'string'
                ? guard(pdf.getDestination(it.dest)).catch(function (e) {
                    if (e && (e.code === 'cancelled' || /took too long/.test(e.message || ''))) throw e;
                    return null;
                  })
                : Promise.resolve(it.dest);
              return destP.then(function (dest) {
                if (!dest || !dest.length) return null;
                if (typeof dest[0] === 'number') return dest[0];
                return guard(pdf.getPageIndex(dest[0])).catch(function (e) {
                  if (e && (e.code === 'cancelled' || /took too long/.test(e.message || ''))) throw e;
                  return null;
                });
              }).then(function (idx) {
                if (idx !== null && idx !== undefined && it.title) {
                  outline.push({ title: String(it.title), page: idx + 1 });
                }
              });
            });
          });
          return chain.then(function () {
            var pages = [];
            var pageChain = Promise.resolve();
            var total = pdf.numPages;
            var totalItems = 0, totalChars = 0;
            for (var n = 1; n <= total; n++) {
              (function (pageNum) {
                pageChain = pageChain.then(function () {
                  checkCancelled();
                  if (hooks.onProgress) hooks.onProgress(pageNum, total);
                  return guard(pdf.getPage(pageNum)).then(function (page) {
                    var view = page.getViewport({ scale: 1 });
                    return guard(page.getTextContent()).then(function (tc) {
                      checkCancelled();
                      var rawItems = (tc.items || []).filter(function (it) {
                        return it && typeof it.str === 'string';
                      });
                      /* Caps enforced WHILE extracting, with abort
                         (cleanup terminates the worker) — never
                         retain everything and cap post-hoc. */
                      if (rawItems.length > BI.LIMITS.pdfItemsPerPage) {
                        throw new Error('One page of that PDF has more ' +
                          'text fragments than this importer can handle safely.');
                      }
                      totalItems += rawItems.length;
                      if (totalItems > BI.LIMITS.pdfItemsTotal) {
                        throw new Error('That PDF has more text fragments ' +
                          'than this importer can handle safely.');
                      }
                      rawItems.forEach(function (it) {
                        totalChars += it.str.length;
                      });
                      if (totalChars > BI.LIMITS.textChars) {
                        throw new Error('That book\'s text is larger than ' +
                          'the ' + Math.round(BI.LIMITS.textChars / 1e6) +
                          ' million character import limit.');
                      }
                      /* Convert to lines now and drop the raw items:
                         only reading-order lines are retained. */
                      var lines = BI.pdfPageLines({
                        page: pageNum, width: view.width, height: view.height,
                        items: rawItems.map(function (it) {
                          return { str: it.str, transform: it.transform,
                            width: it.width, height: it.height,
                            hasEOL: !!it.hasEOL };
                        })
                      });
                      pages.push({
                        page: pageNum, width: view.width,
                        height: view.height, lines: lines
                      });
                      page.cleanup();
                    });
                  });
                });
              })(n);
            }
            return pageChain.then(function () {
              checkCancelled();
              return {
                title: info.Title || '', author: info.Author || '',
                pages: pages, outline: outline
              };
            });
          });
        });
      });
    }).catch(function (e) {
      /* Any engine-start failure evicts + resets, so the next
         import retries with a cache-busted fresh engine. */
      /* Version mismatch = main and worker came from different
         engine builds (half-poisoned cache): evict like any other
         engine-start failure. Damaged/password errors match none
         of these and keep the cached engine. */
      var engineStartFailed = !!workerFailed ||
        /could not start|unexpected shape|does not match the Worker version/i
          .test((e && e.message) || '');
      var evictP = engineStartFailed
        ? (pdfEnginePromise = null, evictPdfEngineCache())
        : Promise.resolve();
      return evictP.then(function () { throw e; });
    }).catch(function (e) {
      if (passwordNeeded || (e && e.name === 'PasswordException')) {
        throw new Error('That PDF is password-protected, so it cannot be ' +
          'imported yet. Import an unprotected copy, or the EPUB/TXT copy.');
      }
      if (e && (e.code === 'cancelled' ||
          /import limit|took too long|could not start|unavailable in this build|more text fragments|larger than the/.test(e.message || ''))) throw e;
      if (e && /unexpected shape|does not match the Worker version/i
          .test(e.message || '')) {
        throw engineStartError(); /* cache evicted above; retry refetches */
      }
      if (workerFailed) throw workerFailed;
      throw new Error('That PDF could not be read — it may be damaged or ' +
        'use features this importer does not support. Nothing was saved.');
    }).then(function (result) {
      clearTimeout(deadlineTimer);
      if (cancelPoll) clearInterval(cancelPoll);
      cleanup();
      return result;
    }, function (e) {
      clearTimeout(deadlineTimer);
      if (cancelPoll) clearInterval(cancelPoll);
      cleanup(); /* terminates the worker on cancel/timeout/failure */
      throw e;
    });
  }

  function offlineGloss(es, pseudo) {
    var bd = sentenceBreakdown({ es: es }, pseudo);
    var known = bd.words.filter(function (w) { return w.en; }).length;
    if (!bd.words.length || !known) {
      return 'English unavailable offline for this sentence — none of its ' +
        'words are in the offline dictionary yet. Tap a word to check it.';
    }
    return 'Offline dictionary gloss (word by word, not a full translation): ' +
      bd.words.map(function (w) {
        return w.w + ' = ' + (w.en ? w.en.split(';')[0] : '?');
      }).join(' · ');
  }
  function formatDuration(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60),
      r = sec % 60;
    return h ? h + 'h ' + ('0' + m).slice(-2) + 'm'
      : m + ':' + ('0' + r).slice(-2);
  }
  /* ----- import queue + drag-and-drop (books, audio, images) -----
     One queue for picker, drag-and-drop, PWA file-handler/share and
     retry: files import one at a time on this device, each with its
     own status; a failure never blocks the rest and can be retried.
     A missed drop must never navigate the browser away to the file. */
  var IMPORT_ACCEPT = '.txt,.text,.md,.markdown,.html,.htm,.epub,.pdf,.mobi,.azw,.azw3,.prc,' +
    '.rtf,.fb2,.fb2.zip,.docx,.odt,.cbz,.djvu,.djv,.zip,' +
    '.m4b,.mp3,.m4a,.ogg,.opus,.wav,.flac,.jpg,.jpeg,.png,.webp,' +
    /* Parked formats stay pickable so the refusal is honest and
       named, never a silent picker filter. */
    '.cbr,.cb7,.chm,.xps,.oxps,.lit,.pdb,.doc,.kfx,' +
    'text/plain,text/markdown,text/html,application/epub+zip,application/pdf,' +
    'application/x-mobipocket-ebook,application/rtf,text/rtf,' +
    'application/x-fictionbook+xml,' +
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document,' +
    'application/vnd.oasis.opendocument.text,application/vnd.comicbook+zip,' +
    'image/vnd.djvu,application/zip,audio/*,image/jpeg,image/png,image/webp';
  var importQueue = [];      /* {file, state, msg, batch} */
  var importBatch = 0;       /* summary is scoped to one batch */
  var importSummarisedBatch = -1;
  var sharedRejectedNote = '';
  var importRunning = false;
  var importCancel = null;   /* {cancelled, resolve} for current file */
  function importStatusEl() { return document.querySelector('.imported-status'); }
  function resetImportReceipt(item) {
    item.savedCount = item.duplicateCount = item.failedCount = 0;
    item.notStartedCount = item.unconfirmedCount = 0;
    item.receipts = null;
  }
  function renderImportQueue() {
    var host = document.querySelector('.imported-queue');
    if (!host) return;
    host.innerHTML = '';
    var active = importQueue.some(function (i) {
      return i.state === 'waiting' || i.state === 'reading';
    });
    importQueue.forEach(function (item) {
      var row = el('div', 'imported-queue-row');
      row.appendChild(el('span', 'imported-queue-name', item.file.name));
      row.appendChild(el('span', 'muted small imported-queue-state', item.msg || item.state));
      if ((item.state === 'failed' || item.state === 'cancelled') &&
          item.file && item.file.arrayBuffer) {
        var retry = el('button', 'btn small', 'Retry');
        retry.type = 'button';
        /* A retry is a new receipt, not a rewrite of a running batch. */
        retry.disabled = active;
        retry.setAttribute('aria-label', 'Retry importing ' + item.file.name);
        retry.addEventListener('click', function () {
          if (importRunning || importQueue.indexOf(item) === -1 ||
              importQueue.some(function (i) { return i.state === 'waiting'; })) return;
          resetImportReceipt(item);
          item.state = 'waiting'; item.msg = 'Waiting…';
          item.batch = ++importBatch;
          renderImportQueue(); processImportQueue();
        });
        row.appendChild(retry);
      }
      host.appendChild(row);
    });
    var cancelBtn = document.querySelector('.imported-cancel');
    if (cancelBtn) {
      cancelBtn.hidden = !active;
      cancelBtn.disabled = false;
    }
    var clearBtn = document.querySelector('.imported-clear');
    if (clearBtn) clearBtn.hidden = active || !importQueue.length;
  }
  function clearFinishedImports() {
    /* Dismiss finished rows and release their File handles.
       Failed/cancelled rows kept for Retry go too — this button
       is the user's explicit dismiss. */
    importQueue = importQueue.filter(function (i) {
      return i.state === 'waiting' || i.state === 'reading';
    });
    var status = importStatusEl();
    if (status) status.textContent = '';
    renderImportQueue();
  }
  function queueImportedFiles(files) {
    var list = Array.prototype.slice.call(files || []);
    if (!list.length) return;
    if (!bookImport()) {
      var st = importStatusEl();
      if (st) st.textContent = 'Book import is unavailable in this build — ' +
        'the file was not imported.';
      return;
    }
    var active = importQueue.some(function (i) {
      return i.state === 'waiting' || i.state === 'reading';
    });
    if (!active) {
      /* New batch: finished rows from the last batch clear (their
         File handles are released); failed/cancelled rows stay
         for Retry. Files added mid-run join the running batch. */
      importQueue = importQueue.filter(function (i) {
        return i.state === 'failed' || i.state === 'cancelled';
      });
      importBatch++;
    }
    list.forEach(function (file) {
      importQueue.push({ file: file, state: 'waiting', msg: 'Waiting…',
        batch: importBatch });
    });
    renderImportQueue();
    processImportQueue();
  }
  function processImportQueue() {
    if (importRunning) return;
    var item = importQueue.filter(function (i) { return i.state === 'waiting'; })[0];
    if (!item) {
      /* Queue drained: refresh the shelf once and summarise THIS
         batch only — never a cumulative recount of earlier ones. */
      if (importQueue.length && document.querySelector('.imported-queue') &&
          importSummarisedBatch !== importBatch) {
        importSummarisedBatch = importBatch;
        var batchItems = importQueue.filter(function (i) {
          return i.batch === importBatch;
        });
        function count(key) {
          return batchItems.reduce(function (n, i) { return n + (i[key] || 0); }, 0);
        }
        var done = count('savedCount'), dupes = count('duplicateCount');
        var failed = count('failedCount'), skipped = count('notStartedCount');
        var unknown = count('unconfirmedCount');
        renderStories();
        var fresh = importStatusEl();
        if (fresh) {
          fresh.textContent = (unknown && !done
            ? 'No new imports confirmed.'
            : done + ' book' + (done === 1 ? '' : 's') +
              ' imported — stored only on this device.') +
            (dupes ? ' ' + dupes + ' already on your shelf (kept the existing copy).' : '') +
            (failed ? ' ' + failed + ' could not be imported (see below).' : '') +
            (skipped ? ' ' + skipped + ' not started (not saved).' : '') +
            (unknown ? ' ' + unknown + ' save outcome(s) could not be confirmed — check your shelf before Retry.' : '') +
            (sharedRejectedNote ? ' ' + sharedRejectedNote : '');
        }
        sharedRejectedNote = '';
        renderImportQueue();
      }
      return;
    }
    importRunning = true;
    var BI = bookImport(), file = item.file;
    resetImportReceipt(item);
    item.state = 'reading'; item.msg = 'Reading on this device…';
    renderImportQueue();
    var status = importStatusEl();
    if (status) status.textContent = 'Importing "' + file.name + '" on this device…';
    var cancelState = { cancelled: false };
    var cancelPromise = new Promise(function (resolve) {
      importCancel = { state: cancelState, resolve: resolve };
    });
    var importedBook = null;
    var fileLimit = BI.limitForFile ? BI.limitForFile(file.name)
      : BI.LIMITS.fileBytes;
    var work = file.size > fileLimit
      ? Promise.reject(new Error('That file is larger than the ' +
          Math.round(fileLimit / (1024 * 1024)) +
          ' MB import limit for its format. Split it or import a smaller copy.'))
      : file.arrayBuffer().then(function (buf) {
          var bytes = new Uint8Array(buf);
          return BI.parseBook(file.name, bytes, null, {
            pdfExtractor: pdfUnavailableHere() ? null : extractPdf,
            cancelPromise: cancelPromise,
            isCancelled: function () { return cancelState.cancelled; },
            onProgress: function (page, total) {
              item.msg = 'Reading PDF — page ' + page + ' of ' + total + '…';
              renderImportQueue();
            }
          });
        }).then(function (book) {
          importedBook = book;
          /* Synchronous parsers (TXT/EPUB/MOBI/RTF/FB2) cannot be
             interrupted mid-parse, and a cancel tap during parsing
             is queued behind it. Yield a macrotask so that tap is
             delivered, then honour it before anything is saved. */
          return new Promise(function (resolve) {
            setTimeout(resolve, 0);
          }).then(function () {
            /* A save receipt arrives after the storage transaction commits.
               Cancel stops new saves, not already committed shelf books.
               Keep per-entry receipts even when the ZIP is incomplete. */
            var entries = book.kind === 'archive' ? book.items
              : [{ name: file.name, ok: true, book: book }];
            var receipts = [], meta = null, stopped = false;
            var chain = Promise.resolve();
            entries.forEach(function (entry) {
              chain = chain.then(function () {
                if (!entry.ok) {
                  item.failedCount++;
                  receipts.push('✗ ' + entry.name + ' — ' + entry.error);
                  return;
                }
                if (cancelState.cancelled || stopped) {
                  item.notStartedCount++;
                  receipts.push('— ' + entry.name + ' — save not started.');
                  return;
                }
                return Promise.resolve().then(function () {
                  return BI.store().save(entry.book);
                }).then(function (saved) {
                  meta = saved;
                  if (saved.duplicate) item.duplicateCount++;
                  else item.savedCount++;
                  receipts.push((saved.duplicate ? '• ' : '✓ ') + entry.name +
                    (saved.duplicate
                      ? ' — already on your shelf as "' + saved.title + '"'
                      : ' — imported "' + saved.title + '" (' + saved.format + '), kept on your shelf.'));
                }).catch(function () {
                  /* A rejected save is not a receipt that nothing committed.
                     Stop this archive; never try to erase earlier books. */
                  stopped = true;
                  item.unconfirmedCount++;
                  receipts.push('? ' + entry.name + ' — save could not be confirmed. Check your shelf before Retry.');
                });
              });
            });
            return chain.then(function () {
              var incomplete = cancelState.cancelled || item.failedCount ||
                item.notStartedCount || item.unconfirmedCount;
              if (incomplete || book.kind === 'archive') item.receipts = receipts;
              return meta;
            });
          });
        });
    work.then(function (meta) {
      if (cancelState.cancelled || item.failedCount ||
          item.notStartedCount || item.unconfirmedCount) {
        item.state = cancelState.cancelled ? 'cancelled' : 'failed';
        item.msg = (cancelState.cancelled ? 'Import cancelled.' : 'Import incomplete.') +
          (item.savedCount ? ' Already saved books were kept on your shelf.' :
            !item.unconfirmedCount ? ' No new books were saved.' : '') +
          (item.receipts ? '\n' + item.receipts.join('\n') : '');
        return;
      }
      item.state = 'done';
      item.msg = item.receipts
        ? item.receipts.join('\n')
        : meta.duplicate
          ? 'Already on your shelf as "' + meta.title + '" — kept the existing copy and its progress.'
          : 'Imported "' + meta.title + '" (' + meta.format + ').';
      if (importedBook && importedBook.kind === 'audio' &&
          importedBook.durationSec) {
        item.msg += ' Listening time ' + formatDuration(importedBook.durationSec) +
          (importedBook.tracks && importedBook.tracks.length
            ? ' · ' + importedBook.tracks.length + ' chapter(s).' : '.');
      }
      if (importedBook && importedBook.kind === 'pages') {
        item.msg += ' ' + importedBook.pageCount + ' pages to read.';
      }
      if (importedBook && importedBook.kind === 'image') {
        item.msg += ' ' + importedBook.width + '×' + importedBook.height +
          ' preview (no OCR — the image itself is kept).';
      }
      if (importedBook && importedBook.skippedPages) {
        item.msg += ' ' + importedBook.skippedPages +
          ' page(s) had no readable text/image and were skipped.';
      }
      if (importedBook && importedBook.pairedSentences) {
        item.msg += ' ' + importedBook.pairedSentences +
          ' sentences carry the book\'s own English ("From your book").';
      }
      if (importedBook && importedBook.textlessPages) {
        item.msg += ' ' + importedBook.textlessPages + ' of ' +
          importedBook.totalPages + ' pages had no text and were skipped.';
      }
      if (importedBook && importedBook.imagesSkipped) {
        item.msg += ' ' + importedBook.imagesSkipped +
          ' image(s) skipped — this reader is text with tap-word help.';
      }
    }).catch(function (e) {
      /* A parser failure/cancel precedes the save chain. */
      var cancelled = cancelState.cancelled || (e && e.code === 'cancelled');
      item.state = cancelled ? 'cancelled' : 'failed';
      if (cancelled) {
        item.notStartedCount++;
        item.msg = 'Import cancelled before saving — no new books were saved.';
      } else {
        item.failedCount++;
        item.msg = (e && e.message) ? e.message : 'That book could not be imported.';
      }
    }).then(function () {
      importRunning = false; importCancel = null;
      renderImportQueue();
      processImportQueue();
    });
  }
  function cancelImportQueue() {
    importQueue.forEach(function (i) {
      if (i.state === 'waiting') {
        resetImportReceipt(i);
        i.notStartedCount = 1;
        i.state = 'cancelled'; i.msg = 'Cancelled before saving — nothing was saved.';
      }
      if (i.state === 'reading') {
        i.msg = 'Cancelling — waiting for any save already in progress.';
      }
    });
    if (importCancel) { importCancel.state.cancelled = true; importCancel.resolve(); }
    renderImportQueue();
  }
  /* Global drag-and-drop: overlay affordance anywhere in the app,
     missed drops prevented from navigating to the file. */
  var dropOverlay = null, dragDepth = 0;
  function ensureDropOverlay() {
    if (dropOverlay) return dropOverlay;
    dropOverlay = el('div', 'imported-drop-overlay');
    dropOverlay.setAttribute('aria-hidden', 'true');
    dropOverlay.appendChild(el('p', 'imported-drop-text',
      'Drop books, audio or images to import — EPUB, PDF, MOBI/AZW3, DOCX, CBZ, audiobooks and more. ' +
      'They stay on this device.'));
    dropOverlay.hidden = true;
    document.body.appendChild(dropOverlay);
    return dropOverlay;
  }
  function dragHasFiles(e) {
    return e.dataTransfer && Array.prototype.indexOf.call(
      e.dataTransfer.types || [], 'Files') !== -1;
  }
  window.addEventListener('dragenter', function (e) {
    if (!dragHasFiles(e)) return;
    e.preventDefault(); dragDepth++;
    ensureDropOverlay().hidden = false;
  });
  window.addEventListener('dragover', function (e) {
    if (!dragHasFiles(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  });
  window.addEventListener('dragleave', function (e) {
    if (!dragHasFiles(e)) return;
    dragDepth = Math.max(0, dragDepth - 1);
    if (!dragDepth && dropOverlay) dropOverlay.hidden = true;
  });
  window.addEventListener('drop', function (e) {
    if (!dragHasFiles(e)) return;
    e.preventDefault(); dragDepth = 0;
    if (dropOverlay) dropOverlay.hidden = true;
    var files = e.dataTransfer.files;
    if (!files || !files.length) return;
    if (!document.querySelector('.imported-queue')) {
      showView('stories'); renderStories();
    }
    queueImportedFiles(files);
  });
  /* PWA open-with (file_handlers) + share-target hand-off via the
     service worker cache. Both feed the same on-device queue. */
  if (window.launchQueue && window.launchQueue.setConsumer) {
    window.launchQueue.setConsumer(function (params) {
      if (!params || !params.files || !params.files.length) return;
      Promise.all(params.files.map(function (h) { return h.getFile(); }))
        .then(function (files) {
          showView('stories'); renderStories(); queueImportedFiles(files);
        }).catch(function () {});
    });
  }
  var shareViewVisit = 0; // incremented by every actual navigation
  function consumeSharedBooks() {
    var search = window.location.search, visit = shareViewVisit;
    var params = new URLSearchParams(search);
    var shared = params.get('shared');
    /* Ordinary launch must not even inspect temporary share storage. */
    if (shared === null && !params.has('shareBatch')) return;
    function current() { return shareViewVisit === visit && window.location.search === search; }
    var CACHE = 'anf-spanish-share-batches', LEGACY = 'anf-spanish-shared';
    var MAX_AGE = 24 * 60 * 60 * 1000;
    var id = params.get('shareBatch') || '';
    var match = /^(\d{1,16})-([a-f0-9]{32})$/.exec(id);
    function age() {
      if (!match) return -1;
      var created = Number(match[1]);
      return Number.isSafeInteger(created) && created > 0 ? Date.now() - created : -1;
    }
    function fresh() { var elapsed = age(); return elapsed >= 0 && elapsed < MAX_AGE; }
    function expired() { return age() >= MAX_AGE; }
    function showShareStories() {
      showView('stories');
      visit = shareViewVisit; // our own deliberate move, not a user navigation
      renderStories();
    }
    function note(message) {
      if (!current()) return;
      try {
        showShareStories();
        var status = importStatusEl();
        if (status) status.textContent = message;
      } catch (e) { /* rendering failed: leave the temporary receipt intact */ }
    }
    function failed() {
      note('That shared batch could not be received or was already handed off. ' +
        'Share the original again or pick it with Import books.');
    }
    function keyName(key) {
      return new URL(key.url).pathname.split('/').pop();
    }
    function removeBatch(cache, prefix, agedOrphan) {
      /* A new-batch marker is the one-winner claim for discard too.
         A false delete means a concurrent handoff may restore it.
         Touch markerless parts only for explicitly confirmed aged
         orphans (an expired claim can never restore its receipt). */
      var retire = prefix.indexOf('share-batch-') === 0
        ? cache.delete('./' + prefix + 'receipt') : Promise.resolve(true);
      return retire.then(function (claimed) {
        if (!claimed && !agedOrphan) return false;
        return cache.keys().then(function (keys) {
          return Promise.all(keys.filter(function (key) {
            return keyName(key).indexOf(prefix) === 0;
          }).map(function (key) { return cache.delete(key); }));
        }).then(function () { return true; });
      });
    }
    function discardOldest() {
      /* Capacity recovery is only offered after an explicit failed
         share. Show the oldest group, not raw file contents. */
      function groups(name, legacy) {
        return caches.has(name).then(function (exists) {
          if (!exists) return null;
          return caches.open(name).then(function (cache) {
            return cache.keys().then(function (keys) {
              var found = {};
              keys.forEach(function (key) {
                var m = (legacy ? /^(shared-(\d+)-)\d+$/ :
                  /^(share-batch-(\d+)-[a-f0-9]{32}-)(\d+|receipt)$/).exec(keyName(key));
                if (!m) return;
                var group = found[m[1]] || (found[m[1]] = { time: Number(m[2]), committed: false });
                if (legacy || m[3] === 'receipt') group.committed = true;
              });
              /* Do not discard a new, still-writing attempt. Old
                 orphaned temporary copies can be explicitly retired. */
              var prefixes = Object.keys(found).filter(function (prefix) {
                var group = found[prefix];
                return group.committed || Date.now() - group.time >= MAX_AGE;
              }).sort(function (a, b) { return found[a].time - found[b].time; });
              return prefixes.length ? { cache: cache, prefix: prefixes[0],
                time: found[prefixes[0]].time, orphan: !found[prefixes[0]].committed } : null;
            });
          });
        });
      }
      return groups(LEGACY, true).then(function (old) {
        return old || groups(CACHE, false);
      }).then(function (group) {
        if (!current() || !group || !window.confirm('Temporary share storage is full. Discard just the oldest ' +
            'pending temporary share (from ' + new Date(group.time).toLocaleString() +
            ')? The original files and your imported shelf are not affected.')) return;
        return removeBatch(group.cache, group.prefix, group.orphan && Date.now() - group.time >= MAX_AGE).then(function (removed) {
          note(removed ? 'Oldest temporary share discarded. Share the original file again or pick it with Import books.'
            : 'Another handoff is handling that share. Its temporary files were not discarded.');
        });
      });
    }
    /* Reject duplicate, conflicting and unknown flags before any
       cache lookup or recovery confirmation. The worker emits only these
       two result shapes; the URL is not authority for a global cleanup. */
    var validFlags = params.getAll('shared').length === 1;
    params.forEach(function (value, key) {
      if (params.getAll(key).length !== 1 ||
          ['shared', 'shareBatch', 'shareFull', 'sharedRejected'].indexOf(key) < 0) validFlags = false;
    });
    if (!validFlags ||
        (shared === '0' && (params.has('shareBatch') ||
          (params.has('shareFull') && (params.get('shareFull') !== '1' || params.has('sharedRejected'))) ||
          (params.has('sharedRejected') && !/^\d{1,10}$/.test(params.get('sharedRejected'))))) ||
        (shared === '1' && (params.has('shareFull') || params.has('sharedRejected'))) ||
        (shared !== '0' && shared !== '1')) { failed(); return; }
    if (!window.caches || !window.confirm) { failed(); return; }
    if (shared === '0') {
      var count = Number(params.get('sharedRejected'));
      note(params.get('shareFull') === '1'
        ? 'Temporary share storage is full. No new file was received. Pick the original with Import books.'
        : Number.isSafeInteger(count) && count > 0
          ? 'No shared files met the import limits. Pick a smaller original with Import books.'
          : 'That shared batch could not be received. Share again or pick it with Import books.');
      if (params.get('shareFull') === '1') discardOldest().catch(failed);
      return;
    }
    if (shared !== '1' || params.getAll('shared').length !== 1 ||
        params.getAll('shareBatch').length !== 1 || !match) { failed(); return; }
    var prefix = 'share-batch-' + id + '-', receipt = './' + prefix + 'receipt';
    function discard(cache, message) {
      note(message);
      if (!current() || !window.confirm('Discard only this temporary shared batch? ' +
          'Your originals and imported shelf are not affected.')) return;
      return removeBatch(cache, prefix, expired()).then(function (removed) {
        note(removed ? 'Temporary share discarded. Pick or share the original file again.'
          : 'Another handoff is handling that share. Its temporary files were not discarded.');
      });
    }
    return caches.has(CACHE).then(function (exists) {
      if (!current()) return;
      if (!exists) { failed(); return; }
      return caches.open(CACHE).then(function (cache) {
        if (!current()) return;
        /* Even an explicit old share URL cannot bypass expiry. */
        if (!fresh()) return discard(cache, 'This share has expired. Share the original again.');
        return cache.match(receipt).then(function (marker) {
          if (!current()) return;
          if (!marker) { failed(); return; }
          return marker.json().then(function (info) {
            if (!current()) return;
            if (!info || info.id !== id || !Number.isSafeInteger(info.count) ||
                info.count < 1 || info.count > 20 || !Number.isSafeInteger(info.total) ||
                info.total <= 0 || info.total > 150 * 1024 * 1024 ||
                !Number.isSafeInteger(info.rejected) || info.rejected < 0 || !fresh()) {
              return discard(cache, 'This temporary share is incomplete or expired. Share the original again.');
            }
            if (!window.confirm('Import ' + info.count + ' shared file' +
                (info.count === 1 ? '' : 's') + ' into Your books on this device?' +
                (info.rejected ? ' ' + info.rejected + ' files were over the limits and were not received.' : ''))) {
              return discard(cache, 'Shared batch not imported. It remains temporary until you discard or reopen this share.');
            }
            if (!current()) return;
            if (!fresh() || !bookImport()) { failed(); return; }
            var keys = [], total = 0;
            for (var i = 0; i < info.count; i++) keys.push('./' + prefix + i);
            /* No book bytes read before the user's explicit choice. */
            return Promise.all(keys.map(function (key) {
              return cache.match(key).then(function (res) {
                if (!current()) throw new Error('Share visit changed');
                if (!res) throw new Error('Missing share file');
                var size = Number(res.headers.get('x-share-size'));
                var name = decodeURIComponent(res.headers.get('x-file-name') || '');
                if (!name || !Number.isSafeInteger(size) || size <= 0 || size > 100 * 1024 * 1024)
                  throw new Error('Invalid share file');
                return res.blob().then(function (blob) {
                  if (size !== blob.size) throw new Error('Incomplete share file');
                  total += size;
                  return new File([blob], name, { type: blob.type });
                });
              });
            })).then(function (files) {
              if (!current()) return; // retain this receipt for a deliberate reopen
              if (total !== info.total || !fresh()) { failed(); return; }
              /* Prepare the destination before claiming. A failed render
                 must never consume the only receipt for a pending batch. */
              showShareStories();
              if (!current() || !fresh()) return;
              function restoreReceipt() {
                if (!fresh()) return Promise.resolve(false);
                return cache.put(receipt, new Response(JSON.stringify(info), {
                  headers: { 'content-type': 'application/json' }
                })).then(function () {
                  if (fresh()) return true;
                  /* Expiry may have elapsed while the write awaited.
                     Never leave an expired claim resurrected. */
                  return cache.delete(receipt).then(function () { return false; }, function () { return false; });
                }, function () {
                  return false; // bytes retained; original can be selected again
                });
              }
              /* Cache.delete's boolean is a one-winner receipt claim.
                 Reopened URLs and another tab can't enqueue twice. */
              return cache.delete(receipt).then(function (claimed) {
                if (!claimed) { failed(); return; }
                if (!current() || !fresh()) return restoreReceipt();
                if (info.rejected) sharedRejectedNote = info.rejected + ' shared file' +
                  (info.rejected === 1 ? ' was' : 's were') + ' over the import limits and not imported.';
                var threw = false;
                try { queueImportedFiles(files); } catch (e) { threw = true; }
                /* The production queue takes synchronous ownership of
                   File handles before rendering/starting import. If none
                   were accepted, restore the marker; if acceptance was
                   partial/uncertain keep bytes but don't replay the batch. */
                var accepted = files.filter(function (file) {
                  return importQueue.some(function (item) { return item.file === file; });
                }).length;
                if (!accepted) {
                  sharedRejectedNote = '';
                  return restoreReceipt().then(function (restored) {
                    note(restored ? 'Nothing was queued. Reopen this share to retry, or pick the original.'
                      : 'Nothing was queued, but the temporary receipt could not be restored. Pick the original again.');
                  });
                }
                if (accepted !== files.length || threw) {
                  note('Some shared files may be in the queue. Check Your books before retrying missing originals. Temporary copies were kept.');
                  return;
                }
                /* The queue now owns every File handle. Remove only
                   these temporary copies, not the user's shelf. */
                return Promise.all(keys.map(function (key) {
                  return cache.delete(key).catch(function () {});
                }));
              });
            });
          });
        });
      });
    }).catch(failed);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', consumeSharedBooks);
  } else consumeSharedBooks();

  function renderImportedBooks(wrap) {
    var BI = bookImport();
    wrap.appendChild(el('h3', 'graded-head', 'Your books · import your own'));
    var pdfNote = pdfUnavailableHere()
      ? 'PDF import is unavailable in this single-file build; TXT and EPUB work here.'
      : (window.__TAURI__
        ? 'PDF books import offline too — the PDF engine is built in.'
        : 'The first PDF import downloads the PDF engine once (about 0.5 MB) ' +
          'and keeps it on this device; after that, PDF import works offline.');
    wrap.appendChild(el('p', 'muted small',
      'Import Spanish material you own — pick one or many, or drag and ' +
      'drop them onto the app. Books/documents: TXT, Markdown, HTML, ' +
      'EPUB, PDF, MOBI/AZW/AZW3/PRC, RTF, FB2, DOCX, ODT, DjVu text, ' +
      'CBZ page comics, and ZIP archives of books. Listening: ' +
      'M4B/MP3/M4A/OGG/OPUS/WAV/FLAC with chapters and resume. ' +
      'Images: JPG/PNG/WebP preview (no OCR). Everything is parsed ' +
      'and stored only on this device — never uploaded — and works ' +
      'offline after import. Text reads sentence by sentence with ' +
      'tap-word help; bilingual PDFs keep their own English, ' +
      'labelled "From your book". ' + pdfNote));
    var card = el('div', 'card imported-import-card');
    var status = el('p', 'muted small imported-status');
    status.setAttribute('aria-live', 'polite');
    if (!BI) {
      status.textContent = 'Book import is unavailable in this build.';
      card.appendChild(status);
      wrap.appendChild(card);
      return;
    }
    var input = el('input', 'imported-file');
    input.type = 'file';
    input.multiple = true;
    input.accept = IMPORT_ACCEPT;
    input.setAttribute('aria-label',
      'Choose book, document, audio or image files from this device');
    var pick = el('button', 'btn primary', 'Import books, audio or images');
    pick.type = 'button';
    pick.addEventListener('click', function () { input.click(); });
    input.addEventListener('change', function () {
      /* input.files is a LIVE FileList: copy it first, because
         clearing the input (so the same file can be picked again)
         empties the list itself. */
      var files = Array.prototype.slice.call(input.files || []);
      input.value = '';
      if (files.length) queueImportedFiles(files);
    });
    var dropZone = el('div', 'imported-drop-zone',
      'Or drop book files here — one or many. Press Enter to pick files instead.');
    dropZone.tabIndex = 0;
    dropZone.setAttribute('role', 'button');
    dropZone.setAttribute('aria-label',
      'Drop book, document, audio or image files here to import, ' +
      'or press Enter to choose files');
    dropZone.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); }
    });
    ['dragenter', 'dragover'].forEach(function (ev) {
      dropZone.addEventListener(ev, function (e) {
        e.preventDefault(); dropZone.classList.add('drag-over');
      });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      dropZone.addEventListener(ev, function () {
        dropZone.classList.remove('drag-over');
      });
    });
    var cancelBtn = el('button', 'btn small imported-cancel', 'Cancel import');
    cancelBtn.type = 'button';
    cancelBtn.hidden = true;
    cancelBtn.addEventListener('click', cancelImportQueue);
    var clearBtn = el('button', 'btn small imported-clear', 'Clear finished');
    clearBtn.type = 'button';
    clearBtn.hidden = true;
    clearBtn.addEventListener('click', clearFinishedImports);
    var queueHost = el('div', 'imported-queue');
    queueHost.setAttribute('aria-live', 'polite');
    card.appendChild(pick);
    card.appendChild(dropZone);
    card.appendChild(cancelBtn);
    card.appendChild(clearBtn);
    card.appendChild(input);
    card.appendChild(queueHost);
    card.appendChild(status);
    wrap.appendChild(card);
    renderImportQueue();
    var list = el('div', 'imported-list');
    wrap.appendChild(list);
    var token = ++importedRenderToken;
    BI.store().list().then(function (metas) {
      if (token !== importedRenderToken || !list.isConnected) return;
      if (!metas.length) {
        list.appendChild(el('p', 'muted small',
          'No imported books yet. Your first import will live here, on this device only.'));
        return;
      }
      metas.forEach(function (meta) { list.appendChild(importedBookCard(meta)); });
    }).catch(function (e) {
      if (token !== importedRenderToken || !list.isConnected) return;
      list.appendChild(el('p', 'muted small',
        (e && e.message) ? e.message : 'Imported books could not be loaded.'));
    });
  }
  function importedBookCard(meta) {
    var BI = bookImport();
    var pct = BI.progressPct(meta);
    var card = el('div', 'novel-card imported-card');
    var hue = daySeed(meta.title) % 360;
    var cover = el('button', 'graded-cover novel-cover', null);
    cover.type = 'button';
    cover.style.background = 'linear-gradient(160deg, hsl(' + hue +
      ',45%,40%), hsl(' + ((hue + 40) % 360) + ',50%,25%))';
    cover.appendChild(el('span', 'graded-cover-place', meta.format + ' · your ' +
      (meta.kind === 'audio' ? 'audio' : meta.kind === 'image' ? 'image' : 'book')));
    cover.appendChild(el('span', 'graded-cover-title', meta.title));
    cover.appendChild(el('span', 'graded-cover-brand', 'On this device · offline'));
    cover.setAttribute('aria-label',
      (meta.kind === 'audio' ? 'Listen to ' : 'Open ') + meta.title);
    cover.addEventListener('click', function () { openImportedBook(meta); });
    card.appendChild(cover);
    var body = el('div', 'novel-body');
    if (meta.author) body.appendChild(el('p', 'muted small graded-about', meta.author));
    body.appendChild(el('p', 'muted small graded-about',
      meta.kind === 'audio'
        ? (meta.album ? meta.album + ' · ' : '') +
          (meta.durationSec ? formatDuration(meta.durationSec) + ' · ' : '') +
          (meta.tracks && meta.tracks.length
            ? meta.tracks.length + ' chapters · ' : '') + 'listening, on this device'
        : meta.kind === 'pages'
          ? meta.pageCount + ' pages · page reader, on this device'
          : meta.kind === 'image'
            ? meta.width + '×' + meta.height + ' · image preview (no OCR)'
            : meta.chapterCount + ' chapters · ' + meta.totalSentences +
              ' sentences · Spanish → English (offline help)'));
    body.appendChild(el('p', 'muted small graded-continue',
      pct >= 100 ? 'Finished · 100%'
        : (pct > 0 ? 'Continue · ' + pct + '% ' +
            (meta.kind === 'audio' ? 'listened' : 'read')
          : 'Not started yet')));
    var bar = el('div', 'progress');
    var fill = el('div', 'progress-fill');
    fill.style.width = pct + '%';
    bar.appendChild(fill);
    body.appendChild(bar);
    /* Shelf, in Free Reading's own vocabulary (reading / finished /
       set aside): the same store and item id the timer uses for an
       imported book, so the two never disagree. Marking a book
       logs no minutes and asks nothing of the reader — finished
       and set-aside books simply rest below Reading in Next to
       Read. Tap the lit chip again to take it off the shelf. */
    if (fr()) {
      var shelfRow = el('div', 'imported-shelf');
      shelfRow.appendChild(el('span', 'muted small', 'Shelf:'));
      var shelfNote = el('p', 'muted small imported-shelf-note');
      shelfNote.setAttribute('aria-live', 'polite');
      var paintShelf = function () {
        var cur = fr().shelfStatus(frLoad(), meta.id);
        shelfRow.querySelectorAll('button[data-shelf-status]').forEach(function (b) {
          var on = b.getAttribute('data-shelf-status') === cur;
          b.classList.toggle('graded-chip-on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        shelfNote.textContent = !cur
          ? 'Not on a shelf yet. Wherever it rests, there is nothing to keep up.'
          : fr().shelfDemoted(cur)
            ? fr().shelfLabel(cur) + ' — it rests below your Reading books in ' +
              'Next to Read. Re-read it any time; your place is kept.'
            : 'Reading — it stays up in Next to Read.';
      };
      fr().SHELF.forEach(function (s) {
        var chip = el('button', 'btn small graded-chip', s.label);
        chip.type = 'button';
        chip.setAttribute('data-shelf-status', s.status);
        chip.setAttribute('aria-label',
          'Put “' + meta.title + '” on the ' + s.label + ' shelf');
        chip.addEventListener('click', function () {
          if (!chip.isConnected) return;
          var safe = window.AnFSpanishSafe;
          if (!safe || !safe.shouldPersist()) {
            shelfNote.textContent = safe
              ? 'Private session: shelf changes are not saved. Turn Private off to change your shelf.'
              : 'Shelf changes are unavailable because the privacy setting could not be checked.';
            return;
          }
          var state = frLoad();
          var cur = fr().shelfStatus(state, meta.id);
          fr().setShelf(state, meta.id, cur === s.status ? null : s.status,
            Date.now());
          frSave();
          paintShelf();
        });
        shelfRow.appendChild(chip);
      });
      body.appendChild(shelfRow);
      body.appendChild(shelfNote);
      paintShelf();
    }
    var row = el('div', 'imported-actions');
    var read = el('button', 'btn primary',
      meta.kind === 'audio'
        ? (pct > 0 && pct < 100 ? 'Continue listening' : 'Listen')
        : pct > 0 && pct < 100 ? 'Continue reading'
        : meta.kind === 'image' ? 'View' : 'Read');
    read.type = 'button';
    read.addEventListener('click', function () { openImportedBook(meta); });
    row.appendChild(read);
    var del = el('button', 'btn small imported-delete', 'Delete from device');
    del.type = 'button';
    del.addEventListener('click', function () {
      if (!window.confirm('Delete "' + meta.title + '" from this device? ' +
          'The imported copy and its reading progress will be removed.')) return;
      del.disabled = true;
      bookImport().store().remove(meta.id).then(function () {
        var saved = storeGet('anf-spanish-story-progress', {});
        Object.keys(saved).forEach(function (k) {
          if (k.indexOf('imported-' + meta.id) === 0) delete saved[k];
        });
        storeSet('anf-spanish-story-progress', saved);
        if (fr()) {
          var state = frLoad();
          if (fr().removeImportedShelf(state, meta.id)) {
            frLive = false;
            frNotice = 'The deleted book’s timer was discarded. Nothing was logged.';
          }
          frSave();
        }
        renderStories();
      }).catch(function () { del.disabled = false; });
    });
    row.appendChild(del);
    body.appendChild(row);
    card.appendChild(body);
    return card;
  }
  function openImportedBook(meta) {
    var BI = bookImport();
    if (!BI) return;
    var token = ++importedOpenToken, generation = importedGeneration();
    BI.store().get(meta.id).then(function (rec) {
      if (token !== importedOpenToken || !$('view-stories').classList.contains('active')) return;
      if (rec.meta.kind && rec.meta.kind !== 'text') {
        openImportedMedia(rec, generation, token);
        return;
      }
      if (!rec.chapters || !rec.chapters.length) {
        window.alert('That imported book has no readable chapters on this device. Delete it and import it again.');
        renderStories();
        return;
      }
      var p = rec.meta.progress || {};
      var chapter = Math.min(Math.max(p.chapter || 0, 0), rec.chapters.length - 1);
      var sentence = Math.min(Math.max(p.sentence || 0, 0), rec.chapters[chapter].sentences.length);
      // A normal-origin local mark may have been saved before a Private
      // transition invalidated its pending library transaction. Read the
      // existing ordinary local position only; do not create a new write.
      var furthest = importedDoneSentences(rec, chapter, sentence);
      rec.chapters.forEach(function (c, i) {
        var pos = storyProgress({ id: 'imported-' + rec.meta.id + '-' + i }).sentence || 0;
        pos = Math.min(Math.max(pos, 0), c.sentences.length);
        if (!pos) return;
        var done = importedDoneSentences(rec, i, pos);
        if (done > furthest) { furthest = done; chapter = i; sentence = pos; }
      });
      openImportedChapter(rec, chapter, sentence, generation, token);
    }).catch(function (e) {
      if (token !== importedOpenToken) return;
      window.alert((e && e.message) ? e.message : 'That book could not be opened.');
      renderStories();
    });
  }

  var importedMediaUrls = [];
  function revokeImportedMediaUrls() {
    importedMediaUrls.forEach(function (u) {
      try { URL.revokeObjectURL(u); } catch (e) {}
    });
    importedMediaUrls = [];
  }
  function mediaObjectUrl(data, mime) {
    var url = URL.createObjectURL(new Blob([data], { type: mime || '' }));
    importedMediaUrls.push(url);
    return url;
  }
  function saveImportedMediaProgress(rec, pseudo, progress) {
    if (!importedReaderCanSave(pseudo)) { importedPrivacyNotice(); return; }
    importedPendingProgress[rec.meta.id] = { id: rec.meta.id,
      progress: progress, generation: pseudo.importedGeneration };
    if (!importedFlushWired && typeof window !== 'undefined') {
      importedFlushWired = true;
      window.addEventListener('pagehide', flushImportedProgress);
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') flushImportedProgress();
      });
    }
    if (importedProgressTimer) clearTimeout(importedProgressTimer);
    importedProgressTimer = setTimeout(flushImportedProgress, 600);
  }
  function openImportedMedia(rec, generation, token) {
    if (token !== importedOpenToken) return;
    stopListenAll();
    revokeImportedMediaUrls();
    var meta = rec.meta, payload = rec.payload;
    var pseudo = {
      id: 'imported-' + meta.id, title: meta.title, level: meta.format,
      place: meta.title, imported: true,
      importedGeneration: generation, importedToken: token,
      sentences: [], es: '', en: ''
    };
    currentStory = pseudo;
    $('story-list').hidden = true;
    var reader = $('story-reader');
    reader.hidden = false;
    $('graded-levels').hidden = true;
    if ($('graded-vocab')) $('graded-vocab').hidden = true;
    $('story-level').textContent = meta.title + ' · ' + meta.format +
      ' · your imported ' +
      (meta.kind === 'audio' ? 'audio' : meta.kind === 'image' ? 'image' : 'book') +
      ' · on this device';
    var offReader = $('graded-offline');
    offReader.hidden = false;
    offReader.innerHTML = '';
    offReader.appendChild(el('span', 'graded-offline-ok',
      'On this device ✓ · imported ' + meta.format + ', works offline'));
    var positionNotice = el('p', 'muted small');
    positionNotice.id = 'imported-position-notice';
    positionNotice.setAttribute('role', 'status');
    offReader.appendChild(positionNotice);
    importedPrivacyNotice();
    $('story-title').textContent = meta.title;
    var enP = $('story-en');
    enP.hidden = true;
    if ($('story-translate')) $('story-translate').hidden = true;
    if ($('story-listen')) $('story-listen').hidden = true;
    var textP = $('story-text');
    textP.innerHTML = '';
    var sents = $('story-sentences');
    sents.innerHTML = '';
    var extra = $('graded-extra');
    extra.hidden = false;
    extra.innerHTML = '';
    if (!payload) {
      textP.appendChild(el('p', 'muted',
        'That imported file has no playable/viewable copy on this ' +
        'device. Delete it and import it again.'));
      scrollToEl(reader, 'start');
      return;
    }
    if (meta.kind === 'audio' && payload.data) {
      var note = el('p', 'muted small',
        (meta.author ? meta.author + ' · ' : '') +
        (meta.album ? meta.album + ' · ' : '') +
        (meta.durationSec ? formatDuration(meta.durationSec) + ' · ' : '') +
        'Listening position is kept on this device; nothing is uploaded.');
      textP.appendChild(note);
      var audio = document.createElement('audio');
      audio.className = 'imported-audio';
      audio.controls = true;
      audio.preload = 'metadata';
      audio.src = mediaObjectUrl(payload.data, payload.mime || meta.mime);
      audio.setAttribute('aria-label', 'Play ' + meta.title);
      extra.appendChild(audio);
      var speedRow = el('div', 'imported-media-row');
      speedRow.appendChild(el('span', 'muted small', 'Speed:'));
      [0.75, 1, 1.25, 1.5].forEach(function (rate) {
        var b = el('button', 'btn small', rate + '×');
        b.type = 'button';
        b.addEventListener('click', function () { audio.playbackRate = rate; });
        speedRow.appendChild(b);
      });
      extra.appendChild(speedRow);
      var savedPos = (meta.progress && meta.progress.positionSec) || 0;
      var lastSaved = 0;
      function savePos() {
        if (!isFinite(audio.currentTime)) return;
        saveImportedMediaProgress(rec, pseudo, {
          positionSec: Math.round(audio.currentTime * 10) / 10,
          durationSec: isFinite(audio.duration) && audio.duration
            ? Math.round(audio.duration * 10) / 10 : meta.durationSec || 0,
          doneSentences: 0
        });
      }
      audio.addEventListener('loadedmetadata', function () {
        if (savedPos > 5 && (!audio.duration || savedPos < audio.duration - 5)) {
          try { audio.currentTime = savedPos; } catch (e) {}
          note.textContent += ' Resumed at ' + formatDuration(savedPos) + '.';
        }
      });
      audio.addEventListener('timeupdate', function () {
        if (Math.abs(audio.currentTime - lastSaved) >= 5) {
          lastSaved = audio.currentTime;
          savePos();
        }
      });
      audio.addEventListener('pause', savePos);
      audio.addEventListener('ended', savePos);
      audio.addEventListener('error', function () {
        note.textContent = 'This device/browser cannot play this ' +
          meta.format + ' file (codec not supported here). The file ' +
          'is kept on your shelf; try another device or convert it ' +
          'to MP3/M4A.';
      }, true);
      if (meta.tracks && meta.tracks.length) {
        extra.appendChild(el('h4', null, 'Chapters'));
        var list = el('div', 'imported-track-list');
        meta.tracks.forEach(function (track, i) {
          var b = el('button', 'btn small imported-track',
            (i + 1) + '. ' + track.title + ' · ' +
            formatDuration(track.startSec));
          b.type = 'button';
          b.addEventListener('click', function () {
            try { audio.currentTime = track.startSec; } catch (e) {}
            audio.play().catch(function () {});
          });
          list.appendChild(b);
        });
        extra.appendChild(list);
      }
    } else if (meta.kind === 'image' && payload.data) {
      textP.appendChild(el('p', 'muted small',
        meta.width + '×' + meta.height + ' · Image preview only — ' +
        'this app does not run OCR, so no text is extracted or ' +
        'invented from the picture.'));
      var img = document.createElement('img');
      img.className = 'imported-image';
      img.alt = meta.title;
      img.src = mediaObjectUrl(payload.data, payload.mime || meta.mime);
      extra.appendChild(img);
      var zoom = el('button', 'btn small', 'Zoom to full width');
      zoom.type = 'button';
      zoom.addEventListener('click', function () {
        var on = img.classList.toggle('imported-image-zoom');
        zoom.textContent = on ? 'Fit to screen' : 'Zoom to full width';
      });
      extra.appendChild(zoom);
      saveImportedMediaProgress(rec, pseudo,
        { viewed: true, doneSentences: 0 });
    } else if (meta.kind === 'pages' && payload.pages && payload.pages.length) {
      var page = Math.min(Math.max(
        (meta.progress && meta.progress.page) || 0, 0),
        payload.pages.length - 1);
      var pageNote = el('p', 'muted small', '');
      textP.appendChild(pageNote);
      var pageImg = document.createElement('img');
      pageImg.className = 'imported-image imported-page';
      extra.appendChild(pageImg);
      var nav = el('div', 'imported-media-row');
      var prev = el('button', 'btn small', '← Previous page');
      prev.type = 'button';
      var next = el('button', 'btn primary small', 'Next page →');
      next.type = 'button';
      var label = el('span', 'muted small imported-page-label', '');
      nav.appendChild(prev);
      nav.appendChild(label);
      nav.appendChild(next);
      extra.appendChild(nav);
      var pageUrl = null;
      function showPage(n) {
        page = Math.min(Math.max(n, 0), payload.pages.length - 1);
        var pg = payload.pages[page];
        if (pageUrl) {
          try { URL.revokeObjectURL(pageUrl); } catch (e) {}
          importedMediaUrls = importedMediaUrls.filter(function (u) {
            return u !== pageUrl;
          });
        }
        pageUrl = mediaObjectUrl(pg.data, pg.mime);
        pageImg.src = pageUrl;
        pageImg.alt = meta.title + ', page ' + (page + 1) +
          ' of ' + payload.pages.length;
        label.textContent = 'Page ' + (page + 1) + ' of ' +
          payload.pages.length;
        pageNote.textContent = 'Page-image reading · ' + pg.width + '×' +
          pg.height + ' · your place is kept on this device.';
        prev.disabled = page === 0;
        next.disabled = page === payload.pages.length - 1;
        saveImportedMediaProgress(rec, pseudo,
          { page: page, doneSentences: 0 });
      }
      prev.addEventListener('click', function () { showPage(page - 1); });
      next.addEventListener('click', function () { showPage(page + 1); });
      showPage(page);
    } else {
      textP.appendChild(el('p', 'muted',
        'That imported file cannot be opened in this build.'));
    }
    scrollToEl(reader, 'start');
  }
  function importedDoneSentences(rec, chapterIdx, sentenceIdx) {
    var done = 0;
    for (var i = 0; i < chapterIdx && i < rec.chapters.length; i++) {
      done += rec.chapters[i].sentences.length;
    }
    return done + Math.min(sentenceIdx, rec.chapters[chapterIdx].sentences.length);
  }
  function saveImportedProgress(rec, chapterIdx, sentenceIdx, pseudo) {
    if (!importedReaderCanSave(pseudo)) return;
    var progress = { chapter: chapterIdx, sentence: sentenceIdx,
      doneSentences: importedDoneSentences(rec, chapterIdx, sentenceIdx) };
    var queued = importedPendingProgress[rec.meta.id];
    var existing = queued && queued.generation === pseudo.importedGeneration
      ? queued.progress : (rec.meta.progress || {});
    if ((existing.doneSentences || 0) > progress.doneSentences) return; /* furthest point wins */
    importedPendingProgress[rec.meta.id] = { id: rec.meta.id, progress: progress,
      generation: pseudo.importedGeneration };
    if (!importedFlushWired && typeof window !== 'undefined') {
      importedFlushWired = true;
      window.addEventListener('pagehide', flushImportedProgress);
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') flushImportedProgress();
      });
    }
    if (importedProgressTimer) clearTimeout(importedProgressTimer);
    importedProgressTimer = setTimeout(flushImportedProgress, 600);
  }
  function openImportedChapter(rec, chapterIdx, keepSentence, generation, token) {
    if (token !== importedOpenToken) return;
    stopListenAll();
    var chapter = rec.chapters[chapterIdx];
    if (!chapter) return;
    var pseudo = {
      id: 'imported-' + rec.meta.id + '-' + chapterIdx,
      title: chapter.title,
      level: rec.meta.format,
      place: rec.meta.title,
      imported: true,
      importedGeneration: generation, importedToken: token,
      sentences: chapter.sentences.map(function (s) {
        return typeof s === 'string'
          ? { es: s, en: '', lang: '' }
          : { es: s.es || '', en: s.lang === 'en' ? '' : (s.en || ''),
              lang: s.lang || '' };
      }),
      es: chapter.sentences.map(function (s) {
        return typeof s === 'string' ? s : (s.lang === 'en' ? '' : (s.es || ''));
      }).join(' '),
      en: ''
    };
    currentStory = pseudo;
    gradedReadPlace = Math.min(keepSentence || 0, pseudo.sentences.length);
    $('story-list').hidden = true;
    var reader = $('story-reader');
    reader.hidden = false;
    if ($('story-listen')) $('story-listen').hidden = false;
    if ($('story-translate')) $('story-translate').hidden = false;
    if (importedReaderCanSave(pseudo)) {
      recordStoryOpen(pseudo.id);
      recordActivity('reading', 1);
    }
    $('graded-levels').hidden = true;
    if ($('graded-vocab')) $('graded-vocab').hidden = true;
    $('story-level').textContent = rec.meta.title + ' · chapter ' +
      (chapterIdx + 1) + ' of ' + rec.chapters.length +
      ' · your imported book · Spanish → English';
    var offReader = $('graded-offline');
    offReader.hidden = false;
    offReader.innerHTML = '';
    offReader.appendChild(el('span', 'graded-offline-ok',
      'On this device ✓ · imported book, reads offline'));
    var positionNotice = el('p', 'muted small');
    positionNotice.id = 'imported-position-notice';
    positionNotice.setAttribute('role', 'status');
    offReader.appendChild(positionNotice);
    importedPrivacyNotice();
    $('story-title').textContent = chapter.title;
    var enP = $('story-en');
    enP.textContent = 'English help for your book stays on this device: ' +
      'tap EN under a sentence for the book\'s own translation when it ' +
      'has one (labelled "From your book"), otherwise an offline ' +
      'dictionary gloss, word by word. English lines from a bilingual ' +
      'book are labelled English. Nothing from your book is sent ' +
      'online for translation.';
    enP.hidden = true;
    $('story-translate').textContent = 'About English help';
    function markRead(n) {
      if (!importedReaderCurrent(pseudo)) return;
      var done = Math.max(storyProgress(pseudo).sentence || 0, n);
      if (!importedReaderCanSave(pseudo)) { importedPrivacyNotice(); return; }
      saveStoryProgress(pseudo, { sentence: done });
      updateStoryProgress(pseudo, done);
      saveImportedProgress(rec, chapterIdx, done, pseudo);
      return done;
    }
    var textP = $('story-text');
    textP.innerHTML = '';
    pseudo.sentences.forEach(function (s, i) {
      var line = el('span', 'graded-line' +
        (s.lang ? ' imported-en-line' : ''));
      if (s.lang === 'en' || s.lang === 'mixed') {
        /* English/mixed line: plain muted text, labelled, never
           tap-glossed or read as Spanish. */
        line.appendChild(document.createTextNode(s.es + ' '));
        line.appendChild(el('span', 'imported-lang-label',
          s.lang === 'en' ? 'English' : 'Mixed ES/EN'));
        textP.appendChild(line);
        return;
      }
      line.appendChild(tokenizeStory(s.es, pseudo));
      var en = el('span', 'graded-en muted');
      en.hidden = true;
      var reveal = el('button', 'btn small graded-reveal', 'EN');
      reveal.type = 'button';
      reveal.setAttribute('aria-label', s.en
        ? 'Show the book\'s own English for sentence ' + (i + 1)
        : 'Show offline English gloss for sentence ' + (i + 1));
      reveal.addEventListener('click', function () {
        if (en.hidden && !en.textContent) {
          en.textContent = s.en
            ? ' — From your book: ' + s.en
            : ' — ' + offlineGloss(s.es, pseudo);
        }
        en.hidden = !en.hidden;
        reveal.textContent = en.hidden ? 'EN' : 'Hide';
        if (!en.hidden) markRead(i + 1);
      });
      line.appendChild(document.createTextNode(' '));
      line.appendChild(reveal);
      line.appendChild(en);
      textP.appendChild(line);
    });
    if (gradedPlaceObserver) gradedPlaceObserver.disconnect();
    if (window.IntersectionObserver) {
      gradedPlaceObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting || currentStory !== pseudo) return;
          var n = Number(e.target.getAttribute('data-sentence')) || 0;
          if (n > gradedReadPlace) {
            gradedReadPlace = n;
            if (n > (storyProgress(pseudo).sentence || 0)) markRead(n);
          }
        });
      }, { rootMargin: '-35% 0px -60% 0px' });
      textP.querySelectorAll('.graded-line').forEach(function (line, i) {
        line.setAttribute('data-sentence', String(i + 1));
        gradedPlaceObserver.observe(line);
      });
    }
    var extra = $('graded-extra');
    extra.hidden = false;
    extra.innerHTML = '';
    extra.appendChild(el('h4', null, 'Chapters'));
    var select = el('select', 'imported-chapter-select');
    select.setAttribute('aria-label', 'Choose a chapter');
    rec.chapters.forEach(function (c, i) {
      var opt = el('option', null, (i + 1) + '. ' + c.title);
      opt.value = String(i);
      select.appendChild(opt);
    });
    select.value = String(chapterIdx);
    select.addEventListener('change', function () {
      if (importedReaderCurrent(pseudo)) openImportedChapter(rec, Number(select.value), 0, generation, token);
    });
    extra.appendChild(select);
    var nav = el('div', 'novel-nav');
    if (chapterIdx > 0) {
      var prevBtn = el('button', 'btn small',
        '← ' + rec.chapters[chapterIdx - 1].title);
      prevBtn.type = 'button';
      prevBtn.addEventListener('click', function () {
        if (importedReaderCurrent(pseudo)) openImportedChapter(rec, chapterIdx - 1, 0, generation, token);
      });
      nav.appendChild(prevBtn);
    }
    if (chapterIdx < rec.chapters.length - 1) {
      var nextBtn = el('button', 'btn primary small',
        'Next chapter — ' + rec.chapters[chapterIdx + 1].title + ' →');
      nextBtn.type = 'button';
      nextBtn.addEventListener('click', function () {
        if (!importedReaderCurrent(pseudo)) return;
        markRead(pseudo.sentences.length);
        openImportedChapter(rec, chapterIdx + 1, 0, generation, token);
      });
      nav.appendChild(nextBtn);
    } else {
      nav.appendChild(el('p', 'muted small graded-continue',
        'Fin — last chapter of your book.'));
    }
    extra.appendChild(nav);
    resetStoryListenLabel();
    $('story-listen').onclick = function () {
      var blocks = document.querySelectorAll('#story-sentences .sentence-block');
      var storyBtn = $('story-listen'); setPlaying(storyBtn, true);
      var speakList = pseudo.sentences.map(function (s, idx) {
        return { text: s.es, idx: idx, lang: s.lang };
      }).filter(function (x) { return !x.lang; });
      if (!speakList.length) {
        setPlaying(storyBtn, false);
        storyBtn.textContent = 'No Spanish lines';
        return;
      }
      speakSeq(speakList.map(function (x) { return x.text; }), 'es-ES', null, function (i) {
        if (currentStory !== pseudo) return;
        var idx = speakList[i].idx;
        setPlaying(storyBtn, true);
        blocks.forEach(function (x) { x.classList.remove('playing'); });
        if (blocks[idx]) { blocks[idx].classList.add('playing'); preserveHighlight = blocks[idx]; scrollToEl(blocks[idx], 'nearest'); }
        markRead(idx + 1);
      }, function (ok) { blocks.forEach(function (x) { x.classList.remove('playing'); }); if (playingBtn) setPlaying(playingBtn, false);
        if (ok === false) storyBtn.textContent = 'No on-device voice'; }, true);
    };
    var sents = $('story-sentences');
    sents.innerHTML = '';
    pseudo.sentences.forEach(function (s, sIdx) {
      var wrapB = el('div', 'sentence-block');
      var row = el('div', 'listen-row');
      row.appendChild(el('span', 'w', s.es));
      var ten = el('span', 't');
      ten.hidden = true;
      row.appendChild(ten);
      if (s.lang === 'en' || s.lang === 'mixed') {
        row.appendChild(el('span', 'imported-lang-label',
          s.lang === 'en' ? 'English' : 'Mixed ES/EN'));
        wrapB.classList.add('imported-en-line');
      } else {
        var eb = el('button', 'btn small', 'EN');
        eb.type = 'button';
        eb.addEventListener('click', function () {
          if (ten.hidden && !ten.textContent) {
            ten.textContent = s.en
              ? '— From your book: ' + s.en
              : '— ' + offlineGloss(s.es, pseudo);
          }
          ten.hidden = !ten.hidden;
          eb.textContent = ten.hidden ? 'EN' : 'Hide';
          if (!ten.hidden) markRead(sIdx + 1);
        });
        row.appendChild(eb);
      }
      var lb = el('button', 'btn small', 'Listen');
      lb.type = 'button';
      lb.addEventListener('click', function () {
        document.querySelectorAll('.sentence-block.playing').forEach(function (x) { x.classList.remove('playing'); });
        wrapB.classList.add('playing'); preserveHighlight = wrapB;
        if (speak(s.es, s.lang === 'en' ? 'en-US' : 'es-ES', null, function () { wrapB.classList.remove('playing'); }, true) === false) {
          lb.textContent = 'No on-device voice'; wrapB.classList.remove('playing');
        } else {
          markRead(sIdx + 1);
        }
      });
      row.appendChild(lb);
      /* No Spanish grammar breakdown for English/mixed lines. */
      if (!s.lang) {
        var bb = el('button', 'btn small', 'Break down');
        bb.type = 'button';
        bb.addEventListener('click', function () { toggleSentenceBreakdown(wrapB, s, pseudo, bb); });
        row.appendChild(bb);
      }
      wrapB.appendChild(row);
      sents.appendChild(wrapB);
    });
    wireReaderTools(pseudo);
    updateStoryProgress(pseudo, storyProgress(pseudo).sentence || 0);
    if (keepSentence && keepSentence > 1) {
      var lines = textP.querySelectorAll('.graded-line');
      var here = lines[Math.min(keepSentence, lines.length) - 1];
      if (here) {
        here.classList.add('graded-line-here');
        scrollToEl(here, 'center');
        return;
      }
    }
    scrollToEl(reader, 'start');
  }

  /* ----- FSRS (simplified) -----
     A simplified form of the published FSRS scheduler (Jarrett Ye et al.).
     Retrievability R(t, S) = (1 + t / (9·S))^-1 is the published formula;
     the next interval targets 90% retrievability: I = 9·S·(1/0.9 − 1) ≈ S.
     Difficulty and stability updates below are a small approximation of the
     published FSRS-5 update rules, not the fitted parameters — good enough
     for a personal deck, and honest about it. States are New → Not Yet → Solid. */
  function fsrsGet() { return storeGet('anf-spanish-fsrs', {}); }
  function fsrsAdd(wordEs, wordEn, write) {
    var key = norm(wordEs);
    var all = fsrsGet();
    if (all[key]) return all[key];
    all[key] = { lemma: wordEs, en: wordEn || '', state: 'new', stability: 0, difficulty: 5, due: Date.now(), reps: 0, lapses: 0, added: Date.now() };
    if (write) { if (!write('anf-spanish-fsrs', all)) return null; }
    else storeSet('anf-spanish-fsrs', all);
    return all[key];
  }
  /* Read Room hook: the reading card (app/read-room.js) reuses the
     same offline dictionary, FSRS deck and voice as the story
     reader, instead of forking them. Lookup returns plain data;
     addToReview is the same save the word sheet performs. */
  if (typeof window !== 'undefined') {
    window.AnFSpanishHook = {
      lookup: function (word) {
        var found = lookupWithForm(word);
        if (!found || !found.entry) return null;
        return { es: found.entry.es, en: found.entry.en, formOf: found.formOf || null };
      },
      /* Fail-closed: a private session (or a missing guard) never
         writes the durable deck through this hook. */
      addToReview: function (es, en) {
        var safe = window.AnFSpanishSafe;
        if (!safe || typeof safe.shouldPersist !== 'function' ||
            !safe.shouldPersist()) return null;
        return fsrsAdd(es, en);
      },
      /* Pasted/reading text is never uploaded: on-device voice
         only, refusal (false) propagated to the caller. */
      speak: function (text, onEnd) {
        return speak(text, 'es-ES', null, onEnd || null, true);
      }
    };
  }
  function fsrsRetrievability(elapsedDays, stability) {
    if (stability <= 0) return 1;
    return 1 / (1 + elapsedDays / (9 * stability));
  }
  function fsrsApply(node, grade, now) {
    /* grade: 1 Again, 2 Hard, 3 Good, 4 Easy. Returns the new node. */
    var S = node.stability, D = node.difficulty;
    if (node.reps === 0) {
      S = [0.4, 1.2, 3.2, 15.0][grade - 1];
      D = 5 + (grade === 1 ? 1.5 : grade === 2 ? 0.5 : grade === 3 ? 0 : -0.5);
    } else {
      var elapsed = Math.max(0, (now - (node.lastReviewed || node.due)) / 86400000);
      var R = fsrsRetrievability(elapsed, S);
      if (grade === 1) {
        S = Math.max(0.1, S * 0.25);
        D = Math.min(10, D + 0.8);
        node.lapses++;
      } else {
        var growth = grade === 2 ? 1.35 : grade === 3 ? 2.2 : 3.1;
        S = Math.max(0.1, S * growth * (0.75 + 0.5 * R));
        D = Math.max(1, Math.min(10, D + (grade === 2 ? 0.3 : grade === 3 ? -0.1 : -0.4)));
      }
    }
    node.stability = S;
    node.difficulty = D;
    node.reps++;
    node.lastReviewed = now;
    node.lastGrade = grade;
    if (grade === 1) {
      node.state = 'learning';
      node.due = now + 10 * 60000; /* learning step: back in 10 minutes */
    } else {
      node.state = S >= 3 ? 'review' : 'learning';
      var intervalDays = 9 * S * (1 / 0.9 - 1); /* ≈ S days at 90% target */
      node.due = now + Math.max(1, intervalDays) * 86400000;
    }
    return node;
  }
  function fsrsIntervalLabel(node, grade) {
    var copy = JSON.parse(JSON.stringify(node));
    fsrsApply(copy, grade, Date.now());
    var mins = Math.round((copy.due - Date.now()) / 60000);
    if (mins < 60) return mins + ' min';
    var days = (copy.due - Date.now()) / 86400000;
    if (days < 1) return Math.round(mins / 60) + ' h';
    return Math.round(days) + 'd';
  }
  function fsrsMastery(node) {
    if (node.reps === 0) return 'New';
    if (node.state === 'review' && node.stability >= 3) return 'Solid';
    return 'Not Yet';
  }
  function fsrsSeedFromLearned() {
    var all = fsrsGet();
    var changed = false;
    var learned = learnedSet();
    Object.keys(learned).forEach(function (k) {
      if (!all[k]) {
        var e = state.byEs[k];
        all[k] = { lemma: e ? e.es : k, en: e ? e.en : '', state: 'new', stability: 0, difficulty: 5, due: Date.now(), reps: 0, lapses: 0, added: Date.now() };
        changed = true;
      }
    });
    if (changed) storeSet('anf-spanish-fsrs', all);
  }


  /* ----- home loop + cards split + analytics -----
     One connected loop on Home: continue reading, today's streak and
     words, next story, then the same three card queues as Review.
     Every count comes from the on-device stores (FSRS deck, graded
     progress, streaks, activity log) — nothing is invented, and a
     fresh profile is welcomed with a suggested story but never has
     vocabulary cards written for it — installs start empty, so the
     empty-deck vocabulary restore works until the reader saves a
     word of their own.
     The cards/analytics pattern is reusable in AnFBooks later;
     see docs/graded-stories-harvest.md. */
  function activityGet() {
    var a = storeGet('anf-spanish-activity', null);
    if (!a || typeof a !== 'object' || Array.isArray(a)) a = {};
    if (!a.__backfilled) {
      /* One-time honest backfill from dated evidence the app already
         kept: weekly points days, stories opened, badges earned,
         streak dates, saved chains. Marks days active only — it does
         not invent counts for those days. */
      var mark = function (d) {
        if (!d || !/^\d{4}-\d{2}-\d{2}$/.test(d) || a[d] || d > todayKey()) return;
        var dt = new Date(d + 'T12:00:00');
        if (isNaN(dt) || dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' +
            String(dt.getDate()).padStart(2, '0') !== d) return; /* impossible date */
        a[d] = { backfilled: true };
      };
      var w = storeGet('anf-spanish-week', {});
      Object.keys((w && w.days) || {}).forEach(mark);
      var opened = storeGet('anf-spanish-stories', {});
      Object.keys((opened && opened.opened) || {}).forEach(function (k) { mark(opened.opened[k]); });
      var lv = storeGet('anf-spanish-levels', {});
      Object.keys((lv && lv.badges) || {}).forEach(function (k) { mark(lv.badges[k]); });
      var s = streaksGet(); mark(s.lastVisit); mark(s.lastRetrieval);
      (storeGet('anf-spanish-chains', []) || []).forEach(function (c) { if (c) mark(c.date); });
      var ch = storeGet('anf-spanish-challenge', {}); if (ch && ch.done) mark(ch.date);
      a.__backfilled = true;
      storeSet('anf-spanish-activity', a);
    }
    return a;
  }
  function recordActivity(kind, n) {
    var a = activityGet();
    var t = todayKey();
    if (!a[t] || typeof a[t] !== 'object') a[t] = {};
    a[t][kind] = (a[t][kind] || 0) + (n || 1);
    storeSet('anf-spanish-activity', a);
  }
  function activeDays() {
    return Object.keys(activityGet()).filter(function (k) { return /^\d{4}-\d{2}-\d{2}$/.test(k); });
  }
  function startCardQueue(kind) {
    reviewMode = 'cards';
    reviewSession = { queue: buildCardQueue(kind), i: 0, done: 0 };
    if (reviewSession.queue.length) { showView('review'); return; }
    reviewSession = null;
    showView('review');
    var body = $('review-body');
    if (body) {
      body.innerHTML = '';
      body.appendChild(el('p', null, kind === 'practice'
        ? 'Nothing due for practice right now — practised words come back when your memory needs them.'
        : 'No new words waiting. Read a story and tap a word to save it here.'));
      var go = el('button', 'btn primary', 'Read a story');
      go.type = 'button';
      go.addEventListener('click', function () { showView('stories'); });
      body.appendChild(go);
    }
  }
  function loopTile(title, count, sub, onTap) {
    var b = el('button', 'loop-tile');
    b.type = 'button';
    b.appendChild(el('span', 'loop-tile-count', String(count)));
    b.appendChild(el('span', 'loop-tile-title', title));
    b.appendChild(el('span', 'loop-tile-sub muted small', sub));
    b.addEventListener('click', onTap);
    return b;
  }
  function cardsTiles(showEmpty) {
    var c = reviewCounts();
    var row = el('div', 'loop-tiles');
    if (c.fresh) row.appendChild(loopTile('New words', c.fresh, 'from stories', function () { startCardQueue('learn'); }));
    if (c.practice) row.appendChild(loopTile('Practice', c.practice, 'due now', function () { startCardQueue('practice'); }));
    if (c.gameWords) row.appendChild(loopTile('Games', c.gameWords, 'your words', function () {
      reviewMode = 'game'; ownGame = null; showView('review');
    }));
    if (!row.children.length) {
      if (!showEmpty) return null;
      row.appendChild(el('p', 'muted small', 'No cards yet — read a story and tap a word to save it.'));
    }
    return row;
  }
  function renderCardsSplit() {
    var wrap = $('cards-split');
    if (!wrap) return;
    wrap.innerHTML = '';
    var tiles = cardsTiles(true); if (tiles) wrap.appendChild(tiles);
  }
  function gradedPick() {
    /* Continue = most recently opened graded story with progress
       (saves from before timestamps existed fall back to list order);
       suggestion = first graded story not finished at its last level
       (or the daily rotation on a fresh profile). */
    var saved = gradedSaved();
    var cont = null, suggestion = null;
    var pool = GRADED.concat(NOVEL_CHAPTERS);
    pool.forEach(function (st) {
      if (!st || !st.levels || !Array.isArray(st.levels.A1)) return;
      var last = saved[st.id];
      var lv = (last && GRADED_LEVELS.indexOf(last.level) !== -1 &&
        Array.isArray(st.levels[last.level])) ? last.level : 'A1';
      var total = st.levels[lv].length;
      var done = Math.min(storyProgress(gradedPseudo(st, lv)).sentence || 0, total);
      var item = { st: st, level: lv, done: done, total: total,
        pct: total ? Math.round(done / total * 100) : 0, at: (last && last.at) || 0 };
      if (last && done > 0 && done < total && (!cont || item.at >= cont.at)) cont = item;
      if (!suggestion && done < total && (!cont || cont.st.id !== st.id)) suggestion = item;
    });
    if (cont && suggestion && suggestion.st.id === cont.st.id) suggestion = null;
    if (!suggestion && pool.length) {
      /* Daily rotation, but only ever an unfinished story — never
         present a finished story as next. */
      var start = daySeed('graded-next-' + todayKey()) % pool.length;
      for (var n = 0; n < pool.length && !suggestion; n++) {
        var st2 = pool[(start + n) % pool.length];
        if (!st2 || !st2.levels || !Array.isArray(st2.levels.A1)) continue;
        if (cont && cont.st.id === st2.id) continue;
        var last2 = saved[st2.id];
        var lv2 = (last2 && GRADED_LEVELS.indexOf(last2.level) !== -1) ? last2.level : 'A1';
        var done2 = storyProgress(gradedPseudo(st2, lv2)).sentence || 0;
        if (done2 < st2.levels[lv2].length) {
          suggestion = { st: st2, level: lv2, done: done2, total: st2.levels[lv2].length,
            pct: Math.round(done2 / st2.levels[lv2].length * 100), at: 0 };
        }
      }
    }
    return { cont: cont, suggestion: suggestion };
  }
  function renderHomeLoop() {
    var wrap = $('home-loop-body');
    if (!wrap) return;
    recordVisit();
    var c = reviewCounts();
    var s = streaksGet();
    var p = pointsGet();
    var pick = gradedPick();
    wrap.innerHTML = '';
    var stats = [];
    if (s.attend) stats.push('🔥 ' + s.attend + '-day streak');
    if (s.retrieval) stats.push('🎯 ' + s.retrieval + ' retrieval');
    if (c.total) stats.push(c.total + ' words');
    if (p.today) stats.push(p.today + ' points today');
    if (stats.length) wrap.appendChild(el('p', 'home-loop-today', stats.join(' · ')));
    var more = el('details', 'home-more');
    more.appendChild(el('summary', null, 'More ways to learn' + (c.practice ? ' · ' + c.practice + ' due' : '')));
    var primaryDone = false;
    function place(node) { if (!primaryDone) { wrap.appendChild(node); primaryDone = true; } else { if (node.classList) node.classList.remove('primary'); more.appendChild(node); } }
    if (pick.cont) {
      var contBtn = el('button', 'btn primary home-loop-continue',
        'Continue reading — ' + pick.cont.st.title + ' · ' + pick.cont.level + ' · ' + pick.cont.pct + '%');
      contBtn.type = 'button';
      (function (item) {
        contBtn.addEventListener('click', function () { showView('stories'); openGraded(item.st, item.level); });
      })(pick.cont);
      place(contBtn);
      var bar = el('div', 'progress');
      var fill = el('div', 'progress-fill');
      fill.style.width = pick.cont.pct + '%';
      bar.appendChild(fill);
      (primaryDone && contBtn.parentNode === wrap ? wrap : more).appendChild(bar);
    }
    if (SERIES && SERIES.books.length && (SERIES.books[0].chapters || []).length) {
      var book0 = SERIES.books[0], next0 = null;
      book0.chapters.forEach(function (ch) {
        if (!next0 && (storyProgress(seriesPseudo(book0, ch)).sentence || 0) < seriesSentences(ch).length) next0 = ch;
      });
      var bookDone = !next0;
      next0 = next0 || book0.chapters[0];
      var seriesBtn = el('button', 'btn primary home-loop-series',
        (bookDone ? 'Book finished ✓ · Reread — ' : 'Book · ') +
        'Level ' + book0.level + ' — ' + book0.title + ': ' + next0.title);
      seriesBtn.type = 'button';
      seriesBtn.addEventListener('click', function () { showView('stories'); openSeriesChapter(book0, next0); });
      place(seriesBtn);
    }
    if (pick.suggestion) {
      var sug = el('p', 'muted small home-loop-next');
      sug.appendChild(document.createTextNode((pick.cont ? 'Next story: ' : 'Start here: ') +
        pick.suggestion.st.title + ' (' + pick.suggestion.level + ') — ' + (pick.suggestion.st.about || '') + ' '));
      var sugBtn = el('button', 'btn small', pick.cont ? 'Read next' : 'Start reading');
      sugBtn.type = 'button';
      (function (item) {
        sugBtn.addEventListener('click', function () { showView('stories'); openGraded(item.st, item.level); });
      })(pick.suggestion);
      sug.appendChild(sugBtn);
      place(sug);
    }
    var tiles = cardsTiles(false); if (tiles) more.appendChild(tiles);
    var foot = el('p', 'muted small');
    var starter = storeGet('anf-spanish-starter', null);
    foot.appendChild(document.createTextNode(
      (starter && c.fresh ? 'Starter words from “' + starter.story + '” are in New words. ' : '') +
      'Saved words land in New words. '));
    var anBtn = el('button', 'linklike standalone', 'See your analytics');
    anBtn.type = 'button';
    anBtn.addEventListener('click', function () { showView('more'); });
    foot.appendChild(anBtn);
    more.appendChild(foot);
    if (more.children.length > 1) wrap.appendChild(more);
    renderTriageInbox();
    renderOfflineShare();
  }
  /* Review & reading inbox (app/triage-inbox.js): three piles from
     the real FSRS deck and graded-story progress. Confirm-first;
     opening Review or a story is the only action, nothing is
     deleted, archived or rescheduled. */
  function triageMayAct() {
    try { return !!(window.AnFSpanishSafe && window.AnFSpanishSafe.shouldPersist()); }
    catch (e) { return false; }
  }
  function triagePrivacyGeneration() {
    return window.AnFSpanishSafe && window.AnFSpanishSafe.privateSessionGeneration
      ? window.AnFSpanishSafe.privateSessionGeneration() : null;
  }
  function ownTriageSession(owner) {
    owner.triageOwned = true;
    owner.triageGeneration = triagePrivacyGeneration();
    return owner;
  }
  function triageOwnerAllowed(owner) {
    if (!owner || !owner.triageOwned) return true;
    if (owner.triageBlocked || !triageMayAct() ||
        (owner.triageGeneration !== null && owner.triageGeneration !== triagePrivacyGeneration())) {
      owner.triageBlocked = true;
      return false;
    }
    return true;
  }
  function triageReaderNotice() {
    var reader = $('story-reader'), notice = $('triage-reader-notice');
    if (!reader) return;
    if (!notice) {
      notice = el('p', 'muted small'); notice.id = 'triage-reader-notice';
      notice.setAttribute('role', 'status'); reader.prepend(notice);
    }
    notice.textContent = 'Private session changed — this inbox reading is not saving progress. Reopen from the inbox in normal mode to resume saving.';
  }
  function triageReadingAllowed(st) {
    if (st && st.triageOwned && (currentStory !== st || !$('view-stories').classList.contains('active'))) return false;
    if (triageOwnerAllowed(st)) return true;
    triageReaderNotice();
    return false;
  }
  window.addEventListener('anf-private-session-change', function () {
    if (currentStory && currentStory.triageOwned && !triageOwnerAllowed(currentStory) &&
        $('view-stories').classList.contains('active')) triageReaderNotice();
    if (reviewSession && reviewSession.triageOwned && !triageOwnerAllowed(reviewSession) &&
        $('view-review').classList.contains('active')) {
      var body = $('review-body');
      if (body) body.appendChild(el('p', 'muted small', 'Private session changed — this inbox review cannot save.'));
    }
  });
  function triageVisible() {
    var home = $('view-explore');
    return !!(home && home.classList.contains('active'));
  }
  function triageSnapshot() {
    var saved = gradedSaved(), targets = Object.create(null), reading = [];
    GRADED.concat(NOVEL_CHAPTERS).forEach(function (st) {
      if (!st || !st.levels || !Array.isArray(st.levels.A1)) return;
      var last = saved[st.id];
      var lv = (last && GRADED_LEVELS.indexOf(last.level) !== -1 &&
        Array.isArray(st.levels[last.level])) ? last.level : 'A1';
      var total = st.levels[lv].length;
      var done = Math.min(storyProgress(gradedPseudo(st, lv)).sentence || 0, total);
      if (!done) return;
      var id = st.id + ':' + lv;
      reading.push({ id: id, title: st.title + ' · ' + lv, at: (last && last.at) || 0,
        pct: total ? Math.round(done / total * 100) : 0 });
      targets[id] = { story: st, level: lv };
    });
    return { fsrs: fsrsGet(), reading: reading, targets: targets,
      extra: { streaks: streaksGet(), today: todayKey(), yesterday: yesterdayKey() } };
  }
  function renderTriageInbox() {
    var host = $('triage-inbox');
    var T = (typeof ANF_TRIAGE !== 'undefined') ? ANF_TRIAGE : null;
    if (!host || !T) return;
    var initial = triageSnapshot();
    T.mount(host, initial, { el: el, visible: triageVisible, allowed: triageMayAct,
      privacyGeneration: triagePrivacyGeneration,
      onAction: function (item) {
        if (!triageVisible() || !triageMayAct())
          return { ok: false, message: 'Private session or inbox closed — nothing opened or saved.' };
        var fresh = triageSnapshot(), piles = T.classify(fresh.fsrs, fresh.reading);
        var exact = piles.needs.concat(piles.worth, piles.low).find(function (candidate) {
          return candidate.id === item.id && candidate.kind === item.kind && candidate.title === item.title &&
            candidate.wordKey === item.wordKey && candidate.storyId === item.storyId;
        });
        if (!exact) return { ok: false, message: 'That item changed. Reopen Home and choose it again.' };
        if (exact.kind === 'read') {
          var target = fresh.targets[exact.storyId];
          if (!target) return { ok: false, message: 'That story is no longer available.' };
          showView('stories'); openGraded(target.story, target.level, 0, true);
          return { ok: true };
        }
        var node = Object.prototype.hasOwnProperty.call(fresh.fsrs, exact.wordKey) ? fresh.fsrs[exact.wordKey] : null;
        if (!node || (exact.kind !== 'learn' && exact.kind !== 'practice'))
          return { ok: false, message: 'That exact word is no longer available.' };
        if (exact.kind === 'learn' ? node.reps !== 0 :
            !(node.reps > 0 && typeof node.due === 'number' && isFinite(node.due) && node.due <= Date.now()))
          return { ok: false, message: 'That word is not ready for its normal review queue. Nothing opened or rescheduled.' };
        reviewMode = 'cards';
        reviewSession = ownTriageSession({ queue: [exact.wordKey], i: 0, done: 0 });
        showView('review');
        return { ok: true };
      } });
  }
  /* Offline share packet (app/offline-share.js): ticked saved words
     travel as a checksummed packet the user passes by hand; packets
     queue on this device, the app sends nothing, and importing adds
     only words not already saved — schedules are never touched. */
  function renderOfflineShare() {
    var host = $('offline-share');
    var S = (typeof ANF_OFFLINE_SHARE !== 'undefined') ? ANF_OFFLINE_SHARE : null;
    if (!host || !S) return;
    var all = fsrsGet();
    var words = Object.keys(all).map(function (k) { return all[k]; })
      .filter(function (n) { return n && n.lemma; })
      .sort(function (a, b) { return (b.added || 0) - (a.added || 0); })
      .slice(0, 24)
      .map(function (n) { return { es: n.lemma, en: n.en || '' }; });
    S.mount(host, { words: words, addWord: function (es, en) {
      if (fsrsGet()[norm(es)]) return 'kept';
      fsrsAdd(es, en);
      /* storeSet can fail silently (full/blocked storage): only claim
         'added' when the card is really durable on re-read. */
      return fsrsGet()[norm(es)] ? 'added' : 'failed';
    }, shouldPersist: function () {
      /* Fail closed when the privacy helper is missing. */
      return !!(window.AnFSpanishSafe && window.AnFSpanishSafe.shouldPersist());
    } });
  }
  /* Own-words game: five multiple-choice questions built only from
     the user's own deck (lemma -> its saved English). */
  var ownGame = null;
  function renderOwnWordsGame(body) {
    var all = fsrsGet();
    var keys = Object.keys(all).filter(function (k) { return all[k].en; });
    var distinctGlosses = {};
    keys.forEach(function (k) { distinctGlosses[norm(all[k].en)] = true; });
    if (keys.length < 4 || Object.keys(distinctGlosses).length < 4) {
      body.appendChild(el('p', null, 'Save at least 4 words with translations while reading, then this game builds itself from your own deck. You have ' + keys.length + ' so far.'));
      var go = el('button', 'btn primary', 'Read a story');
      go.type = 'button';
      go.addEventListener('click', function () { showView('stories'); });
      body.appendChild(go);
      return;
    }
    if (!ownGame) {
      var rnd = mulberry32(daySeed('own-game-' + todayKey() + '-' + keys.length));
      var pool = keys.slice().sort(function () { return rnd() - 0.5; });
      ownGame = { items: pool.slice(0, Math.min(5, pool.length)), i: 0, score: 0, answered: {}, recorded: false };
    }
    if (ownGame.i >= ownGame.items.length) {
      body.appendChild(el('h3', null, 'Game complete'));
      body.appendChild(el('p', 'gloss', 'You scored ' + ownGame.score + ' of ' + ownGame.items.length + ' with your own words.'));
      var again = el('button', 'btn primary', 'Play again');
      again.type = 'button';
      again.addEventListener('click', function () { ownGame = null; renderReview(); });
      body.appendChild(again);
      return;
    }
    var key = ownGame.items[ownGame.i];
    var node = all[key];
    if (!node || !node.en) { ownGame = null; renderOwnWordsGame(body); return; }
    body.appendChild(el('p', 'kicker', 'Your words · ' + (ownGame.i + 1) + ' of ' + ownGame.items.length));
    body.appendChild(el('h3', null, 'What does “' + node.lemma + '” mean?'));
    var seenGloss = {}; seenGloss[norm(node.en)] = true;
    var others = keys.filter(function (k) {
        var g = norm(all[k].en);
        if (k === key || seenGloss[g]) return false;
        seenGloss[g] = true; return true;
      }).sort(function () { return Math.random() - 0.5; }).slice(0, 3);
    var opts = others.map(function (k) { return all[k].en; }).concat([node.en])
      .sort(function () { return Math.random() - 0.5; });
    var grid = el('div', 'quiz-opts');
    var feedback = el('p', null, '');
    var chosen = ownGame.answered[ownGame.i];
    opts.forEach(function (en) {
      var b = el('button', null, en);
      b.type = 'button';
      if (chosen !== undefined) {
        b.disabled = true;
        if (en === chosen) b.classList.add(en === node.en ? 'correct' : 'wrong');
      }
      b.addEventListener('click', function () {
        if (ownGame.answered[ownGame.i] !== undefined) return; /* score once per item */
        ownGame.answered[ownGame.i] = en;
        if (en === node.en) ownGame.score++;
        renderReview();
      });
      grid.appendChild(b);
    });
    body.appendChild(grid);
    body.appendChild(feedback);
    if (chosen !== undefined) {
      feedback.textContent = chosen === node.en
        ? 'Yes — ' + node.lemma + ' = ' + node.en + '.'
        : 'Not yet — ' + node.lemma + ' = ' + node.en + '.';
      var next = el('button', 'btn', ownGame.i + 1 >= ownGame.items.length ? 'See score' : 'Next');
      next.type = 'button';
      next.addEventListener('click', function () {
        ownGame.i++;
        if (ownGame.i >= ownGame.items.length && !ownGame.recorded) {
          ownGame.recorded = true;
          recordRetrieval(); /* once, at completion — never on re-render */
        }
        renderReview();
      });
      body.appendChild(next);
    }
  }
  /* ----- Free Reading: gentle timer + a log the reader controls -----
     Core and schema: free-reading.js / docs/free-reading.md. The log
     writes only its own store. The automatic exposure counter already
     counts visible-story minutes, so the two are shown as separate
     labelled lines and never added together, and logging calls no
     activity, reward or progress function — abandoning a book loses
     nothing, and a timer found after a reload is offered, not assumed. */
  var frState = null, frTick = null, frLive = false, frNotice = '';
  function fr() { return window.AnFFreeReading || null; }
  function frLoad() { if (!frState) frState = fr().load(localStorage); return frState; }
  function frSave() { fr().save(localStorage, frState); }
  function frBtn(label, cls, fn) {
    var b = el('button', 'btn small' + (cls ? ' ' + cls : ''), label);
    b.type = 'button'; b.addEventListener('click', fn); return b;
  }
  function frGeneration() {
    var safe = window.AnFSpanishSafe;
    try { return safe && typeof safe.privateSessionGeneration === 'function' &&
      safe.shouldPersist() ? safe.privateSessionGeneration() : null; }
    catch (e) { return null; }
  }
  function frCurrent(owner) {
    return !!owner && owner.isConnected && $('view-stories').classList.contains('active') &&
      (!owner.closest('.fr-card') || $('story-reader').hidden);
  }
  function frAllowed(owner, generation) {
    return frCurrent(owner) && typeof generation === 'number' && frGeneration() === generation;
  }
  function frRead() {
    var read;
    try { read = fr().readDurable(localStorage); } catch (e) { read = { ok: false }; }
    if (read.ok) frState = read.state;
    return read;
  }
  function frError(reason) {
    if (reason === 'private') return 'Private or earlier form — not saved. Open a fresh ordinary form to continue.';
    if (reason === 'stale') return 'That timer changed. Reopen Free Reading to check the current timer.';
    if (reason === 'read' || reason === 'write') return 'Storage unavailable — nothing saved. Your existing log is unchanged. Try again.';
    return 'Give minutes between 1 and ' + fr().CAP_MIN + '.';
  }
  function frCommit(owner, generation, expected, mutate, status) {
    var result;
    if (!frAllowed(owner, generation)) result = { ok: false, reason: 'private' };
    else try { result = fr().transact(localStorage, expected, function () {
      return frAllowed(owner, generation);
    }, mutate); } catch (e) { result = { ok: false, reason: 'read' }; }
    if (!result.ok) { if (status.isConnected) status.textContent = frError(result.reason); return null; }
    frState = result.state;
    return result.value;
  }
  function frAfterLog(session) {
    frLive = false;
    frNotice = 'Logged ' + session.minutes + ' minutes of “' + session.title + '”' +
      (session.outcome === 'abandoned' ? ' — put down, no penalty. Your place in it is kept.'
        : session.outcome === 'finished' ? ' — finished.' : '.');
    renderFreeReadingBar();
    if ($('story-reader').hidden) renderStories();
  }
  var frRefreshingPrivacy = false;
  window.addEventListener('anf-private-session-change', function () {
    if (frRefreshingPrivacy || !fr() || !$('view-stories').classList.contains('active')) return;
    frRefreshingPrivacy = true;
    try {
      var old = $('story-list').querySelector('.fr-card');
      if (old && $('story-reader').hidden) {
        var wrap = el('div');
        renderFreeReading(wrap);
        old.replaceWith(wrap.firstChild);
      } else renderFreeReadingBar();
    } finally { frRefreshingPrivacy = false; }
  });
  function renderFreeReadingBar() {
    if (!fr()) return;
    var list = $('story-list');
    var bar = $('free-reading-bar');
    if (!bar) {
      bar = el('div', 'card fr-bar'); bar.id = 'free-reading-bar';
      list.parentNode.insertBefore(bar, list);
    }
    if (frTick) { clearInterval(frTick); frTick = null; }
    bar.innerHTML = '';
    bar.classList.remove('fr-done');
    var read = frRead();
    var state = read.ok ? read.state : frState || fr().empty();
    // assess may mutate its argument on clock rollback; only a disposable
    // copy is inspected. A recovered timer is never silently discarded.
    var found = fr().assess(fr().normalize(state), Date.now());
    var generation = frGeneration();
    var status = el('p', 'muted small'); status.setAttribute('aria-live', 'polite');
    if (!read.ok) status.textContent = frError('read');
    if (generation === null) status.textContent = 'Private session: timers and reading logs are not saved. Your previous timer is kept.';
    if (!found) {
      bar.hidden = !frNotice && !status.textContent;
      if (frNotice) {
        var note = el('p', 'fr-note', frNotice);
        note.setAttribute('aria-live', 'polite');
        bar.appendChild(note);
        bar.appendChild(frBtn('OK', '', function () { if (!frCurrent(this)) return; frNotice = ''; renderFreeReadingBar(); }));
      }
      bar.appendChild(status);
      return;
    }
    bar.hidden = false;
    var a = state.active;
    var expected = fr().normalize(state).active;
    bar.appendChild(el('p', 'kicker', 'Free Reading'));
    function discard() {
      if (!frCommit(this, generation, expected, function (candidate) {
        fr().discard(candidate); return true;
      }, status)) return;
      frLive = false; frNotice = ''; renderFreeReadingBar();
      if ($('story-reader').hidden) renderStories();
    }
    function keep() {
      if (!frAllowed(this, generation)) { status.textContent = frError('private'); return; }
      frLive = true; renderFreeReadingBar();
    }
    function openForm(minutes, owner) {
      if (!frAllowed(owner, generation)) { status.textContent = frError('private'); return; }
      var current = frRead();
      if (!current.ok) { status.textContent = frError('read'); return; }
      if (!fr().sameActive(current.state.active, expected)) { status.textContent = frError('stale'); return; }
      if (Date.now() < expected.startedAt) {
        status.textContent = 'Clock moved backwards. Timer kept; nothing was logged. Discard explicitly or wait for the clock to recover.';
        return;
      }
      if (frTick) { clearInterval(frTick); frTick = null; }
      frStopForm(bar, minutes, expected, generation);
    }
    if (found.status === 'backwards') {
      bar.appendChild(el('p', 'fr-note', 'Clock moved backwards. Timer kept; nothing was logged. Discard explicitly or wait for the clock to recover.'));
      bar.appendChild(frBtn('Discard timer', '', discard));
      bar.appendChild(status);
      return;
    }
    if (!frLive) {
      bar.appendChild(el('p', 'fr-note',
        'You started “' + a.title + '” ' + found.elapsedMin + ' minute' +
        (found.elapsedMin === 1 ? '' : 's') + ' ago, for ' + a.plannedMin +
        '. Nothing was logged — the app does not know how much of that was reading.'));
      var row = el('div', 'fr-row');
      row.appendChild(frBtn('Log ' + a.plannedMin + ' min', 'primary',
        function () { openForm(a.plannedMin, this); }));
      if (found.cappedMin !== a.plannedMin) {
        row.appendChild(frBtn('Log ' + found.cappedMin + ' min' +
          (found.elapsedMin > fr().CAP_MIN ? ' (capped)' : ''), '',
          function () { openForm(found.cappedMin, this); }));
      }
      row.appendChild(frBtn('Keep reading', '', keep));
      row.appendChild(frBtn('Discard timer', '', discard));
      bar.appendChild(row); bar.appendChild(status);
      return;
    }
    var clock = el('p', 'fr-clock'); clock.setAttribute('aria-live', 'off');
    bar.appendChild(el('p', 'fr-note', 'Reading “' + a.title + '” — just read. No quiz at the end.'));
    bar.appendChild(clock);
    var row2 = el('div', 'fr-row');
    row2.appendChild(frBtn('Stop and log', 'primary', function () {
      openForm(Math.max(1, Math.round((Date.now() - a.startedAt) / 60000)), this);
    }));
    row2.appendChild(frBtn('Discard timer', '', discard));
    bar.appendChild(row2); bar.appendChild(status);
    function tick() {
      if (Date.now() < a.startedAt) {
        clock.textContent = 'Clock moved backwards. Timer kept; nothing was logged.';
        if (frTick) { clearInterval(frTick); frTick = null; }
        return;
      }
      var left = a.startedAt + a.plannedMin * 60000 - Date.now();
      if (left > 0) {
        var s = Math.ceil(left / 1000);
        clock.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + ' left';
      } else {
        clock.textContent = 'Time is up — keep reading if you like. Nothing is logged until you choose.';
        bar.classList.add('fr-done');
        if (frTick) { clearInterval(frTick); frTick = null; }
      }
    }
    tick();
    if (!bar.classList.contains('fr-done')) frTick = setInterval(tick, 1000);
  }
  function frStopForm(bar, minutes, expected, generation) {
    if (!expected) { renderFreeReadingBar(); return; }
    bar.innerHTML = '';
    bar.classList.remove('fr-done');
    bar.appendChild(el('p', 'kicker', 'Free Reading'));
    var label = el('label', 'fr-field', 'Minutes you actually read — “' + expected.title + '”');
    var input = el('input', 'fr-minutes');
    input.type = 'number'; input.min = '1'; input.max = String(fr().CAP_MIN);
    input.value = String(fr().clampMinutes(minutes) || 1);
    label.appendChild(input); bar.appendChild(label);
    var status = el('p', 'muted small'); status.setAttribute('aria-live', 'polite');
    function choose(outcome) {
      if (!input.isConnected || state.active !== a) return;
      var session = fr().log(state, Number(input.value), outcome, Date.now());
      if (!session) { status.textContent = 'Give minutes between 1 and ' + fr().CAP_MIN + '.'; return; }
      frSave(); frAfterLog(session);
  }
    function choose(owner, outcome) {
      if (Date.now() < expected.startedAt) {
        if (status.isConnected) status.textContent = 'Clock moved backwards. Timer kept; nothing was logged.';
        return;
      }
      var session = frCommit(owner, generation, expected, function (candidate) {
        return fr().log(candidate, Number(input.value), outcome, Date.now());
      }, status);
      if (session) frAfterLog(session);
    }
    var row = el('div', 'fr-row');
    row.appendChild(frBtn('Stopped for now', 'primary', function () { choose(this, 'stopped'); }));
    row.appendChild(frBtn('Finished it', '', function () { choose(this, 'finished'); }));
    row.appendChild(frBtn('Abandon it — that is fine', '', function () { choose(this, 'abandoned'); }));
    row.appendChild(frBtn('Keep reading', '', function () {
      if (!frAllowed(this, generation)) { status.textContent = frError('private'); return; }
      frLive = true; renderFreeReadingBar();
    }));
    bar.appendChild(row);
    bar.appendChild(el('p', 'muted small',
      'Abandoning loses nothing: your place and words stay, and there is nothing to keep up.'));
    bar.appendChild(status);
  }
  function renderFreeReading(wrap) {
    if (!fr()) return;
    renderFreeReadingBar();
    var read = frRead();
    var state = read.ok ? read.state : frState || fr().empty();
    var generation = frGeneration();
    var card = el('div', 'card fr-card');
    card.appendChild(el('p', 'kicker', 'Read for pleasure'));
    card.appendChild(el('h3', null, 'Free Reading'));
    card.appendChild(el('p', 'muted small',
      'Pick anything, read for a few minutes with a gentle timer, and log it ' +
      'yourself. No quiz, no book report, nothing to keep up — putting a book ' +
      'down for good is a normal choice. The log stays on this device and ' +
      'travels in your progress backup; imported book text never does.'));
    if (generation === null) card.appendChild(el('p', 'muted small',
      'Private session: no reading timer or log will be saved. You can still read stories.'));
    if (!read.ok) card.appendChild(el('p', 'muted small', frError('read')));
    var sum = fr().summarize(state, Date.now());
    if (sum.totalSessions) {
      card.appendChild(el('p', 'muted small fr-summary',
        'You logged ' + sum.weekMinutes + ' minutes this week · ' + sum.totalMinutes +
        ' minutes in ' + sum.totalSessions + ' sittings altogether · ' + sum.finished +
        ' finished · ' + sum.abandoned + ' put down.'));
    }
    if (state.active) {
      card.appendChild(el('p', 'muted small',
        'A timer is already set for “' + state.active.title + '” — it is at the top of this page.'));
      wrap.appendChild(card);
      return;
    }
    var entries = {};
    var select = el('select', 'fr-item');
    select.setAttribute('aria-label', 'What to read');
    function group(label) {
      var g = document.createElement('optgroup'); g.label = label; select.appendChild(g); return g;
    }
    function add(g, value, label, entry) {
      var o = el('option', null, label); o.value = value; g.appendChild(o); entries[value] = entry;
    }
    if (SERIES) {
      var gs = group('Story series');
      SERIES.books.forEach(function (book) {
        (book.chapters || []).forEach(function (ch) {
          add(gs, 'series:' + ch.id, book.title + ' — ' + ch.title, {
            make: function () { return { itemId: seriesPseudo(book, ch).id, kind: 'series',
              title: ch.title, meta: { level: 'Level ' + book.level } }; },
            open: function () { openSeriesChapter(book, ch); } });
        });
      });
    }
    function gradedEntry(st, kind) {
      return {
        make: function (level) { return { itemId: gradedPseudo(st, level).id, kind: kind,
          title: st.title, meta: { level: level } }; },
        open: function (level) { openGraded(st, level); } };
    }
    if (NOVEL_CHAPTERS.length) {
      var gn = group((NOVEL && NOVEL.title) || 'Short novel');
      NOVEL_CHAPTERS.forEach(function (ch) {
        add(gn, 'novel:' + ch.id, ch.title, gradedEntry(ch, 'novel'));
      });
    }
    if (GRADED.length) {
      var gg = group('Graded stories');
      GRADED.forEach(function (st) {
        if (st && st.id && st.title && st.levels) add(gg, 'graded:' + st.id, st.title, gradedEntry(st, 'graded'));
      });
    }
    if (V3.STORIES && V3.STORIES.length) {
      var gv = group('More stories');
      V3.STORIES.forEach(function (st) {
        add(gv, 'story:' + st.id, st.title, {
          make: function () { return { itemId: st.id, kind: 'story', title: st.title,
            meta: { level: st.level || '' } }; },
          open: function () { openStory(st.id); } });
      });
    }
    var BI = bookImport();
    if (BI) BI.store().list().then(function (metas) {
      if (!metas.length || !select.isConnected) return;
      var gi = group('Your imported books');
      metas.forEach(function (meta) {
        add(gi, 'imported:' + meta.id, meta.title, {
          make: function () { return { itemId: meta.id, kind: 'imported', title: meta.title }; },
          open: function () { openImportedBook(meta); } });
      });
    }).catch(function () { /* shelf below already reports import trouble */ });

    var level = el('select', 'fr-level');
    level.setAttribute('aria-label', 'Level for graded stories and the short novel');
    GRADED_LEVELS.forEach(function (lv) { var o = el('option', null, lv); o.value = lv; level.appendChild(o); });
    var planned = el('select', 'fr-planned');
    planned.setAttribute('aria-label', 'Timer length');
    [5, 10, 15].forEach(function (m) {
      var o = el('option', null, m + ' minutes'); o.value = String(m);
      if (m === 10) o.selected = true;
      planned.appendChild(o);
    });
    function field(labelText, control) {
      var l = el('label', 'fr-field', labelText); l.appendChild(control); return l;
    }
    card.appendChild(field('What to read', select));
    var row = el('div', 'fr-row');
    row.appendChild(field('Level (graded + novel)', level));
    row.appendChild(field('Timer', planned));
    card.appendChild(row);
    var status = el('p', 'muted small'); status.setAttribute('aria-live', 'polite');
    card.appendChild(frBtn('Start reading', 'primary', function () {
      if (!select.isConnected) return;
      if (!frCurrent(this)) return;
      var entry = entries[select.value];
      if (!entry) { status.textContent = 'Pick something to read first.'; return; }
      if (generation === null && frGeneration() === null) {
        // This path opens the usual reader only; its own privacy gates
        // are supplied separately by the built-in/imported reader PRs.
        entry.open(level.value); return; /* no Free Reading write */
      }
      if (!frCommit(this, generation, null, function (candidate) {
        return fr().start(candidate, entry.make(level.value), Number(planned.value), Date.now());
      }, status)) return;
      frNotice = ''; frLive = true;
      entry.open(level.value);
      renderFreeReadingBar();
    }));

    card.appendChild(el('h4', null, 'Read anything else'));
    card.appendChild(el('p', 'muted small',
      'A paper book, a library book, anything. Reading outside this app exists ' +
      'only in this log — the automatic counter never sees it.'));
    var title = el('input', 'fr-manual-title');
    title.type = 'text'; title.maxLength = 120; title.placeholder = 'Title';
    card.appendChild(field('Title', title));
    var mrow = el('div', 'fr-row');
    mrow.appendChild(frBtn('Start timer for it', '', function () {
      var item = fr().manualItem(title.value);
      if (!item) { status.textContent = 'Give it a title first.'; return; }
      if (!frCommit(this, generation, null, function (candidate) {
        return fr().start(candidate, item, Number(planned.value), Date.now());
      }, status)) return;
      frNotice = ''; frLive = true; renderStories();
    }));
    var did = el('input', 'fr-minutes');
    did.type = 'number'; did.min = '1'; did.max = String(fr().CAP_MIN); did.placeholder = 'Minutes';
    did.setAttribute('aria-label', 'Minutes already read');
    var outcome = el('select', 'fr-outcome');
    outcome.setAttribute('aria-label', 'How it ended');
    [['stopped', 'Stopped for now'], ['finished', 'Finished it'],
     ['abandoned', 'Abandoned it — fine']].forEach(function (p) {
      var o = el('option', null, p[1]); o.value = p[0]; outcome.appendChild(o);
    });
    mrow.appendChild(did); mrow.appendChild(outcome);
    mrow.appendChild(frBtn('Log reading I already did', '', function () {
      var item = fr().manualItem(title.value);
      if (!item) { status.textContent = 'Give it a title first.'; return; }
      var session = frCommit(this, generation, null, function (candidate) {
        return fr().log(candidate, Number(did.value), outcome.value, Date.now(), item, true);
      }, status);
      if (session) frAfterLog(session);
    }));
    card.appendChild(mrow);
    card.appendChild(status);
    wrap.appendChild(card);
  }
  function renderFreeReadingAnalytics(wrap) {
    if (!fr()) return;
    var sum = fr().summarize(frLoad(), Date.now());
    var d = new Date();
    var monday = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    var exposure = storeGet('anf-spanish-exposure-v1', {});
    var week = (exposure.weeks || {})[fr().dayKey(monday.getTime())] || {};
    function num(v) { return (typeof v === 'number' && isFinite(v) && v > 0) ? v : 0; }
    var box = el('div', 'fr-analytics');
    box.appendChild(el('h4', null, 'Reading, two honest lines'));
    box.appendChild(el('p', 'fr-line',
      'App exposure (counted automatically) this week: ' + num(week.reading) +
      ' minutes reading · ' + num(week.listening) + ' minutes listening.'));
    box.appendChild(el('p', 'fr-line',
      'Free reading you logged this week: ' + sum.weekMinutes + ' minutes in ' +
      sum.weekSessions + ' sittings. Altogether: ' + sum.totalMinutes + ' minutes · ' +
      sum.finished + ' finished · ' + sum.abandoned + ' put down · ' + sum.reading + ' on the go.'));
    box.appendChild(el('p', 'muted small',
      'These two lines can overlap — a timed story in the app is counted ' +
      'automatically too — so they are never added together. Reading outside ' +
      'the app exists only in the log you keep. Both lines just describe what ' +
      'happened; neither asks anything of you.'));
    if (sum.recent.length) {
      var ul = el('ul', 'fr-recent');
      sum.recent.forEach(function (x) {
        ul.appendChild(el('li', 'muted small', x.day + ' · ' + x.minutes + ' min · ' + x.title +
          (x.meta && x.meta.level ? ' (' + x.meta.level + ')' : '') + ' · ' +
          (x.outcome === 'stopped' ? 'stopped for now' : x.outcome) +
          (x.manual ? ' · logged by hand' : '')));
      });
      box.appendChild(ul);
    }
    wrap.appendChild(box);
  }
  /* ----- end Free Reading ----- */

  /* This Month + 30-day deck growth + one next step, from the pure
     core in analytics-growth.js. Counts come from the activity log
     and each card's own added date; where no dated evidence exists
     the card says so instead of drawing a fake line. */
  function renderAnalyticsGrowth(wrap, AG, act, counts) {
    var deck = fsrsGet();
    var cards = Object.keys(deck).map(function (k) { return deck[k]; });
    var today = todayKey();
    var m = AG.monthSummary(act, cards, today);
    var box = el('div', 'analytics-growth');
    box.appendChild(el('h4', null, 'This month'));
    if (!m.reviewed && !m.learned && !m.activeDays) {
      box.appendChild(el('p', 'muted small',
        'Nothing recorded yet this month. Read a story or review a card and it will show up here — counted, never invented.'));
    } else {
      box.appendChild(el('p', 'analytics-month-line',
        m.reviewed + ' card' + (m.reviewed === 1 ? '' : 's') + ' reviewed · ' +
        m.learned + ' new word' + (m.learned === 1 ? '' : 's') + ' saved · ' +
        m.reading + ' reading session' + (m.reading === 1 ? '' : 's') + ' · ' +
        'best run ' + m.bestRun + ' day' + (m.bestRun === 1 ? '' : 's') +
        ' (' + m.activeDays + ' active day' + (m.activeDays === 1 ? '' : 's') + ' this month)'));
    }
    var g = AG.vocabGrowth(cards, today, 30);
    box.appendChild(el('h4', null, 'Your words, last 30 days'));
    if (!g.hasEvidence) {
      box.appendChild(el('p', 'muted small', cards.length
        ? 'Your ' + cards.length + ' saved word' + (cards.length === 1 ? ' has' : 's have') +
          ' no usable saved date, so there is no honest line to draw yet. Words you save from now on carry their date and will grow this view.'
        : 'No words saved yet, so there is nothing to chart. Tap a word in a story to save it — from then on this shows your deck growing, day by day.'));
    } else {
      var max = Math.max(g.total, 1);
      var chart = el('div', 'analytics-growth-chart');
      chart.setAttribute('role', 'img');
      chart.setAttribute('aria-label', 'Words saved over the last 30 days: deck grew from ' +
        g.baseline + ' to ' + g.total + ' dated words, ' + g.addedInWindow + ' added in this window');
      g.points.forEach(function (pt) {
        var bar = el('span', 'analytics-growth-bar' + (pt.added ? ' analytics-growth-new' : ''), '');
        bar.style.height = Math.max(4, Math.round(pt.total / max * 100)) + '%';
        bar.title = pt.day + ' — ' + pt.total + ' dated words' +
          (pt.added ? ' (+' + pt.added + ' that day)' : '');
        chart.appendChild(bar);
      });
      box.appendChild(chart);
      box.appendChild(el('p', 'muted small',
        'Before these 30 days: ' + g.baseline + ' dated word' + (g.baseline === 1 ? '' : 's') +
        ' · today: ' + g.total + ' · +' + g.addedInWindow + ' saved in this window.' +
        (g.undated ? ' ' + g.undated + ' saved word' + (g.undated === 1 ? ' has' : 's have') +
          ' no usable saved date and ' + (g.undated === 1 ? 'is' : 'are') + ' not plotted.' : '') +
        ' This counts words you saved — it does not claim a level.'));
    }
    var next = AG.nextAction(counts, AG.dayIntensity(act[today]).count);
    var btn = el('button', 'btn primary analytics-next', 'Next: ' + next.label);
    btn.type = 'button';
    btn.addEventListener('click', function () {
      if (next.kind === 'practice') startCardQueue('practice');
      else if (next.kind === 'learn') startCardQueue('learn');
      else showView('stories');
    });
    box.appendChild(btn);
    wrap.appendChild(box);
  }

  function renderAnalytics() {
    var wrap = $('personal-stats');
    if (!wrap) return;
    recordVisit();
    var c = reviewCounts();
    var s = streaksGet();
    var p = pointsGet();
    var today = todayKey();
    var days = activeDays().filter(function (key) { return key <= today; });
    var act = activityGet();
    wrap.innerHTML = '';
    var stats = el('div', 'loop-tiles analytics-tiles');
    stats.appendChild(loopTile('Total cards', c.total, c.solid + ' Solid', function () { showView('review'); }));
    stats.appendChild(loopTile('Day streak', s.attend, '🎯 ' + s.retrieval + ' retrieval', function () { showView('explore'); }));
    stats.appendChild(loopTile('Active days', days.length, p.total + ' total points', function () { showView('explore'); }));
    wrap.appendChild(stats);
    var now = new Date();
    var year = now.getFullYear(), month = now.getMonth();
    var monthName = now.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
    wrap.appendChild(el('h4', null, monthName));
    var cal = el('div', 'analytics-cal');
    cal.setAttribute('role', 'img');
    cal.setAttribute('aria-label', 'Activity calendar for ' + monthName + ': ' + days.length + ' active days in total');
    ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach(function (d) {
      cal.appendChild(el('span', 'analytics-dow muted small', d));
    });
    var first = new Date(year, month, 1);
    var lead = (first.getDay() + 6) % 7; /* Monday-first */
    for (var i = 0; i < lead; i++) cal.appendChild(el('span', 'analytics-day analytics-blank', ''));
    var lastDay = new Date(year, month + 1, 0).getDate();
    var AG = (typeof ANF_ANALYTICS_GROWTH !== 'undefined') ? ANF_ANALYTICS_GROWTH : null;
    for (var d = 1; d <= lastDay; d++) {
      var key = year + '-' + String(month + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
      var future = key > today;
      var entry = future ? null : act[key];
      var inten = AG ? AG.dayIntensity(entry)
        : { count: entry ? 1 : 0, level: entry ? 1 : 0, backfilled: false };
      var cell = el('span', 'analytics-day' + (inten.level ? ' analytics-active analytics-l' + inten.level : '') +
        (key === today ? ' analytics-today' : '') + (future ? ' analytics-future' : ''), String(d));
      if (inten.backfilled) cell.title = key + ' — active (dated evidence from before this calendar; no count was kept)';
      else if (inten.count) cell.title = key + ' — ' + inten.count + ' recorded action' + (inten.count === 1 ? '' : 's');
      cal.appendChild(cell);
    }
    wrap.appendChild(cal);
    if (AG) {
      var legend = el('p', 'analytics-legend muted small');
      legend.appendChild(document.createTextNode('Less '));
      for (var li = 1; li <= 4; li++) {
        legend.appendChild(el('span', 'analytics-swatch analytics-l' + li, ''));
      }
      legend.appendChild(document.createTextNode(' More recorded that day'));
      wrap.appendChild(legend);
    }
    wrap.appendChild(el('p', 'muted small',
      'Darker days are days you recorded more in the app (visits, reading, reviews, cards). ' +
      'The lightest shade can also be a day from before this calendar existed, marked only ' +
      'where the app already had dated evidence — no count was kept for those days.'));
    if (AG) renderAnalyticsGrowth(wrap, AG, act, c);
    renderFreeReadingAnalytics(wrap);
  }

  /* ----- review UI ----- */
  var reviewMode = 'cards';
  var reviewSession = null;
  function reviewCounts() {
    var all = fsrsGet();
    var now = Date.now(), due = 0, fresh = 0, solid = 0, total = 0, practice = 0, gameWords = 0;
    Object.keys(all).forEach(function (k) {
      total++;
      var n = all[k];
      if (n.due <= now) due++;
      if (n.reps === 0) fresh++;
      if (n.reps > 0 && n.due <= now) practice++;
      if (n.en) gameWords++;
      if (fsrsMastery(n) === 'Solid') solid++;
    });
    return { due: due, fresh: fresh, solid: solid, total: total, practice: practice, gameWords: gameWords };
  }
  function renderReview() {
    fsrsSeedFromLearned();
    renderCardsSplit();
    var c = reviewCounts();
    $('review-stats').textContent = c.total + ' words in review · ' + c.due + ' due now · ' + c.solid + ' Solid';
    document.querySelectorAll('[data-review-mode]').forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-review-mode') === reviewMode);
    });
    var body = $('review-body');
    body.innerHTML = '';
    if (reviewMode === 'cards') renderReviewCards(body);
    else if (reviewMode === 'recall') renderRecall(body);
    else if (reviewMode === 'cloze') renderCloze(body);
    else if (reviewMode === 'game') renderOwnWordsGame(body);
    else renderChain(body);
  }
  var backupLimit = 10 * 1024 * 1024;
  function readBackupDeck() {
    var raw = localStorage.getItem('anf-spanish-fsrs');
    var deck = raw === null ? {} : JSON.parse(raw);
    if (!deck || typeof deck !== 'object' || Array.isArray(deck)) throw Error('Unreadable deck');
    return deck;
  }
  function validateBackup(backup) {
    if (!backup || backup.format !== 'anf-spanish-vocabulary' || backup.version !== 1 ||
        !Array.isArray(backup.cards)) throw Error('Unsupported backup');
    /* A backup can come from someone else. The 10 MiB file cap alone
       still allowed one card with a ~10 MB translation, then a quota
       failure or a frozen render. Caps are far above any real deck
       (typed phrases included), and export re-validates through here,
       so they must stay that way. */
    if (backup.cards.length > 20000) throw Error('Too many cards');
    var deck = Object.create(null);
    var fields = ['lemma', 'en', 'state', 'stability', 'difficulty', 'due', 'reps', 'lapses', 'added', 'lastGrade', 'lastReviewed'];
    backup.cards.forEach(function (entry) {
      if (!Array.isArray(entry) || entry.length !== 2) throw Error('Invalid entry');
      var id = entry[0], card = entry[1];
      if (typeof id !== 'string' || !id || id.length > 500 || id in Object.prototype || id in deck ||
          !card || typeof card.lemma !== 'string' || card.lemma.length > 500 || norm(card.lemma) !== id ||
          typeof card.en !== 'string' || card.en.length > 2000 ||
          Object.keys(card).some(function (k) { return fields.indexOf(k) < 0; }) ||
          ['new', 'learning', 'review'].indexOf(card.state) < 0 ||
          !Number.isFinite(card.stability) || card.stability < 0 ||
          !Number.isFinite(card.difficulty) || card.difficulty < 1 || card.difficulty > 10 ||
          !Number.isFinite(card.due) || card.due < 0 ||
          !Number.isSafeInteger(card.added) || card.added < 0 ||
          !Number.isSafeInteger(card.reps) || card.reps < 0 ||
          !Number.isSafeInteger(card.lapses) || card.lapses < 0 || card.lapses > card.reps) throw Error('Invalid card');
      if (card.reps === 0) {
        if (card.state !== 'new' || card.stability !== 0 || 'lastGrade' in card || 'lastReviewed' in card) throw Error('Invalid new card');
      } else if (card.state === 'new' || card.stability === 0 || !Number.isSafeInteger(card.lastReviewed) ||
          card.lastReviewed < 0 || !Number.isInteger(card.lastGrade) || card.lastGrade < 1 || card.lastGrade > 4) {
        throw Error('Invalid review history');
      }
      deck[id] = card;
    });
    return deck;
  }
  function bindReviewBackup() {
    var status = $('review-backup-status'), input = $('review-file');
    if (!input) return; // A previously cached app shell may still be open.
    $('review-export').onclick = function () {
      try {
        var backup = { format: 'anf-spanish-vocabulary', version: 1, cards: Object.entries(readBackupDeck()) };
        validateBackup(backup);
        var file = new Blob([JSON.stringify(backup)], { type: 'application/json' });
        if (file.size > backupLimit) throw Error('Too large');
        var link = document.createElement('a');
        link.href = URL.createObjectURL(file);
        link.download = 'anf-vocabulary.json';
        link.click();
        setTimeout(function () { URL.revokeObjectURL(link.href); }, 30000);
        status.textContent = 'Exported ' + backup.cards.length + ' vocabulary card' + (backup.cards.length === 1 ? '' : 's') + '.';
      } catch (e) { status.textContent = 'Could not export this deck.'; }
    };
    $('review-import').onclick = function () { input.click(); };
    input.onchange = async function () {
      var file = input.files[0];
      input.value = '';
      if (!file) return;
      try {
        if (file.size > backupLimit) { status.textContent = 'File exceeds 10 MiB.'; return; }
        var deck = validateBackup(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer())));
        var existing = Object.keys(readBackupDeck()).length;
        if (existing) {
          status.textContent = 'Restore requires an empty vocabulary deck — this profile already has ' +
            existing + ' card' + (existing === 1 ? '' : 's') + ', so nothing was changed.';
          return;
        }
        /* Words marked learned are folded into the deck whenever Review
           renders, so a learned word outside the backup would be added
           back right after restoring and the deck would no longer be
           the backup. Refuse honestly instead of restoring inexactly
           (reachable when learned words change in another tab). */
        var learned = learnedSet();
        var strayLearned = (learned && typeof learned === 'object' && !Array.isArray(learned))
          ? Object.keys(learned).filter(function (k) { return learned[k] && !(k in deck); }) : [];
        if (strayLearned.length) {
          status.textContent = 'Restore requires an empty vocabulary deck — ' + strayLearned.length +
            ' word' + (strayLearned.length === 1 ? '' : 's') + ' marked learned on this profile ' +
            (strayLearned.length === 1 ? 'is' : 'are') + ' not in this backup and would be added back, so nothing was changed.';
          return;
        }
        localStorage.setItem('anf-spanish-fsrs', JSON.stringify(deck));
        /* Direct write (restore must land the deck exactly), so storeSet's
           widget hook never fired: publish explicitly or the widget keeps
           the pre-restore snapshot until another tracked change. */
        scheduleWidgetSnapshot();
        reviewSession = null;
        renderReview();
        var restored = Object.keys(deck).length;
        status.textContent = 'Restored ' + restored + ' vocabulary card' + (restored === 1 ? '' : 's') + '.';
      } catch (e) { status.textContent = 'Could not restore this vocabulary backup.'; }
    };
  }
  function buildCardQueue(kind) {
    var all = fsrsGet();
    var now = Date.now();
    var due = [], fresh = [];
    Object.keys(all).forEach(function (k) {
      var n = all[k];
      if (kind === 'learn') { if (n.reps === 0) fresh.push(k); }
      else if (kind === 'practice') { if (n.reps > 0 && n.due <= now) due.push(k); }
      else if (n.due <= now) due.push(k);
      else if (n.reps === 0) fresh.push(k);
    });
    due.sort(function (a, b) { return all[a].due - all[b].due; });
    fresh.sort(function (a, b) { return (all[a].added || 0) - (all[b].added || 0); });
    if (kind === 'learn') return fresh.slice(0, 20);
    if (kind === 'practice') return due.slice(0, 20);
    var queue = due.slice(0, 20);
    fresh.slice(0, 5).forEach(function (k) { if (queue.indexOf(k) === -1) queue.push(k); });
    return queue;
  }
  function renderReviewCards(body) {
    if (!reviewSession) {
      var c = reviewCounts();
      if (!c.total) {
        body.appendChild(el('p', null, 'Nothing to review yet. Read a story and tap a word to save it, or mark words learned in Vocabulary — they will appear here.'));
        var go = el('button', 'btn primary', 'Read a story');
        go.type = 'button';
        go.addEventListener('click', function () { showView('stories'); });
        body.appendChild(go);
      } else {
        body.appendChild(el('p', null, c.due + ' due now' + (c.fresh ? ' · ' + c.fresh + ' new words waiting' : '') + '.'));
        var start = el('button', 'btn primary', 'Start review');
        start.type = 'button';
        start.addEventListener('click', function () {
          reviewSession = { queue: buildCardQueue(), i: 0, done: 0 };
          renderReview();
        });
        body.appendChild(start);
      }
      return;
    }
    var owner = reviewSession;
    if (!triageOwnerAllowed(owner)) {
      body.appendChild(el('p', 'muted small', 'Private session changed — this inbox review is not saved. Reopen the inbox in normal mode.'));
      return;
    }
    var all = fsrsGet();
    if (reviewSession.i >= reviewSession.queue.length) {
      recordRetrieval();
      if (!reviewSession.celebrated) {
        reviewSession.celebrated = true;
        showWinBanner(body, 'Review session complete!');
        celebrate(body);
      }
      body.appendChild(el('h3', null, 'Session complete'));
      body.appendChild(el('p', 'gloss', 'You reviewed ' + reviewSession.done + ' word' + (reviewSession.done === 1 ? '' : 's') + '. The ones marked Again come back in 10 minutes; the rest come back when your memory needs them.'));
      var again = el('button', 'btn primary', 'Review again');
      again.type = 'button';
      again.addEventListener('click', function () { reviewSession = null; renderReview(); });
      body.appendChild(again);
      return;
    }
    var key = reviewSession.queue[reviewSession.i];
    var node = all[key];
    if (!node) { reviewSession.i++; renderReview(); return; }
    body.appendChild(el('p', 'kicker', 'Card ' + (reviewSession.i + 1) + ' of ' + reviewSession.queue.length + ' · ' + fsrsMastery(node)));
    body.appendChild(el('h3', null, node.lemma));
    var show = el('button', 'btn', 'Show answer');
    show.type = 'button';
    body.appendChild(show);
    var ans = el('div');
    ans.hidden = true;
    body.appendChild(ans);
    show.addEventListener('click', function () {
      show.hidden = true;
      ans.hidden = false;
      ans.appendChild(el('p', 'gloss', node.en || '(no translation saved)'));
      var exs = examplesFor(node.lemma);
      if (exs.length) {
        ans.appendChild(el('p', null, exs[0].es));
        ans.appendChild(el('p', 'muted small', exs[0].en));
      }
      var hooks = hooksGet();
      if (hooks[key]) ans.appendChild(el('p', 'muted small', 'Your hook: ' + hooks[key]));
      appendCardConjugation(ans, node);
      var grades = [[1, 'Again'], [2, 'Hard'], [3, 'Good'], [4, 'Easy']];
      var grid = el('div', 'quiz-opts');
      grades.forEach(function (g) {
        var b = el('button', null, g[1] + ' · ' + fsrsIntervalLabel(node, g[0]));
        b.type = 'button';
        b.addEventListener('click', function () {
          if (owner.triageOwned && (reviewSession !== owner || owner.queue[owner.i] !== key ||
              !$('view-review').classList.contains('active') || !body.contains(b) || !triageOwnerAllowed(owner))) {
            body.appendChild(el('p', 'muted small', 'Private session changed or this inbox review closed — nothing saved.'));
            return;
          }
          var all2 = fsrsGet();
          if (owner.triageOwned && !all2[key]) { body.appendChild(el('p', 'muted small', 'That exact word is no longer available. Nothing saved.')); return; }
          fsrsApply(all2[key], g[0], Date.now());
          storeSet('anf-spanish-fsrs', all2);
          recordActivity('cards', 1);
          reviewSession.done++;
          reviewSession.i++;
          renderReview();
        });
        grid.appendChild(b);
      });
      ans.appendChild(grid);
      ans.appendChild(el('p', 'muted small', 'Again means “not yet” — it comes back in 10 minutes, no penalty.'));
    });
  }

  /* ----- cloze recall ----- */
  function exampleClozePool() {
    var pool = [];
    var keys = Object.keys(state.examples || {});
    if (!keys.length) return pool;
    // Rotate the starting point daily so different words surface; cap the
    // pool so building a session stays fast with a large dictionary.
    var start = daySeed('cloze-' + todayKey()) % keys.length;
    for (var n = 0; n < keys.length && pool.length < 300; n++) {
      var key = keys[(start + n) % keys.length];
      var list = state.examples[key];
      if (!Array.isArray(list)) list = list ? [list] : [];
      var pair = list[0];
      if (!pair) continue;
      var ex = Array.isArray(pair) ? { es: pair[0], en: pair[1] } : pair;
      var normSent = norm(ex.es);
      var idx = normSent.search(new RegExp('(^|[^a-záéíóúüñ])' + key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-záéíóúüñ]|$)'));
      if (idx === -1) continue;
      var startAt = idx + (normSent[idx] === ' ' || /[^a-záéíóúüñ]/.test(normSent[idx]) ? 1 : 0);
      var wordLen = key.length;
      var before = ex.es.slice(0, startAt);
      var answer = ex.es.slice(startAt, startAt + wordLen);
      var after = ex.es.slice(startAt + wordLen);
      if (!answer) continue;
      pool.push({ s: before + '___' + after, a: answer, note: 'From the example sentence for "' + key + '" (' + ex.en + ').', tense: 'example', src: 'example' });
    }
    return pool;
  }
  /* Cloze-in-context SRS (app/cloze-srs.js): graded-story sentences
     join the story/example items in one scheduled pool. Missed items
     return in minutes, correct ones stretch to weeks, batches are
     due-first and unlimited — no hearts, no daily cap. If the module
     failed to load, the old five-item round still works unscheduled. */
  var CLOZE_SRS = (typeof window !== 'undefined' && window.AnFSpanishClozeSrs) || null;
  function clozePool() {
    var pool = [];
    V3.STORIES.forEach(function (st) {
      st.cloze.forEach(function (c) { pool.push(c); });
    });
    pool = pool.concat(exampleClozePool());
    if (!CLOZE_SRS) return pool;
    pool = pool.map(function (c) { return CLOZE_SRS.withId(c); }).filter(Boolean);
    /* Scheduled example/story items rotate out of the daily pool;
       their stored content keeps their due dates honoured. */
    return CLOZE_SRS.dedupe(pool.concat(
      CLOZE_SRS.itemsFromGraded(GRADED, GRADED_LEVELS),
      CLOZE_SRS.scheduledItems(clozeState())));
  }
  function clozeState() { return storeGet('anf-spanish-cloze-srs', {}); }
  function clozeMayPersist(round) {
    var safe = window.AnFSpanishSafe;
    return safe && typeof safe.privateSessionGeneration === 'function' && safe.shouldPersist() &&
      (!round || round.privateGeneration === safe.privateSessionGeneration());
  }
  function buildClozeSession(excludeIds) {
    var pool = clozePool();
    var items = CLOZE_SRS
      ? CLOZE_SRS.pickBatch(pool, clozeState(), Date.now(), 5, excludeIds || [])
      : pool.sort(function () { return Math.random() - 0.5; }).slice(0, 5);
    var canSave = clozeMayPersist();
    return { items: items, i: 0, done: 0, total: 0, privatePractice: !canSave,
      privateGeneration: canSave ? window.AnFSpanishSafe.privateSessionGeneration() : null };
  }
  var clozeSession = null;
  function renderCloze(body) {
    if (!clozeSession) {
      var due = CLOZE_SRS ? CLOZE_SRS.dueCount(clozePool(), clozeState(), Date.now()) : 0;
      body.appendChild(el('p', null, 'Five sentences, five missing words — from the graded stories and examples, mixed levels, no hints until you answer. Type the word from memory.' +
        (due ? ' ' + due + ' recall' + (due === 1 ? ' is' : 's are') + ' due back now.' : '') +
        (clozeMayPersist() ? ' Missed words return soon, known words stretch out.' :
           ' Private session: your answers do not change your saved schedule.') +
         ' No hearts, no daily cap — keep going as long as you like, stop whenever.'));
      var start = el('button', 'btn primary', 'Start cloze recall');
      start.type = 'button';
      start.addEventListener('click', function () { clozeSession = buildClozeSession(); renderReview(); });
      body.appendChild(start);
      return;
    }
    if (clozeSession.i >= clozeSession.items.length) {
      if (!clozeMayPersist()) clozeSession.privatePractice = true;
      if (!clozeSession.privatePractice) recordRetrieval();
      if (!clozeSession.celebrated) {
        clozeSession.celebrated = true;
        showWinBanner(body, 'Recall complete!');
        celebrate(body);
      }
      body.appendChild(el('h3', null, 'Recall complete'));
      body.appendChild(el('p', 'gloss', 'You finished ' + clozeSession.done + ' recalls this round' +
        (clozeSession.total > clozeSession.done ? ' (' + clozeSession.total + ' this sitting)' : '') +
        ' — levels mixed together, the way real Spanish mixes them.' +
         (clozeSession.privatePractice ? ' Private answers were not added to your schedule.' :
           ' Missed words are already scheduled to return soon.')));
      var again = el('button', 'btn primary', 'Keep going — five more');
      again.type = 'button';
      again.addEventListener('click', function () {
        var seen = clozeSession.items.map(function (c) { return c.id; }).filter(Boolean);
        var total = clozeSession.total;
        clozeSession = buildClozeSession(seen);
        clozeSession.total = total;
        renderReview();
      });
      body.appendChild(again);
      var stop = el('button', 'btn', 'Done for now');
      stop.type = 'button';
      stop.addEventListener('click', function () { clozeSession = null; renderReview(); });
      body.appendChild(stop);
      return;
    }
    var item = clozeSession.items[clozeSession.i];
    body.appendChild(el('p', 'kicker', 'Recall ' + (clozeSession.i + 1) + ' of ' + clozeSession.items.length + ' · ' + item.tense));
    var parts = item.s.split('___');
    var p = el('p', 'drill-q');
    p.appendChild(document.createTextNode(parts[0]));
    var input = document.createElement('input');
    input.type = 'text';
    input.name = 'drill-answer';
    input.setAttribute('aria-label', 'The missing word');
    input.setAttribute('autocomplete', 'off');
    p.appendChild(input);
    p.appendChild(document.createTextNode(parts[1] || ''));
    body.appendChild(p);
    var feedback = el('p', null, '');
    body.appendChild(feedback);
    var check = el('button', 'btn primary', 'Check');
    check.type = 'button';
    check.addEventListener('click', function () {
      var ok = norm(input.value) === norm(item.a);
      input.disabled = true;
      check.disabled = true;
      if (ok) {
        feedback.textContent = 'Yes — “' + item.a + '”. ' + item.note;
      } else {
        feedback.textContent = 'Not yet — the answer is “' + item.a + '”. ' + item.note;
      }
      clozeSession.done++;
      clozeSession.total++;
      if (!clozeMayPersist(clozeSession)) clozeSession.privatePractice = true;
      if (!clozeSession.privatePractice && CLOZE_SRS && item.id) {
        var content = item.src === 'graded' ? null
          : { s: item.s, a: item.a, note: item.note, tense: item.tense, src: item.src };
        storeSet('anf-spanish-cloze-srs',
          CLOZE_SRS.grade(clozeState(), item.id, ok, Date.now(), content));
      }
      appendExplainAnswer(body, { typed: input.value, expected: item.a,
        context: item.s.replace('___', item.a), note: item.note });
      var next = el('button', 'btn', clozeSession.i + 1 >= clozeSession.items.length ? 'See summary' : 'Next');
      next.type = 'button';
      next.addEventListener('click', function () { clozeSession.i++; renderReview(); });
      body.appendChild(next);
      next.focus();
    });
    body.appendChild(check);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check.click(); });
    input.focus();
  }

  /* ----- story chaining ----- */
  function renderChain(body) {
    body.appendChild(el('p', null, 'Link a few new words into one short, strange scene. Remember one word and the whole chain comes back.'));
    var all = fsrsGet();
    var keys = Object.keys(all).sort(function (a, b) { return (all[b].added || 0) - (all[a].added || 0); });
    var words = keys.slice(0, 5).map(function (k) { return all[k].lemma; });
    if (words.length < 3) {
      var rnd = mulberry32(daySeed('chain-' + todayKey()));
      var extra = state.wordlists.beginner.slice();
      while (words.length < 5 && extra.length) {
        var w = extra[Math.floor(rnd() * extra.length)];
        if (words.indexOf(w) === -1) words.push(w);
      }
    }
    body.appendChild(el('p', null, 'Your chain words: ' + words.join(', ') + '.'));
    var scene = 'En mi historia: ' + words[0] + ' se encontró con ' + words[1] + '. Juntos vieron ' + words[2] + ', y luego llegó ' + (words[3] || words[0]) + ' con ' + (words[4] || words[1]) + '. ¡Qué locura!';
    var area = document.createElement('textarea');
    area.rows = 4;
    area.value = scene;
    area.setAttribute('aria-label', 'Your chain scene');
    body.appendChild(area);
    body.appendChild(el('p', 'muted small', 'A starter scene — make it weirder, then save it. The stranger the picture, the better it sticks.'));
    var save = el('button', 'btn primary', 'Save my chain');
    save.type = 'button';
    save.addEventListener('click', function () {
      var chains = storeGet('anf-spanish-chains', []);
      chains.unshift({ date: todayKey(), words: words, text: area.value });
      storeSet('anf-spanish-chains', chains.slice(0, 20));
      save.textContent = 'Chain saved ✓';
    });
    body.appendChild(save);
    var chains = storeGet('anf-spanish-chains', []);
    if (chains.length) {
      body.appendChild(el('h4', null, 'Saved chains'));
      chains.slice(0, 3).forEach(function (ch) {
        body.appendChild(el('p', null, ch.text));
        body.appendChild(el('p', 'muted small', ch.date));
      });
    }
  }

  /* ----- self-talk studio ----- */
  var selfTalkIdx = 0, selfTalkOwner = 0, selfTalkSpeech = null, selfTalkPrivacyRenderPending = false;
  function selfTalkScope() {
    var h = window.AnFSpanishSafe;
    if (!h || typeof h.privateSessionGeneration !== 'function' || typeof h.shouldPersist !== 'function') return null;
    var ordinary = h.shouldPersist();
    return { owner: selfTalkOwner, helper: h, generation: h.privateSessionGeneration(), ordinary: ordinary, prompt: selfTalkPrompt().es, day: todayKey() };
  }
  function selfTalkCurrent(scope, persist) {
    var now = selfTalkScope();
    return !!(scope && now && scope.owner === now.owner && scope.helper === now.helper &&
      scope.generation === now.generation && scope.ordinary === now.ordinary &&
      scope.prompt === now.prompt && scope.day === now.day &&
      $('view-selftalk').classList.contains('active') && (!persist || now.ordinary));
  }
  function selfTalkRead(key, fallback) {
    var raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  }
  function selfTalkWrite(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    if (typeof WIDGET_KEYS !== 'undefined' && WIDGET_KEYS && WIDGET_KEYS[key]) scheduleWidgetSnapshot();
  }
  function selfTalkInvalidate() {
    selfTalkOwner++;
    if (selfTalkSpeech) {
      var speech = selfTalkSpeech; selfTalkSpeech = null;
      try { speech.abort(); } catch (e) {}
    }
    selfTalkStopRecording();
    $('selftalk-input').value = '';
  }
  function selfTalkBind(id, handler) {
    var previous = $(id), next = previous.cloneNode(true);
    previous.replaceWith(next);
    next.addEventListener('click', handler);
    return next;
  }
  function selfTalkRecognize(scope) {
    if (!selfTalkCurrent(scope, true)) return;
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR || selfTalkSpeech) return;
    if (!window.confirm('Your browser may send microphone audio to a speech recognition service. Continue, or cancel and type instead?')) return;
    if (!selfTalkCurrent(scope, true)) return;
    var rec;
    try {
      rec = new SR();
      selfTalkSpeech = rec;
      rec.lang = voiceLang();
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      $('selftalk-mic-note').textContent = 'Listening… your browser may send audio to a speech service.';
      rec.onresult = function (ev) {
        if (selfTalkSpeech !== rec || !selfTalkCurrent(scope, true)) return;
        var text = ev.results[0][0].transcript;
        $('selftalk-input').value += ($('selftalk-input').value ? ' ' : '') + text;
        $('selftalk-mic-note').textContent = 'Heard: “' + text + '” — edit it if you like, then save.';
      };
      rec.onerror = function () {
        if (selfTalkSpeech === rec && selfTalkCurrent(scope, true)) $('selftalk-mic-note').textContent = 'I could not hear that — try again, or type instead.';
      };
      rec.onend = function () { if (selfTalkSpeech === rec) selfTalkSpeech = null; };
      rec.start();
    } catch (e) {
      if (selfTalkSpeech === rec) selfTalkSpeech = null;
      $('selftalk-mic-note').textContent = 'Voice input could not start — type instead.';
    }
  }
  function selfTalkPrompt() {
    var rnd = mulberry32(daySeed('selftalk-' + todayKey()));
    var base = Math.floor(rnd() * V3.SELF_TALK_PROMPTS.length);
    return V3.SELF_TALK_PROMPTS[(base + selfTalkIdx) % V3.SELF_TALK_PROMPTS.length];
  }
  function renderSelfTalk() {
    var pr = selfTalkPrompt();
    $('selftalk-when').textContent = (pr.when === 'morning' ? 'Morning prompt' : 'Evening prompt') + ' · ' + todayKey();
    $('selftalk-prompt').textContent = pr.es;
    $('selftalk-prompt-en').textContent = pr.en;
    $('selftalk-model').textContent = pr.model;
    $('selftalk-listen').onclick = function () { speak(pr.model, 'es-ES'); };
    $('selftalk-saved-note').hidden = true;
    var entries = storeGet('anf-spanish-selftalk', []);
    var box = $('selftalk-entries');
    box.innerHTML = '';
    if (!entries.length) {
      box.appendChild(el('p', 'muted small', 'No entries yet — your first one goes here.'));
    } else {
      entries.slice(0, 10).forEach(function (e) {
        box.appendChild(el('p', null, e.text));
        box.appendChild(el('p', 'muted small', e.date + ' · ' + e.prompt));
      });
    }
    var sr = window.SpeechRecognition || window.webkitSpeechRecognition;
    var scope = selfTalkScope();
    var mic = selfTalkBind('selftalk-mic', function () { selfTalkRecognize(scope); });
    mic.disabled = !sr || !scope || !scope.ordinary;
    if (!scope || !scope.ordinary) {
      $('selftalk-mic-note').textContent = 'Private or unavailable privacy guard — type instead. Practice is not saved.';
    } else if (!sr) {
      mic.disabled = true;
      $('selftalk-mic-note').textContent = 'Voice input is not supported in this browser — type your answer instead.';
    } else {
      $('selftalk-mic-note').textContent = 'Your browser may send audio to a speech recognition service. You can type instead.';
    }
    selfTalkBind('selftalk-save', function () { selfTalkSave(scope); });
    selfTalkBind('selftalk-next', function () {
      if (!selfTalkCurrent(scope, false)) return;
      selfTalkInvalidate(); selfTalkIdx++; renderSelfTalk();
    });
    renderSelfTalkExtras(scope);
  }
  function selfTalkSave(scope) {
    if (!selfTalkCurrent(scope, true)) {
      $('selftalk-mic-note').textContent = 'Not saved — Private or expired practice. Type a fresh entry in ordinary mode to save.';
      return;
    }
    var text = $('selftalk-input').value.trim();
    if (!text) { $('selftalk-mic-note').textContent = 'Write or speak a sentence first — even one word counts.'; return; }
    var pr = selfTalkPrompt();
    try {
      var entries = selfTalkRead('anf-spanish-selftalk', []);
      entries.unshift({ date: todayKey(), prompt: pr.es, text: text });
      selfTalkWrite('anf-spanish-selftalk', entries.slice(0, 50));
    } catch (e) {
      $('selftalk-mic-note').textContent = 'Not saved — storage unavailable. Your text is still here; try again.';
      return;
    }
    var gaps = Array.from(document.querySelectorAll('#gap-log input')).map(function (input) { return input.value; });
    selfTalkInvalidate();
    renderSelfTalk();
    document.querySelectorAll('#gap-log input').forEach(function (input, i) { input.value = gaps[i] || ''; });
    $('selftalk-saved-note').hidden = false;
  }

  /* ----- Today: i+1 queue + 10-minute loop ----- */
  var todayTimers = {};
  function pickTodayStory() {
    /* Graded at the user's level, always. The old pick sorted every
       library story by distance from 80% known, so at 0% known an
       Intermediate story won by accident and the copy called it the
       sweet spot. Coverage now only breaks ties inside the level. */
    var level = realuseLevel();
    var items = [];
    GRADED.forEach(function (st) {
      if (!st || !st.levels || !Array.isArray(st.levels[level])) return;
      var pseudo = gradedPseudo(st, level);
      items.push({ st: pseudo, graded: st, level: level, pct: storyKnownPct(pseudo) });
    });
    if (!items.length) {
      var beg = V3.STORIES.filter(function (s) { return s.level === 'Beginner'; });
      items = (beg.length ? beg : V3.STORIES).map(function (st) {
        return { st: st, graded: null, level: level, pct: storyKnownPct(st) };
      });
    }
    var i = window.ANF_REALUSE
      ? ANF_REALUSE.todayIndex(items, level, knownWordCount(), daySeed('today-story-' + todayKey()))
      : 0;
    return items[i < 0 ? 0 : i];
  }
  function todayNewWords() {
    var learned = learnedSet();
    var rnd = mulberry32(daySeed('today-words-' + todayKey()));
    var pool = (state.wordlists.beginner || []).filter(function (w) { return !learned[norm(w)]; }); /* nav is wired before dictionary data lands; a quick tap must not crash Today (found by tools/screenshot-proof.js) */
    var out = [];
    while (out.length < 2 && pool.length) {
      out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
    }
    return out;
  }
  function todayState() { return storeGet('anf-spanish-today', {}); }
  function todayDone() {
    var s = todayState();
    return s.date === todayKey() ? (s.steps || {}) : {};
  }
  function fmtTime(sec) {
    return String(Math.floor(sec / 60)) + ':' + String(sec % 60).padStart(2, '0');
  }
  function renderToday() {
    var pick = pickTodayStory();
    var st = pick.st;
    $('today-story-title').textContent = 'Today’s story: ' + st.title + ' · ' + st.level;
    $('today-iplus').textContent = !pick.graded
      ? 'Graded stories are unavailable right now, so this is a ' + st.level +
        ' library story — not a level-matched pick.'
      : window.ANF_REALUSE
        ? ANF_REALUSE.coverageCopy(pick.pct, knownWordCount(), pick.level)
        : 'Graded ' + pick.level + '.';
    var done = todayDone();
    var steps = $('today-steps');
    steps.innerHTML = '';
    var newWords = todayNewWords();
    var defs = [
      { n: 1, mins: 3, title: 'Minutes 1–3 · Read & listen', body: 'Read the story, tap words you don’t know, and listen to it once.' },
      { n: 2, mins: 3, title: 'Minutes 4–6 · Shadow & recall', body: 'Say the 3 key sentences out loud, then do 5 cloze recalls.' },
      { n: 3, mins: 4, title: 'Minutes 7–10 · Talk to yourself', body: 'Write 3 sentences in Spanish using at least 2 of today’s new words: ' + newWords.map(function (w) { var e = state.byEs[norm(w)]; return w + (e ? ' (' + e.en + ')' : ''); }).join(', ') + '.' }
    ];
    defs.forEach(function (d) {
      var card = el('div', 'today-step');
      var head = el('p', null, (done[d.n] ? '✓ ' : '') + d.title);
      card.appendChild(head);
      card.appendChild(el('p', 'muted small', d.body));
      var row = el('div', 'timer-row');
      var clock = el('span', 'timer', fmtTime((todayTimers[d.n] && todayTimers[d.n].remaining !== undefined ? todayTimers[d.n].remaining : d.mins * 60)));
      row.appendChild(clock);
      var tbtn = el('button', 'btn small', (todayTimers[d.n] && todayTimers[d.n].running) ? 'Pause' : 'Start timer');
      tbtn.type = 'button';
      tbtn.addEventListener('click', function () { toggleTimer(d.n, d.mins * 60, clock, tbtn); });
      row.appendChild(tbtn);
      var doneBtn = el('button', 'btn small', done[d.n] ? 'Done ✓' : 'Mark done');
      doneBtn.type = 'button';
      doneBtn.disabled = !!done[d.n];
      doneBtn.addEventListener('click', function () {
        var s = todayState();
        if (s.date !== todayKey()) s = { date: todayKey(), steps: {} };
        s.steps[d.n] = true;
        storeSet('anf-spanish-today', s);
        awardPoints(15);
        renderToday();
      });
      row.appendChild(doneBtn);
      card.appendChild(row);
      if (d.n === 1) {
        var open = el('button', 'btn small', 'Open the story');
        open.type = 'button';
        open.addEventListener('click', function () {
          showView('stories');
          if (pick.graded) openGraded(pick.graded, pick.level); else openStory(st.id);
        });
        card.appendChild(open);
        var listen = el('button', 'btn small', 'Listen');
        listen.type = 'button';
        /* Sentence by sentence: recorded clips where they exist, a
           stoppable sequence either way — never one long utterance. */
        listen.addEventListener('click', function () {
          speakSeq(st.sentences.map(function (s) { return s.es; }), 'es-ES', null,
            function () { setPlaying(listen, true); },
            function () { if (playingBtn) setPlaying(playingBtn, false); });
        });
        card.appendChild(listen);
      } else if (d.n === 2) {
        st.sentences.slice(0, 3).forEach(function (s) {
          var r = el('div', 'listen-row');
          r.appendChild(el('span', 'w', s.es));
          var lb = el('button', 'btn small', 'Listen');
          lb.type = 'button';
          lb.addEventListener('click', function () { speak(s.es, 'es-ES'); });
          r.appendChild(lb);
          card.appendChild(r);
        });
        var cloze = el('button', 'btn small', 'Start 5 cloze recalls');
        cloze.type = 'button';
        cloze.addEventListener('click', function () {
          reviewMode = 'cloze';
          clozeSession = null;
          showView('review');
        });
        card.appendChild(cloze);
      } else {
        var talk = el('button', 'btn small', 'Open Self-Talk');
        talk.type = 'button';
        talk.addEventListener('click', function () { showView('selftalk'); });
        card.appendChild(talk);
      }
      steps.appendChild(card);
    });
    updateTodayRing();
    var doneCount = [1, 2, 3].filter(function (k) { return done[k]; }).length;
    if (doneCount === 3) {
      if (todayWinShownFor !== todayKey()) {
        todayWinShownFor = todayKey();
        showWinBanner($('today-card'), 'Today complete — all 3 steps done!');
        celebrate($('today-card'));
        awardBadge('today-hero');
      }
    } else {
      var oldBanner = $('today-card').querySelector('.win-banner');
      if (oldBanner) oldBanner.parentNode.removeChild(oldBanner);
    }
    renderStreaks();
  }
  function toggleTimer(n, total, clockEl, btn) {
    var t = todayTimers[n] || (todayTimers[n] = { remaining: total, running: false, id: null });
    if (t.running) {
      clearInterval(t.id);
      t.running = false;
      btn.textContent = 'Start timer';
    } else {
      t.running = true;
      btn.textContent = 'Pause';
      t.id = setInterval(function () {
        t.remaining--;
        if (t.remaining <= 0) {
          clearInterval(t.id);
          t.running = false;
          t.remaining = 0;
          clockEl.textContent = '0:00';
          btn.textContent = 'Time’s up — mark it done';
          return;
        }
        clockEl.textContent = fmtTime(t.remaining);
      }, 1000);
    }
  }

  /* ================================================================
     v6 — fast-conversational methods + street Spanish
     Sources: research_notes/fast-conversational-spanish-methods-20261207-0635
     and research_notes/street-spanish-fast-learning-app-20261207-0645.
     Build order follows the second report's ranked list.
     All content in app/data/v6-content.js (ANF_V6), all original.
     ================================================================ */

  /* ----- v6.4: two streaks — attendance vs retrieval ----- */
  function streaksGet() { return storeGet('anf-spanish-streaks', { lastVisit: '', attend: 0, lastRetrieval: '', retrieval: 0 }); }
  function yesterdayKey() {
    var d = new Date(Date.now() - 86400000);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function recordVisit() {
    var s = streaksGet();
    var t = todayKey();
    if (s.lastVisit === t) return s;
    s.attend = (s.lastVisit === yesterdayKey()) ? s.attend + 1 : 1;
    s.lastVisit = t;
    storeSet('anf-spanish-streaks', s);
    recordActivity('visit', 1);
    return s;
  }
  /* Call this when a review round is actually finished. Opening the app
     does not count — only retrieval does. */
  function recordRetrieval() {
    var s = streaksGet();
    var t = todayKey();
    if (s.lastRetrieval === t) return s;
    s.retrieval = (s.lastRetrieval === yesterdayKey()) ? s.retrieval + 1 : 1;
    s.lastRetrieval = t;
    storeSet('anf-spanish-streaks', s);
    recordActivity('review', 1);
    return s;
  }
  function renderStreaks() {
    var s = recordVisit();
    renderStreakChip(s);
    var elx = $('today-streaks');
    if (!elx) return;
    elx.textContent = 'Attendance ' + s.attend + ' day' + (s.attend === 1 ? '' : 's') +
      ' · Retrieval ' + s.retrieval + ' day' + (s.retrieval === 1 ? '' : 's') +
      ' — showing up counts once; finishing a review counts twice.';
  }

  /* ----- v6.1: prompted-recall + SM-2 engine (Pimsleur-style) -----
     The user produces the Spanish BEFORE the model answer appears, then
     self-grades. Graduated intervals: Again → 10 min; Hard/Good/Easy →
     SM-2 spacing (1d → 6d → ease-scaled). Separate store from FSRS so the
     two engines never fight over the same words. */
  function sm2Get() { return storeGet('anf-spanish-sm2', {}); }
  function sm2AddItem(en, es, topic) {
    var key = norm(es);
    var all = sm2Get();
    if (all[key]) return all[key];
    all[key] = { en: en, es: es, topic: topic || 'general', ease: 2.5, interval: 0, due: Date.now(), reps: 0, lapses: 0 };
    storeSet('anf-spanish-sm2', all);
    return all[key];
  }
  function sm2Seed() {
    var all = sm2Get();
    var changed = false;
    ANF_V6.RECALL.forEach(function (it) {
      var k = norm(it.es);
      if (!all[k]) {
        all[k] = { en: it.en, es: it.es, topic: it.t, ease: 2.5, interval: 0, due: Date.now(), reps: 0, lapses: 0 };
        changed = true;
      }
    });
    if (changed) storeSet('anf-spanish-sm2', all);
    return all;
  }
  function sm2Apply(node, grade, now) {
    /* grade: 1 Again, 2 Hard, 3 Good, 4 Easy — classic SM-2. */
    if (grade === 1) {
      node.ease = Math.max(1.3, node.ease - 0.2);
      node.interval = 0;
      node.lapses++;
      node.due = now + 10 * 60000;
    } else {
      if (grade === 2) { node.ease = Math.max(1.3, node.ease - 0.15); node.interval = Math.max(1, Math.round(node.interval * 1.2)); }
      else if (grade === 3) { node.interval = node.reps === 0 ? 1 : node.reps === 1 ? 6 : Math.round(node.interval * node.ease); }
      else { node.ease = node.ease + 0.15; node.interval = node.reps === 0 ? 4 : node.reps === 1 ? 6 : Math.round(node.interval * node.ease * 1.3); }
      node.due = now + node.interval * 86400000;
    }
    node.reps++;
    node.lastReviewed = now;
    node.lastGrade = grade;
    return node;
  }
  function sm2DueLabel(node, grade) {
    var copy = JSON.parse(JSON.stringify(node));
    sm2Apply(copy, grade, Date.now());
    var mins = Math.round((copy.due - Date.now()) / 60000);
    if (mins < 60) return mins + ' min';
    var days = (copy.due - Date.now()) / 86400000;
    if (days < 1) return Math.round(mins / 60) + ' h';
    return Math.round(days) + 'd';
  }
  function recallCounts() {
    var all = sm2Seed();
    var now = Date.now(), due = 0, fresh = 0, total = 0;
    Object.keys(all).forEach(function (k) {
      total++;
      if (all[k].due <= now) due++;
      if (all[k].reps === 0) fresh++;
    });
    return { due: due, fresh: fresh, total: total };
  }
  function buildRecallQueue() {
    var all = sm2Seed();
    var now = Date.now();
    var due = [], fresh = [];
    Object.keys(all).forEach(function (k) {
      if (all[k].due <= now) due.push(k);
      else if (all[k].reps === 0) fresh.push(k);
    });
    due.sort(function (a, b) { return all[a].due - all[b].due; });
    var queue = due.slice(0, 12);
    fresh.slice(0, 3).forEach(function (k) { if (queue.indexOf(k) === -1) queue.push(k); });
    return queue.slice(0, 15);
  }
  var recallSession = null;
  function renderRecall(body) {
    if (!recallSession) {
      var c = recallCounts();
      body.appendChild(el('p', null, 'Say it before you see it. The prompt shows the English — produce the Spanish out loud first, then reveal the answer and grade yourself honestly.'));
      body.appendChild(el('p', null, c.due + ' due now · ' + c.fresh + ' new · ' + c.total + ' in the drill.'));
      var start = el('button', 'btn primary', 'Start recall drill');
      start.type = 'button';
      start.addEventListener('click', function () {
        recallSession = { queue: buildRecallQueue(), i: 0, done: 0, requeued: {} };
        renderReview();
      });
      body.appendChild(start);
      return;
    }
    if (recallSession.i >= recallSession.queue.length) {
      recordRetrieval();
      if (!recallSession.celebrated) {
        recallSession.celebrated = true;
        showWinBanner(body, 'Recall drill complete!');
        celebrate(body);
      }
      body.appendChild(el('h3', null, 'Recall drill complete'));
      body.appendChild(el('p', 'gloss', 'You finished ' + recallSession.done + ' prompts. The ones marked Again come back in 10 minutes; the rest come back when your memory needs them.'));
      var again = el('button', 'btn primary', 'Another round');
      again.type = 'button';
      again.addEventListener('click', function () { recallSession = null; renderReview(); });
      body.appendChild(again);
      return;
    }
    var key = recallSession.queue[recallSession.i];
    var all = sm2Get();
    var node = all[key];
    if (!node) { recallSession.i++; renderReview(); return; }
    body.appendChild(el('p', 'kicker', 'Prompt ' + (recallSession.i + 1) + ' of ' + recallSession.queue.length + ' · ' + node.topic));
    body.appendChild(el('h3', null, node.en));
    var hint = el('p', 'gloss', 'Say the Spanish out loud first. The pause is the exercise — do not peek.');
    body.appendChild(hint);
    /* Speaking check: say the Spanish and see if the browser heard it.
       A correct hearing reveals the answer, so you can grade yourself. */
    body.appendChild(makeSpeakingCheck(node.es, {
      label: 'Say it — check my speaking',
      onResult: function (heard, grade) {
        if (grade === 'correct') {
          ans.hidden = false;
          reveal.disabled = true;
          speak(node.es, voiceLang());
        }
      }
    }));
    var reveal = el('button', 'btn primary', 'I said it — show the answer');
    reveal.type = 'button';
    body.appendChild(reveal);
    var ans = el('div');
    ans.hidden = true;
    ans.appendChild(el('h3', null, node.es));
    var listen = el('button', 'btn small', 'Listen');
    listen.type = 'button';
    listen.addEventListener('click', function () { speak(node.es, 'es-ES'); });
    ans.appendChild(listen);
    ans.appendChild(el('p', 'gloss', 'How close were you? Grade honestly — an honest “Again” is worth more than a kind “Good”.'));
    var grades = [['Again', 1], ['Hard', 2], ['Good', 3], ['Easy', 4]];
    grades.forEach(function (g) {
      var b = el('button', 'btn small', g[0] + ' · ' + sm2DueLabel(node, g[1]));
      b.type = 'button';
      b.addEventListener('click', function () {
        var now = Date.now();
        var store = sm2Get();
        sm2Apply(store[key], g[1], now);
        storeSet('anf-spanish-sm2', store);
        /* Again / Hard items re-appear at the end of this round, once —
           the short-interval re-prompt (5 s / 25 s / 2 min) inside the drill. */
        if ((g[1] === 1 || g[1] === 2) && !recallSession.requeued[key]) {
          recallSession.requeued[key] = true;
          recallSession.queue.push(key);
        }
        recallSession.done++;
        recallSession.i++;
        renderReview();
      });
      ans.appendChild(b);
    });
    body.appendChild(ans);
    reveal.addEventListener('click', function () {
      ans.hidden = false;
      reveal.disabled = true;
      speak(node.es, 'es-ES');
    });
  }

  /* ----- v6.2 + v6.7: survival scripts & role-play simulations ----- */
  var speakMode = 'scripts';
  var currentScript = null;
  var scriptPractice = true;
  var rpSession = null;
  function renderSpeak() {
    document.querySelectorAll('[data-speak-mode]').forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-speak-mode') === speakMode);
    });
    var body = $('speak-body');
    body.innerHTML = '';
    if (speakMode === 'scripts') renderScripts(body);
    else renderRoleplayList(body);
  }
  function scriptListenBtn(text) {
    var b = el('button', 'btn small', 'Listen');
    b.type = 'button';
    b.addEventListener('click', function () { speak(text, 'es-ES'); });
    return b;
  }
  function renderScripts(body) {
    if (!currentScript) {
      body.appendChild(el('p', null, 'Seven real conversations. Learn the script, say your lines out loud, then play the scene. Tap a script to open it.'));
      ANF_V6.SCRIPTS.forEach(function (sc) {
        var card = el('div', 'card');
        card.appendChild(el('h3', null, sc.title));
        card.appendChild(el('p', 'muted small', sc.intro + ' · ' + sc.place + ' · ' + sc.level));
        var open = el('button', 'btn', 'Open the script');
        open.type = 'button';
        open.addEventListener('click', function () { currentScript = sc.id; renderSpeak(); });
        card.appendChild(open);
        body.appendChild(card);
      });
      return;
    }
    var sc = ANF_V6.SCRIPTS.filter(function (s) { return s.id === currentScript; })[0];
    var back = el('button', 'btn small back', '← All scripts');
    back.type = 'button';
    back.addEventListener('click', function () { currentScript = null; renderSpeak(); });
    body.appendChild(back);
    body.appendChild(el('h3', null, sc.title));
    body.appendChild(el('p', 'muted small', sc.intro));
    var toggle = el('button', 'btn small', scriptPractice ? 'Practice mode: ON — your lines are hidden' : 'Practice mode: OFF — your lines are shown');
    toggle.type = 'button';
    toggle.addEventListener('click', function () { scriptPractice = !scriptPractice; renderSpeak(); });
    body.appendChild(toggle);
    sc.turns.forEach(function (turn) {
      var card = el('div', 'card script-turn ' + (turn.w === 'u' ? 'turn-you' : 'turn-them'));
      card.appendChild(el('p', 'kicker', turn.w === 'u' ? 'YOU' : 'THEM'));
      if (turn.w === 'u' && scriptPractice) {
        var hid = el('p', 'gloss', 'Your line is hidden. Say it out loud first, then tap to check.');
        var rev = el('button', 'btn small', 'Show my line');
        rev.type = 'button';
        rev.addEventListener('click', function () {
          hid.textContent = turn.es;
          rev.remove();
          card.appendChild(el('p', 'muted small', turn.en));
          card.appendChild(scriptListenBtn(turn.es));
        });
        card.appendChild(hid);
        card.appendChild(rev);
      } else {
        card.appendChild(el('p', null, turn.es));
        card.appendChild(el('p', 'muted small', turn.en));
        card.appendChild(scriptListenBtn(turn.es));
      }
      body.appendChild(card);
    });
    var drill = el('button', 'btn primary', 'Drill these lines in Recall');
    drill.type = 'button';
    drill.addEventListener('click', function () {
      sc.turns.filter(function (t) { return t.w === 'u'; }).forEach(function (t) {
        sm2AddItem(t.en, t.es, 'script: ' + sc.id);
      });
      drill.textContent = 'Added to Recall — find it in the Review tab';
      drill.disabled = true;
    });
    body.appendChild(drill);
  }
  function rpMatch(input, choice) {
    var a = norm(input).split(/\s+/).filter(Boolean);
    var b = norm(choice).split(/\s+/).filter(Boolean);
    if (a.length < 2 || !b.length) return false;
    if (a.join(' ') === b.join(' ')) return true;
    var small = a.length <= b.length ? a : b;
    var big = a.length <= b.length ? b : a;
    return small.every(function (w) { return big.indexOf(w) !== -1; });
  }
  function renderRoleplayList(body) {
    if (!rpSession) {
      body.appendChild(el('p', null, 'The app plays the other person line by line. You answer — in Guided mode pick the best reply; in Recall mode type or speak it from memory.'));
      ANF_V6.ROLEPLAY.forEach(function (sc) {
        var card = el('div', 'card');
        card.appendChild(el('h3', null, sc.title));
        card.appendChild(el('p', 'muted small', sc.goal + ' · ' + sc.place + ' · ' + sc.level));
        var guided = el('button', 'btn', 'Guided — choose the reply');
        guided.type = 'button';
        guided.addEventListener('click', function () { rpSession = { sc: sc.id, nodeId: sc.start, mode: 'guided', missed: [], log: [] }; renderSpeak(); });
        var recall = el('button', 'btn', 'Recall — answer from memory');
        recall.type = 'button';
        recall.addEventListener('click', function () { rpSession = { sc: sc.id, nodeId: sc.start, mode: 'recall', missed: [], log: [] }; renderSpeak(); });
        card.appendChild(guided);
        card.appendChild(recall);
        body.appendChild(card);
      });
      return;
    }
    var sc = ANF_V6.ROLEPLAY.filter(function (s) { return s.id === rpSession.sc; })[0];
    var node = sc.nodes[rpSession.nodeId];
    var back = el('button', 'btn small back', '← End role-play');
    back.type = 'button';
    back.addEventListener('click', function () { rpSession = null; renderSpeak(); });
    body.appendChild(back);
    body.appendChild(el('h3', null, sc.title + ' · ' + (rpSession.mode === 'guided' ? 'Guided' : 'Recall')));
    if (node.end) {
      body.appendChild(el('p', null, node.es));
      body.appendChild(el('p', 'muted small', node.en || ''));
      var summary = rpSession.missed.length ?
        'You missed ' + rpSession.missed.length + ' line' + (rpSession.missed.length === 1 ? '' : 's') + ' — they are saved below. Add them to Recall and they will be easy next time.' :
        'You handled every line. Nice work — try it again in Recall mode for the real test.';
      body.appendChild(el('p', 'gloss', summary));
      rpSession.missed.forEach(function (m) {
        var c = el('div', 'card');
        c.appendChild(el('p', null, m.es));
        c.appendChild(el('p', 'muted small', m.en));
        body.appendChild(c);
      });
      if (rpSession.missed.length) {
        var add = el('button', 'btn primary', 'Add missed lines to Recall');
        add.type = 'button';
        add.addEventListener('click', function () {
          rpSession.missed.forEach(function (m) { sm2AddItem(m.en, m.es, 'role-play: ' + sc.id); });
          add.textContent = 'Added — find them in the Review tab';
          add.disabled = true;
        });
        body.appendChild(add);
      }
      var again = el('button', 'btn', 'Play again');
      again.type = 'button';
      again.addEventListener('click', function () { rpSession = null; renderSpeak(); });
      body.appendChild(again);
      return;
    }
    body.appendChild(el('p', null, node.es));
    body.appendChild(el('p', 'muted small', node.en || ''));
    body.appendChild(scriptListenBtn(node.es));
    function rpChoiceButtons(markMissed) {
      node.ch.forEach(function (ch) {
        var wrap = el('div');
        var b = el('button', 'btn rp-choice', ch.t);
        b.type = 'button';
        b.addEventListener('click', function () {
          if (markMissed) rpSession.missed.push({ es: ch.t, en: ch.en });
          rpSession.log.push(ch.t);
          rpSession.nodeId = ch.n;
          renderSpeak();
        });
        wrap.appendChild(b);
        wrap.appendChild(el('p', 'muted small', ch.en));
        body.appendChild(wrap);
      });
    }
    if (rpSession.mode === 'guided') {
      rpChoiceButtons(false);
    } else {
      var input = document.createElement('input');
      input.type = 'text';
      input.name = 'selftalk-reply';
      input.setAttribute('aria-label', 'Your reply in Spanish');
      input.setAttribute('autocomplete', 'off');
      body.appendChild(input);
      var feedback = el('p', null, '');
      body.appendChild(feedback);
      var choicesShown = false;
      var check = el('button', 'btn primary', 'Check my reply');
      check.type = 'button';
      check.addEventListener('click', function () {
        var hit = null;
        node.ch.forEach(function (ch) { if (rpMatch(input.value, ch.t)) hit = ch; });
        if (hit) {
          feedback.textContent = 'That works — ' + hit.t;
          rpSession.log.push(hit.t);
          rpSession.nodeId = hit.n;
          var next = el('button', 'btn', 'Continue');
          next.type = 'button';
          next.addEventListener('click', function () { renderSpeak(); });
          body.appendChild(next);
          next.focus();
        } else if (!choicesShown) {
          choicesShown = true;
          input.disabled = true;
          check.disabled = true;
          feedback.textContent = 'Not quite. The other person looks confused — pick the reply that fits.';
          rpChoiceButtons(true);
        }
      });
      body.appendChild(check);
      /* Speaking check (replaces the old ungraded "Say it instead" mic):
         say a reply and the browser grades it — correct advances the
         scene, close / not-matching shows the heard text and lets you
         try again or type it. */
      body.appendChild(makeSpeakingCheck(node.ch.map(function (ch) { return ch.t; }), {
        label: 'Say it — check my speaking',
        quiet: true,
        onResult: function (heard, grade) {
          input.value = heard;
          if (grade === 'correct') {
            var hit = null;
            node.ch.forEach(function (ch) { if (!hit && gradeSpoken(heard, ch.t) === 'correct') hit = ch; });
            if (hit) {
              feedback.textContent = 'That works — heard: “' + heard + '”';
              feedback.className = 'gloss correct';
              rpSession.log.push(hit.t);
              rpSession.nodeId = hit.n;
              var next = el('button', 'btn', 'Continue');
              next.type = 'button';
              next.addEventListener('click', function () { renderSpeak(); });
              body.appendChild(next);
              next.focus();
            } else {
              feedback.textContent = 'Heard: “' + heard + '” — right Spanish, but not the reply this scene needs. Try again, or type it.';
            }
          } else if (grade === 'close') {
            feedback.textContent = 'Close — heard: “' + heard + '”. Try again, or type it.';
          } else {
            feedback.textContent = 'Not quite — heard: “' + heard + '”. Try again, or type it.';
          }
        }
      }));
    }
  }

  /* ----- v6.5: shadowing player ----- */
  var shadowClip = null;
  var shadowPlaying = false;
  function shadowClips() {
    return V3.STORIES.map(function (st) {
      return { id: st.id, story: st.title, level: st.level, lines: st.sentences };
    });
  }
  function shadowRate() {
    var r = document.querySelector('input[name="shadow-speed"]:checked');
    return r ? parseFloat(r.value) : 1;
  }
  function renderShadow() {
    var list = $('shadow-list');
    list.innerHTML = '';
    shadowClips().forEach(function (clip) {
      var card = el('div', 'card');
      card.appendChild(el('h3', null, clip.story + ' · ' + clip.level));
      card.appendChild(el('p', 'muted small', clip.lines.length + ' lines to shadow. Listen once, then speak along with it — half a second behind, copying the rhythm.'));
      var open = el('button', 'btn', shadowClip && shadowClip.id === clip.id ? 'Now playing' : 'Open this clip');
      open.type = 'button';
      open.addEventListener('click', function () { shadowClip = clip; renderShadow(); });
      card.appendChild(open);
      list.appendChild(card);
    });
    renderShadowPlayer();
  }
  function renderShadowPlayer() {
    var box = $('shadow-player');
    if (!shadowClip) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = '';
    box.appendChild(el('h3', null, shadowClip.story));
    var linesBox = el('div');
    shadowClip.lines.forEach(function (s, i) {
      var row = el('div', 'shadow-line');
      row.setAttribute('data-line', i);
      row.appendChild(el('p', null, s.es));
      row.appendChild(el('p', 'muted small', s.en));
      linesBox.appendChild(row);
    });
    box.appendChild(linesBox);
    var play = el('button', 'btn primary', 'Play all — shadow along');
    play.type = 'button';
    play.addEventListener('click', function () {
      shadowPlaying = true;
      var rows = box.querySelectorAll('.shadow-line');
      var lines = shadowClip.lines.map(function (s) { return s.es; });
      speakSeq(lines, 'es-ES', shadowRate(), function (i) {
        rows.forEach(function (r) { r.classList.toggle('active', +r.getAttribute('data-line') === i); });
      }, function () {
        shadowPlaying = false;
        rows.forEach(function (r) { r.classList.remove('active'); });
        if ($('shadow-loop') && $('shadow-loop').checked) play.click();
      });
    });
    box.appendChild(play);
    var slow = el('button', 'btn', 'Play slow (0.75×)');
    slow.type = 'button';
    slow.addEventListener('click', function () {
      var rows = box.querySelectorAll('.shadow-line');
      var lines = shadowClip.lines.map(function (s) { return s.es; });
      speakSeq(lines, 'es-ES', 0.75, function (i) {
        rows.forEach(function (r) { r.classList.toggle('active', +r.getAttribute('data-line') === i); });
      }, function () { rows.forEach(function (r) { r.classList.remove('active'); }); });
    });
    box.appendChild(slow);
    var note = el('p', 'muted small', 'Shadowing is speaking along with the model — do not wait for it to finish. 10–20 minutes a day, five repetitions of the same clip, beats a new clip every day.');
    box.appendChild(note);
    var rec = el('button', 'btn', 'Record my take (60s max)');
    rec.type = 'button';
    rec.addEventListener('click', function () { shadowRecord(rec, box); });
    box.appendChild(rec);
  }
  var shadowRec = { rec: null, chunks: [], stream: null, timer: null, left: 60 };
  function shadowRecord(btn, box, scope) {
    if (shadowRec.rec && shadowRec.rec.state === 'recording') { shadowRec.rec.stop(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      btn.textContent = 'Recording is not available in this browser — listen and shadow along instead';
      btn.disabled = true;
      return;
    }
    var owner = { scope: scope, box: box, url: null, rec: null, stream: null, timer: null };
    if (scope) { framesStopRecording(); framesRecording = owner; }
    function current() { return !scope || (framesRecording === owner && framesCurrent(scope, box, false)); }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      if (!current()) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
      owner.stream = stream;
      var chunks = [], rec = new MediaRecorder(stream), left = 60;
      owner.rec = rec;
      shadowRec.rec = rec;
      btn.textContent = 'Stop recording (0:60)';
      rec.ondataavailable = function (e) { if (current() && e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = function () {
        clearInterval(owner.timer);
        stream.getTracks().forEach(function (t) { t.stop(); });
        if (!current()) return;
        btn.textContent = 'Record my take (60s max)';
        var blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
        var old = box.querySelector('audio');
        if (old) { URL.revokeObjectURL(old.src); old.remove(); }
        var audio = document.createElement('audio');
        audio.controls = true;
        owner.url = URL.createObjectURL(blob);
        audio.src = owner.url;
        box.appendChild(el('p', 'muted small', 'Your take — listen once and note one thing to fix:'));
        box.appendChild(audio);
      };
      rec.start();
      owner.timer = setInterval(function () {
        if (!current()) { clearInterval(owner.timer); if (rec.state === 'recording') rec.stop(); return; }
        left--;
        btn.textContent = 'Stop recording (0:' + String(left).padStart(2, '0') + ')';
        if (left <= 0) rec.stop();
      }, 1000);
    }).catch(function () {
      if (owner.stream) owner.stream.getTracks().forEach(function (t) { t.stop(); });
      if (!current()) return;
      btn.textContent = 'Microphone is not available here — listen and shadow along instead';
      btn.disabled = true;
    });
  }

  /* ----- Phrase Frames: one frame + one verb = a full sentence -----
     Data and verified Spanish live in phrase-frames.js; this is only
     the UI, reusing speak()/speakSeq(), the shadowing recorder and
     FSRS Review. Own Review verbs join the curated list when they are
     real infinitives; gerund frames only offer verbs whose gerund is
     safely known, and English is never invented for own words. */
  var PF = (typeof ANF_PHRASE_FRAMES !== 'undefined') ? ANF_PHRASE_FRAMES : null;
  var CG = (typeof ANF_COGNATE_FRAMES !== 'undefined') ? ANF_COGNATE_FRAMES : null;
  var RF = (typeof ANF_RECOMMENDATION_FRAMES !== 'undefined') ? ANF_RECOMMENDATION_FRAMES : null;
  var framesState = { person: 'yo', gender: 'm', level: 'all', frame: 'acabo-de',
    verb: 'trabajar', adj: 'cansado', chain: ['trabajar', 'correr', 'descansar'],
    chainAdj: 'cansado', mid: 'pero', end: 'así que',
    cogPattern: 'cion', cogWord: 'información', cogFrame: 'es',
    recFrame: 'deberias', recPhrase: 'probar', recDrill: 0,
    recAnswers: {}, recFeedback: '' };
  var framesTimer = null;
  function framesOwnVerbs() {
    if (!PF) return [];
    var curated = {};
    PF.VERBS.forEach(function (v) { curated[v.es] = true; });
    var out = [];
    var deck = fsrsGet();
    Object.keys(deck).forEach(function (k) {
      var lemma = String((deck[k] && deck[k].lemma) || '').toLowerCase().trim();
      if (!PF.isInfinitive(lemma) || curated[lemma]) return;
      var entry = state.byEs[norm(lemma)];
      /* A dictionary entry must say verb (lugar and mujer end like
         infinitives but are not); an unknown own card is trusted on
         shape alone. */
      if (entry && entry.pos && entry.pos.split(', ').indexOf('verb') === -1) return;
      out.push({ es: lemma, comp: '', gloss: (deck[k] && deck[k].en) || (entry && entry.en) || '', own: true });
    });
    return out.sort(function (a, b) { return a.es < b.es ? -1 : 1; });
  }
  function framesVerb(es, own) {
    var all = PF.VERBS.concat(own || []);
    for (var i = 0; i < all.length; i++) if (all[i].es === es) return all[i];
    return PF.VERBS[0];
  }
  function framesSelect(label, options, value, onChange) {
    var wrap = el('label', 'frames-field');
    wrap.appendChild(el('span', 'kicker', label));
    var sel = document.createElement('select');
    options.forEach(function (o) {
      if (o.group) {
        var g = document.createElement('optgroup');
        g.label = o.group;
        o.items.forEach(function (i) {
          var op = el('option', null, i.label); op.value = i.value; g.appendChild(op);
        });
        sel.appendChild(g);
      } else {
        var op2 = el('option', null, o.label); op2.value = o.value; sel.appendChild(op2);
      }
    });
    sel.value = value;
    sel.addEventListener('change', function () { onChange(sel.value); });
    wrap.appendChild(sel);
    return { wrap: wrap, sel: sel };
  }
  function framesScope(view) {
    var h = window.AnFSpanishSafe;
    if (!h || typeof h.shouldPersist !== 'function' || typeof h.privateSessionGeneration !== 'function') return null;
    var ordinary = h.shouldPersist();
    return { helper: h, generation: h.privateSessionGeneration(), ordinary: ordinary, view: view };
  }
  function framesCurrent(scope, node, persist) {
    var view = node && node.closest('.view');
    var now = view && framesScope(view.id);
    return !!(node && node.isConnected && view && view.classList.contains('active') && scope && now &&
      now.helper === scope.helper && now.generation === scope.generation &&
      now.ordinary === scope.ordinary && now.view === scope.view && (!persist || now.ordinary));
  }
  function framesRead(key, fallback) {
    var raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  }
  function framesWrite(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    if (typeof WIDGET_KEYS !== 'undefined' && WIDGET_KEYS && WIDGET_KEYS[key]) scheduleWidgetSnapshot();
  }
  var framesView = '', framesRecording = null, framesSpeech = null;
  function framesStopRecording() {
    var old = framesRecording;
    if (!old) return;
    framesRecording = null;
    clearInterval(old.timer);
    if (old.rec && old.rec.state === 'recording') old.rec.stop();
    if (old.stream) old.stream.getTracks().forEach(function (t) { t.stop(); });
    if (old.url) URL.revokeObjectURL(old.url);
    var audio = old.box.querySelector('audio');
    if (audio) audio.remove();
  }
  function framesSpeak(box, text, rate, localOnly, button, repeat) {
    var owner = { box: box, sequence: null };
    framesSpeech = owner;
    function done(ok) {
      if (framesSpeech === owner) framesSpeech = null;
      if (ok === false && box.isConnected) button.textContent = 'No on-device voice';
    }
    if (repeat) speakSeq([text, text, text], 'es-ES', rate, null, done, localOnly);
    else if (speak(text, 'es-ES', rate, done, localOnly) === false) done(false);
    // A sequence advances with the same token; a different player increments it.
    owner.sequence = speakSeqToken;
  }
  function framesDiscardPreview(preview) {
    if (framesRecording && preview.contains(framesRecording.box)) framesStopRecording();
    if (framesSpeech && preview.contains(framesSpeech.box)) {
      var old = framesSpeech;
      framesSpeech = null;
      if (old.sequence === speakSeqToken) stopListenAll();
    }
    preview.remove();
  }
  function framesActions(box, result, meaning, personal) {
    var scope = framesScope(framesView);
    // User-owned vocabulary and prepared lines must never reach network voices.
    var localOnly = personal || !result.en;
    var row = el('div', 'timer-row');
    var listen = el('button', 'btn small primary', 'Listen');
    listen.type = 'button';
    listen.addEventListener('click', function () {
      if (framesCurrent(scope, box, false)) framesSpeak(box, result.es, null, localOnly, listen, false);
    });
    var slow = el('button', 'btn small', 'Slow');
    slow.type = 'button';
    slow.addEventListener('click', function () {
      if (framesCurrent(scope, box, false)) framesSpeak(box, result.es, 0.75, localOnly, slow, false);
    });
    var shadow = el('button', 'btn small', 'Shadow ×3');
    shadow.type = 'button';
    shadow.title = 'Plays three times — speak along, half a second behind';
    shadow.addEventListener('click', function () {
      if (!framesCurrent(scope, box, false)) return;
      framesSpeak(box, result.es, 0.9, localOnly, shadow, true);
    });
    var rec = el('button', 'btn small', 'Record my take');
    rec.type = 'button';
    rec.addEventListener('click', function () { if (framesCurrent(scope, box, false)) shadowRecord(rec, box, scope); });
    var save = el('button', 'btn small', 'Save to Review');
    save.type = 'button';
    save.addEventListener('click', function () {
      if (!framesCurrent(scope, box, true)) { save.textContent = 'Not saved — Private or expired practice'; return; }
      try {
        var all = framesRead('anf-spanish-fsrs', {}), key = norm(result.es);
        if (!key || key === '__proto__' || key === 'constructor' || key === 'prototype') { save.textContent = 'Not saved — invalid review key'; return; }
        if (Object.prototype.hasOwnProperty.call(all, key)) { save.textContent = 'Already in Review ✓'; return; }
        var now = Date.now();
        all[key] = { lemma: result.es, en: result.en || meaning || 'Phrase Frames', state: 'new', stability: 0, difficulty: 5, due: now, reps: 0, lapses: 0, added: now };
        framesWrite('anf-spanish-fsrs', all);
        save.textContent = 'Saved to Review ✓';
      } catch (e) { save.textContent = 'Not saved — storage unavailable. Retry'; }
    });
    [listen, slow, shadow, rec, save].forEach(function (b) { row.appendChild(b); });
    box.appendChild(row);
  }
  function framesSentenceBox(result, ownNote) {
    var box = el('div', 'frames-sentence');
    box.appendChild(el('p', 'frames-es', result.es));
    box.appendChild(el('p', 'muted', result.en || ownNote ||
      'English forms of your own words are not guessed — the Spanish is exact.'));
    return box;
  }
  function renderFrames() {
    framesView = 'view-frames';
    framesStopRecording();
    var body = $('frames-body');
    if (!body) return;
    if (framesTimer) { clearInterval(framesTimer); framesTimer = null; }
    body.innerHTML = '';
    if (!PF) { body.appendChild(el('p', 'muted', 'Phrase Frames data did not load — reopen the app once you are online.')); return; }
    var own = framesOwnVerbs();
    var S = framesState;

    /* Who is speaking — applies to the builder and the chain. */
    var who = el('div', 'card');
    who.appendChild(el('h3', null, 'Who is speaking?'));
    var whoRow = el('div', 'frames-row');
    whoRow.appendChild(framesSelect('Person', PF.PERSONS.map(function (p) {
      return { value: p.id, label: p.es.m === p.es.f ? p.es.m : p.es.m + ' / ' + p.es.f };
    }), S.person, function (v) { S.person = v; renderFrames(); }).wrap);
    whoRow.appendChild(framesSelect('Agreement', [
      { value: 'm', label: 'cansado (masculine)' }, { value: 'f', label: 'cansada (feminine)' }
    ], S.gender, function (v) { S.gender = v; renderFrames(); }).wrap);
    who.appendChild(whoRow);
    who.appendChild(el('p', 'muted small', 'The pronoun is shown while you learn; in real speech Spanish usually drops it — the verb already says who. Vosotros is Spain; ustedes is used everywhere else.'));
    body.appendChild(who);

    /* ---- one frame, one verb ---- */
    var card = el('div', 'card');
    card.appendChild(el('h3', null, 'Build a sentence'));
    var levels = el('div', 'timer-row');
    ['all', 'A1', 'A2', 'B1'].forEach(function (lv) {
      var b = el('button', 'btn small' + (S.level === lv ? ' primary' : ''), lv === 'all' ? 'All levels' : lv);
      b.type = 'button';
      b.addEventListener('click', function () {
        S.level = lv;
        if (lv !== 'all' && PF.frame(S.frame).level !== lv) {
          S.frame = PF.FRAMES.filter(function (f) { return f.level === lv; })[0].id;
        }
        renderFrames();
      });
      levels.appendChild(b);
    });
    card.appendChild(levels);
    card.appendChild(el('p', 'muted small', 'A1: now and next. A2: just did, was going to, starting and stopping. B1: intention, effort, on doing. Nothing is locked — the levels are a path, not a gate.'));
    var shown = PF.FRAMES.filter(function (f) { return S.level === 'all' || f.level === S.level; });
    var groups = ['A1', 'A2', 'B1'].filter(function (lv) {
      return shown.some(function (f) { return f.level === lv; });
    }).map(function (lv) {
      return { group: lv, items: shown.filter(function (f) { return f.level === lv; }).map(function (f) {
        return { value: f.id, label: f.title + ' — ' + f.meaning };
      }) };
    });
    var f = PF.frame(S.frame);
    card.appendChild(framesSelect('Frame (' + PF.FRAMES.length + ' in all)', groups, S.frame,
      function (v) { S.frame = v; renderFrames(); }).wrap);
    if (f.kind === 'impersonal') {
      card.appendChild(el('p', 'muted small', 'No person for this one — hay que says what needs doing, never who does it.'));
    }
    var item, ownNote = null;
    if (f.kind === 'adj') {
      card.appendChild(framesSelect('Adjective', PF.ADJECTIVES.map(function (a) {
        return { value: a.es, label: a.es + ' — ' + a.en };
      }), S.adj, function (v) { S.adj = v; renderFrames(); }).wrap);
      item = PF.ADJECTIVES.filter(function (a) { return a.es === S.adj; })[0] || PF.ADJECTIVES[0];
    } else {
      var usable = function (v) { return f.kind !== 'ger' || !!PF.verbPhrase(v, PF.person(S.person), 'ger'); };
      var cur = PF.VERBS.filter(usable), mine = own.filter(usable);
      if (!cur.concat(mine).some(function (v) { return v.es === S.verb; })) S.verb = cur[0].es;
      var opts = [{ group: 'Everyday verbs', items: cur.map(function (v) {
        return { value: v.es, label: v.es + (v.comp ? ' ' + v.comp : '') };
      }) }];
      if (mine.length) opts.push({ group: 'Your Review words', items: mine.map(function (v) {
        return { value: v.es, label: v.es + (v.gloss ? ' — ' + v.gloss : '') };
      }) });
      card.appendChild(framesSelect('Verb — it never changes', opts, S.verb,
        function (v) { S.verb = v; renderFrames(); }).wrap);
      if (!own.length) {
        card.appendChild(el('p', 'muted small', 'No verbs in your Review deck yet — save verbs from stories or the dictionary and they will appear here, in your own sentences.'));
      } else if (f.kind === 'ger' && mine.length < own.length) {
        card.appendChild(el('p', 'muted small', (own.length - mine.length) + ' of your verbs are hidden in gerund frames: their -ando/-iendo form is not safely known (dormir → durmiendo is why guessing is banned here). They still work in every infinitive frame.'));
      }
      item = framesVerb(S.verb, own);
      if (item.own) ownNote = 'Frame meaning: “' + f.meaning + '” + your word «' + item.es +
        (item.gloss ? ' — ' + item.gloss : '') + '». English forms of your own words are not guessed.';
    }
    var result = PF.build(f.id, S.person, S.gender, item);
    if (result) {
      var sbox = framesSentenceBox(result, ownNote);
      card.appendChild(sbox);
      framesActions(sbox, result, f.meaning + ': ' + (item.es || ''), !!item.own);
    }
    card.appendChild(el('p', 'muted small frames-note', f.note));
    body.appendChild(card);

    /* ---- the four anchors chained ---- */
    var chain = el('div', 'card');
    chain.appendChild(el('h3', null, 'Chain the four anchors — a mini-story'));
    chain.appendChild(el('p', 'muted small', 'Just did → was going to → pero estoy… → así que voy a… Four frames, three verbs you choose, and the connectors do the storytelling. Count them on your fingers as you speak.'));
    var verbOpts = function () {
      var o = [{ group: 'Everyday verbs', items: PF.VERBS.map(function (v) {
        return { value: v.es, label: v.es + (v.comp ? ' ' + v.comp : '') };
      }) }];
      if (own.length) o.push({ group: 'Your Review words', items: own.map(function (v) {
        return { value: v.es, label: v.es };
      }) });
      return o;
    };
    ['1 · Acabo de… (just did)', '2 · Iba a… (was going to)', '4 · Voy a… (so, next)'].forEach(function (label, i) {
      chain.appendChild(framesSelect(label, verbOpts(), S.chain[i], function (v) {
        S.chain[i] = v; renderFrames();
      }).wrap);
      if (i === 1) {
        var crow = el('div', 'frames-row');
        crow.appendChild(framesSelect('Connector', [
          { value: 'pero', label: 'pero — but' }, { value: 'y', label: 'y — and' }
        ], S.mid, function (v) { S.mid = v; renderFrames(); }).wrap);
        crow.appendChild(framesSelect('3 · Estoy… (now)', PF.ADJECTIVES.map(function (a) {
          return { value: a.es, label: a.es + ' — ' + a.en };
        }), S.chainAdj, function (v) { S.chainAdj = v; renderFrames(); }).wrap);
        crow.appendChild(framesSelect('Then', [
          { value: 'así que', label: 'así que — so' }, { value: 'por eso', label: 'por eso — that is why' }
        ], S.end, function (v) { S.end = v; renderFrames(); }).wrap);
        chain.appendChild(crow);
      }
    });
    var chainResult = PF.buildChain(S.person, S.gender,
      S.chain.map(function (es) { return framesVerb(es, own); }),
      PF.ADJECTIVES.filter(function (a) { return a.es === S.chainAdj; })[0] || PF.ADJECTIVES[0],
      { mid: S.mid, end: S.end });
    if (chainResult) {
      var cbox = framesSentenceBox(chainResult, 'Your own words are in this story, so no English is invented — the Spanish is exact.');
      chain.appendChild(cbox);
      framesActions(cbox, chainResult, 'Four-anchor mini-story', S.chain.some(function (es) { return !!framesVerb(es, own).own; }));
    }
    body.appendChild(chain);

    /* ---- daily one-minute speak ---- */
    var daily = el('div', 'card');
    daily.appendChild(el('h3', null, 'Today’s one minute'));
    var rnd = mulberry32(daySeed('frames-' + todayKey()));
    var pool = PF.VERBS.slice();
    var picks = [];
    while (picks.length < 3) picks.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
    var dAdj = PF.ADJECTIVES[Math.floor(rnd() * 8)]; /* the agreeing eight */
    var model = PF.buildChain('yo', S.gender, picks, dAdj, {});
    daily.appendChild(el('p', 'muted small', 'One minute, four anchors, out loud. Fifteen seconds each — just did, was going to, now, next. Say more than the model if you can; stopping mid-sentence to think is allowed, switching to English is the only foul.'));
    var cues = el('div', 'frames-cues');
    var cueLabels = ['1 · Acabo de…', '2 · Iba a…', '3 · Pero estoy…', '4 · Así que voy a…'];
    var cueEls = cueLabels.map(function (c) {
      var s = el('span', 'frames-cue', c); cues.appendChild(s); return s;
    });
    daily.appendChild(cues);
    daily.appendChild(el('p', 'muted small', 'Today’s verbs: ' + picks.map(function (v) { return v.es; }).join(' · ') + ' — or use your real day instead. That is better.'));
    var trow = el('div', 'timer-row');
    var clock = el('span', 'timer', '1:00');
    trow.appendChild(clock);
    var start = el('button', 'btn small primary', 'Start my minute');
    start.type = 'button';
    start.addEventListener('click', function () {
      if (framesTimer) { clearInterval(framesTimer); framesTimer = null; start.textContent = 'Start my minute'; clock.textContent = '1:00'; cueEls.forEach(function (c) { c.classList.remove('active'); }); return; }
      var left = 60;
      start.textContent = 'Stop';
      var tick = function () {
        clock.textContent = fmtTime(left);
        var idx = Math.min(3, Math.floor((60 - left) / 15));
        cueEls.forEach(function (c, i) { c.classList.toggle('active', i === idx && left > 0); });
      };
      tick();
      framesTimer = setInterval(function () {
        left--;
        if (left <= 0) {
          clearInterval(framesTimer); framesTimer = null;
          clock.textContent = '0:00'; start.textContent = 'Done — one full minute ✓';
          cueEls.forEach(function (c) { c.classList.remove('active'); });
          return;
        }
        tick();
      }, 1000);
    });
    trow.appendChild(start);
    var doneStore = storeGet('anf-spanish-frames-daily', {});
    var doneBtn = el('button', 'btn small', doneStore[todayKey()] ? 'Spoken today ✓' : 'Mark spoken');
    doneBtn.type = 'button';
    doneBtn.disabled = !!doneStore[todayKey()];
    var dailyScope = framesScope(framesView), dailyDate = todayKey();
    doneBtn.addEventListener('click', function () {
      if (!framesCurrent(dailyScope, doneBtn, true) || dailyDate !== todayKey()) { doneBtn.textContent = 'Not saved — Private or expired practice'; return; }
      try {
        var old = localStorage.getItem('anf-spanish-frames-daily');
        var d = old === null ? {} : JSON.parse(old);
        if (d[dailyDate]) { renderFrames(); return; }
        var a = framesRead('anf-spanish-activity', {});
        if (!a[dailyDate]) a[dailyDate] = {};
        a[dailyDate].speaking = (a[dailyDate].speaking || 0) + 1;
        d[dailyDate] = true;
        framesWrite('anf-spanish-frames-daily', d);
        try { framesWrite('anf-spanish-activity', a); }
        catch (e) {
          if (old === null) localStorage.removeItem('anf-spanish-frames-daily');
          else localStorage.setItem('anf-spanish-frames-daily', old);
          throw e;
        }
        renderFrames();
      } catch (e) { doneBtn.textContent = 'Not saved — storage unavailable. Retry'; }
    });
    trow.appendChild(doneBtn);
    daily.appendChild(trow);
    var days = Object.keys(doneStore).length;
    if (days) daily.appendChild(el('p', 'muted small', days + (days === 1 ? ' day' : ' days') + ' of one-minute speaking so far.'));
    if (model) {
      var det = document.createElement('details');
      det.appendChild(el('summary', null, 'A model, if you want one first'));
      var mbox = framesSentenceBox(model, null);
      det.appendChild(mbox);
      framesActions(mbox, model, 'One-minute model');
      daily.appendChild(det);
    }
    var recRow = el('div', 'timer-row');
    var recBtn = el('button', 'btn small', 'Record my minute (60s max)');
    recBtn.type = 'button';
    recBtn.addEventListener('click', function () { if (framesCurrent(dailyScope, daily, false)) shadowRecord(recBtn, daily, dailyScope); });
    recRow.appendChild(recBtn);
    daily.appendChild(recRow);
    daily.appendChild(el('p', 'muted small', 'Recordings stay on this device and are never uploaded.'));
    body.appendChild(daily);

    /* ---- Cognate Frames: pattern + fixed frame = a sentence ---- */
    if (CG) {
      var cog = el('div', 'card');
      cog.appendChild(el('h3', null, 'Cognate Frames — words you already recognise'));
      cog.appendChild(el('p', 'muted small', 'English -tion, -ty, -ly, -ous and -ist become Spanish -ción, -dad, -mente, -oso and -ista. That is a recognition head start, not fluency: say the word the Spanish way, and watch the false friends below. Pick a pattern, drop a word into a frame, then mix the frames.'));
      var cogRow = el('div', 'frames-row');
      cogRow.appendChild(framesSelect('Pattern', CG.PATTERNS.map(function (p) {
        return { value: p.id, label: p.en + ' → ' + p.es };
      }), S.cogPattern, function (v) {
        S.cogPattern = v; S.cogWord = CG.wordsFor(v)[0].id; renderFrames();
      }).wrap);
      cogRow.appendChild(framesSelect('Word', CG.wordsFor(S.cogPattern).map(function (w) {
        return { value: w.id, label: w.es + ' — ' + w.en };
      }), S.cogWord, function (v) { S.cogWord = v; renderFrames(); }).wrap);
      cogRow.appendChild(framesSelect('Frame', CG.FRAMES.map(function (f) {
        return { value: f.id, label: f.label };
      }), S.cogFrame, function (v) { S.cogFrame = v; renderFrames(); }).wrap);
      cog.appendChild(cogRow);
      cog.appendChild(el('p', 'muted small frames-note', CG.pattern(S.cogPattern).rule));
      var cogResult = CG.build(S.cogWord, S.cogFrame);
      if (cogResult) {
        var cogBox = framesSentenceBox(cogResult, null);
        cog.appendChild(cogBox);
        framesActions(cogBox, cogResult, 'Cognate Frames: ' + cogResult.word.es);
      }
      var round = CG.buildRound(S.cogPattern);
      cog.appendChild(el('p', 'kicker', 'Mixed round — say all six out loud'));
      round.forEach(function (r) { cog.appendChild(el('p', 'muted small', r.es)); });
      var trap = CG.TRAPS[new Date().getDate() % CG.TRAPS.length];
      cog.appendChild(el('p', 'muted small frames-note', 'False friend of the day: ' + trap.es + ' looks like ' + trap.looks + ' but means ' + trap.means + ' — say ' + trap.say + ' instead.'));
      body.appendChild(cog);
    }

    /* ---- Recommendation Frames: five strengths, one infinitive ---- */
    if (RF) {
      var rec = el('div', 'card');
      rec.appendChild(el('h3', null, 'Recommendation Frames — five strengths'));
      rec.appendChild(el('p', 'muted small', 'One action, five pressures: tienes que (no choice) > necesitas (the plan needs it) > deberías (good advice) > podrías (a gentle idea) > puedes (an open option). The verb after the frame is always the infinitive and never changes — swap it and the sentence is yours. No "a" ever goes between frame and verb, and "que" belongs only to tienes que.'));
      var recRow = el('div', 'frames-row');
      recRow.appendChild(framesSelect('Strength', RF.FRAMES.map(function (f) {
        return { value: f.id, label: f.strength + ' · ' + f.es + ' — ' + f.en + ' (' + f.kind + ')' };
      }), S.recFrame, function (v) { S.recFrame = v; renderFrames(); }).wrap);
      recRow.appendChild(framesSelect('Infinitive — swap it freely', RF.PHRASES.map(function (p) {
        return { value: p.id, label: p.es + ' (' + p.context + ')' };
      }), S.recPhrase, function (v) { S.recPhrase = v; renderFrames(); }).wrap);
      rec.appendChild(recRow);
      rec.appendChild(el('p', 'muted small frames-note', RF.frame(S.recFrame).note));
      var recResult = RF.build(S.recFrame, S.recPhrase);
      if (recResult) {
        var recBox = framesSentenceBox(recResult, null);
        rec.appendChild(recBox);
        framesActions(recBox, recResult, 'Recommendation Frames: ' + recResult.frame.es);
      }
      rec.appendChild(el('p', 'kicker', 'The ladder on your phrase — strongest first, say all five'));
      RF.buildLadder(S.recPhrase).forEach(function (r) {
        rec.appendChild(el('p', 'muted small', r.frame.strength + ' · ' + r.es + ' — ' + r.en));
      });

      /* Contrast drill: pick the strength the situation calls for. */
      rec.appendChild(el('p', 'kicker', 'Drill — pick the strength'));
      var recScore = RF.scoreDrill(S.recAnswers);
      var recAnswered = Object.keys(S.recAnswers).length;
      rec.appendChild(el('p', 'muted small', 'Score ' + recScore.score + '/' + recScore.total +
        ' · answered ' + recAnswered + '/' + recScore.total +
        (recAnswered === recScore.total
          ? (recScore.score === recScore.total ? ' — full ladder, clean.' : ' — run it again and watch the rungs you missed.')
          : '')));
      var recItem = RF.DRILL[S.recDrill % RF.DRILL.length];
      rec.appendChild(el('p', null, (S.recDrill % RF.DRILL.length + 1) + '. ' + recItem.situation));
      if (S.recAnswers[recItem.id]) {
        rec.appendChild(el('p', 'muted small frames-note', S.recFeedback));
        var recNext = el('button', 'btn small primary',
          recAnswered >= RF.DRILL.length ? 'Restart drill' : 'Next situation');
        recNext.type = 'button';
        recNext.addEventListener('click', function () {
          if (Object.keys(S.recAnswers).length >= RF.DRILL.length) {
            S.recAnswers = {}; S.recDrill = 0; S.recFeedback = '';
          } else {
            S.recDrill = (S.recDrill + 1) % RF.DRILL.length;
            while (S.recAnswers[RF.DRILL[S.recDrill].id] &&
                   Object.keys(S.recAnswers).length < RF.DRILL.length) {
              S.recDrill = (S.recDrill + 1) % RF.DRILL.length;
            }
          }
          renderFrames();
        });
        rec.appendChild(recNext);
      } else {
        var recChoices = el('div', 'timer-row');
        RF.FRAMES.forEach(function (f) {
          var b = el('button', 'btn', f.es);
          b.type = 'button';
          b.setAttribute('aria-label', f.es + ' — ' + f.en + ', ' + f.kind);
          b.addEventListener('click', function () {
            var r = RF.checkAnswer(recItem.id, f.id);
            S.recAnswers[recItem.id] = f.id;
            S.recFeedback = (r.ok ? 'Right — ' : (r.near ? 'Close, one rung off — ' : 'Not that strength — ')) + r.why;
            renderFrames();
          });
          recChoices.appendChild(b);
        });
        rec.appendChild(recChoices);
      }

      /* Typed check: your own sentence, frame + infinitive, traps named. */
      rec.appendChild(el('p', 'kicker', 'Your turn — type your own'));
      var recField = el('label', 'frames-field');
      recField.appendChild(el('span', 'kicker', 'Frame + infinitive, e.g. Deberías repasar hoy'));
      var recInput = document.createElement('input');
      recInput.type = 'text';
      recInput.autocomplete = 'off';
      recField.appendChild(recInput);
      rec.appendChild(recField);
      var recOut = el('p', 'muted small frames-note', 'Listen, shadow and record above work eyes-free; this box checks the written frame — the a/que traps included.');
      var recCheck = el('button', 'btn small primary', 'Check my sentence');
      recCheck.type = 'button';
      recCheck.addEventListener('click', function () {
        var r = RF.checkSentence(recInput.value);
        recOut.textContent = r.ok
          ? 'Clean: ' + r.sentence + ' Frame + infinitive, no trap.'
          : (r.note || 'Not yet.') + (r.fix ? ' Say: ' + r.fix : '');
      });
      rec.appendChild(recCheck);
      rec.appendChild(recOut);
      body.appendChild(rec);
    }
  }

  /* ----- Keep Talking: conversation control on Phrase Frames -----
     Data and verified Spanish live in keep-talking.js; this is only
     the UI, reusing the Frames selects, sentence box and actions
     (Listen / Slow / Shadow / Record / Save to Review). "My lines"
     are stored only in this device's localStorage — never uploaded,
     never bundled, and the scaffolds ship with blanks. */
  var KT = (typeof ANF_KEEP_TALKING !== 'undefined') ? ANF_KEEP_TALKING : null;
  var ktState = { person: 'yo', gender: 'm', frame: 'a-punto-de', verb: 'salir',
    cost: 'verbos', hayTense: 'habia', hayNoun: 'gente', decline: 'gustaria',
    declineVerb: 'ir', reason: 'cansado', register: 'tu', question: 'por-que',
    stall: 'lo-que-pasa', opener: 'casa', greeting: 'que-tal', mente: 'sinceramente',
    scene: 'maquina', timeline: 'hablar' };
  var ktTimer = null;
  function ktCard(body, title, desc) {
    var c = el('div', 'card');
    c.appendChild(el('h3', null, title));
    if (desc) c.appendChild(el('p', 'muted small', desc));
    body.appendChild(c);
    return c;
  }
  function ktSay(card, result, meaning, personal) {
    if (!result) {
      card.appendChild(el('p', 'muted small', 'That verb cannot go in this frame safely — its form is not known, and guessing is banned here. Pick another verb.'));
      return;
    }
    var box = framesSentenceBox(result, null);
    card.appendChild(box);
    framesActions(box, result, meaning, personal);
  }
  function ktSelect(card, label, items, value, key) {
    card.appendChild(framesSelect(label, items.map(function (i) {
      return { value: i.id || i.es, label: i.label || i.title || i.es };
    }), value, function (v) { ktState[key] = v; renderKeepTalking(); }).wrap);
  }
  function renderKeepTalking(draft) {
    framesView = 'view-keeptalking';
    framesStopRecording();
    var body = $('keeptalking-body');
    if (!body) return;
    if (ktTimer) { clearInterval(ktTimer); ktTimer = null; }
    body.innerHTML = '';
    if (!PF || !KT) {
      body.appendChild(el('p', 'muted', 'Keep Talking data did not load — reopen the app once you are online.'));
      return;
    }
    var S = ktState, own = framesOwnVerbs();

    var who = ktCard(body, 'Who is speaking?', 'Applies to the frames, the decline and the scenes. Nothing here is locked, and no timer is a promise — these are moves to practise, not fluency in a minute.');
    var whoRow = el('div', 'frames-row');
    whoRow.appendChild(framesSelect('Person', PF.PERSONS.map(function (p) {
      return { value: p.id, label: p.es.m === p.es.f ? p.es.m : p.es.m + ' / ' + p.es.f };
    }), S.person, function (v) { S.person = v; renderKeepTalking(); }).wrap);
    whoRow.appendChild(framesSelect('Agreement', [
      { value: 'm', label: 'cansado / listo' }, { value: 'f', label: 'cansada / lista' }
    ], S.gender, function (v) { S.gender = v; renderKeepTalking(); }).wrap);
    who.appendChild(whoRow);

    /* Frames+ */
    var f = KT.FRAMES.filter(function (x) { return x.id === S.frame; })[0] || KT.FRAMES[0];
    var fc = ktCard(body, 'More frames — about to, feel like, would, was doing',
      'The same trick as Phrase Frames, one shelf higher: one conjugated piece, one verb that never changes.');
    ktSelect(fc, 'Frame (' + KT.FRAMES.length + ' new)', KT.FRAMES.map(function (x) {
      return { id: x.id, label: x.level + ' · ' + x.title + ' — ' + x.meaning };
    }), S.frame, 'frame');
    if (f.kind === 'dative-plural') {
      ktSelect(fc, 'Plural thing', KT.COST_NOUNS, S.cost, 'cost');
      ktSay(fc, KT.buildFrame(f.id, S.person, S.gender,
        KT.COST_NOUNS.filter(function (n) { return n.id === S.cost; })[0]), f.meaning);
    } else {
      var usable = function (v) {
        if (f.verbs) return f.verbs.indexOf(v.es) !== -1;
        return f.kind !== 'ger' || !!PF.verbPhrase(v, PF.person(S.person), 'ger');
      };
      var pool = PF.VERBS.filter(usable).concat(f.verbs ? [] : own.filter(usable));
      if (!pool.some(function (v) { return v.es === S.verb; })) S.verb = pool[0].es;
      fc.appendChild(framesSelect('Verb — it never changes', pool.map(function (v) {
        return { value: v.es, label: v.es + (v.comp ? ' ' + v.comp : '') + (v.own ? '  · your word' : '') };
      }), S.verb, function (v) { S.verb = v; renderKeepTalking(); }).wrap);
      if (f.verbs) fc.appendChild(el('p', 'muted small', 'Only verbs you would really leave the house for are offered here — fui a oír las noticias is grammatical and strange.'));
      ktSay(fc, KT.buildFrame(f.id, S.person, S.gender, framesVerb(S.verb, own)), f.meaning + ': ' + S.verb, !!framesVerb(S.verb, own).own);
    }
    fc.appendChild(el('p', 'muted small frames-note', f.note));

    /* hay / había / habrá */
    var hc = ktCard(body, 'Hay, había, habrá — there is, there was, there will be',
      'No subject, so it never agrees with what follows: había mucha gente, había dos sillas. The plural form is one of the most corrected errors in Spanish — this builder cannot make it.');
    ktSelect(hc, 'When', KT.HAY_TENSES, S.hayTense, 'hayTense');
    ktSelect(hc, 'What there is', KT.HAY_NOUNS, S.hayNoun, 'hayNoun');
    ktSay(hc, KT.buildHay(S.hayTense, S.hayNoun), 'Hay / había / habrá');

    /* Polite decline */
    var dc = ktCard(body, 'Say no warmly', 'The wish first, the reason second. Me gustaría…, pero… keeps the friendship; iría, pero… is the same move in one word.');
    dc.appendChild(framesSelect('Opening', [
      { value: 'gustaria', label: 'me gustaría + verb, pero…' },
      { value: 'iria', label: 'iría, pero… (I would go, but…)' }
    ], S.decline, function (v) { S.decline = v; renderKeepTalking(); }).wrap);
    if (S.decline === 'gustaria') {
      dc.appendChild(framesSelect('Verb', PF.VERBS.concat(own).map(function (v) {
        return { value: v.es, label: v.es + (v.comp ? ' ' + v.comp : '') + (v.own ? '  · your word' : '') };
      }), S.declineVerb, function (v) { S.declineVerb = v; renderKeepTalking(); }).wrap);
    }
    ktSelect(dc, 'Honest reason', KT.DECLINE_REASONS, S.reason, 'reason');
    ktSay(dc, KT.buildDecline(S.decline, S.person, S.gender, framesVerb(S.declineVerb, own), S.reason), 'Polite decline', !!framesVerb(S.declineVerb, own).own);

    /* Buy time */
    var bc = ktCard(body, 'Buy time — silence is the only real mistake',
      'Hear the question, take your stall phrase, then land the answer. The model answer is a starter: replace it with your own life as soon as you can.');
    bc.appendChild(framesSelect('Talking to', [
      { value: 'tu', label: 'tú — friend, peer' }, { value: 'usted', label: 'usted — elder, official, first meeting' }
    ], S.register, function (v) { S.register = v; renderKeepTalking(); }).wrap);
    bc.appendChild(framesSelect('Question you hear', KT.QUESTIONS.map(function (q) {
      return { value: q.id, label: q[S.register] };
    }), S.question, function (v) { S.question = v; renderKeepTalking(); }).wrap);
    var qa = KT.buildStallAnswer(S.stall, S.register, S.question);
    var qRow = el('div', 'timer-row');
    var qBtn = el('button', 'btn small', 'Hear the question');
    qBtn.type = 'button';
    qBtn.addEventListener('click', function () { speak(qa.question, 'es-ES'); });
    qRow.appendChild(qBtn);
    qRow.appendChild(el('span', 'muted', qa.question));
    bc.appendChild(qRow);
    bc.appendChild(framesSelect('Your stall phrase (' + KT.STALLS.length + ')', KT.STALLS.map(function (s) {
      return { value: s.id, label: s[S.register] + ' — ' + s.en };
    }), S.stall, function (v) { S.stall = v; renderKeepTalking(); }).wrap);
    ktSay(bc, qa, 'Buy time: ' + qa.stall[S.register]);
    bc.appendChild(el('p', 'muted small frames-note', qa.stall.note));

    /* Openers + my lines */
    var op = KT.OPENERS.filter(function (x) { return x.id === S.opener; })[0] || KT.OPENERS[0];
    var oc = ktCard(body, 'Your openers, your lines',
      'One true sentence that invites a question, and three sentences ready behind it. What you write stays on this device only — never uploaded, never bundled with the app. Replace every blank; a line that is not true will not survive the follow-up.');
    ktSelect(oc, 'Topic (' + KT.OPENERS.length + ')', KT.OPENERS.map(function (x) {
      return { id: x.id, label: x.topic };
    }), S.opener, 'opener');
    ktSay(oc, { es: op.opener, en: op.en }, 'Opener: ' + op.topic);
    oc.appendChild(el('p', 'muted small', op.hint));
    var lines = storeGet('anf-spanish-my-lines-v1', {});
    var ta = document.createElement('textarea');
    ta.rows = 4;
    ta.value = typeof draft === 'string' ? draft : (lines[op.id] || '');
    ta.placeholder = op.lines;
    ta.setAttribute('aria-label', 'My prepared lines for ' + op.topic);
    var lineScope = framesScope(framesView);
    var status = el('p', 'muted small', 'Your ordinary edits are saved on this device; Private drafts are not saved.');
    status.setAttribute('role', 'status');
    function commitLine() {
      if (!framesCurrent(lineScope, ta, true)) { status.textContent = 'Not saved — Private or expired practice'; return false; }
      try {
        var d = framesRead('anf-spanish-my-lines-v1', {});
        d[op.id] = ta.value;
        framesWrite('anf-spanish-my-lines-v1', d);
        status.textContent = 'Saved on this device.';
        return true;
      } catch (e) { status.textContent = 'Not saved — storage unavailable. Edit again or retry saving.'; return false; }
    }
    function clearLinePreview() { var old = oc.querySelector('.prepared-line-preview'); if (old) framesDiscardPreview(old); }
    ta.addEventListener('input', function () { clearLinePreview(); commitLine(); });
    oc.appendChild(ta);
    oc.appendChild(status);
    var scRow = el('div', 'timer-row');
    var scBtn = el('button', 'btn small', 'Start from the scaffold');
    scBtn.type = 'button';
    scBtn.addEventListener('click', function () {
      if (!framesCurrent(lineScope, ta, false)) return;
      if (ta.value.trim() && !window.confirm('Replace what you wrote here with the blank scaffold?')) return;
      if (!framesCurrent(lineScope, ta, false)) return;
      ta.value = op.lines;
      clearLinePreview();
      commitLine();
    });
    scRow.appendChild(scBtn);
    var retry = el('button', 'btn small', 'Save my lines');
    retry.type = 'button';
    retry.addEventListener('click', commitLine);
    scRow.appendChild(retry);
    var prBtn = el('button', 'btn small', 'Practise what I wrote');
    prBtn.type = 'button';
    prBtn.addEventListener('click', function () {
      if (!framesCurrent(lineScope, ta, false)) return;
      renderKeepTalking(ta.value);
    });
    scRow.appendChild(prBtn);
    oc.appendChild(scRow);
    if (ta.value.trim()) {
      var preview = el('div', 'prepared-line-preview');
      preview.appendChild(el('p', 'kicker', 'My lines — say them until they are yours'));
      oc.appendChild(preview);
      ktSay(preview, { es: ta.value.trim(), en: 'Your own lines, on this device only. No English is invented for them.' }, 'My lines: ' + op.topic, true);
    }

    /* Greetings + -mente */
    var gr = KT.GREETINGS.filter(function (x) { return x.id === S.greeting; })[0] || KT.GREETINGS[0];
    var gc = ktCard(body, 'Greetings with their labels',
      'A greeting that is warm in one country can sound borrowed in another, so region and register are part of the card.');
    gc.appendChild(framesSelect('Greeting (' + KT.GREETINGS.length + ')', KT.GREETINGS.map(function (x) {
      return { value: x.id, label: x.es + '  ·  ' + x.label };
    }), S.greeting, function (v) { S.greeting = v; renderKeepTalking(); }).wrap);
    ktSay(gc, { es: gr.es + ' — ' + gr.reply, en: gr.en + '  (' + gr.label + ')' }, 'Greeting: ' + gr.es);
    gc.appendChild(el('p', 'muted small frames-note', gr.note));
    var me = KT.MENTE.filter(function (x) { return x.id === S.mente; })[0] || KT.MENTE[0];
    gc.appendChild(el('h3', null, '-mente starters'));
    gc.appendChild(el('p', 'muted small', 'Long words are not hard words — they are slow words, then owned words. Listen slow, shadow, then say the whole sentence.'));
    gc.appendChild(framesSelect('Starter (' + KT.MENTE.length + ')', KT.MENTE.map(function (x) {
      return { value: x.id, label: x.word + ' — ' + x.en };
    }), S.mente, function (v) { S.mente = v; renderKeepTalking(); }).wrap);
    ktSay(gc, { es: me.es, en: me.sentenceEn }, '-mente: ' + me.word);
    if (me.note) gc.appendChild(el('p', 'muted small frames-note', me.note));

    /* Survival scenes */
    var sc = ktCard(body, 'Survival scenes', 'The useful line inside the moment it is needed — both sides of the exchange, so you recognise the reply too.');
    ktSelect(sc, 'Scene (' + KT.SCENES.length + ')', KT.SCENES.map(function (x) {
      return { id: x.id, label: x.title + '  ·  ' + x.label };
    }), S.scene, 'scene');
    var scene = KT.buildScene(S.scene, S.gender);
    scene.lines.forEach(function (l, i) {
      sc.appendChild(el('p', i % 2 ? 'muted' : null, (i % 2 ? '— ' : '') + l));
    });
    ktSay(sc, scene, 'Scene: ' + scene.scene.title);
    sc.appendChild(el('p', 'muted small frames-note', scene.scene.move));

    /* Sixty seconds */
    var tc = ktCard(body, 'Sixty seconds: ayer, hoy, mañana',
      'One verb, four times, spoken — not a quiz. Only verbs whose yo forms are written out in full are offered (tengo, fui, hice, tendré and busqué included); unknown verbs are refused, never guessed. Fifteen seconds a cue: say the model, then your own version.');
    tc.appendChild(framesSelect('Verb (' + KT.TIMELINE.length + ' written out)', KT.TIMELINE.map(function (x) {
      return { value: x.id, label: x.es + (x.irregular ? '  · irregular, written out' : '') };
    }), S.timeline, function (v) { S.timeline = v; renderKeepTalking(); }).wrap);
    var tl = KT.buildTimeline(S.timeline, S.gender);
    var cues = el('div', 'frames-cues');
    var cueEls = ['Ayer…', 'Hoy…', 'Mañana…', S.gender === 'f' ? 'Cuando era niña…' : 'Cuando era niño…'].map(function (c) {
      var s = el('span', 'frames-cue', c); cues.appendChild(s); return s;
    });
    tc.appendChild(cues);
    var tRow = el('div', 'timer-row');
    var clock = el('span', 'timer', '1:00');
    var start = el('button', 'btn small primary', 'Start my minute');
    start.type = 'button';
    start.addEventListener('click', function () {
      if (ktTimer) {
        clearInterval(ktTimer); ktTimer = null;
        start.textContent = 'Start my minute'; clock.textContent = '1:00';
        cueEls.forEach(function (c) { c.classList.remove('active'); });
        return;
      }
      var left = 60;
      start.textContent = 'Stop';
      var tick = function () {
        clock.textContent = '0:' + String(left % 60).padStart(2, '0');
        if (left === 60) clock.textContent = '1:00';
        var idx = Math.min(3, Math.floor((60 - left) / 15));
        cueEls.forEach(function (c, i) { c.classList.toggle('active', i === idx && left > 0); });
      };
      tick();
      ktTimer = setInterval(function () {
        left--;
        if (left <= 0) {
          clearInterval(ktTimer); ktTimer = null;
          clock.textContent = '0:00'; start.textContent = 'Start my minute';
          cueEls.forEach(function (c) { c.classList.remove('active'); });
          return;
        }
        tick();
      }, 1000);
    });
    tRow.appendChild(clock);
    tRow.appendChild(start);
    tc.appendChild(tRow);
    if (tl) {
      tl.lines.forEach(function (l) { tc.appendChild(el('p', null, l)); });
      ktSay(tc, tl, 'Sixty seconds: ' + tl.verb.es);
    }
    tc.appendChild(el('p', 'muted small', 'Recordings and your lines stay on this device and are never uploaded.'));
  }

  /* ----- v6.7: listening dictation ----- */
  /* The gap the rest of the app never tests: decoding speech. A sentence
     from the stories is played (real Piper clip when one exists, synthesis
     otherwise) and the learner types what they heard — the transcript stays
     hidden until they check. Grading is word-by-word on norm() text, so
     case does not matter, but written accents are reported, not silently
     passed: hablo typed for habló is heard right yet flagged 'accent'
     with the ó highlighted. ñ is stricter: an ñ-miss (año typed as ano)
     is always wrong, never "close", via gradeSpoken()/enyeMismatch().
     Up to 3 plays per sentence, 5 sentences per round, round scores persist
     in localStorage as 'anf-spanish-listen'. */
  function listenClean(s) {
    return norm(s || '').replace(/[¿?¡!.,;:«»""''()]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  /* Words as written: NFC, lowercased, punctuation dropped, but accents
     and ñ kept — the form the diff displays and highlights. */
  function listenRawWords(s) {
    return (s || '').normalize('NFC').toLowerCase()
      .replace(/[¿?¡!.,;:«»""''()]/g, ' ').replace(/\s+/g, ' ').trim()
      .split(' ').filter(Boolean);
  }
  /* Indices in a written word carrying a mark the typed word lacks (or
     the ñ a bare n replaced): the letters Check highlights. ñ counts
     here as a letter to point at, never as an accent. */
  function listenMarkIndices(rawWord, typedWord) {
    var out = [], i, ch;
    for (i = 0; i < rawWord.length; i++) {
      ch = rawWord[i];
      if (typedWord && typedWord[i] === ch) continue;
      if (ch === 'ñ' || ch.normalize('NFD').length > 1) out.push(i);
    }
    return out;
  }
  /* verdict comes from gradeSpoken() (exact / close / no, ñ-sensitive),
     except an otherwise-exact answer with written-accent misses reports
     'accent' instead of passing silently. words is a positional per-word
     diff for display: ok / accent (heard right, accent missed or added)
     / wrong (shows what was typed) / missed, plus any extra typed words.
     hints names each accent or ñ miss in words, for the line under the
     diff. Display words keep their real accents. */
  function gradeListenTyped(typed, expected) {
    var t = listenClean(typed).split(' ').filter(Boolean);
    var e = listenClean(expected).split(' ').filter(Boolean);
    var tRaw = listenRawWords(typed), eRaw = listenRawWords(expected);
    var words = [], hints = [], i, marks;
    for (i = 0; i < e.length; i++) {
      if (t[i] === e[i] && tRaw[i] === eRaw[i]) {
        words.push({ w: eRaw[i], state: 'ok' });
      } else if (t[i] === e[i]) {
        /* Same word by norm(), different writing: only diacritics differ
           (ñ cannot differ here — norm() keeps it, so an ñ-miss lands in
           'wrong' below). */
        marks = listenMarkIndices(eRaw[i], tRaw[i]);
        words.push({ w: eRaw[i], state: 'accent', typed: tRaw[i], marks: marks });
        hints.push({ kind: 'accent', word: eRaw[i], typed: tRaw[i],
          letters: marks.map(function (j) { return eRaw[i][j]; }) });
      } else if (t[i]) {
        marks = listenMarkIndices(eRaw[i], tRaw[i]);
        words.push({ w: eRaw[i], state: 'wrong', typed: tRaw[i], marks: marks });
        if (t[i].replace(/ñ/g, 'n') === e[i].replace(/ñ/g, 'n')) {
          hints.push({ kind: 'enye', word: eRaw[i], typed: tRaw[i] });
        }
      } else {
        words.push({ w: eRaw[i], state: 'missed' });
      }
    }
    var verdict = gradeSpoken(typed, expected);
    if (verdict === 'correct' && words.some(function (x) { return x.state === 'accent'; })) {
      verdict = 'accent';
    }
    return {
      verdict: verdict,
      words: words,
      hints: hints,
      extra: tRaw.slice(e.length),
      correct: words.filter(function (x) { return x.state === 'ok'; }).length,
      total: e.length
    };
  }
  /* Every sentence of every story at the level, in story order. */
  function listenSentences(level) {
    var out = [];
    V3.STORIES.forEach(function (st) {
      if (st.level !== level) return;
      st.sentences.forEach(function (s) { out.push({ es: s.es, en: s.en, story: st.title, level: st.level }); });
    });
    return out;
  }
  /* n sentences, shuffled. rand is injectable so tests can fix the draw. */
  function listenShuffleTake(pool, n, rand) {
    var r = rand || Math.random;
    var i, j, tmp;
    for (i = pool.length - 1; i > 0; i--) {
      j = Math.floor(r() * (i + 1));
      tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    return pool.slice(0, Math.min(n, pool.length));
  }
  function listenPick(level, n, rand) {
    return listenShuffleTake(listenSentences(level), n, rand);
  }
  /* Real-life sets (data/dictation-sets.js): region 'all' keeps every
     sentence; 'es' or 'la' keeps that wording plus the shared sentences. */
  function listenSetSentences(setId, region) {
    var out = [];
    (typeof ANF_DICTATION !== 'undefined' ? ANF_DICTATION : []).forEach(function (set) {
      if (set.id !== setId) return;
      set.sentences.forEach(function (s) {
        if (region && region !== 'all' && s.r !== 'all' && s.r !== region) return;
        out.push({ es: s.es, en: s.en, story: set.title + (s.r === 'es' ? ' · Spain' : s.r === 'la' ? ' · Latin America' : '') });
      });
    });
    return out;
  }
  function listenScores() { return storeGet('anf-spanish-listen', { rounds: 0, best: 0, last: 0, total: 5 }); }
  function dictationScope() {
    var h = window.AnFSpanishSafe;
    if (!h || typeof h.shouldPersist !== 'function' || typeof h.privateSessionGeneration !== 'function') return null;
    var ordinary = h.shouldPersist();
    return { helper: h, ordinary: ordinary, generation: h.privateSessionGeneration() };
  }
  function dictationPermitted(scope) {
    var now = dictationScope();
    return !!(scope && now && scope.ordinary && now.ordinary && now.helper === scope.helper && now.generation === scope.generation);
  }
  function dictationRead(key, fallback) {
    var raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  }
  function dictationWrite(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    if (typeof WIDGET_KEYS !== 'undefined' && WIDGET_KEYS && WIDGET_KEYS[key]) scheduleWidgetSnapshot();
  }
  function listenSaveScore(correct, total) {
    var s = dictationRead('anf-spanish-listen', { rounds: 0, best: 0, last: 0, total: 5 });
    s.rounds++;
    s.last = correct;
    s.total = total;
    s.best = Math.max(s.best || 0, correct);
    dictationWrite('anf-spanish-listen', s);
    return s;
  }
  function listenRate() {
    var r = document.querySelector('input[name="listen-speed"]:checked');
    return r ? parseFloat(r.value) : 1;
  }
  function listenSetChoice() {
    var r = document.querySelector('input[name="listen-set"]:checked');
    return r ? r.value : 'stories';
  }
  function listenRegion() {
    var r = document.querySelector('input[name="listen-region"]:checked');
    return r ? r.value : 'all';
  }
  function listenLevel() {
    var r = document.querySelector('input[name="listen-level"]:checked');
    return r ? r.value : 'Beginner';
  }
  var listenRound = null;
  function listenStartRound() {
    var setId = listenSetChoice();
    var picked = setId === 'stories' ? listenPick(listenLevel(), 5) : listenShuffleTake(listenSetSentences(setId, listenRegion()), 5);
    var items = picked.map(function (s) {
      return { es: s.es, en: s.en, story: s.story, plays: 0, graded: null };
    });
    if (!items.length) { listenRound = null; renderListen(); $('listen-body').appendChild(el('p', 'muted small', 'No sentences available for this selection. Choose another set.')); return; }
    listenRound = { items: items, idx: 0, done: false, scope: dictationScope(), scoreSaved: false, scoreNote: '' };
    renderListen();
  }
  function renderListen() {
    var body = $('listen-body');
    body.innerHTML = '';
    var round = listenRound;
    function current(node) { return node.isConnected && $('view-listen').classList.contains('active') && round === listenRound; }
    var scores = listenScores();
    if (scores.rounds) {
      body.appendChild(el('p', 'muted small', 'Rounds played: ' + scores.rounds + ' · best round: ' + scores.best + ' of ' + scores.total + ' exact · last round: ' + scores.last + ' of ' + scores.total + '.'));
    }
    if (!listenRound) {
      var start = el('button', 'btn primary', 'Start a round — 5 sentences');
      start.type = 'button';
      start.addEventListener('click', function () { if (current(start)) listenStartRound(); });
      body.appendChild(start);
      body.appendChild(el('p', 'muted small', 'Sentences come from the stories at the level above, played with the real recorded voice when a clip exists. You get three listens per sentence — use them, then type what you heard.'));
      return;
    }
    if (listenRound.done) {
      var correct = listenRound.items.filter(function (it) { return it.graded && it.graded.verdict === 'correct'; }).length;
      var sum = el('div', 'card');
      sum.appendChild(el('h3', null, 'Round done — ' + correct + ' of ' + listenRound.items.length + ' word-perfect'));
      sum.appendChild(el('p', null, correct === listenRound.items.length ? 'Perfect round. Your ear is catching everything at this level — try the next one up.' : 'The sentences you missed are worth hearing again: open the story in Stories and shadow the line a few times.'));
      var again = el('button', 'btn primary', 'New round');
      again.type = 'button';
      again.addEventListener('click', function () { if (current(again)) listenStartRound(); });
      var receipt = el('p', 'muted small', round.scoreNote);
      sum.appendChild(receipt);
      if (!round.scoreSaved && dictationPermitted(round.scope)) {
        var retry = el('button', 'btn small', 'Retry score save');
        retry.type = 'button';
        retry.addEventListener('click', function () { if (current(retry)) { commitListenScore(round); renderListen(); } });
        sum.appendChild(retry);
      }
      sum.appendChild(again);
      body.appendChild(sum);
      return;
    }
    var item = round.items[round.idx];
    var itemIndex = round.idx;
    function currentItem(node) { return current(node) && round.idx === itemIndex && !round.done; }
    var card = el('div', 'card');
    card.appendChild(el('p', 'kicker', 'Sentence ' + (listenRound.idx + 1) + ' of ' + listenRound.items.length + ' · ' + item.story));
    var play = el('button', 'btn primary', '▶ Play' + (item.plays ? ' (' + (3 - item.plays) + ' listens left)' : ' (3 listens)'));
    play.type = 'button';
    play.disabled = item.plays >= 3;
    play.addEventListener('click', function () {
      if (!currentItem(play) || item.plays >= 3) return;
      item.plays++;
      speak(item.es, 'es', listenRate());
      renderListen();
    });
    card.appendChild(play);
    var q = el('div', 'quiz-q');
    q.appendChild(el('p', null, 'Type what you heard:'));
    var input = document.createElement('input');
    input.type = 'text';
    input.setAttribute('aria-label', 'Type the sentence you heard');
    input.autocomplete = 'off';
    input.value = item.retryAnswer || '';
    q.appendChild(input);
    card.appendChild(q);
    var check = el('button', 'btn', 'Check');
    check.type = 'button';
    var feedback = el('div');
    check.addEventListener('click', function () {
      if (!currentItem(check)) return;
      item.graded = gradeListenTyped(input.value, item.es);
      item.retryAnswer = '';
      if (item.graded.verdict !== 'correct') {
        if (!dictationPermitted(round.scope)) item.struggleNote = 'Private or expired round — not remembered.';
        else try { recordStruggle(item.es, 'dictation'); item.struggleNote = 'Missed sentence remembered locally.'; }
        catch (e) { item.retryAnswer = input.value; item.struggleNote = 'Not remembered — storage unavailable. Check again to retry.'; }
      } else item.struggleNote = '';
      renderListen();
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check.click(); });
    card.appendChild(check);
    if (item.graded) {
      var g = item.graded;
      var verdict = el('p', null, g.verdict === 'correct' ? '✓ Word-perfect — you heard every word, accents and all.' : g.verdict === 'accent' ? 'You heard every word — now the written accents: the highlighted letters below are the ones to fix.' : g.verdict === 'close' ? 'Close — one word off. Listen again and compare.' : 'Not yet — the words below show what you missed.');
      feedback.appendChild(verdict);
      if (item.struggleNote) feedback.appendChild(el('p', 'muted small', item.struggleNote));
      var diff = el('p', 'listen-diff');
      g.words.forEach(function (wd) {
        var span = el('span', wd.state === 'ok' ? 'w-ok' : wd.state === 'accent' ? 'w-accent' : wd.state === 'wrong' ? 'w-wrong' : 'w-missed');
        /* Highlight the exact letters missed: the ó in habló, the ñ in año. */
        for (var ci = 0; ci < wd.w.length; ci++) {
          if (wd.marks && wd.marks.indexOf(ci) !== -1) span.appendChild(el('span', 'accent-char', wd.w[ci]));
          else span.appendChild(document.createTextNode(wd.w[ci]));
        }
        if (wd.typed) span.title = 'You typed: ' + wd.typed;
        diff.appendChild(span);
        diff.appendChild(document.createTextNode(' '));
      });
      g.extra.forEach(function (w) { diff.appendChild(el('span', 'w-extra', w)); diff.appendChild(document.createTextNode(' ')); });
      feedback.appendChild(diff);
      (g.hints || []).forEach(function (h) {
        var line;
        if (h.kind === 'enye') {
          line = 'ñ is its own letter, not n with a decoration: ' + h.word + ', not ' + h.typed + '.';
        } else if (h.letters.length) {
          line = 'Written accent: ' + h.word + ' carries ' + h.letters.map(function (c) { return (c === 'ü' ? 'the two dots on the ' : 'an accent on the ') + c; }).join(' and ') + ' — you typed ' + h.typed + '.';
        } else {
          line = 'No written accent here: ' + h.word + ' — you typed ' + h.typed + '.';
        }
        feedback.appendChild(el('p', 'listen-hint', line));
      });
      feedback.appendChild(el('p', null, item.es));
      feedback.appendChild(el('p', 'muted small', item.en));
      var missed = g.words.filter(function (wd) { return wd.state !== 'ok'; }).map(function (wd) { return wd.w; });
      if (missed.length) {
        var save = el('button', 'btn small', 'Save missed words to Review (' + missed.length + ')');
        save.type = 'button';
        save.addEventListener('click', function () {
          if (!currentItem(save)) return;
          if (!dictationPermitted(round.scope)) { save.textContent = 'Not saved — Private or expired round'; return; }
          try {
            var all = dictationRead('anf-spanish-fsrs', {}), changed = false;
            missed.forEach(function (w) {
              var k = norm(w);
              if (!k || k === '__proto__' || k === 'constructor' || k === 'prototype') throw Error('Invalid word');
              if (!Object.prototype.hasOwnProperty.call(all, k)) {
                all[k] = { lemma: w, en: '', state: 'new', stability: 0, difficulty: 5, due: Date.now(), reps: 0, lapses: 0, added: Date.now() };
                changed = true;
              }
            });
            if (changed) dictationWrite('anf-spanish-fsrs', all);
            save.textContent = 'Saved to Review ✓'; save.disabled = true;
          } catch (e) { save.textContent = 'Not saved — storage unavailable. Retry'; }
        });
        feedback.appendChild(save);
      }
      var next = el('button', 'btn primary', listenRound.idx + 1 >= listenRound.items.length ? 'See my score' : 'Next sentence');
      next.type = 'button';
      next.addEventListener('click', function () {
        if (!currentItem(next)) return;
        if (round.idx + 1 >= round.items.length) {
          round.done = true;
          commitListenScore(round);
        } else { round.idx++; }
        renderListen();
      });
      feedback.appendChild(next);
    }
    card.appendChild(feedback);
    body.appendChild(card);
  }

  function commitListenScore(round) {
    if (round.scoreSaved) return;
    if (!dictationPermitted(round.scope)) { round.scoreNote = 'Private or expired round — score not saved.'; return; }
    try {
      var c = round.items.filter(function (it) { return it.graded && it.graded.verdict === 'correct'; }).length;
      listenSaveScore(c, round.items.length);
      round.scoreSaved = true;
      round.scoreNote = 'Score saved.';
    } catch (e) { round.scoreNote = 'Score not saved — storage unavailable. Retry.'; }
  }

  /* ----- v6.6: thinking-method lessons (Language Transfer-style) ----- */
  var thinkLesson = null;
  var thinkListEpoch = 0;
  var thinkRenderEpoch = 0;
  function thinkProgress() {
    var p = storeGet('anf-spanish-thinking', {});
    return p && typeof p === 'object' && !Array.isArray(p) ? p : {};
  }
  function thinkScope() {
    try {
      var h = window.AnFSpanishSafe;
      if (h && typeof h.shouldPersist === 'function' && typeof h.privateSessionGeneration === 'function') {
        var ordinary = h.shouldPersist() === true;
        return { helper: h, generation: h.privateSessionGeneration(), ordinary: ordinary };
      }
    } catch (e) { /* no persistence without a trustworthy session */ }
    return { helper: null, generation: null, ordinary: false };
  }
  function thinkCurrent(scope) {
    var now = thinkScope();
    return scope.helper === now.helper && scope.generation === now.generation && scope.ordinary === now.ordinary;
  }
  function thinkVisible() { return !!document.querySelector('#view-think.active'); }
  function thinkNotice(box, text) {
    var note = box.querySelector('.think-save-note');
    if (!note) { note = el('p', 'muted small think-save-note'); note.setAttribute('role', 'status'); box.appendChild(note); }
    note.textContent = text;
  }
  function renderThink() {
    var list = $('think-list');
    var epoch = ++thinkListEpoch, scope = thinkScope();
    list.innerHTML = '';
    if (thinkLesson && !thinkCurrent(thinkLesson.scope)) thinkLesson = null;
    var prog = thinkProgress();
    if (!scope.ordinary) thinkNotice(list, 'Private or unavailable session — thinking practice will not be saved.');
    ANF_V6.THINKING.forEach(function (lesson) {
      var saved = prog[lesson.id];
      var done = Number.isInteger(saved) && saved >= 0 && saved <= lesson.steps.length ? saved : 0;
      var card = el('div', 'card');
      card.appendChild(el('h3', null, lesson.title));
      card.appendChild(el('p', 'muted small', lesson.intro));
      card.appendChild(el('p', 'muted small', done + ' of ' + lesson.steps.length + ' saved steps done'));
      var open = el('button', 'btn', done ? 'Continue' : 'Start the lesson');
      open.type = 'button';
      open.addEventListener('click', function () {
        if (!thinkVisible() || epoch !== thinkListEpoch || !list.contains(open)) return;
        if (!thinkCurrent(scope)) { thinkLesson = null; renderThink(); return; }
        thinkLesson = { id: lesson.id, step: done < lesson.steps.length ? done : 0, revealed: false, scope: scope, note: '' };
        renderThinkLesson();
      });
      card.appendChild(open);
      list.appendChild(card);
    });
    var box = $('think-lesson');
    if (thinkLesson) renderThinkLesson(); else { box.hidden = true; box.innerHTML = ''; }
  }
  function renderThinkLesson() {
    var box = $('think-lesson');
    var owner = thinkLesson, epoch = ++thinkRenderEpoch;
    box.hidden = false;
    box.innerHTML = '';
    var lesson = ANF_V6.THINKING.filter(function (l) { return l.id === owner.id; })[0];
    function active(button) {
      if (!thinkVisible() || epoch !== thinkRenderEpoch || thinkLesson !== owner || !box.contains(button)) return false;
      if (!thinkCurrent(owner.scope)) {
        thinkLesson = null;
        renderThink();
        thinkNotice($('think-list'), 'Session changed. Open a lesson again; the earlier step was not saved.');
        return false;
      }
      return true;
    }
    if (owner.note) thinkNotice(box, owner.note);
    else if (!owner.scope.ordinary) thinkNotice(box, 'Private or unavailable session — this practice is not saved.');
    if (owner.step >= lesson.steps.length) {
      box.appendChild(el('h3', null, lesson.title + ' — done'));
      box.appendChild(el('p', null, 'You worked the whole idea through. The point was never the answers — it was the thinking. Come back tomorrow and do it again from the top; it will feel shorter.'));
      var restart = el('button', 'btn primary', 'Do it again from the top');
      restart.type = 'button';
      restart.addEventListener('click', function () {
        if (!active(restart)) return;
        thinkLesson = { id: lesson.id, step: 0, revealed: false, scope: owner.scope, note: '' };
        renderThinkLesson();
      });
      box.appendChild(restart);
      var back = el('button', 'btn', 'All lessons');
      back.type = 'button';
      back.addEventListener('click', function () { if (active(back)) { thinkLesson = null; renderThink(); } });
      box.appendChild(back);
      return;
    }
    var step = lesson.steps[owner.step];
    box.appendChild(el('p', 'kicker', lesson.title + ' · step ' + (owner.step + 1) + ' of ' + lesson.steps.length));
    box.appendChild(el('h3', null, step.x));
    box.appendChild(el('p', null, step.p));
    if (!owner.revealed) {
      var pause = el('p', 'gloss', 'Pause. Build the answer in your head and say it aloud before you check. No writing, no looking it up.');
      box.appendChild(pause);
      var reveal = el('button', 'btn primary', 'I said it — show the answer');
      reveal.type = 'button';
      reveal.addEventListener('click', function () { if (active(reveal)) { owner.revealed = true; owner.note = ''; renderThinkLesson(); } });
      box.appendChild(reveal);
    } else {
      var ans = el('div');
      ans.appendChild(el('h3', null, step.m));
      if (step.w) ans.appendChild(el('p', 'gloss', step.w));
      var listen = el('button', 'btn small', 'Listen');
      listen.type = 'button';
      listen.addEventListener('click', function () { if (active(listen)) speak(step.m, 'es-ES'); });
      ans.appendChild(listen);
      ans.appendChild(el('p', 'gloss', 'Did you get it? Be honest.'));
      [['I got it', 'got'], ['Close — I see it now', 'close'], ['I missed it', 'missed']].forEach(function (g) {
        var b = el('button', 'btn small', g[0]);
        b.type = 'button';
        b.addEventListener('click', function () {
          if (!active(b)) return;
          if (owner.scope.ordinary) {
            try {
              var raw = localStorage.getItem('anf-spanish-thinking');
              var prog = raw === null ? {} : JSON.parse(raw);
              if (!prog || typeof prog !== 'object' || Array.isArray(prog)) throw new Error('Invalid saved progress');
              prog[lesson.id] = owner.step + 1;
              localStorage.setItem('anf-spanish-thinking', JSON.stringify(prog));
              owner.note = 'Step saved.';
            } catch (e) {
              owner.note = 'Step not saved — storage unavailable. Try again.';
              thinkNotice(box, owner.note);
              return;
            }
          } else owner.note = 'Step complete for this session — not saved.';
          owner.step++;
          owner.revealed = false;
          renderThink();
        });
        ans.appendChild(b);
      });
      box.appendChild(ans);
    }
  }
  window.addEventListener('anf-private-session-change', function () {
    if (!thinkVisible()) { thinkLesson = null; return; }
    thinkLesson = null;
    renderThink();
    thinkNotice($('think-list'), 'Session changed. Open a lesson again; earlier practice is not carried across.');
  });

  /* ----- v6.3: frequency sentence deck (top 1,000) ----- */
  var FREQ = null;
  var freqPage = 0;
  var freqQuiz = null;
  function freqNormalize(raw) {
    /* freq-rank.json is [{w, es}] — normalise to plain word strings. */
    return raw.map(function (x) { return typeof x === 'string' ? x : x.w; }).filter(Boolean);
  }
  function freqDeck() {
    if (FREQ) return FREQ;
    var raw = null;
    if (typeof window.__FREQ_RANK__ !== 'undefined') raw = window.__FREQ_RANK__;
    if (!raw) return null;
    FREQ = freqNormalize(raw);
    return FREQ;
  }
  function freqSavedCount() {
    var deck = freqDeck();
    if (!deck) return 0;
    var all = fsrsGet();
    var n = 0;
    deck.forEach(function (w) { if (all[norm(w)]) n++; });
    return n;
  }
  function renderFreq() {
    var deck = freqDeck();
    var body = $('freq-body');
    body.innerHTML = '';
    var prog = $('freq-progress');
    if (!deck) {
      if (prog) prog.textContent = 'Loading the frequency deck…';
      body.appendChild(el('p', null, 'Loading the top 1,000 words…'));
      return;
    }
    if (prog) prog.textContent = 'You have saved ' + freqSavedCount() + ' of the top 1,000 words to Review. Coverage of everyday speech is UNVERIFIED — no share is claimed.';
    var pageSize = 25;
    var page = deck.slice(freqPage * pageSize, (freqPage + 1) * pageSize);
    page.forEach(function (word) {
      var e = state.byEs[norm(word)];
      if (!e) return;
      var row = el('div', 'freq-row');
      var rank = deck.indexOf(word) + 1;
      row.appendChild(el('span', 'freq-rank', '#' + rank));
      var main = el('div');
      main.appendChild(el('p', 'w', word + ' — ' + e.en));
      var ex = examplesFor(word);
      if (ex.length) main.appendChild(el('p', 'muted small', ex[0].es + ' — ' + ex[0].en));
      row.appendChild(main);
      var lb = el('button', 'btn small', 'Listen');
      lb.type = 'button';
      lb.addEventListener('click', function () { speak(word, 'es-ES'); });
      row.appendChild(lb);
      var save = el('button', 'btn small', fsrsGet()[norm(word)] ? 'Saved ✓' : 'Save to Review');
      save.type = 'button';
      save.disabled = !!fsrsGet()[norm(word)];
      save.addEventListener('click', function () {
        fsrsAdd(word, e.en);
        save.textContent = 'Saved ✓';
        save.disabled = true;
        renderFreq();
      });
      row.appendChild(save);
      body.appendChild(row);
    });
    var nav = el('div', 'drill-field');
    if (freqPage > 0) {
      var prev = el('button', 'btn', '← Previous 25');
      prev.type = 'button';
      prev.addEventListener('click', function () { freqPage--; freqQuiz = null; renderFreq(); });
      nav.appendChild(prev);
    }
    if ((freqPage + 1) * pageSize < deck.length) {
      var next = el('button', 'btn', 'Next 25 →');
      next.type = 'button';
      next.addEventListener('click', function () { freqPage++; freqQuiz = null; renderFreq(); });
      nav.appendChild(next);
    }
    var quizBtn = el('button', 'btn primary', 'Quiz me on this page');
    quizBtn.type = 'button';
    quizBtn.addEventListener('click', function () { freqQuiz = { items: page.slice(0, 5), i: 0, done: 0 }; renderFreq(); });
    nav.appendChild(quizBtn);
    body.appendChild(nav);
    if (freqQuiz) renderFreqQuiz(body);
  }
  function renderFreqQuiz(body) {
    var q = freqQuiz;
    if (q.i >= q.items.length) {
      body.appendChild(el('h3', null, 'Page quiz complete — ' + q.done + ' of ' + q.items.length + ' right'));
      var again = el('button', 'btn', 'Close quiz');
      again.type = 'button';
      again.addEventListener('click', function () { freqQuiz = null; renderFreq(); });
      body.appendChild(again);
      return;
    }
    var word = q.items[q.i];
    var e = state.byEs[norm(word)];
    var ex = examplesFor(word);
    var box = el('div', 'card');
    box.appendChild(el('p', 'kicker', 'Quiz ' + (q.i + 1) + ' of ' + q.items.length));
    box.appendChild(el('h3', null, 'What does “' + word + '” mean?'));
    if (ex.length) box.appendChild(el('p', 'muted small', ex[0].es));
    var opts = [e.en];
    var pool = freqDeck().filter(function (w) { return w !== word; });
    while (opts.length < 4 && pool.length) {
      var cand = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
      var ce = state.byEs[norm(cand)];
      if (ce && opts.indexOf(ce.en) === -1) opts.push(ce.en);
    }
    opts.sort(function () { return Math.random() - 0.5; });
    var fb = el('p', null, '');
    box.appendChild(fb);
    opts.forEach(function (o) {
      var b = el('button', 'btn', o);
      b.type = 'button';
      b.addEventListener('click', function () {
        var ok = o === e.en;
        if (ok) { q.done++; fb.textContent = 'Yes — ' + word + ' = ' + e.en + '.'; }
        else fb.textContent = 'Not yet — ' + word + ' = ' + e.en + '.';
        box.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
        var next = el('button', 'btn primary', q.i + 1 >= q.items.length ? 'See score' : 'Next');
        next.type = 'button';
        next.addEventListener('click', function () { q.i++; renderFreq(); });
        box.appendChild(next);
        next.focus();
      });
      box.appendChild(b);
    });
    body.appendChild(box);
  }

  /* ----- v6.8: street-Spanish packs ----- */
  var streetPack = null;
  var streetQuiz = null;
  function renderStreet() {
    var list = $('street-list');
    list.innerHTML = '';
    var detail = $('street-detail');
    if (streetPack) { renderStreetDetail(); return; }
    detail.hidden = true;
    ANF_V6.STREET.forEach(function (pack, i) {
      var card = el('div', 'card');
      card.appendChild(el('p', 'kicker', 'Pack ' + (i + 1) + ' of ' + ANF_V6.STREET.length));
      card.appendChild(el('h3', null, pack.title));
      card.appendChild(el('p', 'muted small', pack.intro));
      if (pack.recognitionOnly) card.appendChild(el('p', 'gloss', 'Recognition only — learn to understand it, not to use it.'));
      var open = el('button', 'btn', 'Open the pack');
      open.type = 'button';
      open.addEventListener('click', function () { streetPack = pack.id; streetQuiz = null; renderStreet(); });
      card.appendChild(open);
      list.appendChild(card);
    });
  }
  function renderStreetDetail() {
    var list = $('street-list');
    list.innerHTML = '';
    var box = $('street-detail');
    box.hidden = false;
    box.innerHTML = '';
    var pack = ANF_V6.STREET.filter(function (p) { return p.id === streetPack; })[0];
    var back = el('button', 'btn small back', '← All packs');
    back.type = 'button';
    back.addEventListener('click', function () { streetPack = null; streetQuiz = null; renderStreet(); });
    box.appendChild(back);
    box.appendChild(el('h3', null, pack.title));
    box.appendChild(el('p', null, pack.intro));
    if (pack.recognitionOnly) {
      box.appendChild(el('p', 'gloss', 'Recognition only. The rule: mirror, never lead. Never introduce these words yourself, and never use them at work, with elders, or with children.'));
    }
    pack.items.forEach(function (it) {
      var row = el('div', 'pack-item');
      row.appendChild(el('p', 'w', it.es + ' — ' + it.en));
      row.appendChild(el('p', 'muted small', it.note));
      row.appendChild(scriptListenBtn(it.es));
      box.appendChild(row);
    });
    var quizBtn = el('button', 'btn primary', 'Quiz me on this pack');
    quizBtn.type = 'button';
    quizBtn.addEventListener('click', function () { streetQuiz = { i: 0, done: 0 }; renderStreetDetail(); });
    box.appendChild(quizBtn);
    if (streetQuiz) {
      var q = streetQuiz;
      if (q.i >= pack.quiz.length) {
        box.appendChild(el('h3', null, 'Pack quiz complete — ' + q.done + ' of ' + pack.quiz.length + ' right'));
        var again = el('button', 'btn', 'Close quiz');
        again.type = 'button';
        again.addEventListener('click', function () { streetQuiz = null; renderStreetDetail(); });
        box.appendChild(again);
      } else {
        var item = pack.quiz[q.i];
        var qbox = el('div', 'card quiz-q');
        qbox.appendChild(el('p', 'kicker', 'Quiz ' + (q.i + 1) + ' of ' + pack.quiz.length));
        qbox.appendChild(el('h3', null, item.q));
        var fb = el('p', null, '');
        qbox.appendChild(fb);
        var grid = el('div', 'quiz-opts');
        item.o.forEach(function (opt, idx) {
          var b = el('button', 'btn', opt);
          b.type = 'button';
          b.addEventListener('click', function () {
            var ok = idx === item.a;
            if (ok) { q.done++; fb.textContent = 'Yes. ' + item.w; }
            else fb.textContent = 'Not yet. ' + item.w;
            qbox.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
            var next = el('button', 'btn primary', q.i + 1 >= pack.quiz.length ? 'See score' : 'Next');
            next.type = 'button';
            next.addEventListener('click', function () { q.i++; renderStreetDetail(); });
            qbox.appendChild(next);
            next.focus();
          });
          grid.appendChild(b);
        });
        qbox.appendChild(grid);
        box.appendChild(qbox);
      }
    }
  }

  /* ----- v6.9: self-talk recording (60 s) + gap log ----- */
  var stRec = { rec: null, chunks: [], stream: null, timer: null, left: 60 };
  function gapLogGet() { return storeGet('anf-spanish-gaplog', { date: todayKey(), items: [{ en: '', es: '' }, { en: '', es: '' }, { en: '', es: '' }] }); }
  function renderSelfTalkExtras(scope) {
    var log = gapLogGet();
    var box = $('gap-log');
    if (!box) return;
    box.innerHTML = '';
    log.items.forEach(function (row, i) {
      var r = el('div', 'gap-row');
      var en = document.createElement('input');
      en.type = 'text';
      en.name = 'gap-en-' + (i + 1);
      en.placeholder = 'I wanted to say… (English)';
      en.value = row.en || '';
      en.setAttribute('aria-label', 'Thing ' + (i + 1) + ' in English');
      var es = document.createElement('input');
      es.type = 'text';
      es.name = 'gap-es-' + (i + 1);
      es.placeholder = '…in Spanish';
      es.value = row.es || '';
      es.setAttribute('aria-label', 'Thing ' + (i + 1) + ' in Spanish');
      var add = el('button', 'btn small', 'Add to Review');
      add.type = 'button';
      add.addEventListener('click', function () {
        if (!selfTalkCurrent(scope, true) || !r.isConnected) {
          $('gap-note').textContent = 'Not saved — Private or expired practice.';
          return;
        }
        var e = es.value.trim();
        var n = en.value.trim();
        if (!e) { $('gap-note').textContent = 'Write the Spanish first — look it up, ask, then add it.'; return; }
        try {
          var all = selfTalkRead('anf-spanish-fsrs', {}), key = norm(e);
          if (!Object.prototype.hasOwnProperty.call(all, key)) {
            if (!key || key === "__proto__" || key === "constructor" || key === "prototype") throw Error("Invalid word");
            all[key] = { lemma: e, en: n, state: 'new', stability: 0, difficulty: 5, due: Date.now(), reps: 0, lapses: 0, added: Date.now() };
            selfTalkWrite('anf-spanish-fsrs', all);
          }
          $('gap-note').textContent = '“' + e + '” is in Review now.';
        } catch (err) { $('gap-note').textContent = 'Not saved — storage unavailable. Try again.'; }
      });
      r.appendChild(en);
      r.appendChild(es);
      r.appendChild(add);
      box.appendChild(r);
    });
    selfTalkBind('gap-save', function () { gapLogSave(scope); });
    selfTalkBind('selftalk-rec', function () { selfTalkRecordToggle(scope); });
    $('gap-note').textContent = '';
  }
  function gapLogSave(scope) {
    if (!selfTalkCurrent(scope, true)) {
      $('gap-note').textContent = 'Not saved — Private or expired practice.';
      return;
    }
    var rows = document.querySelectorAll('#gap-log .gap-row');
    var items = [];
    rows.forEach(function (r) {
      var ins = r.querySelectorAll('input');
      items.push({ en: ins[0].value.trim(), es: ins[1].value.trim() });
    });
    try {
      selfTalkRead('anf-spanish-gaplog', null);
      selfTalkWrite('anf-spanish-gaplog', { date: todayKey(), items: items });
      $('gap-note').textContent = 'Saved. Tomorrow these are your words to review.';
    } catch (e) { $('gap-note').textContent = 'Not saved — storage unavailable. Your words are still here; try again.'; }
  }
  function selfTalkStopRecording() {
    var prev = stRec;
    stRec = { rec: null, chunks: [], stream: null, timer: null, left: 60 };
    clearInterval(prev.timer);
    if (prev.rec && prev.rec.state === 'recording') {
      try { prev.rec.stop(); } catch (e) {}
    }
    if (prev.stream) prev.stream.getTracks().forEach(function (t) { t.stop(); });
    var audio = $('selftalk-rec-play');
    if (audio && audio.getAttribute('src')) {
      URL.revokeObjectURL(audio.src); audio.removeAttribute('src'); audio.load();
    }
    if (audio) audio.hidden = true;
    $('selftalk-rec').textContent = 'Start recording';
    $('selftalk-rec-clock').textContent = '1:00';
    $('selftalk-rec-note').textContent = '';
  }
  function selfTalkRecordToggle(scope) {
    if (!selfTalkCurrent(scope, false)) return;
    var btn = $('selftalk-rec'), clock = $('selftalk-rec-clock'), audio = $('selftalk-rec-play'), note = $('selftalk-rec-note');
    if (stRec.rec && stRec.rec.state === 'recording') { stRec.rec.stop(); return; }
    if (stRec.pending) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      note.textContent = 'Recording is not available here — type instead.';
      return;
    }
    selfTalkStopRecording();
    var current = stRec; current.pending = true;
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      if (stRec !== current || !selfTalkCurrent(scope, false)) {
        stream.getTracks().forEach(function (t) { t.stop(); }); return;
      }
      current.pending = false; current.stream = stream;
      var rec = new MediaRecorder(stream); current.rec = rec;
      btn.textContent = 'Stop recording';
      note.textContent = 'Recording locally for up to a minute.';
      rec.ondataavailable = function (e) { if (stRec === current && e.data && e.data.size) current.chunks.push(e.data); };
      rec.onstop = function () {
        clearInterval(current.timer);
        stream.getTracks().forEach(function (t) { t.stop(); });
        if (stRec !== current || !selfTalkCurrent(scope, false)) return;
        btn.textContent = 'Start recording'; clock.textContent = '1:00';
        var blob = new Blob(current.chunks, { type: rec.mimeType || 'audio/webm' });
        audio.hidden = false; audio.src = URL.createObjectURL(blob);
        note.textContent = 'Temporary playback in this view only — not saved or uploaded.';
      };
      rec.start();
      current.timer = setInterval(function () {
        if (stRec !== current) return;
        if (!selfTalkCurrent(scope, false)) { selfTalkStopRecording(); return; }
        current.left--; clock.textContent = '0:' + String(current.left).padStart(2, '0');
        if (current.left <= 0 && rec.state === 'recording') rec.stop();
      }, 1000);
    }).catch(function () {
      if (stRec !== current || !selfTalkCurrent(scope, false)) return;
      selfTalkStopRecording(); note.textContent = 'The microphone is not available here — type instead.';
    });
  }

  window.addEventListener('anf-private-session-change', function () {
    if ($('view-frames').classList.contains('active')) { stopListenAll(); renderFrames(); }
    if ($('view-keeptalking').classList.contains('active')) { stopListenAll(); renderKeepTalking(); }
  });
  /* ---------- navigation ---------- */
  function showView(name) {
    shareViewVisit++;
    if (name !== 'stories') importedOpenToken++;
    if (name !== 'stories') builtinStoryOwner = null;
    if (document.querySelector('#view-selftalk.active')) selfTalkInvalidate();
    if (document.querySelector('#view-frames.active, #view-keeptalking.active')) { framesStopRecording(); stopListenAll(); }
    if (name !== 'stories' && document.querySelector('#view-stories.active')) stopListenAll();
    document.querySelectorAll('.view').forEach(function (v) { v.classList.remove('active'); });
    var target = $('view-' + name);
    if (target) target.classList.add('active');
    document.querySelectorAll('.navbtn').forEach(function (b) {
      var on = b.getAttribute('data-view') === name;
      b.classList.toggle('active', on);
      /* Icons-only on phones: the dot shows the section, aria-current says it.
         Views reached from inside a section (speak, shadow, ...) match no tab. */
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
    closeSheet(); /* a word sheet never survives a view change */
    $('sheet').hidden = true; /* a word sheet never survives a view change */
    if (name === 'learn') { renderLessons(); renderStartingPoint(); }
    if (name === 'vocab') renderVocab();
    if (name === 'stories') renderStories();
    if (name === 'review') renderReview();
    if (name === 'selftalk') renderSelfTalk();
    if (name === 'explore') { renderToday(); renderHomeLoop(); }
    if (name === 'more') { renderAnalytics(); initStruggled(); }
    if (name === 'more') { renderAnalytics(); initUserDict(); }
    if (name === 'speak') renderSpeak();
    if (name === 'shadow') renderShadow();
    if (name === 'frames') renderFrames();
    if (name === 'keeptalking') renderKeepTalking();
    if (name === 'listen') renderListen();
    if (name === 'think') renderThink();
    if (name === 'freq') renderFreq();
    if (name === 'street') renderStreet();
  }

  /* ---------- init ---------- */
  /* PWA: register the service worker in the multi-file build only.
     The single-file build inlines app.js, so it has no <script src="app.js">
     tag — that is the reliable single-file tell. (build-single-file.py does
     NOT strip the manifest link, so the manifest check alone would not keep
     the single file from trying; a failed attempt would log console errors
     on every load.) Failures stay in the console. */
  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.__TAURI__) return; // native shell: everything is bundled
    if (location.protocol.indexOf('http') !== 0) return;
    if (!document.querySelector('link[rel="manifest"]')) return;
    if (!document.querySelector('script[src="app.js"]')) return;
    navigator.serviceWorker.register('./sw.js').catch(function (err) {
      console.warn('Service worker registration failed:', err);
    });
  }

  /* Native (Tauri) shell: external links (Ko-fi tip jar, GitHub feedback,
     dedicated apps email fallback)
     must open in the system browser, not inside the webview. The opener
     plugin is allowlisted to those two hosts in
     src-tauri/capabilities/default.json, so only intercept links the
     opener can actually open; anything else keeps its default behaviour
     instead of dead-ending on a rejected openUrl call. Keep this list in
     step with that capability file. On the web this does nothing and
     target="_blank" behaves as before. */
  function isAllowlistedExternalUrl(href) {
    var url;
    try { url = new URL(href); } catch (err) { return false; }
    if (url.protocol === 'mailto:') return url.pathname === 'alwaysnforeverapps@gmail.com';
    if (url.protocol !== 'https:') return false;
    if (url.hostname === 'ko-fi.com') return true;
    /* Feedback only: release downloads happen in-app (Dec 28, 2026
       rule) and must never be opened in a browser. */
    return url.hostname === 'github.com' &&
      url.pathname === '/mwalikokelvo/AnFSpanish/issues/new';
  }
  function wireNativeExternalLinks() {
    var opener = window.__TAURI__ && window.__TAURI__.opener;
    if (!opener || !opener.openUrl) return;
    document.addEventListener('click', function (event) {
      var a = event.target.closest ? event.target.closest('a[target="_blank"], a[href^="mailto:"]') : null;
      if (!a || !isAllowlistedExternalUrl(a.href)) return;
      event.preventDefault();
      opener.openUrl(a.href).catch(function (err) {
        console.warn('Could not open external link:', err);
      });
    });
  }

  function initAfterLoad() {
    initVoiceSwitch();
    renderPackVoices();
    ensureChips();
    renderWotd();
    renderPuzzle();
    renderLessons();
    renderRoadmap();
    renderStartingPoint();
    renderVocab();
    renderThemedLists();
    renderGrammar();
    renderPronun();
    renderWotdArchive();
    renderCrossword('crossword-' + todayKey());
    renderStories();
    renderReview();
    renderSelfTalk();
    renderToday();
    renderHomeLoop();
    renderAnalytics();
    renderDailyChallenge();
    refreshProgress(true);
    $('vocab-count').textContent = state.wordlists.beginner.length + ' words';
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyReaderSettings();
    initLoopBar();
    scheduleWidgetSnapshot();
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && widgetTimer) {
        clearTimeout(widgetTimer); widgetTimer = null; publishWidgetSnapshot();
      }
    });
    registerServiceWorker();
    wireNativeExternalLinks();
    document.querySelectorAll('.navbtn').forEach(function (b) {
      b.addEventListener('click', function () { showView(b.getAttribute('data-view')); });
    });
    document.querySelectorAll('[data-goto]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.getAttribute('data-goto') === 'puzzle') {
          showView('explore');
          $('puzzle').hidden = false;
          $('puzzle').scrollIntoView();
        } else { showView(b.getAttribute('data-goto')); }
      });
    });
    $('search-go').addEventListener('click', function () { doSearch($('search-input').value); });
    $('search-input').addEventListener('input', showSuggestions);
    $('search-input').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') doSearch($('search-input').value);
      if (e.key === 'Escape') hideSuggestions();
    });
    document.addEventListener('click', function (e) {
      if (!$('search-input').contains(e.target) && !$('suggestions').contains(e.target)) hideSuggestions();
    });
    document.querySelectorAll('[data-try]').forEach(function (b) {
      b.addEventListener('click', function () { doSearch(b.getAttribute('data-try')); });
    });
    $('random-word').addEventListener('click', randomWord);
    /* Vocabulary tabs only: [data-list] is theirs alone. A bare .tab
       also matches the review, speak and pattern-drill tabs, and a tap
       on any of those set vocabState.list to null and emptied
       Vocabulary (and stripped every tab's active mark). */
    document.querySelectorAll('.tab[data-list]').forEach(function (t) {
      t.addEventListener('click', function () {
        document.querySelectorAll('.tab[data-list]').forEach(function (x) { x.classList.remove('active'); });
        t.classList.add('active');
        vocabState.list = t.getAttribute('data-list');
        $('vocab-quiz-box').hidden = true;
        renderVocab();
      });
    });
    $('vocab-filter').addEventListener('input', function () {
      vocabState.filter = $('vocab-filter').value;
      renderVocab();
    });
    $('vocab-quiz').addEventListener('click', function () { renderVocabQuiz(); });
    $('conj-go').addEventListener('click', renderConjugation);
    $('conj-input').addEventListener('keydown', function (e) { if (e.key === 'Enter') renderConjugation(); });
    $('drill-start').addEventListener('click', startDrill);
    $('crossword-check').addEventListener('click', xwCheck);
    $('crossword-reveal').addEventListener('click', xwReveal);
    $('crossword-new').addEventListener('click', function () {
      renderCrossword('crossword-' + todayKey() + '-' + Date.now());
    });
    /* v3 wiring */
    $('story-back').addEventListener('click', function () {
      if (currentStory && currentStory.id && currentStory.id.indexOf('graded-') === 0 &&
          gradedReadPlace > (storyProgress(currentStory).sentence || 0)) {
        saveStoryProgress(currentStory, { sentence: gradedReadPlace });
      }
      builtinStoryOwner = null;
      /* Flush imported-book progress first so the library % is fresh. */
      flushImportedProgress().then(function () { renderStories(); });
    });
    $('story-translate').addEventListener('click', function () {
      var en = $('story-en');
      en.hidden = !en.hidden;
      if (currentStory && currentStory.imported) {
        $('story-translate').textContent = en.hidden ? 'About English help' : 'Hide';
      } else if (currentStory && currentStory.id && currentStory.id.indexOf('graded-') === 0) {
        $('story-translate').textContent = en.hidden ? 'Check English translation' : 'Hide English';
      } else {
        $('story-translate').textContent = en.hidden ? 'Show English' : 'Hide English';
      }
    });
    $('selftalk-next').addEventListener('click', function () { selfTalkIdx++; renderSelfTalk(); });
    $('selftalk-save').addEventListener('click', selfTalkSave);
    $('sheet-close').addEventListener('click', closeSheet);
    window.addEventListener('anf-private-session-change', function () {
      // Some helper failures announce while checking the guard; avoid a recursive render.
      if (!document.querySelector('#view-selftalk.active')) return;
      selfTalkInvalidate();
      if (!selfTalkPrivacyRenderPending) {
        selfTalkPrivacyRenderPending = true;
        setTimeout(function () {
          if (document.querySelector('#view-selftalk.active')) renderSelfTalk();
          selfTalkPrivacyRenderPending = false;
        }, 0);
      }
    });
    $('sheet-close').addEventListener('click', function () { $('sheet').hidden = true; });
    $('sheet').addEventListener('click', function (e) {
      if (e.target === $('sheet')) closeSheet();
    });
    window.addEventListener('anf-private-session-change', closeSheet);
    document.querySelectorAll('[data-speak-mode]').forEach(function (t) {
      t.addEventListener('click', function () {
        speakMode = t.getAttribute('data-speak-mode');
        rpSession = null;
        renderSpeak();
      });
    });
    bindReviewBackup();
    document.querySelectorAll('[data-review-mode]').forEach(function (t) {
      t.addEventListener('click', function () {
        reviewMode = t.getAttribute('data-review-mode');
        reviewSession = null;
        clozeSession = null;
        recallSession = null;
        renderReview();
      });
    });
    loadData();
  });


  /* ---------- Struggled words (AnF remembers) ---------- */
  function struggledGet() { return storeGet("anf-spanish-struggled", []); }
  function struggledSet(list) { dictationWrite("anf-spanish-struggled", list); }
  function recordStruggle(text, type) {
    var list = dictationRead("anf-spanish-struggled", []);
    var key = norm(text);
    if (!list.some(function (s) { return norm(s.text) === key; })) {
      list.unshift({ text: text, type: type || "dictation", at: Date.now() });
      if (list.length > 50) list = list.slice(0, 50);
      struggledSet(list);
      renderStruggled();
    }
  }
  function renderStruggled() {
    var elist = $("struggled-list");
    if (!elist) return;
    var list = struggledGet();
    elist.innerHTML = "";
    if (!list.length) {
      elist.appendChild(el("p", "muted small", "Nothing yet — miss a sentence and it will appear here."));
      return;
    }
    list.slice(0, 20).forEach(function (s) {
      var row = el("div", "listen-row");
      row.appendChild(el("span", "w", s.text));
      row.appendChild(el("span", "t muted small", " (" + (s.type || "") + ")"));
      elist.appendChild(row);
    });
  }
  function initStruggled() {
    var previous = $("clear-struggled");
    if (previous) {
      var btn = previous.cloneNode(true); previous.replaceWith(btn);
      btn.textContent = 'Clear list';
      var scope = dictationScope(), prior;
      try { prior = localStorage.getItem('anf-spanish-struggled'); } catch (e) { prior = undefined; }
      btn.addEventListener("click", function () {
        if (!btn.isConnected || !$('view-more').classList.contains('active')) return;
        if (!dictationPermitted(scope)) { btn.textContent = 'Not cleared — Private or expired view'; return; }
        try {
          if (prior === undefined || localStorage.getItem('anf-spanish-struggled') !== prior) {
            if (prior === undefined) { prior = localStorage.getItem('anf-spanish-struggled'); btn.textContent = 'Not cleared — retry'; }
            else { initStruggled(); }
            return;
          }
          struggledSet([]);
          initStruggled();
          $('clear-struggled').textContent = 'List cleared';
        } catch (e) { btn.textContent = 'Not cleared — storage unavailable. Retry'; }
      });
    }
    renderStruggled();
  }

  /* ---------- Custom user dictionary (feed the brain) ---------- */
  var USER_DICT_KEY = "anf-spanish-user-dict";
  function readUserDict() {
    var raw = localStorage.getItem(USER_DICT_KEY);
    var list = raw === null ? [] : JSON.parse(raw);
    if (!Array.isArray(list) || list.some(function (w) {
      return !w || typeof w.es !== 'string' || !norm(w.es) || typeof w.en !== 'string' ||
        (w.exEs !== undefined && typeof w.exEs !== 'string') ||
        (w.exEn !== undefined && typeof w.exEn !== 'string');
    })) throw new Error('Invalid custom dictionary');
    return list;
  }
  function userDictGet() {
    try { return readUserDict(); } catch (e) { return []; }
  }
  function addUserWord(es, en, exEs, exEn) {
    // Read strictly before updating; a failed read is not an empty dictionary.
    var list = readUserDict();
    var key = norm(es);
    var existing = list.find(function (w) { return norm(w.es) === key; });
    if (existing) {
      existing.en = en;
      if (exEs) existing.exEs = exEs;
      if (exEn) existing.exEn = exEn;
    } else {
      list.push({ es: es, en: en, exEs: exEs || "", exEn: exEn || "" });
    }
    // Let quota/security failures reach the form, rather than claiming success.
    localStorage.setItem(USER_DICT_KEY, JSON.stringify(list));
  }
  function renderUserDict() {
    var listEl = $("user-dict-list");
    if (!listEl) return;
    listEl.innerHTML = "";
    var list;
    try { list = readUserDict(); } catch (e) {
      listEl.appendChild(el("p", "muted small", "Could not read your saved words."));
      return;
    }
    if (!list.length) {
      listEl.appendChild(el("p", "muted small", "No custom words yet."));
      return;
    }
    list.forEach(function (w) {
      var row = el("div", "listen-row");
      row.appendChild(el("span", "w", w.es));
      row.appendChild(el("span", "t", " — " + w.en));
      if (w.exEs) row.appendChild(el("span", "muted small", " (" + w.exEs + ")"));
      listEl.appendChild(row);
    });
  }
  var userDictBinding = false;
  function initUserDict() {
    var previous = $("add-word-form");
    if (!previous || userDictBinding) return;
    // A view or privacy transition retires the entire editor, including drafts
    // and submit listeners. Old detached controls cannot target a new form.
    userDictBinding = true;
    try {
      var form = previous.cloneNode(true);
      form.reset();
      previous.replaceWith(form);
      var status = $("user-dict-status");
      var safe = window.AnFSpanishSafe;
      var generation = null;
      var ordinary = false;
      try {
        ordinary = !!safe && safe.shouldPersist() === true &&
          typeof safe.privateSessionGeneration === 'function';
        if (ordinary) generation = safe.privateSessionGeneration();
      } catch (e) { ordinary = false; }
      status.textContent = ordinary ? "" : "Private or unavailable: words cannot be saved.";
      function current() {
        return form.isConnected && $("add-word-form") === form &&
          !!form.closest("#view-more.active");
      }
      function allowed() {
        try {
          return current() && ordinary && safe === window.AnFSpanishSafe &&
            safe.shouldPersist() === true && safe.privateSessionGeneration() === generation &&
            current();
        } catch (e) { return false; }
      }
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        if (!current()) return;
        if (!allowed()) {
          // Even a silent Private on/off invalidates anything typed in its
          // previous editor: never carry that text into a fresh normal save.
          if (current()) {
            initUserDict();
            status.textContent = "Not saved: Private or unavailable. Enter words again in an ordinary session.";
          }
          return;
        }
        var esInput = form.querySelector("#user-es");
        var enInput = form.querySelector("#user-en");
        var es = esInput.value.trim();
        var en = enInput.value.trim();
        if (!norm(es) || !en) {
          /* Plain error under the empty box itself, never a browser
             bubble or a message far from the field (form-ux.js). */
          var ux = window.AnFFormUx;
          if (ux) {
            ux.inlineError(esInput, norm(es) ? "" : "Write the Spanish word.");
            ux.inlineError(enInput, en ? "" : "Write the English meaning.");
          }
          status.textContent = "Not saved: enter a Spanish word and English translation.";
          (norm(es) ? enInput : esInput).focus();
          return;
        }
        if (window.AnFFormUx) {
          window.AnFFormUx.clearError(esInput);
          window.AnFFormUx.clearError(enInput);
        }
        try {
          addUserWord(es, en, form.querySelector("#user-ex-es").value.trim(),
            form.querySelector("#user-ex-en").value.trim());
        } catch (e) {
          status.textContent = "Not saved: could not access device storage. Your fields are still here; retry Save word.";
          return;
        }
        status.textContent = "Saved “" + es + "”.";
        form.reset();
        renderUserDict();
      });
      renderUserDict();
    } finally { userDictBinding = false; }
  }
  if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('anf-private-session-change', initUserDict);
  // Hook into lookup: check user dict first
  var origLookupSpanish = lookupSpanish;
  lookupSpanish = function (q) {
    var user = userDictGet().find(function (w) { return norm(w.es) === norm(q); });
    if (user) return { es: user.es, en: user.en, examples: user.exEs ? [{es: user.exEs, en: user.exEn, src: 'user'}] : [], user: true, src: 'user' };
    return origLookupSpanish(q);
  };

  /* ---------- Usage-doubt mini-lessons ---------- */
  var USAGE = (typeof ANF_USAGE_DOUBTS !== "undefined") ? ANF_USAGE_DOUBTS : [];
  function renderUsageDoubts() {
    var wrap = $("usage-doubts-list");
    if (!wrap) return;
    wrap.innerHTML = "";
    USAGE.forEach(function (d) {
      var card = el("div", "topic");
      card.appendChild(el("h4", null, d.title));
      var body = el("div", "tbody");
      body.hidden = true;
      body.appendChild(el("p", null, d.body));
      d.examples.forEach(function (ex) {
        var row = el("div", "listen-row");
        row.appendChild(el("span", "w", ex.es));
        row.appendChild(el("span", "t", "— " + ex.en));
        body.appendChild(row);
      });
      var quizBtn = el("button", "btn small", "Quiz");
      quizBtn.type = "button";
      quizBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        showUsageQuiz(body, d);
      });
      body.appendChild(quizBtn);
      body.appendChild(el("div", "lesson-detail"));
      card.appendChild(body);
      card.setAttribute("aria-expanded", "false");
      onActivate(card, function () { body.hidden = !body.hidden; card.setAttribute("aria-expanded", String(!body.hidden)); }, false);
      wrap.appendChild(card);
    });
  }
  function showUsageQuiz(body, d) {
    var detail = body.querySelector(".lesson-detail");
    if (!detail) return;
    detail.innerHTML = "";
    d.quiz.forEach(function (q, i) {
      var qEl = el("div", "quiz-q");
      qEl.appendChild(el("p", null, (i + 1) + ". " + q.q));
      q.o.forEach(function (opt, j) {
        var b = el("button", "btn small", opt);
        b.type = "button";
        b.addEventListener("click", function () {
          if (j === q.a) { b.classList.add("correct"); } else { b.classList.add("wrong"); }
          qEl.appendChild(el("p", "muted small", q.w));
        });
        qEl.appendChild(b);
      });
      detail.appendChild(qEl);
    });
  }
  renderUsageDoubts();
  initUserDict();
  initStruggled();
  window.addEventListener('anf-private-session-change', function () {
    if (listenRound) listenRound.scope = null;
    if ($('view-more').classList.contains('active')) initStruggled();
  });
  /* ---------- Street fillers ---------- */
  var FILLERS = (typeof ANF_STREET_FILLERS !== "undefined") ? ANF_STREET_FILLERS : [];
  function renderStreetFillers() {
    var wrap = $("street-fillers-list");
    if (!wrap) return;
    wrap.innerHTML = "";
    FILLERS.forEach(function (d) {
      var card = el("div", "topic");
      card.appendChild(el("h4", null, d.title));
      var body = el("div", "tbody");
      body.hidden = true;
      body.appendChild(el("p", null, d.body));
      d.examples.forEach(function (ex) {
        var row = el("div", "listen-row");
        row.appendChild(el("span", "w", ex.es));
        row.appendChild(el("span", "t", "— " + ex.en));
        body.appendChild(row);
      });
      var quizBtn = el("button", "btn small", "Quiz");
      quizBtn.type = "button";
      quizBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        showUsageQuiz(body, d); // reuse the quiz renderer
      });
      body.appendChild(quizBtn);
      body.appendChild(el("div", "lesson-detail"));
      card.appendChild(body);
      card.setAttribute("aria-expanded", "false");
      onActivate(card, function () { body.hidden = !body.hidden; card.setAttribute("aria-expanded", String(!body.hidden)); }, false);
      wrap.appendChild(card);
    });
  }
  renderStreetFillers();
  /* ---------- Step-by-step conjugations ---------- */
  var STEPS = (typeof ANF_CONJUGATION_STEPS !== "undefined") ? ANF_CONJUGATION_STEPS : [];
  function renderConjugationSteps() {
    var wrap = $("conjugation-steps-list");
    if (!wrap) return;
    wrap.innerHTML = "";
    STEPS.forEach(function (d) {
      var card = el("div", "topic");
      card.appendChild(el("h4", null, d.title));
      var body = el("div", "tbody");
      body.hidden = true;
      body.appendChild(el("p", null, "Verb: " + d.verb + " · Tense: " + d.tense));
      var ol = el("ol", null, "");
      d.steps.forEach(function (step) {
        ol.appendChild(el("li", null, step));
      });
      body.appendChild(ol);
      body.appendChild(el("p", "muted small", d.example));
      card.appendChild(body);
      card.setAttribute("aria-expanded", "false");
      onActivate(card, function () { body.hidden = !body.hidden; card.setAttribute("aria-expanded", String(!body.hidden)); }, false);
      wrap.appendChild(card);
    });
  }
  renderConjugationSteps();
  /* ---------- Personal statistics ---------- */
  function renderPersonalStats() { renderAnalytics(); }
  renderPersonalStats();
  /* ---------- Filler cloze drills ---------- */
  var CLOZE = (typeof ANF_FILLER_CLOZE !== "undefined") ? ANF_FILLER_CLOZE : [];
  function renderFillerCloze() {
    var wrap = $("filler-cloze-list");
    if (!wrap) return;
    wrap.innerHTML = "";
    CLOZE.forEach(function (c) {
      var row = el("div", "listen-row");
      row.appendChild(el("span", "w", c.prompt));
      var input = el("input", null, "");
      input.type = "text";
      input.placeholder = "filler";
      var check = el("button", "btn small", "Check");
      check.type = "button";
      var fb = el("span", "t", "");
      check.addEventListener("click", function () {
        if (input.value.trim().toLowerCase() === c.answer.toLowerCase()) {
          fb.textContent = "Correct — " + c.note;
        } else {
          fb.textContent = "Try again — answer: " + c.answer;
        }
      });
      row.appendChild(input);
      row.appendChild(check);
      row.appendChild(fb);
      wrap.appendChild(row);
    });
  }
  renderFillerCloze();
  /* ---------- Daily high-frequency word ---------- */
  var DAILY = (typeof ANF_DAILY_WORDS !== "undefined") ? ANF_DAILY_WORDS : [];
  function renderDailyWord() {
    var body = $("daily-word-body");
    if (!body || !DAILY.length) return;
    var day = todayKey();
    var idx = daySeed(day) % DAILY.length;
    var w = DAILY[idx];
    body.innerHTML = "";
    body.appendChild(el("h4", null, w.es + " — " + w.en));
    body.appendChild(el("p", null, w.example));
    body.appendChild(el("p", "muted small", w.exEn));
    var known = el("button", "btn small", "I know this");
    known.type = "button";
    known.addEventListener("click", function () {
      known.textContent = "Known ✓";
      known.disabled = true;
    });
    body.appendChild(known);
  }
  renderDailyWord();
})();

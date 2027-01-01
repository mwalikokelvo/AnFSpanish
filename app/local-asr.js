/* Local dictation: on-device speech-to-text engine registry, picker,
   verified in-app model download, and a dictation transcript surface
   wired into Speaking replay.

   Honesty contract: no speech engine binary is bundled in this build,
   so live dictation is unavailable until a native/WASM bridge exposes
   window.AnFLocalASR.transcribe(). The card says that plainly instead
   of dressing a picker up as working dictation. What does work today:
   choosing an engine with its real licence and size, downloading the
   one pinned model pack inside the app (streaming progress, pause,
   resume, SHA-256 verified by app/inapp-download.js — the user is
   never sent to another site), and checking a typed or pasted
   transcript against a target sentence before sending it to the
   Speaking replay timeline below.

   Licence and size truth, checked against each project's own repo:
   TinyASR (dkaraush/tinyasr) Apache-2.0, Spanish pack is the
   en/es/it/pt INT4 model, 32,201,841 bytes gzipped, SHA-256 pinned
   below from the published file. whisper.cpp MIT, sherpa-onnx
   Apache-2.0, FunASR MIT, OpenASR Apache-2.0 — for those, model size
   depends on the model chosen and no pack is pinned in this app yet,
   so no download is offered for them rather than an unverified one.
   Feature lists for TinyASR are the upstream project's claims
   (punctuation, word timestamps, VAD, end-of-turn), labelled as such
   in the UI; they are not measured here. Device behaviour of a real
   engine binary is UNVERIFIED until one ships. All sentences below
   are original. */
(function (root) {
  'use strict';

  var ENGINES = [
    {
      id: 'tinyasr',
      name: 'TinyASR',
      licence: 'Apache-2.0',
      runtime: 'Rust library, C API and WebAssembly',
      modelLabel: 'Spanish pack (en/es/it/pt, INT4): 30.7 MiB download',
      features: ['punctuation', 'word timestamps', 'voice activity detection',
        'end-of-turn detection'],
      featuresNote: 'Upstream claims, not measured in this app.',
      pack: {
        fileName: 'tinyasr-en-es-it-pt.tzf.gz',
        url: 'https://raw.githubusercontent.com/dkaraush/tinyasr/main/models/en-es-it-pt.tzf.gz',
        bytes: 32201841,
        sha256: '7f2dcfcf16abd076769291aff538afa48ae08697c1ec69b90c7b9896f28b2e20'
      }
    },
    {
      id: 'whisper-cpp',
      name: 'whisper.cpp',
      licence: 'MIT',
      runtime: 'C/C++ (ggml)',
      modelLabel: 'Model size depends on the model chosen; no pack pinned in this app',
      features: ['multilingual models', 'timestamps'],
      featuresNote: 'Upstream claims, not measured in this app.',
      pack: null
    },
    {
      id: 'sherpa-onnx',
      name: 'sherpa-onnx',
      licence: 'Apache-2.0',
      runtime: 'ONNX Runtime, many language bindings',
      modelLabel: 'Model size depends on the model chosen; no pack pinned in this app',
      features: ['streaming models', 'voice activity detection'],
      featuresNote: 'Upstream claims, not measured in this app.',
      pack: null
    },
    {
      id: 'funasr',
      name: 'FunASR',
      licence: 'MIT',
      runtime: 'Toolkit, Python/server-leaning',
      modelLabel: 'Model size depends on the model chosen; no pack pinned in this app',
      features: ['streaming ASR', 'punctuation', 'speaker diarization'],
      featuresNote: 'Upstream claims, not measured in this app.',
      pack: null
    },
    {
      id: 'openasr',
      name: 'OpenASR',
      licence: 'Apache-2.0',
      runtime: 'Local CLI / local API',
      modelLabel: 'Model size depends on the model chosen; no pack pinned in this app',
      features: ['local-first, no cloud'],
      featuresNote: 'Upstream claims, not measured in this app.',
      pack: null
    }
  ];

  var TARGETS = [
    { level: 'A1', text: 'Buenos días, quiero un café con leche.' },
    { level: 'A1', text: 'La estación está cerca de la plaza.' },
    { level: 'A2', text: 'Ayer compré pan y fruta en el mercado.' },
    { level: 'A2', text: 'Mi hermana vive en una casa pequeña.' },
    { level: 'B1', text: 'Cuando termine el trabajo, voy a estudiar español.' },
    { level: 'B1', text: 'El río pasa entre los árboles del parque.' }
  ];

  function engineById(id) {
    for (var i = 0; i < ENGINES.length; i++) {
      if (ENGINES[i].id === id) return ENGINES[i];
    }
    return null;
  }

  /* Registry self-check: every engine names a licence, and a pinned
     pack must carry an https URL, a positive byte count and a full
     SHA-256 — a pack missing any of those must never be offered. */
  function validateRegistry(engines) {
    var problems = [], seen = Object.create(null);
    (engines || ENGINES).forEach(function (e) {
      if (!e.id || seen[e.id]) problems.push('duplicate or missing id: ' + e.id);
      seen[e.id] = true;
      if (!e.licence) problems.push(e.id + ': licence missing');
      if (!e.modelLabel) problems.push(e.id + ': model size label missing');
      if (e.pack) {
        if (!/^https:\/\//.test(e.pack.url || '')) {
          problems.push(e.id + ': pack url is not https');
        }
        if (!(e.pack.bytes > 0)) problems.push(e.id + ': pack bytes missing');
        if (!/^[0-9a-f]{64}$/.test(e.pack.sha256 || '')) {
          problems.push(e.id + ': pack sha256 missing or malformed');
        }
        if (!e.pack.fileName) problems.push(e.id + ': pack file name missing');
      }
    });
    return problems;
  }

  function formatBytes(n) {
    if (!(n >= 0)) return 'unknown size';
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KiB';
    return (n / (1024 * 1024)).toFixed(1) + ' MiB';
  }

  /* The one place that decides what the card may claim. Dictation is
     only "ready" with both a real engine binary and a verified model
     on the device; every other state names what is missing. */
  function availability(engine, env) {
    env = env || {};
    if (!engine) return { state: 'no-engine', canDictate: false,
      reason: 'Pick an engine first.' };
    if (!env.binaryPresent) {
      return { state: 'binary-missing', canDictate: false,
        reason: 'No ' + engine.name + ' engine binary is bundled in this ' +
          'build yet, so live dictation is unavailable here.' };
    }
    if (!engine.pack) {
      return { state: 'no-pack', canDictate: false,
        reason: 'No verified ' + engine.name + ' model pack is pinned in ' +
          'this app, so there is nothing safe to download for it.' };
    }
    if (!env.modelPresent) {
      return { state: 'model-missing', canDictate: false,
        reason: 'Download the ' + engine.name + ' model pack below first.' };
    }
    return { state: 'ready', canDictate: true,
      reason: engine.name + ' engine and verified model are on this device.' };
  }

  function tokens(text) {
    return String(text || '').toLowerCase()
      .replace(/[¡!¿?.,;:()"«»]/g, ' ').split(/\s+/)
      .filter(function (w) { return w.length > 0; });
  }
  /* Accent-folded form; ñ is its own letter, never folded to n. */
  function fold(word) {
    return word.replace(/ñ/g, '\u0001')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\u0001/g, 'ñ');
  }

  /* Word-level transcript check: longest-common-subsequence alignment
     on accent-folded tokens, so a missing word does not drag every
     later word out of place. Accent-only differences are reported
     separately — the word was heard, the written accent was not. */
  function scoreTranscript(target, heard) {
    var t = tokens(target), h = tokens(heard);
    var tf = t.map(fold), hf = h.map(fold);
    var m = t.length, n = h.length, i, j;
    var dp = [], back = [];
    for (i = 0; i <= m; i++) { dp.push(new Array(n + 1).fill(0)); back.push(new Array(n + 1).fill('')); }
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      if (tf[i - 1] === hf[j - 1]) { dp[i][j] = dp[i - 1][j - 1] + 1; back[i][j] = 'p'; }
      else if (dp[i - 1][j] >= dp[i][j - 1]) { dp[i][j] = dp[i - 1][j]; back[i][j] = 't'; }
      else { dp[i][j] = dp[i][j - 1]; back[i][j] = 'h'; }
    }
    var matched = [], missing = [], extra = [], accentOnly = [];
    i = m; j = n;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && back[i][j] === 'p') {
        matched.unshift(t[i - 1]);
        if (t[i - 1] !== h[j - 1]) {
          accentOnly.unshift({ target: t[i - 1], heard: h[j - 1] });
        }
        i--; j--;
      } else if (j > 0 && (i === 0 || back[i][j] === 'h')) {
        extra.unshift(h[j - 1]); j--;
      } else { missing.unshift(t[i - 1]); i--; }
    }
    return {
      targetWords: m, heardWords: n, matched: matched,
      missing: missing, extra: extra, accentOnly: accentOnly,
      percent: m ? Math.round(100 * matched.length / m) : 0
    };
  }

  /* One-click in-app model download through the app's own downloader:
     streaming progress, pause/resume via Range, SHA-256 verified
     before anything counts as installed. deps.downloader is
     window.AnFInAppDownload in the app and a fake in tests. */
  function createModelDownload(engine, deps) {
    deps = deps || {};
    if (!engine || !engine.pack) {
      throw new Error('No verified model pack is pinned for this engine.');
    }
    var dl = deps.downloader;
    if (!dl || typeof dl.createDownload !== 'function') {
      throw new Error('The in-app downloader is unavailable here.');
    }
    var storage = deps.storage ||
      (dl.opfsAvailable && dl.opfsAvailable()
        ? dl.opfsStorage(engine.pack.fileName)
        : dl.memoryStorage());
    var persistent = !!(dl.opfsAvailable && dl.opfsAvailable() && !deps.storage) ||
      !!deps.storage;
    var inner = dl.createDownload({
      url: engine.pack.url,
      name: engine.pack.fileName,
      size: engine.pack.bytes,
      expectedSha256: engine.pack.sha256,
      storage: storage,
      fetchImpl: deps.fetchImpl,
      onProgress: deps.onProgress || function () {}
    });
    return {
      start: function () { return inner.start(); },
      pause: function () { inner.pause(); },
      cancel: function () { return inner.cancel(); },
      get state() { return inner.state; },
      persistent: persistent
    };
  }

  var api = {
    ENGINES: ENGINES, TARGETS: TARGETS, engineById: engineById,
    validateRegistry: validateRegistry, formatBytes: formatBytes,
    availability: availability, scoreTranscript: scoreTranscript,
    createModelDownload: createModelDownload, tokens: tokens, fold: fold
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.LocalASR = api;
  if (typeof document === 'undefined') return;

  function canPersist() {
    try {
      var s = root.AnFSpanishSafe;
      return !!(s && typeof s.shouldPersist === 'function' && s.shouldPersist());
    } catch (e) { return false; }
  }
  function binaryPresent() {
    return !!(root.AnFLocalASR &&
      typeof root.AnFLocalASR.transcribe === 'function');
  }
  function modelFlagKey(engine) { return 'anf-local-asr-model-' + engine.id; }
  function modelPresent(engine) {
    if (!engine.pack || !canPersist()) return false;
    try {
      return root.localStorage.getItem(modelFlagKey(engine)) === engine.pack.sha256;
    } catch (e) { return false; }
  }
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }

  function mount() {
    var view = document.getElementById('view-pronun');
    if (!view || document.getElementById('local-asr')) return;
    var card = el('section', 'card local-asr');
    card.id = 'local-asr';
    card.setAttribute('aria-label', 'Local dictation');
    var replay = view.querySelector('#speaking-replay-card');
    if (replay && replay.parentNode === view) view.insertBefore(card, replay);
    else view.appendChild(card);

    var selected = ENGINES[0];
    var download = null;

    card.appendChild(el('h3', null, 'Local dictation (on-device speech)'));
    var banner = el('p', 'local-asr-banner');
    banner.setAttribute('role', 'status');
    card.appendChild(banner);
    card.appendChild(el('p', 'muted small',
      'Pick the speech engine you want on this device. Licences and ' +
      'sizes below are each project\u2019s own; feature lists are ' +
      'upstream claims, not measured in this app.'));

    var picker = el('div', 'local-asr-picker');
    picker.setAttribute('role', 'radiogroup');
    picker.setAttribute('aria-label', 'Speech engine');
    card.appendChild(picker);

    var detail = el('div', 'local-asr-detail');
    card.appendChild(detail);

    /* ---- dictation transcript surface ---- */
    card.appendChild(el('h4', null, 'Dictation transcript'));
    card.appendChild(el('p', 'muted small',
      'Say the target sentence, then put the transcript here — typed, ' +
      'pasted, or from the engine when a binary is present. Check it ' +
      'word by word, then send it to Speaking replay below.'));
    var targetSel = document.createElement('select');
    targetSel.className = 'local-asr-target';
    targetSel.setAttribute('aria-label', 'Target sentence');
    TARGETS.forEach(function (t, i) {
      var o = document.createElement('option');
      o.value = String(i);
      o.textContent = t.level + ' · ' + t.text;
      targetSel.appendChild(o);
    });
    card.appendChild(targetSel);
    var transcript = document.createElement('textarea');
    transcript.className = 'local-asr-transcript';
    transcript.rows = 3;
    transcript.placeholder = 'Transcript of what you said\u2026';
    transcript.setAttribute('aria-label', 'Dictation transcript');
    card.appendChild(transcript);
    var row = el('div', 'local-asr-row');
    var dictateBtn = el('button', 'btn local-asr-btn', 'Dictate');
    dictateBtn.type = 'button';
    var checkBtn = el('button', 'btn primary local-asr-btn', 'Check transcript');
    checkBtn.type = 'button';
    var sendBtn = el('button', 'btn local-asr-btn', 'Send to Speaking replay');
    sendBtn.type = 'button';
    row.appendChild(dictateBtn);
    row.appendChild(checkBtn);
    row.appendChild(sendBtn);
    card.appendChild(row);
    var result = el('p', 'local-asr-result');
    result.setAttribute('aria-live', 'polite');
    card.appendChild(result);

    function currentTarget() {
      return TARGETS[Number(targetSel.value) || 0].text;
    }
    function refreshBanner() {
      var a = availability(selected, {
        binaryPresent: binaryPresent(),
        modelPresent: modelPresent(selected)
      });
      banner.textContent = a.canDictate
        ? a.reason
        : a.reason + ' Typed and pasted transcripts still work below, ' +
          'and nothing on this card sends audio or text to a server.';
      dictateBtn.disabled = !a.canDictate;
      dictateBtn.textContent = a.canDictate
        ? 'Dictate with ' + selected.name
        : 'Dictate (engine unavailable)';
      return a;
    }

    function renderPicker() {
      picker.innerHTML = '';
      ENGINES.forEach(function (engine) {
        var label = el('label', 'local-asr-engine' +
          (engine.id === selected.id ? ' active' : ''));
        var radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'local-asr-engine';
        radio.value = engine.id;
        radio.checked = engine.id === selected.id;
        radio.addEventListener('change', function () {
          selected = engine;
          renderPicker();
          renderDetail();
          refreshBanner();
        });
        label.appendChild(radio);
        var body = el('span', 'local-asr-engine-body');
        body.appendChild(el('strong', null, engine.name));
        body.appendChild(el('span', 'muted small',
          engine.licence + ' · ' + engine.runtime));
        body.appendChild(el('span', 'muted small', engine.modelLabel));
        label.appendChild(body);
        picker.appendChild(label);
      });
    }

    function renderDetail() {
      detail.innerHTML = '';
      download = null;
      detail.appendChild(el('p', 'muted small',
        selected.name + ' · licence ' + selected.licence + ' · ' +
        selected.features.join(', ') + '. ' + selected.featuresNote));
      if (!selected.pack) {
        var none = el('button', 'btn local-asr-btn',
          'No verified model pack pinned for ' + selected.name);
        none.type = 'button';
        none.disabled = true;
        detail.appendChild(none);
        detail.appendChild(el('p', 'muted small',
          'A download is only offered when the exact file size and ' +
          'SHA-256 are pinned and verified in the app.'));
        return;
      }
      var pack = selected.pack;
      var status = el('p', 'local-asr-status');
      status.setAttribute('aria-live', 'polite');
      var bar = document.createElement('progress');
      bar.className = 'progress local-asr-bar';
      bar.max = pack.bytes;
      bar.value = modelPresent(selected) ? pack.bytes : 0;
      var dlRow = el('div', 'local-asr-row');
      var dlBtn = el('button', 'btn primary local-asr-btn',
        modelPresent(selected)
          ? 'Model downloaded and verified'
          : 'Download model in app (' + formatBytes(pack.bytes) + ')');
      dlBtn.type = 'button';
      dlBtn.disabled = modelPresent(selected) || !canPersist();
      var pauseBtn = el('button', 'btn local-asr-btn', 'Pause');
      pauseBtn.type = 'button';
      pauseBtn.disabled = true;
      var cancelBtn = el('button', 'btn local-asr-btn', 'Cancel');
      cancelBtn.type = 'button';
      cancelBtn.disabled = true;
      dlRow.appendChild(dlBtn);
      dlRow.appendChild(pauseBtn);
      dlRow.appendChild(cancelBtn);
      detail.appendChild(dlRow);
      detail.appendChild(bar);
      detail.appendChild(status);
      detail.appendChild(el('p', 'muted small local-asr-sha',
        'SHA-256 ' + pack.sha256 + ' · ' + pack.bytes.toLocaleString() +
        ' bytes · stays inside the app; pause and resume keep what ' +
        'already arrived.'));
      if (!canPersist()) {
        status.textContent = 'Private session: model downloads are off, ' +
          'so nothing is stored on this device.';
        return;
      }
      if (modelPresent(selected)) {
        status.textContent = 'Verified model is stored on this device. ' +
          'Dictation still needs the engine binary.';
        return;
      }
      dlBtn.addEventListener('click', function () {
        if (!download) {
          try {
            download = createModelDownload(selected, {
              downloader: root.AnFInAppDownload,
              onProgress: function (p) {
                bar.value = p.received;
                status.textContent = p.state + ' · ' +
                  formatBytes(p.received) + ' of ' +
                  formatBytes(p.total || pack.bytes) +
                  (p.rangeRestarted
                    ? ' · server ignored resume, restarted cleanly' : '');
              }
            });
          } catch (e) {
            status.textContent = e.message;
            return;
          }
        }
        dlBtn.disabled = true;
        pauseBtn.disabled = false;
        cancelBtn.disabled = false;
        download.start().then(function (done) {
          pauseBtn.disabled = true;
          cancelBtn.disabled = true;
          if (done.state === 'paused') {
            dlBtn.disabled = false;
            dlBtn.textContent = 'Resume download in app';
            status.textContent = 'Paused at ' + formatBytes(done.received) +
              '. Resume keeps those bytes.';
            return;
          }
          if (done.verified && download.persistent) {
            try {
              root.localStorage.setItem(modelFlagKey(selected), pack.sha256);
            } catch (e) { /* flag is a hint; the file itself is verified */ }
          }
          if (done.verified && !download.persistent) {
            /* Memory-only storage: verified now, gone on reload, and
               the card must not claim it is stored on the device. */
            status.textContent = 'Model verified for this session only — ' +
              'this browser has no persistent app storage for it.';
            dlBtn.disabled = false;
            return;
          }
          renderDetail();
          refreshBanner();
        }).catch(function (err) {
          dlBtn.disabled = false;
          pauseBtn.disabled = true;
          cancelBtn.disabled = true;
          if (err && err.code === 'cancelled') {
            bar.value = 0;
            status.textContent = 'Download cancelled and partial file removed.';
            return;
          }
          status.textContent = err.message +
            ' Nothing was installed; retry resumes in the app.';
        });
      });
      pauseBtn.addEventListener('click', function () {
        if (download) download.pause();
      });
      cancelBtn.addEventListener('click', function () {
        if (download) {
          download.cancel();
          download = null;
          bar.value = 0;
          dlBtn.disabled = false;
          dlBtn.textContent = 'Download model in app (' +
            formatBytes(pack.bytes) + ')';
          pauseBtn.disabled = true;
          cancelBtn.disabled = true;
          status.textContent = 'Download cancelled and partial file removed.';
        }
      });
    }

    dictateBtn.addEventListener('click', function () {
      var a = refreshBanner();
      if (!a.canDictate) return;
      dictateBtn.disabled = true;
      result.textContent = 'Listening with ' + selected.name + '\u2026';
      Promise.resolve(root.AnFLocalASR.transcribe({
        engineId: selected.id, lang: 'es'
      })).then(function (out) {
        var text = typeof out === 'string' ? out : (out && out.text) || '';
        transcript.value = text;
        result.textContent = text
          ? 'Transcript received from the local engine. Check it below.'
          : 'The local engine returned no transcript.';
      }).catch(function (err) {
        result.textContent = 'Local dictation failed: ' +
          (err && err.message ? err.message : 'unknown error');
      }).then(function () { refreshBanner(); });
    });

    checkBtn.addEventListener('click', function () {
      var heard = transcript.value.trim();
      if (!heard) {
        result.textContent = 'Put a transcript in the box first.';
        return;
      }
      var s = scoreTranscript(currentTarget(), heard);
      var parts = [s.percent + '% of target words heard (' +
        s.matched.length + ' of ' + s.targetWords + ').'];
      if (s.missing.length) parts.push('Missing: ' + s.missing.join(', ') + '.');
      if (s.extra.length) parts.push('Extra: ' + s.extra.join(', ') + '.');
      if (s.accentOnly.length) {
        parts.push('Accent only: ' + s.accentOnly.map(function (a) {
          return a.heard + ' \u2192 ' + a.target;
        }).join(', ') + '.');
      }
      if (!s.missing.length && !s.extra.length && !s.accentOnly.length) {
        parts.push('Every word landed, accents included.');
      }
      result.textContent = parts.join(' ');
    });

    sendBtn.addEventListener('click', function () {
      var heard = transcript.value.trim();
      if (!heard) {
        result.textContent = 'Put a transcript in the box first.';
        return;
      }
      var targetInput = view.querySelector(
        'input[aria-label="Target sentence"]');
      var heardInput = view.querySelector(
        'input[aria-label="What you said"]');
      if (!targetInput || !heardInput) {
        result.textContent = 'Speaking replay is not on this screen, ' +
          'so the transcript stays here.';
        return;
      }
      targetInput.value = currentTarget();
      heardInput.value = heard;
      [targetInput, heardInput].forEach(function (input) {
        input.dispatchEvent(new root.Event('input', { bubbles: true }));
      });
      result.textContent = 'Sent to Speaking replay below — tap ' +
        '\u201cSave attempt\u201d there to see it on the timeline.';
      heardInput.scrollIntoView({ block: 'center' });
    });

    renderPicker();
    renderDetail();
    refreshBanner();
    root.addEventListener('anf-private-session-change', function () {
      renderDetail();
      refreshBanner();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else mount();
})(typeof window !== 'undefined' ? window : globalThis);

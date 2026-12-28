/* Top-3 language sites, adopted original — Dec 27, 2026 video.
   Studied (patterns only, nothing copied — no content, images,
   audio, or lesson text from any site):
   - LanguageGuide: Spanish (Mexico) visual vocabulary index lists
     30 category scenes (numbers, body, clothes, fruit, animals,
     house, tools, travel...); tap a picture, hear the word.
     Spain variant exists too. Adopted: visual category scenes,
     tap-to-hear, here with original inline SVG icons.
   - LingoHut: 125 free Spanish lessons claimed on its Spanish
     page, ~5-minute drip-feed, native-speaker audio, flashcards /
     matching / concentration games, repeat-out-loud mic step.
     Adopted: numbered guided path + repeat-out-loud check.
   - Learn101: 104 languages claimed in the video; per-language
     alphabet/grammar/vocabulary/phrases/exam/audio/translation.
     Adopted: structured lesson order + a practice exam.
   The comment-for-the-spreadsheet funnel is not adopted.
   Honesty: hearing uses this device's Spanish voice if one is
   reported local; otherwise the panel says so and you read aloud.
   The mic check compares the recogniser's transcript to the
   target words only — it is NOT a pronunciation score, and the
   panel says that. No audio leaves the device from this module;
   recognition is the browser's and in Chrome may send audio to the browser vendor's servers; named in the UI before use. */
(function (root) {
  'use strict';

  /* Original scenes. Words are ordinary Spanish vocabulary written
     for this app; icons are simple original SVG shapes drawn here. */
  var SCENES = [
    { id: 'mercado', es: 'El mercado', en: 'The market', items: [
      ['la manzana', 'the apple', 'circle'], ['el pan', 'the bread', 'loaf'],
      ['el queso', 'the cheese', 'wedge'], ['la leche', 'the milk', 'bottle'],
      ['el huevo', 'the egg', 'egg'], ['la miel', 'the honey', 'jar'],
      ['el arroz', 'the rice', 'bowl'], ['la sal', 'the salt', 'shaker'] ] },
    { id: 'casa', es: 'La casa', en: 'The house', items: [
      ['la puerta', 'the door', 'door'], ['la ventana', 'the window', 'window'],
      ['la mesa', 'the table', 'table'], ['la silla', 'the chair', 'chair'],
      ['la cama', 'the bed', 'bed'], ['la llave', 'the key', 'key'],
      ['la luz', 'the light', 'bulb'], ['el reloj', 'the clock', 'clock'] ] },
    { id: 'cuerpo', es: 'El cuerpo', en: 'The body', items: [
      ['la cabeza', 'the head', 'head'], ['la mano', 'the hand', 'hand'],
      ['el ojo', 'the eye', 'eye'], ['la boca', 'the mouth', 'mouth'],
      ['el pie', 'the foot', 'foot'], ['la pierna', 'the leg', 'leg'],
      ['el brazo', 'the arm', 'arm'], ['el corazón', 'the heart', 'heart'] ] },
    { id: 'viaje', es: 'El viaje', en: 'Travel', items: [
      ['el tren', 'the train', 'train'], ['el autobús', 'the bus', 'bus'],
      ['el avión', 'the plane', 'plane'], ['el mapa', 'the map', 'map'],
      ['la maleta', 'the suitcase', 'case'], ['el boleto', 'the ticket', 'ticket'],
      ['la calle', 'the street', 'road'], ['el puente', 'the bridge', 'bridge'] ] },
    { id: 'naturaleza', es: 'La naturaleza', en: 'Nature', items: [
      ['el árbol', 'the tree', 'tree'], ['la flor', 'the flower', 'flower'],
      ['el río', 'the river', 'river'], ['la montaña', 'the mountain', 'mountain'],
      ['el sol', 'the sun', 'sun'], ['la luna', 'the moon', 'moon'],
      ['la lluvia', 'the rain', 'rain'], ['el mar', 'the sea', 'wave'] ] },
    { id: 'escuela', es: 'La escuela', en: 'School', items: [
      ['el libro', 'the book', 'book'], ['el lápiz', 'the pencil', 'pencil'],
      ['el papel', 'the paper', 'paper'], ['la mochila', 'the backpack', 'pack'],
      ['la pregunta', 'the question', 'question'], ['la respuesta', 'the answer', 'check'],
      ['la palabra', 'the word', 'letters'], ['la lección', 'the lesson', 'board'] ] }
  ];

  /* Guided path: 12 original steps, each = hear, repeat, self-mark (no recall check claimed).
     Steps unlock in order; finishing is recorded on this device. */
  var PATH = [
    ['Saludos', 'Buenos días, ¿cómo estás?', 'Good morning, how are you?'],
    ['Presentarse', 'Me llamo Ana. Mucho gusto.', 'My name is Ana. Pleased to meet you.'],
    ['Números', 'Uno, dos, tres, cuatro, cinco.', 'One, two, three, four, five.'],
    ['La familia', 'Mi madre y mi padre viven aquí.', 'My mother and father live here.'],
    ['Comida', 'Quiero pan y queso, por favor.', 'I want bread and cheese, please.'],
    ['Direcciones', '¿Dónde está la estación?', 'Where is the station?'],
    ['El tiempo', 'Hoy hace sol y mañana llueve.', 'Today is sunny and tomorrow it rains.'],
    ['Compras', '¿Cuánto cuesta esto?', 'How much does this cost?'],
    ['La casa', 'La cocina está al lado del baño.', 'The kitchen is next to the bathroom.'],
    ['Trabajo', 'Trabajo por la mañana y estudio por la noche.', 'I work in the morning and study at night.'],
    ['Planes', 'Mañana vamos al mercado temprano.', 'Tomorrow we go to the market early.'],
    ['Despedida', 'Gracias por todo. Hasta pronto.', 'Thanks for everything. See you soon.']
  ];

  function norm(s) {
    return String(s || '').normalize('NFC').toLowerCase().replace(/ñ/g, '\uE000')
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/\uE000/g, 'ñ').replace(/[^a-zñ ]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  /* Transcript match only. Returns word coverage; never a
     pronunciation grade. Accent-folded, ñ kept distinct. */
  function repeatScore(target, heard) {
    var t = norm(target).split(' ').filter(Boolean);
    var h = {};
    norm(heard).split(' ').filter(Boolean).forEach(function (w) { h[w] = (h[w] || 0) + 1; });
    var hit = 0, missed = [];
    t.forEach(function (w) { if (h[w]) { hit++; h[w]--; } else missed.push(w); });
    return { hit: hit, total: t.length, pct: t.length ? Math.round(hit / t.length * 100) : 0, missed: missed };
  }
  function unlocked(done, i) { return i === 0 || !!done[i - 1]; }
  /* Seeded exam: full Fisher-Yates shuffle of questions, distractors
     and options (mulberry32). Same seed = same exam for tests; the UI
     seeds from time+random, so repeats are not a 48-exam rotation. */
  function buildExam(seed) {
    var flat = [];
    SCENES.forEach(function (s) { s.items.forEach(function (it) { flat.push({ es: it[0], en: it[1], scene: s.id }); }); });
    var a = (seed >>> 0) || 1;
    function rnd() { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    function shuffle(arr) { for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; }
    var order = shuffle(flat.slice());
    var qs = [];
    for (var i = 0; i < 20; i++) {
      var item = order[i];
      var pool = shuffle(flat.filter(function (x) { return x.en !== item.en; }));
      var opts = shuffle([item.en, pool[0].en, pool[1].en, pool[2].en]);
      qs.push({ q: item.es, options: opts, answer: opts.indexOf(item.en) });
    }
    return qs;
  }
  function gradeExam(qs, picks) {
    var right = 0;
    qs.forEach(function (q, i) { if (picks[i] === q.answer) right++; });
    return { right: right, total: qs.length, pct: Math.round(right / qs.length * 100) };
  }

  var KEY = 'anf-spanish-top3-v1';
  /* Corrupt/hand-edited state must not skip the path: only a
     contiguous prefix of true done flags counts, exam must be
     whole numbers in range. */
  function sanitizeState(s) {
    if (!s || typeof s !== 'object' || Array.isArray(s)) return { done: {}, exam: null };
    var done = {};
    if (s.done && typeof s.done === 'object' && !Array.isArray(s.done)) {
      for (var i = 0; i < PATH.length; i++) { if (s.done[i] === true) done[i] = true; else break; }
    }
    var exam = null;
    if (s.exam && Number.isInteger(s.exam.right) && Number.isInteger(s.exam.total) &&
        s.exam.total > 0 && s.exam.right >= 0 && s.exam.right <= s.exam.total) {
      exam = { right: s.exam.right, total: s.exam.total, pct: Math.round(s.exam.right / s.exam.total * 100) };
    }
    return { done: done, exam: exam };
  }
  function load() { try { return sanitizeState(JSON.parse(root.localStorage.getItem(KEY) || '{}')); } catch (e) { return { done: {}, exam: null }; } }
  function save(s) { if (root.AnFSpanishSafe && root.AnFSpanishSafe.shouldPersist && !root.AnFSpanishSafe.shouldPersist()) return false; try { root.localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; } }
  function localSpanishVoice() {
    if (!root.speechSynthesis || !root.speechSynthesis.getVoices) return null;
    var vs = root.speechSynthesis.getVoices() || [];
    var want = 'es-mx';
    try { var v = root.localStorage.getItem('anf-spanish-voice'); want = v === 'es' ? 'es-es' : v === 'ar' ? 'es-ar' : 'es-mx'; } catch (e) {}
    var fallback = null;
    for (var i = 0; i < vs.length; i++) {
      if (!vs[i].lang || !vs[i].localService) continue;
      var lang = vs[i].lang.replace('_', '-').toLowerCase();
      if (lang === want) return { voice: vs[i], exact: true, want: want };
      if (lang.indexOf('es') === 0 && !fallback) fallback = vs[i];
    }
    return fallback ? { voice: fallback, exact: false, want: want } : null;
  }
  function chosenLang() { try { var v = root.localStorage.getItem('anf-spanish-voice'); return v === 'es' ? 'es-ES' : v === 'ar' ? 'es-AR' : 'es-MX'; } catch (e) { return 'es-MX'; } }
  var hearToken = 0;
  function hear(text, statusEl) {
    var token = ++hearToken;
    function attempt(waited) {
      if (token !== hearToken) return false;
      var voices = (root.speechSynthesis && root.speechSynthesis.getVoices) ? (root.speechSynthesis.getVoices() || []) : [];
      /* Chrome reports an empty voice list until voiceschanged;
         claiming "no local voice" then is false. Wait once. */
      if (!voices.length && root.speechSynthesis && !waited) {
        if (statusEl) statusEl.textContent = 'Checking this device\u2019s voices\u2026';
        var doneWait = false;
        var go = function () { if (!doneWait) { doneWait = true; attempt(true); } };
        if (root.speechSynthesis.addEventListener) root.speechSynthesis.addEventListener('voiceschanged', go, { once: true });
        setTimeout(go, 900);
        return true;
      }
      var found = localSpanishVoice();
      var v = found && found.voice;
      if (!v || !root.SpeechSynthesisUtterance) {
        if (statusEl) statusEl.textContent = 'No local Spanish voice reported on this device \u2014 read it aloud yourself: ' + text;
        return false;
      }
      root.speechSynthesis.cancel();
      var u = new root.SpeechSynthesisUtterance(text);
      u.voice = v; u.lang = v.lang; u.rate = 0.92;
      var label = found.exact ? 'local ' + v.lang + ' voice (' + v.name + ')' :
        'substitute local ' + v.lang + ' voice (' + v.name + ') \u2014 no local ' + found.want + ' voice, variant differs';
      if (statusEl) statusEl.textContent = 'Starting this device\u2019s ' + label + '\u2026';
      u.onstart = function () { if (statusEl) statusEl.textContent = 'Playing with this device\u2019s ' + label + '. Ears verdict is yours.'; };
      u.onerror = function () { if (statusEl) statusEl.textContent = 'Voice failed to play \u2014 nothing was heard. Read it aloud yourself: ' + text; };
      root.speechSynthesis.speak(u);
      return true;
    }
    return attempt(false);
  }

  function icon(kind) {
    var p = {
      circle: '<circle cx="24" cy="27" r="13"/><path d="M24 14c0-4 3-6 6-7"/>',
      loaf: '<path d="M8 30a8 8 0 0 1 8-8h16a8 8 0 0 1 0 16H16a8 8 0 0 1-8-8z"/>',
      wedge: '<path d="M6 34L42 16v18z"/><circle cx="30" cy="29" r="3"/>',
      bottle: '<path d="M20 6h8v8l4 6v20H16V20l4-6z"/>',
      egg: '<ellipse cx="24" cy="26" rx="12" ry="16"/>',
      jar: '<path d="M14 14h20v26H14z"/><path d="M14 20h20"/>',
      bowl: '<path d="M6 22h36a18 14 0 0 1-36 0z"/>',
      shaker: '<path d="M18 16h12l2 24H16z"/><path d="M18 16a6 6 0 0 1 12 0"/>',
      door: '<rect x="14" y="6" width="20" height="36"/><circle cx="29" cy="25" r="2"/>',
      window: '<rect x="10" y="8" width="28" height="32"/><path d="M24 8v32M10 24h28"/>',
      table: '<path d="M6 18h36M10 18v22M38 18v22"/>',
      chair: '<path d="M16 6v20h20M16 26v14M36 26v14"/>',
      bed: '<path d="M6 34V18M6 28h36v6M6 28a6 6 0 0 1 12 0"/>',
      key: '<circle cx="16" cy="24" r="8"/><path d="M22 24h18M34 24v7M40 24v5"/>',
      bulb: '<circle cx="24" cy="20" r="12"/><path d="M19 36h10M20 42h8"/>',
      clock: '<circle cx="24" cy="24" r="17"/><path d="M24 14v10l7 5"/>',
      head: '<circle cx="24" cy="18" r="11"/><path d="M12 42a12 8 0 0 1 24 0"/>',
      hand: '<path d="M16 42V20a3 3 0 0 1 6 0V12a3 3 0 0 1 6 0v8a3 3 0 0 1 6 0v10a14 12 0 0 1-18 12z"/>',
      eye: '<path d="M4 24s8-12 20-12 20 12 20 12-8 12-20 12S4 24 4 24z"/><circle cx="24" cy="24" r="6"/>',
      mouth: '<path d="M8 24c6-7 26-7 32 0-6 7-26 7-32 0z"/>',
      foot: '<path d="M16 6v22l14 8a6 6 0 0 1-4 6H14a6 6 0 0 1-6-6V6z"/>',
      leg: '<path d="M18 6h12l-2 24 8 8H18z"/>',
      arm: '<path d="M10 8l18 18a8 8 0 0 0 12-4l-6-6"/>',
      heart: '<path d="M24 40S8 29 8 18a9 9 0 0 1 16-5 9 9 0 0 1 16 5c0 11-16 22-16 22z"/>',
      train: '<rect x="10" y="8" width="28" height="26" rx="4"/><path d="M10 24h28M16 40l-4 4M32 40l4 4"/>',
      bus: '<rect x="8" y="10" width="32" height="24" rx="3"/><circle cx="16" cy="38" r="4"/><circle cx="32" cy="38" r="4"/>',
      plane: '<path d="M6 26l36-14-10 28-8-10z"/><path d="M24 30L42 12"/>',
      map: '<path d="M8 12l10-4 12 4 10-4v28l-10 4-12-4-10 4z"/><path d="M18 8v28M30 12v28"/>',
      case: '<rect x="8" y="16" width="32" height="22" rx="3"/><path d="M18 16v-4h12v4"/>',
      ticket: '<rect x="6" y="16" width="36" height="16" rx="2"/><path d="M30 16v16" stroke-dasharray="3 3"/>',
      road: '<path d="M16 42L22 6M32 42L26 6M24 36v-6M24 24v-6"/>',
      bridge: '<path d="M4 34h40M8 34a16 12 0 0 1 32 0M24 12v22"/>',
      tree: '<circle cx="24" cy="16" r="11"/><path d="M24 27v15M16 42h16"/>',
      flower: '<circle cx="24" cy="14" r="6"/><circle cx="14" cy="22" r="6"/><circle cx="34" cy="22" r="6"/><path d="M24 26v16"/>',
      river: '<path d="M14 4c10 10-8 16 2 26M30 4c10 10-8 16 2 26"/>',
      mountain: '<path d="M4 40L20 12l8 12 6-8 10 24z"/>',
      sun: '<circle cx="24" cy="24" r="9"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4"/>',
      moon: '<path d="M34 6a18 18 0 1 0 8 26A20 20 0 0 1 34 6z"/>',
      rain: '<path d="M14 26a10 8 0 0 1 20 0z"/><path d="M16 34l-2 6M26 34l-2 6M36 34l-2 6"/>',
      wave: '<path d="M4 20c6-6 12-6 18 0s12 6 18 0M4 32c6-6 12-6 18 0s12 6 18 0"/>',
      book: '<path d="M12 6h24v36H12z"/><path d="M12 6v36"/>',
      pencil: '<path d="M32 6l10 10L18 40H8V30z"/>',
      paper: '<rect x="12" y="6" width="24" height="36"/><path d="M17 16h14M17 24h14M17 32h9"/>',
      pack: '<path d="M14 42V18a10 10 0 0 1 20 0v24z"/><path d="M18 42V28h12v14"/>',
      question: '<path d="M16 16a8 8 0 1 1 12 6c-3 2-4 4-4 8"/><circle cx="24" cy="38" r="2"/>',
      check: '<path d="M8 26l11 11L40 12"/>',
      letters: '<path d="M8 38L18 10l10 28M12 28h12M32 38V14h8"/>',
      board: '<rect x="6" y="10" width="36" height="24"/><path d="M16 42l8-8 8 8"/>'
    };
    return '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (p[kind] || p.circle) + '</svg>';
  }

  function mount() {
    var host = document.querySelector('[data-view-panel="explore"]') ||
      document.getElementById('view-explore') || document.querySelector('main');
    if (!host || document.getElementById('top3-sites')) return;
    var state = load(); state.done = state.done || {}; state.exam = state.exam || null;
    var sec = document.createElement('section');
    sec.id = 'top3-sites'; sec.className = 'card';
    sec.innerHTML =
      '<h2>Escenas, camino y examen</h2>' +
      '<p class="muted small">Original scenes, guided path and practice exam built for this app, ' +
      'inspired by three free sites studied Dec 2026 — nothing copied from them. ' +
      'Tap a picture to hear the word with this device’s local Spanish voice if it has one; ' +
      'otherwise read aloud yourself. Repeat check compares words the recogniser heard — ' +
      'it is not a pronunciation score. Recognition is your browser’s — in Chrome it may send your voice to Google’s servers to transcribe; this panel itself sends and stores no audio.</p>' +
      '<div class="top3-scenes" role="group" aria-label="Scenes"></div>' +
      '<p class="top3-status muted small" aria-live="polite"></p><div class="top3-grid"></div>' +
      '<h3>Camino guiado — 12 pasos</h3>' +
      '<p class="top3-progress muted small" aria-live="polite"></p>' +
      '<ol class="top3-path"></ol>' +
      '<button type="button" class="top3-reset">Reset path</button>' +
      '<div class="top3-lesson"></div>' +
      '<h3>Examen de práctica — 20 preguntas</h3>' +
      '<button type="button" class="top3-exam-start">Start exam</button> ' +
      '<span class="top3-exam-best muted small"></span>' +
      '<p class="top3-exam-progress muted small" aria-live="polite"></p><div class="top3-exam"></div>';
    host.appendChild(sec);
    var style = document.createElement('style');
    style.textContent = '#top3-sites .top3-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}' +
      '#top3-sites .top3-item{min-height:104px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px}' +
      '#top3-sites .top3-item svg{width:44px;height:44px}' +
      '#top3-sites .top3-scenes button{margin:0 6px 8px 0;min-height:48px}' +
      '#top3-sites .top3-path li{margin:6px 0}#top3-sites button{min-height:48px;min-width:48px}' +
      '#top3-sites .top3-scenes button[aria-pressed="true"]{outline:3px solid currentColor;outline-offset:2px;font-weight:700}' +
      '#top3-sites .top3-exam button{display:block;width:100%;text-align:left;margin:8px 0;padding:12px}' +
      '#top3-sites .top3-lesson button{margin:0 8px 8px 0}';
    sec.appendChild(style);

    var status = sec.querySelector('.top3-status');
    var grid = sec.querySelector('.top3-grid');
    var tabs = sec.querySelector('.top3-scenes');
    SCENES.forEach(function (scene, si) {
      var b = document.createElement('button'); b.type = 'button';
      b.textContent = scene.es + ' · ' + scene.en;
      b.setAttribute('aria-pressed', 'false');
      b.onclick = function () {
        tabs.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        grid.innerHTML = '';
        scene.items.forEach(function (it) {
          var card = document.createElement('button');
          card.type = 'button'; card.className = 'top3-item';
          card.setAttribute('aria-label', 'Hear ' + it[0] + ' (' + it[1] + ')');
          card.innerHTML = icon(it[2]) + '<strong></strong><span class="muted small"></span>';
          card.querySelector('strong').textContent = it[0];
          card.querySelector('span').textContent = it[1];
          card.onclick = function () { hear(it[0], status); };
          grid.appendChild(card);
        });
        status.textContent = scene.es + ': tap a picture to hear it.';
      };
      tabs.appendChild(b);
      if (si === 0) b.click();
    });

    var pathEl = sec.querySelector('.top3-path');
    var lessonEl = sec.querySelector('.top3-lesson');
    var progressEl = sec.querySelector('.top3-progress');
    var resetBtn = sec.querySelector('.top3-reset');
    var resetArmed = false;
    resetBtn.onclick = function () {
      if (!resetArmed) { resetArmed = true; resetBtn.textContent = 'Tap again to reset all 12 steps'; return; }
      resetArmed = false; resetBtn.textContent = 'Reset path';
      var prev = state.done; state.done = {};
      var saved = save(state);
      if (saved) { lessonEl.innerHTML = ''; } else { state.done = prev; }
      renderPath();
      if (!saved) progressEl.textContent = 'Reset not saved (private session or storage unavailable) — progress kept.';
    };
    function renderPath() {
      var doneCount = Object.keys(state.done).length;
      progressEl.textContent = doneCount + ' of 12 steps done on this device' +
        (doneCount === 12 ? ' — camino complete. Reset to walk it again.' : '.');
      pathEl.innerHTML = '';
      PATH.forEach(function (step, i) {
        var li = document.createElement('li');
        var b = document.createElement('button'); b.type = 'button';
        var open = unlocked(state.done, i);
        b.disabled = !open;
        b.textContent = (state.done[i] ? 'Done · ' : open ? '' : 'Locked · ') + step[0];
        b.onclick = function () { openLesson(i); };
        li.appendChild(b); pathEl.appendChild(li);
      });
    }
    function openLesson(i) {
      if (sec._top3Rec) { try { sec._top3Rec.stop(); } catch (e) {} sec._top3Rec = null; }
      var step = PATH[i];
      lessonEl.innerHTML = '<p><strong></strong></p><p class="top3-es"></p><p class="muted small top3-en"></p>' +
        '<button type="button" class="top3-hear">Hear it</button> ' +
        '<button type="button" class="top3-mic">Repeat out loud</button> ' +
        '<button type="button" class="top3-finish">I said it — mark done</button> ' +
        '<button type="button" class="top3-next" hidden></button>' +
        '<p class="top3-repeat muted small" aria-live="polite"></p>';
      lessonEl.querySelector('strong').textContent = 'Paso ' + (i + 1) + ': ' + step[0];
      lessonEl.querySelector('.top3-es').textContent = step[1];
      lessonEl.querySelector('.top3-en').textContent = step[2];
      var rep = lessonEl.querySelector('.top3-repeat');
      lessonEl.querySelector('.top3-hear').onclick = function () { hear(step[1], rep); };
      var nextBtn = lessonEl.querySelector('.top3-next');
      function showNext() {
        if (i + 1 < PATH.length && unlocked(state.done, i + 1)) {
          nextBtn.hidden = false;
          nextBtn.textContent = 'Next step: ' + PATH[i + 1][0];
          nextBtn.onclick = function () { openLesson(i + 1); nextBtn.scrollIntoView({ block: 'nearest' }); };
        } else if (i + 1 >= PATH.length && state.done[i]) {
          nextBtn.hidden = true;
          rep.textContent = 'Camino complete — all 12 steps done on this device. Reset the path above to walk it again.';
        }
      }
      if (state.done[i]) showNext();
      lessonEl.querySelector('.top3-finish').onclick = function () {
        var wasDone = !!state.done[i];
        state.done[i] = true;
        if (save(state)) { rep.textContent = wasDone ? 'Already saved on this device.' : 'Saved on this device. Next step unlocked.'; }
        else if (!wasDone) { delete state.done[i]; rep.textContent = 'Not saved (private session or storage unavailable) — this step is not marked done.'; }
        renderPath(); showNext();
      };
      var micBtn = lessonEl.querySelector('.top3-mic');
      var activeRec = null, recSettled = false;
      micBtn.onclick = function () {
        if (activeRec) { try { activeRec.stop(); } catch (e) {} return; }
        var Rec = root.SpeechRecognition || root.webkitSpeechRecognition;
        if (!Rec) {
          rep.textContent = 'No speech recogniser in this browser — say it aloud, then mark done yourself. Nothing was checked.';
          return;
        }
        var rec = new Rec(); rec.lang = chosenLang(); rec.interimResults = false;
        activeRec = rec; sec._top3Rec = rec; recSettled = false;
        micBtn.textContent = 'Stop listening';
        rep.textContent = 'Listening… say the sentence, or tap Stop listening.';
        rec.onresult = function (ev) {
          recSettled = true;
          var heard = ev.results[0][0].transcript;
          var sc = repeatScore(step[1], heard);
          rep.textContent = 'Heard: “' + heard + '” — ' + sc.hit + '/' + sc.total + ' words matched' +
            (sc.missed.length ? '; missed: ' + sc.missed.join(', ') : '') +
            '. Word match only, not a pronunciation score.';
        };
        rec.onerror = function (e) { recSettled = true; rep.textContent = 'Recognizer stopped (' + e.error + ') — nothing checked. Say it aloud and mark done yourself.'; };
        rec.onend = function () {
          activeRec = null; if (sec._top3Rec === rec) sec._top3Rec = null; micBtn.textContent = 'Repeat out loud';
          if (!recSettled) rep.textContent = 'Listening ended with no words heard — nothing checked. Say it aloud and mark done yourself.';
        };
        try { rec.start(); } catch (e) { activeRec = null; micBtn.textContent = 'Repeat out loud'; rep.textContent = 'Recognizer would not start — nothing checked.'; }
      };
    }
    renderPath();

    var best = sec.querySelector('.top3-exam-best');
    if (state.exam) best.textContent = 'Best so far: ' + state.exam.right + '/' + state.exam.total + ' on this device.';
    var examStartBtn = sec.querySelector('.top3-exam-start');
    var examProgress = sec.querySelector('.top3-exam-progress');
    var examInProgress = false, restartArmed = false;
    examStartBtn.onclick = function () {
      if (examInProgress && !restartArmed) {
        restartArmed = true;
        examStartBtn.textContent = 'Tap again to discard this exam and restart';
        return;
      }
      restartArmed = false; examInProgress = true;
      examStartBtn.textContent = 'Restart exam';
      examProgress.textContent = 'Answered 0 of 20.';
      var qs = buildExam(((Date.now() ^ Math.floor(Math.random() * 4294967296)) >>> 0) || 1);
      var picks = new Array(qs.length).fill(-1);
      var box = sec.querySelector('.top3-exam'); box.innerHTML = '';
      qs.forEach(function (q, qi) {
        var div = document.createElement('div');
        div.innerHTML = '<p><strong></strong></p>';
        div.querySelector('strong').textContent = (qi + 1) + '. ' + q.q + ' means…';
        q.options.forEach(function (opt, oi) {
          var b = document.createElement('button'); b.type = 'button'; b.textContent = opt;
          b.setAttribute('aria-pressed', 'false');
          b.onclick = function () {
            picks[qi] = oi;
            b.setAttribute('aria-pressed', 'true');
            examProgress.textContent = 'Answered ' + picks.filter(function (x) { return x >= 0; }).length + ' of 20.';
            div.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
            b.textContent = opt + (oi === q.answer ? ' ✓' : ' ✗ — correct: ' + q.options[q.answer]);
            if (picks.indexOf(-1) < 0) {
              var g = gradeExam(qs, picks);
              examInProgress = false; examStartBtn.textContent = 'Start exam again';
              var p = document.createElement('p');
              p.setAttribute('role', 'status');
              p.textContent = 'Exam done: ' + g.right + '/' + g.total + ' (' + g.pct + '%). Practice only — not a certificate or level.';
              box.appendChild(p);
              if (!state.exam || g.right > state.exam.right) {
                var prev = state.exam; state.exam = g;
                if (save(state)) best.textContent = 'Best so far: ' + g.right + '/' + g.total + ' on this device.';
                else { state.exam = prev; best.textContent = 'Score not saved — private session or storage unavailable.'; }
              }
            }
          };
          div.appendChild(b);
        });
        box.appendChild(div);
      });
    };
  }

  var api = { SCENES: SCENES, PATH: PATH, norm: norm, repeatScore: repeatScore,
    unlocked: unlocked, buildExam: buildExam, gradeExam: gradeExam, icon: icon, sanitizeState: sanitizeState };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.AnFTop3Sites = api;
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);

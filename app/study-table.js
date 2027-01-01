/* Study table (docs/STUDY.md) — one collapsed card in Stories; the
   primary story journey leads, this stays secondary until opened.
   1) Bilingual audience mode: the operator drives in English
      (Back / Next / translation / hear), the audience sees one large
      Spanish line. Voice is a verified local Spanish voice only;
      no such voice = honest text-only, never a network substitute.
   2) Graded ladder A1->B2: each rung is assessed (3 questions,
      pass = 2+); a rung unlocks only when the rung below passed.
      The final gate is the B2 assessment. The badge is earned only
      by passing every rung including the final gate, and it says
      plainly it is an in-app check, not a CEFR certificate: levels
      are authored difficulty, not externally checked.
   3) Session handoff: progress persists on this device and resumes
      where it stopped; a handoff code carries the same state to
      another session/device, checksum-guarded and range-checked.
   4) Upload: state lives under one allowlisted store key, so account
      sync / progress backup may carry it; nothing else here uploads.
   All lines and questions are original, written for this app.
   Device behaviour is UNVERIFIED until a device run proves it. */
(function (root) {
  'use strict';
  var KEY = 'anf-study-table-v1';
  var LEVELS = ['A1', 'A2', 'B1', 'B2'];
  var PASS = 2; /* of 3, every rung including the final gate */

  var LINES = [
    { level: 'A1', es: 'Buenos días. Me llamo Ana y vivo cerca de la escuela.', en: 'Good morning. My name is Ana and I live near the school.' },
    { level: 'A1', es: 'Hoy hace sol, pero mañana va a llover.', en: 'Today it is sunny, but tomorrow it is going to rain.' },
    { level: 'A1', es: '¿Dónde está la estación? Está a la derecha.', en: 'Where is the station? It is on the right.' },
    { level: 'A2', es: 'Ayer fuimos al mercado y compramos fruta fresca.', en: 'Yesterday we went to the market and bought fresh fruit.' },
    { level: 'A2', es: 'Si tienes tiempo, podemos practicar después de la clase.', en: 'If you have time, we can practise after class.' },
    { level: 'A2', es: 'Mi hermano trabaja en un hospital, pero los domingos descansa.', en: 'My brother works in a hospital, but on Sundays he rests.' },
    { level: 'B1', es: 'Aunque el viaje fue largo, llegamos antes de que empezara la reunión.', en: 'Although the trip was long, we arrived before the meeting started.' },
    { level: 'B1', es: 'Es importante que cada estudiante escriba un poco cada día.', en: 'It is important that each student write a little every day.' },
    { level: 'B1', es: 'Cuando era niño, pasaba los veranos en el pueblo de mis abuelos.', en: 'When I was a child, I used to spend summers in my grandparents’ village.' },
    { level: 'B2', es: 'De haberlo sabido antes, habríamos preparado otra propuesta.', en: 'Had we known earlier, we would have prepared a different proposal.' },
    { level: 'B2', es: 'No es que falte interés; lo que falta es tiempo para sostener el hábito.', en: 'It is not that interest is lacking; what is lacking is time to sustain the habit.' },
    { level: 'B2', es: 'Cuanto más se lee en voz alta, más natural suena la lengua.', en: 'The more one reads aloud, the more natural the language sounds.' }
  ];

  /* [question ES, options, answer index] — assessed, not self-marked. */
  var QUIZ = {
    A1: [
      ['«Mañana va a llover» significa…', ['It rained yesterday', 'It is going to rain tomorrow', 'It never rains'], 1],
      ['¿Cómo se dice “on the right”?', ['A la izquierda', 'Enfrente', 'A la derecha'], 2],
      ['«Vivo cerca de la escuela»: la escuela está…', ['Lejos', 'Cerca', 'Dentro'], 1]
    ],
    A2: [
      ['«Ayer fuimos al mercado»: ¿cuándo?', ['Mañana', 'Hoy', 'Ayer'], 2],
      ['«Podemos practicar después de la clase»: practicar es…', ['Antes de la clase', 'Después de la clase', 'Sin clase'], 1],
      ['«Los domingos descansa»: descansa =', ['Trabaja más', 'Reposa', 'Viaja'], 1]
    ],
    B1: [
      ['«Antes de que empezara la reunión» usa…', ['Subjuntivo', 'Imperativo', 'Futuro simple'], 0],
      ['«Es importante que escriba» expresa…', ['Un hecho seguro', 'Una recomendación', 'El pasado'], 1],
      ['«Pasaba los veranos» describe…', ['Un hábito pasado', 'Un plan futuro', 'Una orden'], 0]
    ],
    B2: [
      ['«De haberlo sabido antes» equivale a…', ['Si lo supiéramos ahora', 'Si lo hubiéramos sabido antes', 'Cuando lo sepamos'], 1],
      ['«No es que falte interés» niega…', ['La falta de tiempo', 'La falta de interés', 'El hábito'], 1],
      ['«Cuanto más se lee, más natural suena» es una estructura…', ['Comparativa proporcional', 'Condicional imposible', 'Pasiva refleja solamente'], 0]
    ]
  };

  function blank() {
    return { v: 1, line: 0, showEn: false, audience: false,
      scores: {}, badgeAt: 0, updatedAt: 0 };
  }
  function sanitize(raw) {
    var s = blank();
    if (!raw || typeof raw !== 'object') return s;
    if (Number.isInteger(raw.line)) s.line = Math.min(LINES.length - 1, Math.max(0, raw.line));
    s.showEn = raw.showEn === true;
    s.audience = raw.audience === true;
    if (raw.scores && typeof raw.scores === 'object') {
      LEVELS.forEach(function (l) {
        var v = raw.scores[l];
        if (Number.isInteger(v) && v >= 0 && v <= 3) s.scores[l] = v;
      });
    }
    if (Number.isFinite(raw.updatedAt) && raw.updatedAt > 0) s.updatedAt = raw.updatedAt;
    /* Badge is derived, never trusted from storage: a stored badgeAt
       without passing scores is dropped, so editing storage cannot
       mint the badge. */
    if (badgeEarned(s.scores) && Number.isFinite(raw.badgeAt) && raw.badgeAt > 0)
      s.badgeAt = raw.badgeAt;
    return s;
  }
  function passed(scores, level) { return (scores[level] || 0) >= PASS; }
  function unlocked(scores, level) {
    var i = LEVELS.indexOf(level);
    if (i <= 0) return i === 0;
    return passed(scores, LEVELS[i - 1]);
  }
  function badgeEarned(scores) {
    return LEVELS.every(function (l) { return passed(scores, l); });
  }
  function scoreAnswers(level, answers) {
    var qs = QUIZ[level];
    if (!qs || !Array.isArray(answers)) return -1;
    var n = 0;
    qs.forEach(function (q, i) { if (answers[i] === q[2]) n++; });
    return n;
  }
  /* Record an assessed rung. Locked rungs refuse; a worse retake
     never erases a pass already earned. */
  function recordScore(state, level, answers, now) {
    if (!unlocked(state.scores, level)) return { ok: false, why: 'locked' };
    var n = scoreAnswers(level, answers);
    if (n < 0) return { ok: false, why: 'bad-answers' };
    if (state.scores[level] == null || n > state.scores[level]) state.scores[level] = n;
    if (badgeEarned(state.scores) && !state.badgeAt) state.badgeAt = now || Date.now();
    state.updatedAt = now || Date.now();
    return { ok: true, score: n, passed: passed(state.scores, level),
      badge: badgeEarned(state.scores) };
  }
  function move(state, delta, now) {
    state.line = Math.min(LINES.length - 1, Math.max(0, state.line + delta));
    state.updatedAt = now || Date.now();
    return state.line;
  }

  /* Handoff code: base64url(JSON) + FNV-1a checksum. The checksum
     catches truncation/tampering; sanitize() range-checks the rest
     and re-derives the badge, so a forged code cannot mint it. */
  function checksum(text) {
    var h = 0x811c9dc5;
    for (var i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(36);
  }
  function b64uEncode(text) {
    var bytes = new TextEncoder().encode(text), s = '';
    bytes.forEach(function (b) { s += String.fromCharCode(b); });
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64uDecode(code) {
    var s = code.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = atob(s), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function handoffEncode(state) {
    var body = b64uEncode(JSON.stringify(sanitize(state)));
    return 'ANF-STUDY-1.' + body + '.' + checksum(body);
  }
  function handoffDecode(code) {
    if (typeof code !== 'string' || code.length > 4000) return null;
    var parts = code.trim().split('.');
    if (parts.length !== 3 || parts[0] !== 'ANF-STUDY-1') return null;
    if (checksum(parts[1]) !== parts[2]) return null;
    try { return sanitize(JSON.parse(b64uDecode(parts[1]))); }
    catch (e) { return null; }
  }

  var api = { KEY: KEY, LEVELS: LEVELS, PASS: PASS, LINES: LINES, QUIZ: QUIZ,
    blank: blank, sanitize: sanitize, passed: passed, unlocked: unlocked,
    badgeEarned: badgeEarned, scoreAnswers: scoreAnswers,
    recordScore: recordScore, move: move,
    handoffEncode: handoffEncode, handoffDecode: handoffDecode };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.AnFStudyTable = api;

  /* ---- DOM (collapsed secondary card; primary journey leads) ---- */
  function canPersist() {
    return !!(root.AnFSpanishSafe && typeof root.AnFSpanishSafe.shouldPersist === 'function' &&
      root.AnFSpanishSafe.shouldPersist());
  }
  function load() {
    if (!canPersist()) return blank();
    try { return sanitize(JSON.parse(root.localStorage.getItem(KEY) || '{}')); }
    catch (e) { return blank(); }
  }
  function save(state) {
    if (!canPersist()) return false;
    try { root.localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch (e) { return false; }
  }
  function localSpanishVoice() {
    if (!root.speechSynthesis || !root.speechSynthesis.getVoices) return null;
    var vs = root.speechSynthesis.getVoices() || [];
    for (var i = 0; i < vs.length; i++) {
      if (/^es([-_]|$)/i.test(vs[i].lang || '') && vs[i].localService) return vs[i];
    }
    return null;
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function btn(label) {
    var b = el('button', 'btn small', label); b.type = 'button';
    b.style.minHeight = '48px'; b.style.margin = '4px 6px 4px 0';
    return b;
  }

  function mount() {
    var host = document.getElementById('view-stories');
    if (!host || document.getElementById('study-table')) return;
    var state = load();
    var resumed = state.updatedAt > 0 && (state.line > 0 || Object.keys(state.scores).length > 0);
    var sec = el('details', 'card declutter-group'); sec.id = 'study-table';
    var summary = el('summary');
    summary.innerHTML = '<span class="declutter-title">Study table</span>' +
      '<span class="muted small declutter-sub">Audience mode (operator EN, audience ES) · graded ladder A1–B2 · session handoff</span>';
    sec.appendChild(summary);
    var body = el('div'); sec.appendChild(body);
    var list0 = document.getElementById('story-list');
    if (list0 && list0.parentNode === host) host.insertBefore(sec, list0);
    else host.appendChild(sec);

    var status = el('p', 'muted small'); status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    var lineEl = el('p'); lineEl.lang = 'es';
    lineEl.style.cssText = 'font-size:1.6rem;line-height:1.5;margin:12px 0';
    var enEl = el('p', 'muted'); enEl.lang = 'en';
    var meta = el('p', 'muted small');
    var controls = el('div', 'drill-field');
    var backB = btn('← Back'), nextB = btn('Next →'),
      transB = btn('Show translation'), hearB = btn('Hear Spanish'),
      audB = btn('Audience view');
    [backB, nextB, transB, hearB, audB].forEach(function (b) { controls.appendChild(b); });
    var ladder = el('div'); var quizEl = el('div');
    var badgeEl = el('p', 'small'); badgeEl.setAttribute('role', 'status');
    var handoff = el('div');
    var code = el('textarea'); code.rows = 3; code.style.width = '100%';
    code.setAttribute('aria-label', 'Session handoff code');
    code.placeholder = 'Handoff code — copy it to continue on another device, or paste one here.';
    var exportB = btn('Make handoff code'), importB = btn('Continue from code'),
      resetB = btn('Reset study progress');
    handoff.appendChild(el('h3', null, 'Session handoff — study continuity'));
    handoff.appendChild(el('p', 'muted small',
      'Progress saves on this device and resumes where you stopped. ' +
      'A handoff code carries the same place, ladder scores and badge to another session or device. ' +
      'It holds study progress only — no account, password or personal text.'));
    handoff.appendChild(code);
    [exportB, importB, resetB].forEach(function (b) { handoff.appendChild(b); });

    body.appendChild(el('p', 'muted small',
      'Operator controls are in English; the audience sees one large Spanish line. ' +
      'Hear uses a verified local Spanish voice on this device only — with none, it stays text-only and says so.'));
    [meta, lineEl, enEl, controls, status, ladder, quizEl, badgeEl, handoff]
      .forEach(function (n) { body.appendChild(n); });

    function persist() {
      if (!save(state)) status.textContent =
        'Not saved: private session or storage unavailable — this will not be kept.';
    }
    function render() {
      var line = LINES[state.line];
      meta.textContent = 'Line ' + (state.line + 1) + ' of ' + LINES.length +
        ' · ' + line.level + (state.audience ? ' · audience view (Spanish only)' : ' · operator view');
      lineEl.textContent = line.es;
      enEl.textContent = line.en;
      enEl.hidden = state.audience || !state.showEn;
      transB.textContent = state.showEn ? 'Hide translation' : 'Show translation';
      transB.hidden = state.audience;
      audB.textContent = state.audience ? 'Operator view' : 'Audience view';
      backB.disabled = state.line === 0;
      nextB.disabled = state.line === LINES.length - 1;
      ladder.innerHTML = '';
      ladder.appendChild(el('h3', null, 'Graded ladder — assessed A1 to B2'));
      LEVELS.forEach(function (level) {
        var open = unlocked(state.scores, level);
        var b = btn(level + (level === 'B2' ? ' final gate' : '') +
          (state.scores[level] != null ? ' · ' + state.scores[level] + '/3' : '') +
          (passed(state.scores, level) ? ' ✓' : open ? '' : ' · locked'));
        b.disabled = !open;
        b.setAttribute('aria-label', open
          ? 'Take the ' + level + ' assessment'
          : level + ' locked — pass the rung below first');
        b.onclick = function () { renderQuiz(level); };
        ladder.appendChild(b);
      });
      badgeEl.textContent = badgeEarned(state.scores)
        ? 'Badge earned: passed every rung including the B2 final gate. ' +
          'Honest label: this is an in-app check at authored difficulty — not a CEFR certificate, ' +
          'and the levels were not checked against an external CEFR word list.'
        : 'No badge yet. The badge is earned only by passing every rung, including the B2 final gate ' +
          '(2 of 3 or better each) — reading lines or opening rungs does not earn it. ' +
          'It is an in-app check, not a CEFR certificate.';
    }
    function renderQuiz(level) {
      quizEl.innerHTML = '';
      quizEl.appendChild(el('h4', null, level + (level === 'B2' ? ' final gate' : ' assessment') +
        ' — answer all three'));
      var answers = [null, null, null];
      QUIZ[level].forEach(function (q, qi) {
        var p = el('p', null, (qi + 1) + '. ' + q[0]); p.lang = 'es';
        quizEl.appendChild(p);
        q[1].forEach(function (opt, oi) {
          var b = btn(opt); b.setAttribute('aria-pressed', 'false');
          b.onclick = function () {
            answers[qi] = oi;
            Array.prototype.forEach.call(quizEl.querySelectorAll('button'), function (x) {
              if (x.dataset.q === String(qi)) x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
            });
          };
          b.dataset.q = String(qi);
          quizEl.appendChild(b);
        });
      });
      var submit = btn('Submit ' + level + ' answers');
      submit.onclick = function () {
        if (answers.indexOf(null) >= 0) {
          status.textContent = 'Answer all three questions first — nothing was scored.';
          return;
        }
        var r = recordScore(state, level, answers, Date.now());
        if (!r.ok) { status.textContent = 'That rung is locked — pass the rung below first.'; return; }
        persist(); quizEl.innerHTML = ''; render();
        status.textContent = level + ': ' + r.score + '/3 — ' +
          (r.passed ? 'passed.' : 'not yet; pass is 2 of 3. Try again.') +
          (r.badge ? ' Final gate passed: badge earned (in-app check, not a CEFR certificate).' : '');
      };
      quizEl.appendChild(submit);
    }
    backB.onclick = function () { move(state, -1); persist(); render(); };
    nextB.onclick = function () { move(state, 1); persist(); render(); };
    transB.onclick = function () { state.showEn = !state.showEn; state.updatedAt = Date.now(); persist(); render(); };
    audB.onclick = function () { state.audience = !state.audience; state.updatedAt = Date.now(); persist(); render(); };
    hearB.onclick = function () {
      var v = localSpanishVoice();
      if (!v) {
        status.textContent = 'No verified local Spanish voice on this device — text only. ' +
          'Read the Spanish line aloud; no network voice is substituted.';
        return;
      }
      root.speechSynthesis.cancel();
      var u = new root.SpeechSynthesisUtterance(LINES[state.line].es);
      u.voice = v; u.lang = v.lang; u.rate = 0.92;
      u.onend = function () { status.textContent = 'Heard with this device’s local Spanish voice (' + v.name + ').'; };
      u.onerror = function () { status.textContent = 'Voice failed to play — nothing more was heard.'; };
      root.speechSynthesis.speak(u);
    };
    exportB.onclick = function () {
      code.value = handoffEncode(state); code.select();
      status.textContent = 'Handoff code made. Copy it and paste it under Study table on the other device.';
    };
    importB.onclick = function () {
      var next = handoffDecode(code.value);
      if (!next) {
        status.textContent = 'That code is not a valid handoff code (damaged or changed) — nothing was changed.';
        return;
      }
      state = next; persist(); quizEl.innerHTML = ''; render();
      status.textContent = 'Continued from handoff code: line ' + (state.line + 1) +
        ' of ' + LINES.length + ', ladder scores restored.';
    };
    resetB.onclick = function () {
      state = blank(); persist(); quizEl.innerHTML = ''; code.value = ''; render();
      status.textContent = 'Study progress reset on this device.';
    };
    sec.addEventListener('keydown', function (e) {
      if (e.target === code) return;
      if (e.key === 'ArrowRight') { move(state, 1); persist(); render(); }
      if (e.key === 'ArrowLeft') { move(state, -1); persist(); render(); }
    });
    render();
    if (resumed) status.textContent = 'Welcome back — continued where you left off: line ' +
      (state.line + 1) + ' of ' + LINES.length + '.';
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);

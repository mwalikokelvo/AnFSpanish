/* Luz, our own daily companion — original slice, Dec 13 2026.
   Prompt Pyramid gate:
   Outcome: one calm daily card — original mascot, daily points goal,
   today's path at a glance, and read-aloud with a pronunciation score.
   Pass: goal/streak/points read from stores the app already keeps;
   score is honest word-match with extra-word penalty (ñ never equals n);
   card/goal/Listen offline, browser speech service may use network; no key,
   no paid API, no copied branding/content. UNVERIFIED: real-device mic.
   Research: existing app already has daily 3-step path, two streaks,
   points/levels, weekly goal, bundled audio + TTS, speaking check —
   this fills only the gaps (mascot, daily goal, numeric score). */
(function () {
  'use strict';
  var GOALS = [30, 50, 80];
  var KEY = 'anf-spanish-companion-v1';
  /* Original sentences, written for this app. */
  var LINES = [
    'Hoy camino con calma y aprendo una palabra nueva.',
    'En el mercado pido pan, fruta y un poco de queso.',
    'Mi amigo llega mañana y cenamos en casa.',
    'El año nuevo trae historias para contar.',
    'Escucho, repito y luego hablo sin miedo.',
    'La mañana está clara y el café sabe bien.',
    'Cada día leo un cuento corto en español.'
  ];
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/ñ/g, '\uE000').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\uE000/g, 'ñ').replace(/[¿?¡!.,;:«»"'()]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function words(s) { var n = norm(s); return n ? n.split(' ') : []; }
  /* Honest score: share of expected words heard, in order-insensitive
     matching with duplicates counted once per expected occurrence.
     ñ mismatch caps the score below "close" — año is not ano. */
  function pronScore(heard, expected) {
    var h = words(heard), e = words(expected);
    if (!e.length) return 0;
    if (!h.length) return 0;
    var pool = h.slice(), hit = 0;
    e.forEach(function (w) {
      var i = pool.indexOf(w);
      if (i !== -1) { hit++; pool.splice(i, 1); }
    });
    var recall = hit / e.length;
    var precision = hit / h.length; /* extra words cost: word salad is not 100 */
    var score = Math.round(100 * (2 * recall * precision) / (recall + precision || 1));
    var enyeBad = e.some(function (w) {
      return w.indexOf('ñ') !== -1 && h.indexOf(w.replace(/ñ/g, 'n')) !== -1;
    });
    if (enyeBad) score = Math.min(score, 49);
    return score;
  }
  function scoreLabel(score) {
    if (score >= 95) return 'Excellent — clear, complete, no extra words.';
    if (score >= 80) return 'Very good — nearly every word landed.';
    if (score >= 50) return 'Getting there — listen once, then try again.';
    return 'Not yet — listen slowly, repeat in parts.';
  }
  function dayLine(date) {
    var d = date || new Date();
    var seed = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
    return LINES[seed % LINES.length];
  }
  /* Stores can arrive from an imported backup file, whose field types
     are untrusted (a checksum is not a signature). Anything read from
     a store and shown as a number goes through here first, so a
     markup string in a streak or score can never reach innerHTML.
     Same pattern as exposure.js num(), floored for display. */
  function num(v) {
    return (typeof v === 'number' && isFinite(v) && v > 0) ? Math.floor(v) : 0;
  }
  function goalState(todayPoints, goal) {
    var g = GOALS.indexOf(goal) !== -1 ? goal : 50;
    var p = num(todayPoints);
    return { goal: g, points: p, pct: Math.min(100, Math.round(100 * p / g)), done: p >= g };
  }
  var api = { GOALS: GOALS, LINES: LINES, norm: norm, pronScore: pronScore,
              scoreLabel: scoreLabel, dayLine: dayLine, goalState: goalState, num: num };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function store(k, fb) {
    try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? fb : v; }
    catch (e) { return fb; }
  }
  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  }
  /* Luz: an original lantern with a gold fleur-de-lis flame — Always&Forever
     deep green and gold, drawn here, no borrowed mascot. */
  var LUZ = '<svg width="54" height="54" viewBox="0 0 54 54" role="img" aria-label="Luz, your daily companion">' +
    '<rect x="14" y="10" width="26" height="34" rx="7" fill="#123524"/>' +
    '<rect x="18" y="14" width="18" height="26" rx="5" fill="#fdf6e0"/>' +
    '<path d="M27 18c2.4 3.4 2.4 6.2 0 9.4C24.6 24.2 24.6 21.4 27 18z" fill="#c9a227"/>' +
    '<path d="M21 27c2.8-.4 4.6.8 5.4 3.2-2.8.4-4.6-.8-5.4-3.2zm12 0c-.8 2.4-2.6 3.6-5.4 3.2.8-2.4 2.6-3.6 5.4-3.2z" fill="#c9a227"/>' +
    '<rect x="24" y="31" width="6" height="4" rx="1.5" fill="#123524"/>' +
    '<path d="M22 10a5 5 0 0 1 10 0" fill="none" stroke="#c9a227" stroke-width="2.4"/>' +
    '<circle cx="23.5" cy="24" r="1.3" fill="#123524"/><circle cx="30.5" cy="24" r="1.3" fill="#123524"/></svg>';

  function render() {
    var host = document.querySelector('main') || document.body;
    var card = document.getElementById('companion-card');
    if (!card) {
      card = document.createElement('section');
      card.id = 'companion-card'; card.className = 'card';
      card.setAttribute('aria-label', 'Daily companion');
      var anchor = document.getElementById('today-card');
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(card, anchor);
      else host.prepend(card);
    }
    var mine = store(KEY, {}); if (!mine || typeof mine !== 'object') mine = {};
    var pts = store('anf-spanish-points', {});
    var todayPts = (pts && pts.date === todayKey()) ? (pts.today || 0) : 0;
    var gs = goalState(todayPts, mine.goal);
    var streaks = store('anf-spanish-streaks', {});
    if (!streaks || typeof streaks !== 'object') streaks = {};
    var today = store('anf-spanish-today', {});
    var steps = (today && today.date === todayKey() && today.steps) || {};
    var stepN = [1, 2, 3].filter(function (k) { return steps[k]; }).length;
    var line = dayLine();
    var best = (mine.best && mine.best.date === todayKey())
      ? Math.min(100, num(mine.best.score)) : null;
    card.innerHTML =
      '<div style="display:flex;gap:12px;align-items:center">' + LUZ +
      '<div><p class="kicker">Luz · today</p><h3 style="margin:2px 0">' +
      (gs.done ? 'Daily goal reached — bien hecho.' : 'Un paso hoy. One step today.') +
      '</h3><p class="muted small" style="margin:2px 0">Path ' + stepN + '/3 · streak ' +
      num(streaks.attend) + 'd · retrieval ' + num(streaks.retrieval) + 'd</p></div></div>' +
      '<p>Daily goal: <strong id="companion-goal-label">' + gs.points + ' / ' + gs.goal + ' points</strong> ' +
      '<label class="small">Goal <select id="companion-goal">' +
      GOALS.map(function (g) { return '<option value="' + g + '"' + (g === gs.goal ? ' selected' : '') + '>' + g + '</option>'; }).join('') +
      '</select></label></p>' +
      '<progress max="100" value="' + gs.pct + '" style="width:100%" aria-label="Daily goal progress"></progress>' +
      '<p class="small">Read aloud: <strong lang="es">' + esc(line) + '</strong></p>' +
      '<p><button type="button" class="btn small" id="companion-listen">Listen</button> ' +
      '<button type="button" class="btn small" id="companion-speak">Say it — score me</button></p>' +
      '<p class="muted small">Scoring uses your browser speech service, which may send audio to its provider. The card, goal and Listen work offline.</p>' +
      '<p class="gloss" id="companion-result" aria-live="polite">' +
      (best == null ? '' : 'Best today: ' + best + '/100.') + '</p>';

    document.getElementById('companion-goal').addEventListener('change', function (ev) {
      mine.goal = Number(ev.target.value);
      try { localStorage.setItem(KEY, JSON.stringify(mine)); } catch (e) {}
      var gs2 = goalState(todayPts, mine.goal);
      var bar2 = card.querySelector('progress'); if (bar2) bar2.value = gs2.pct;
      var lab2 = document.getElementById('companion-goal-label');
      if (lab2) lab2.textContent = gs2.points + ' / ' + gs2.goal + ' points';
    });
    document.getElementById('companion-listen').addEventListener('click', function () {
      if (!('speechSynthesis' in window)) { document.getElementById('companion-result').textContent = 'No text-to-speech in this browser — read the line aloud yourself.'; return; }
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(line);
      u.lang = 'es-MX'; u.rate = 0.92;
      speechSynthesis.speak(u);
    });
    document.getElementById('companion-speak').addEventListener('click', function () {
      var out = document.getElementById('companion-result');
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        out.textContent = 'This browser has no speech recognition — say it aloud and check yourself.';
        return;
      }
      var rec = new SR();
      rec.lang = 'es-MX'; rec.interimResults = false; rec.maxAlternatives = 3;
      out.textContent = 'Listening… speak now.';
      rec.onresult = function (ev) {
        var bestScore = 0, heard = '';
        for (var i = 0; i < ev.results[0].length; i++) {
          var t = ev.results[0][i].transcript, s = pronScore(t, line);
          if (s > bestScore || !heard) { bestScore = Math.max(s, bestScore); heard = t; }
        }
        mine.best = { date: todayKey(),
          score: Math.max(bestScore, (mine.best && mine.best.date === todayKey()) ? Math.min(100, num(mine.best.score)) : 0) };
        try { localStorage.setItem(KEY, JSON.stringify(mine)); } catch (e) {}
        out.textContent = 'Score ' + bestScore + '/100 — ' + scoreLabel(bestScore) +
          ' Heard: “' + heard + '”';
      };
      rec.onerror = function () { out.textContent = 'Could not hear that — try again, or read it aloud anyway.'; };
      try { rec.start(); } catch (e) { out.textContent = 'Microphone could not start here.'; }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
  /* Points change while playing; update goal text/bar in place only —
     never re-render under the user's focus or wipe a score. */
  setInterval(function () {
    if (!document.getElementById('companion-card')) { render(); return; }
    var bar = document.querySelector('#companion-card progress');
    var label = document.getElementById('companion-goal-label');
    if (!bar || !label) return;
    var mine = store(KEY, {}); if (!mine || typeof mine !== 'object') mine = {}; if (!mine || typeof mine !== 'object') mine = {};
    var pts = store('anf-spanish-points', {});
    var gs = goalState((pts && pts.date === todayKey()) ? (pts.today || 0) : 0, mine.goal);
    bar.value = gs.pct;
    label.textContent = gs.points + ' / ' + gs.goal + ' points';
  }, 30000);
})();

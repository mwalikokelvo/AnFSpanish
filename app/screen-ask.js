/* Screen-ask tutor — point and guide, original slice.
   Lessons adapted (patterns only, no copied code): ask about what is on
   the screen, get ONE next step, and a mark drawn only on a real element
   the page itself reports — never a guessed position. If nothing on
   screen matches, it says so and points at nothing. It points; the user
   taps. Nothing is pressed, sent, or saved for them.
   Voice is honest: asking by voice uses the browser speech service,
   which may send audio to its provider; hearing the answer uses a
   device voice, labelled as a device voice — never a recorded clip and
   never a pack voice. Where either is unavailable, typing and reading
   the text answer remain, and the panel says which fallback is in use. */
(function () {
  'use strict';
  var STOP = {};
  ('the a an and or of to in is it this that with for on at by from where how what when which who ' +
   'do does can i me my we you your please show find open go get el la los las un una de en y o ' +
   'que es donde como quiero ir ver').split(' ').forEach(function (w) { STOP[w] = true; });
  var SENSITIVE = /password|passcode|otp|card number|cvv|secret|token/i;

  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/ñ/g, '\uE000').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\uE000/g, 'ñ').replace(/[^a-zñ0-9 ]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function terms(question) {
    var seen = {}, out = [];
    norm(question).split(' ').forEach(function (w) {
      if (w.length > 2 && !STOP[w] && !seen[w]) { seen[w] = true; out.push(w); }
    });
    return out;
  }

  /* targets: [{id, label, kind}] gathered from the visible page only.
     A mark is earned by words actually on the element: an exact label
     match, or every question term present. A partial best match is
     labelled best guess; a tie or no match points at nothing. */
  function matchTarget(question, targets) {
    var wanted = terms(question);
    var list = (Array.isArray(targets) ? targets : []).filter(function (t) {
      return t && typeof t.label === 'string' && t.label.trim() && !SENSITIVE.test(t.label);
    });
    if (!wanted.length) return { target: null, confidence: null, reason: 'empty-question' };
    if (!list.length) return { target: null, confidence: null, reason: 'no-targets' };
    var scored = list.map(function (t) {
      var label = norm(t.label);
      var words = label.split(' ');
      var hit = wanted.filter(function (w) { return words.indexOf(w) !== -1; }).length;
      var exact = label === norm(question) || wanted.join(' ') === label;
      return { target: t, hit: hit, exact: exact };
    }).filter(function (s) { return s.hit > 0; });
    if (!scored.length) return { target: null, confidence: null, reason: 'no-match' };
    scored.sort(function (a, b) { return b.hit - a.hit; });
    var top = scored[0];
    var tied = scored.filter(function (s) { return s.hit === top.hit; });
    // Prefer a literal label over longer controls with the same word hits.
    // Distinct equally exact controls are still ambiguous.
    var exact = tied.filter(function (s) { return s.exact; });
    if (exact.length === 1) return { target: exact[0].target, confidence: 'exact', reason: 'exact-label' };
    if (exact.length > 1) tied = exact;
    if (top.hit === wanted.length && tied.length === 1) {
      return { target: top.target, confidence: 'exact', reason: 'all-terms' };
    }
    if (tied.length > 1) return { target: null, confidence: null, reason: 'ambiguous', candidates: tied.map(function (s) { return s.target.label; }) };
    return { target: top.target, confidence: 'best-guess', reason: 'partial' };
  }

  /* One next step, in plain words. The guide never claims it pressed
     anything, and a refusal names words that are really on screen. */
  function guideStep(question, targets) {
    var match = matchTarget(question, targets);
    if (match.target) {
      var label = match.target.label.trim();
      var step = match.target.kind === 'heading'
        ? 'Look at “' + label + '” — I circled it on your screen.'
        : 'Tap “' + label + '” — I circled it on your screen. I point; you tap.';
      if (match.confidence === 'best-guess') step = 'Best guess: ' + step.charAt(0).toLowerCase() + step.slice(1);
      return { text: step, target: match.target, confidence: match.confidence };
    }
    if (match.reason === 'ambiguous') {
      return { text: 'More than one thing on screen matches (' + match.candidates.slice(0, 3).join(', ') +
        '). I will not guess — ask with the exact words on the one you mean.', target: null, confidence: null };
    }
    if (match.reason === 'empty-question') {
      return { text: 'Ask with words you can see on the screen, for example “where is Stories?”', target: null, confidence: null };
    }
    var labels = (Array.isArray(targets) ? targets : []).slice(0, 5)
      .map(function (t) { return t && t.label; }).filter(Boolean);
    return { text: 'I cannot find that on this screen, so I am not pointing at anything.' +
      (labels.length ? ' On screen now: ' + labels.join(', ') + '.' : ''), target: null, confidence: null };
  }

  /* Honest voice state: what works here, what the fallback is, and
     whose voice speaks. Device voice is never dressed as a recording. */
  function voiceState(env) {
    env = env || {};
    var ask = !!env.hasSpeechRecognition, hear = !!env.hasSpeechSynthesis;
    return {
      askByVoice: ask,
      hearAnswer: hear,
      askLabel: ask
        ? 'Ask by voice (browser speech service — audio may go to its provider)'
        : 'Voice asking is not available in this browser — type your question instead.',
      hearLabel: hear
        ? 'Hear answer in a device voice (not a recorded clip)'
        : 'No device voice in this browser — read the answer as text.',
    };
  }

  var api = { norm: norm, terms: terms, matchTarget: matchTarget, guideStep: guideStep, voiceState: voiceState };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;

  /* ---- UI: a small panel over the current screen. ---- */
  var marked = null;
  function clearMark() {
    if (marked) { marked.style.outline = ''; marked.style.outlineOffset = ''; marked.removeAttribute('data-screen-ask-mark'); marked = null; }
  }
  function visible(node) {
    if (!node || node.closest('#screen-ask-panel')) return false;
    var r = node.getBoundingClientRect();
    var style = window.getComputedStyle(node);
    return r.width > 0 && r.height > 0 && style.visibility !== 'hidden' && style.display !== 'none';
  }
  /* Only elements the page reports as visible right now: nav, buttons,
     headings in the active view. Sensitive fields are never targets. */
  function gatherTargets() {
    // Nav and headings first, then other controls: story word buttons
    // (one per word) must not exhaust the limit before real controls,
    // and identical labels stay distinct so a tie refuses honestly
    // instead of pointing at the wrong "Listen".
    var nodes = [];
    document.querySelectorAll('nav button').forEach(function (n) { nodes.push(n); });
    document.querySelectorAll('.view.active h2, .view.active h3, main .card h3')
      .forEach(function (n) { nodes.push(n); });
    document.querySelectorAll('.view.active button:not(.story-word)')
      .forEach(function (n) { if (nodes.indexOf(n) === -1) nodes.push(n); });
    var out = [];
    nodes.forEach(function (node) {
      if (out.length >= 80 || !visible(node)) return;
      if (node.matches('input, textarea, select')) return;
      var label = (node.getAttribute('aria-label') || node.textContent || '')
        .replace(/\s+/g, ' ').trim().slice(0, 80);
      if (!label || SENSITIVE.test(label)) return;
      out.push({ id: node.id || label, label: label,
        kind: /^H[23]$/.test(node.tagName) ? 'heading' : 'button', node: node });
    });
    return out;
  }

  function render() {
    if (document.getElementById('screen-ask-open')) return;
    var open = document.createElement('button');
    open.id = 'screen-ask-open'; open.type = 'button'; open.className = 'btn small';
    open.textContent = '?';
    open.title = 'Ask about this screen';
    open.setAttribute('aria-label', 'Ask about this screen');
    open.setAttribute('aria-expanded', 'false');
    open.style.cssText = 'position:fixed;right:12px;bottom:84px;z-index:70;width:48px;height:48px;min-height:48px;border-radius:999px;padding:0;font-weight:700';
    var panel = document.createElement('section');
    panel.id = 'screen-ask-panel'; panel.hidden = true;
    panel.setAttribute('aria-label', 'Ask about this screen');
    panel.style.cssText = 'position:fixed;right:12px;bottom:140px;z-index:70;width:min(320px,92vw);max-height:min(70vh,520px);overflow:auto;' +
      'background:var(--card,#fffdf7);color:inherit;border:1px solid var(--line,#ddd);border-radius:14px;padding:14px;box-shadow:0 8px 30px #0003';
    var state = voiceState({
      hasSpeechRecognition: !!(window.SpeechRecognition || window.webkitSpeechRecognition),
      hasSpeechSynthesis: 'speechSynthesis' in window,
    });
    panel.innerHTML =
      '<h3 style="margin:0 24px 6px 0">Ask about this screen</h3>' +
      '<button type="button" id="screen-ask-close" aria-label="Close" style="position:absolute;top:8px;right:8px;width:48px;height:48px">×</button>' +
      '<p class="muted small">I circle it. You tap it.</p>' +
      '<label class="small">Your question <input id="screen-ask-q" type="text" maxlength="200" ' +
      'placeholder="e.g. Stories" style="width:100%"></label>' +
      '<p><button type="button" class="btn small" id="screen-ask-go">Show me</button> ' +
      '<button type="button" class="btn small" id="screen-ask-mic">Voice</button> ' +
      '<button type="button" class="btn small" id="screen-ask-hear">Listen</button></p>' +
      '<details class="small"><summary>Voice may send audio to browser provider</summary><p class="muted small" id="screen-ask-voice-note"></p></details>' +
      '<p id="screen-ask-answer" aria-live="polite"></p>';
    document.body.append(open, panel);
    var q = panel.querySelector('#screen-ask-q');
    var answer = panel.querySelector('#screen-ask-answer');
    panel.querySelector('#screen-ask-voice-note').textContent = state.askLabel + ' ' + state.hearLabel;

    function ask() {
      clearMark();
      var targets = gatherTargets();
      var step = guideStep(q.value, targets);
      answer.textContent = step.text;
      if (step.target && step.target.node) {
        marked = step.target.node;
        marked.setAttribute('data-screen-ask-mark', step.confidence || '');
        marked.style.outline = '3px solid #c9a227';
        marked.style.outlineOffset = '3px';
        marked.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
      return step;
    }
    panel.querySelector('#screen-ask-go').addEventListener('click', ask);
    q.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') ask(); });
    panel.querySelector('#screen-ask-mic').addEventListener('click', function () {
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) { answer.textContent = state.askLabel; q.focus(); return; }
      var rec = new SR();
      rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 1;
      answer.textContent = 'Listening… ask about this screen.';
      rec.onresult = function (ev) { q.value = ev.results[0][0].transcript; ask(); };
      rec.onerror = function () { answer.textContent = 'Could not hear that — type your question instead.'; };
      try { rec.start(); } catch (e) { answer.textContent = 'Microphone could not start here — type your question instead.'; }
    });
    panel.querySelector('#screen-ask-hear').addEventListener('click', function () {
      if (!answer.textContent) { answer.textContent = 'Ask first, then hear the answer.'; return; }
      if (!('speechSynthesis' in window)) { answer.textContent += ' ' + state.hearLabel; return; }
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(answer.textContent);
      u.lang = 'en-US'; u.rate = 0.95;
      speechSynthesis.speak(u);
    });
    panel.querySelector('#screen-ask-close').addEventListener('click', function () {
      panel.hidden = true; open.setAttribute('aria-expanded', 'false'); clearMark(); open.focus();
    });
    panel.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { panel.hidden = true; open.setAttribute('aria-expanded', 'false'); clearMark(); open.focus(); }
    });
    open.addEventListener('click', function () {
      panel.hidden = !panel.hidden;
      open.setAttribute('aria-expanded', String(!panel.hidden));
      if (panel.hidden) clearMark(); else q.focus();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();

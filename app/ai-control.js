/* AI user control — original Always&Forever work.
   Competitor-watch gap audited against main 2026-12-31: the app had
   optional cloud explain (your own key) but no switch that turns AI
   off. Hiding a surface is not control; this module gates the call.
   - Master switch: every AI capability off at once.
   - Cloud explain switch: the one live AI capability today, gated in
     fetchExplainCloud (app.js) before any network request is built.
   - New-AI default: a capability this build does not know yet starts
     off unless the learner chose otherwise; allowed() honours it, so
     a future AI feature cannot arrive switched on against this choice.
   On-device lessons, local explanations and suggestions are not AI
   and are never touched. Free, no account, no gate. */
(function (root) {
  'use strict';

  var KEY = 'anf-spanish-ai-control';
  var DEFAULTS = { aiFeatures: true, cloudExplain: true, newAiStartsOn: false };

  function cleanPrefs(raw) {
    var p = (raw && typeof raw === 'object') ? raw : {};
    function bool(v, d) { return typeof v === 'boolean' ? v : d; }
    return {
      aiFeatures: bool(p.aiFeatures, DEFAULTS.aiFeatures),
      cloudExplain: bool(p.cloudExplain, DEFAULTS.cloudExplain),
      newAiStartsOn: bool(p.newAiStartsOn, DEFAULTS.newAiStartsOn)
    };
  }

  /* The gate every AI call must pass. Unknown capabilities are new AI:
     they follow the learner's new-AI default, never a silent yes. */
  function allowed(capability, prefs) {
    var p = cleanPrefs(prefs);
    if (!p.aiFeatures) return false;
    if (capability === 'cloudExplain') return p.cloudExplain;
    return p.newAiStartsOn;
  }

  function toggle(prefs, key) {
    var p = cleanPrefs(prefs);
    if (!Object.prototype.hasOwnProperty.call(DEFAULTS, key)) return p;
    p[key] = !p[key];
    return p;
  }

  function receipt(prefs, persisted) {
    var p = cleanPrefs(prefs);
    var state = !p.aiFeatures
      ? 'AI features are OFF. Cloud explain will not call any provider; local explanations, lessons and your words keep working.'
      : p.cloudExplain
        ? 'AI features are on. Cloud explain may call a provider only when you tap Ask cloud with your own key.'
        : 'AI features are on, but cloud explain is OFF. No provider will be called.';
    var future = p.newAiStartsOn
      ? ' New AI features may start on.'
      : ' New AI features start off until you allow them.';
    return state + future + (persisted
      ? ' Saved on this device.'
      : ' Private session: this choice applies now and is not saved.');
  }

  var api = { KEY: KEY, DEFAULTS: DEFAULTS, cleanPrefs: cleanPrefs,
    allowed: allowed, toggle: toggle, receipt: receipt };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ANF_AI_CONTROL = api;
  if (typeof document === 'undefined') return;

  function canPersist() {
    try {
      var s = root.AnFSpanishSafe;
      return !s || typeof s.shouldPersist !== 'function' || s.shouldPersist();
    } catch (e) { return false; }
  }
  function readPrefs() {
    if (!canPersist()) return cleanPrefs(null);
    try {
      var raw = root.localStorage.getItem(KEY);
      return cleanPrefs(raw === null ? null : JSON.parse(raw));
    } catch (e) { return cleanPrefs(null); }
  }

  /* Live state app.js consults before building a cloud request. Read
     lazily: this script loads before safe-links.js, so reading storage
     at parse time would leak a saved choice into a private session. */
  var current = null;
  function ensure() { if (current === null) current = readPrefs(); return current; }
  api.prefs = function () { return cleanPrefs(ensure()); };
  api.isAllowed = function (capability) { return allowed(capability, ensure()); };
  if (root.addEventListener) {
    root.addEventListener('anf-spanish-private-entered', function () { current = cleanPrefs(null); });
    root.addEventListener('anf-spanish-private-exited', function () { current = null; });
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var ROWS = [
    { key: 'aiFeatures', label: 'AI features',
      hint: 'Master switch. Off means no AI capability runs, whatever the switches below say.' },
    { key: 'cloudExplain', label: 'Cloud explain (your own key)',
      hint: 'The only live AI feature today. Off means Ask cloud is refused before any request is sent.' },
    { key: 'newAiStartsOn', label: 'Let new AI features start on',
      hint: 'Off (the default) means an AI feature added later starts off until you allow it here.' }
  ];

  function mount() {
    var view = document.getElementById('view-more');
    if (!view || document.getElementById('ai-control-card')) return;
    var card = el('div', 'card'); card.id = 'ai-control-card';
    card.appendChild(el('h3', null, 'AI — your switch'));
    card.appendChild(el('p', 'muted small',
      'You decide whether AI runs at all. Turning it off never locks a lesson: ' +
      'local explanations, stories, drills and your own words are not AI and keep working, free.'));
    var status = el('p', 'muted small'); status.id = 'ai-control-receipt';
    status.setAttribute('role', 'status');
    var buttons = {};
    function paint() {
      ROWS.forEach(function (row) {
        var on = ensure()[row.key];
        buttons[row.key].textContent = row.label + ': ' + (on ? 'On' : 'Off');
        buttons[row.key].setAttribute('aria-pressed', String(on));
        buttons[row.key].disabled = row.key !== 'aiFeatures' && !ensure().aiFeatures;
      });
      status.textContent = receipt(ensure(), canPersist());
    }
    ROWS.forEach(function (row) {
      var b = el('button', 'btn'); b.type = 'button';
      b.id = 'ai-control-' + row.key;
      b.style.minHeight = '48px'; b.style.display = 'flex';
      b.style.width = '100%'; b.style.marginTop = '10px';
      b.addEventListener('click', function () {
        current = toggle(ensure(), row.key);
        if (canPersist()) {
          try { root.localStorage.setItem(KEY, JSON.stringify(current)); }
          catch (e) { /* storage blocked: paint() still reports the live state */ }
        }
        paint();
      });
      buttons[row.key] = b;
      card.appendChild(b);
      card.appendChild(el('p', 'muted small', row.hint));
    });
    card.appendChild(status);
    var host = document.getElementById('ai-control-host');
    if (host) host.appendChild(card); else view.appendChild(card); /* Tools & settings, not top of More */
    paint();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);

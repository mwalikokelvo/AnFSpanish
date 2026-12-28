/* Privacy defaults audit — original code.
   Lesson adopted (pattern only, nothing copied): a privacy claim is
   only as good as its defaults. This card states, in plain words,
   what this app does by default, what leaves the device only when
   the user taps for it, and what is never asked for — then runs a
   live self-check on this device and prints a receipt the user can
   copy. The check reads key names and counts only; it never reads,
   shows, or sends a stored value (an AI key is reported as present
   or absent, never printed). No network call is made by the check. */
(function (root) {
  'use strict';

  /* kind: 'stays' (on device by default) | 'tap' (leaves only on an
     explicit tap) | 'auto' (automatic, named as such) | 'never'
     (not asked for at all). Wording must
     match the code: dictionary/stories/progress are local; online
     translation (MyMemory) and bring-your-own-key AI help send only
     the text the user submits, only after a tap; the update check
     asks GitHub for the latest release; mic is tap-to-record;
     location is never requested; there are no ads or telemetry. */
  var ROWS = [
    { id: 'account', kind: 'never', title: 'Account', detail: 'None. The app works with no sign-in and no profile.' },
    { id: 'progress', kind: 'stays', title: 'Progress, cards, journal', detail: 'Stored on this device only by default; nothing syncs behind your back. Optional account sync (only if you sign in) sends progress, saved words and settings end-to-end encrypted; your pocket journal and your own lines never sync.' },
    { id: 'dictionary', kind: 'stays', title: 'Dictionary and stories', detail: 'Lookups and reading run offline from data already on the device.' },
    { id: 'translate', kind: 'tap', title: 'Online translation', detail: 'Only if a word is missing offline and you tap “Try online translation” — then just that word or phrase is sent to the MyMemory service.' },
    { id: 'ai', kind: 'tap', title: 'AI help (your own key)', detail: 'Off until you add a key and tap for help. Then only the text you submit goes to the provider you chose. Free tiers may review or train on prompts — public text only.' },
    { id: 'mic', kind: 'tap', title: 'Microphone', detail: 'Only while you tap to record or dictate. Speech recognition may be provided by your browser or device, under its rules.' },
    { id: 'update', kind: 'auto', title: 'Update check', detail: 'Automatic: at launch and every 6 hours the app asks GitHub whether a newer release exists. No progress, words, or identity are sent with it. Downloading or installing still needs your tap.' },
    { id: 'location', kind: 'never', title: 'Location', detail: 'Never requested. Spanish does not need to know where you are.' },
    { id: 'ads', kind: 'never', title: 'Ads and telemetry', detail: 'None. No adverts, no analytics pings, no usage statistics leave the device.' }
  ];

  var KIND_LABEL = { stays: 'Stays here', tap: 'Only on your tap', auto: 'Automatic', never: 'Never' };

  function rows() { return ROWS.slice(); }

  /* Pure self-check over facts gathered by the caller, so it is
     testable without a browser. facts: {keyNames:[], online:bool,
     mic:'granted|denied|prompt|unknown', location:same}. */
  function audit(facts) {
    facts = facts || {};
    var names = (facts.keyNames || []).map(String);
    var appKeys = names.filter(function (k) { return k.indexOf('anf-spanish') === 0; });
    var aiKeyPresent = names.some(function (k) { return /ai|api[-_]?key|provider/i.test(k) && k.indexOf('anf-spanish') === 0; });
    var lines = [
      'Privacy defaults receipt — AnF Spanish',
      'Stored on this device: ' + appKeys.length + ' app item' + (appKeys.length === 1 ? '' : 's') + ' (names counted, values never read).',
      'AI key saved on this device: ' + (aiKeyPresent ? 'yes (value not shown)' : 'no') + '.',
      'Connection right now: ' + (facts.online ? 'online' : 'offline — learning still works') + '.',
      'Microphone permission: ' + (facts.mic || 'unknown') + ' (asked only when you tap to record).',
      'Location permission: ' + (facts.location || 'unknown') + ' (this app never asks for it).',
      'By default nothing leaves this device: no account, no ads, no telemetry.',
      'Automatic: the GitHub update check at launch and every 6 hours (no progress, words, or identity sent; installing still needs your tap).',
      'Leaves only on your tap: online translation text, AI-help text, and microphone audio to your browser/device recogniser.'
    ];
    return { appKeyCount: appKeys.length, aiKeyPresent: aiKeyPresent, receipt: lines.join('\n') };
  }

  function gatherFacts() {
    var names = [];
    try { for (var i = 0; i < root.localStorage.length; i++) names.push(root.localStorage.key(i)); } catch (e) {}
    var facts = { keyNames: names, online: !root.navigator || root.navigator.onLine !== false, mic: 'unknown', location: 'unknown' };
    function perm(name, field) {
      if (!root.navigator || !root.navigator.permissions || !root.navigator.permissions.query) return Promise.resolve();
      return root.navigator.permissions.query({ name: name })
        .then(function (s) { facts[field] = s.state; }).catch(function () {});
    }
    return Promise.all([perm('microphone', 'mic'), perm('geolocation', 'location')]).then(function () { return facts; });
  }

  function el(tag, cls, text) {
    var n = root.document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function mount(host) {
    if (!host || !root.document) return;
    host.innerHTML = '';
    host.appendChild(el('p', 'kicker', 'Privacy defaults'));
    host.appendChild(el('h3', null, 'What stays, what leaves, what is never asked'));
    host.appendChild(el('p', 'muted small', 'A privacy promise is only as good as its defaults. Here are this app’s, in plain words — then check this device yourself.'));
    var list = el('ul', 'privacy-rows');
    ROWS.forEach(function (r) {
      var li = el('li', 'privacy-row privacy-' + r.kind);
      li.appendChild(el('span', 'privacy-kind', KIND_LABEL[r.kind]));
      var body = el('span', 'privacy-body');
      body.appendChild(el('strong', null, r.title + ' — '));
      body.appendChild(root.document.createTextNode(r.detail));
      li.appendChild(body);
      list.appendChild(li);
    });
    host.appendChild(list);
    var btn = el('button', 'btn', 'Check this device');
    btn.type = 'button';
    var out = el('pre', 'privacy-receipt');
    out.hidden = true;
    btn.addEventListener('click', function () {
      btn.disabled = true; btn.textContent = 'Checking…';
      gatherFacts().then(function (facts) {
        out.textContent = audit(facts).receipt;
        out.hidden = false;
        btn.disabled = false; btn.textContent = 'Check again';
      });
    });
    host.appendChild(btn);
    host.appendChild(out);
  }

  var api = { rows: rows, audit: audit, mount: mount, KIND_LABEL: KIND_LABEL };
  root.AnFPrivacyDefaults = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root.document) {
    var start = function () { mount(root.document.getElementById('privacy-defaults')); };
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', start);
    else start();
  }
})(typeof window !== 'undefined' ? window : globalThis);

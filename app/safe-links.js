/* Safe routes: clean links + private practice session.
   Clean-link strips tracking parameters, keeping functional ones.
   Private session is device-only honesty: while it is on, practice
   history/resume state must not be persisted (shouldPersist() is false);
   it is not anonymity and is never labelled as such. Original code. */
(function (root) {
  'use strict';
  var TRACKERS = { fbclid:1, gclid:1, dclid:1, msclkid:1, igshid:1, si:1,
    feature:1, ref_src:1, ref_url:1, yclid:1, twclid:1 };
  function cleanLink(raw) {
    var u;
    try { u = new URL(String(raw || '').trim()); } catch (e) { return ''; }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
    var drop = [];
    u.searchParams.forEach(function (_v, k) {
      var key = k.toLowerCase();
      if (TRACKERS[key] || key.indexOf('utm_') === 0) drop.push(k);
    });
    drop.forEach(function (k) { u.searchParams.delete(k); });
    return u.toString();
  }
  var KEY = 'anf-spanish-private-session';
  var memory = false;
  // In-memory only: consumers can detect Private mode even if it starts
  // and ends between their saves. It does not record or persist activity.
  var privateGeneration = 0;
  function storage() {
    try { return root.sessionStorage || null; } catch (e) { return null; }
  }
  function isPrivateSession() {
    var s = storage();
    return s ? s.getItem(KEY) === '1' : memory;
  }
  function setPrivateSession(on) {
    memory = !!on;
    if (memory) privateGeneration++;
    if (on && typeof root.dispatchEvent === 'function' && typeof root.Event === 'function') { root.dispatchEvent(new root.Event('anf-spanish-private-entered')); }
    var s = storage();
    if (s) { if (on) s.setItem(KEY, '1'); else s.removeItem(KEY); }
    if (!on && typeof root.dispatchEvent === 'function' && typeof root.Event === 'function') { root.dispatchEvent(new root.Event('anf-spanish-private-exited')); }
    return memory;
  }
  /* History/resume/progress keys must check this before writing. */
  function shouldPersist() { return !isPrivateSession(); }
  var api = { cleanLink: cleanLink, isPrivateSession: isPrivateSession,
    setPrivateSession: setPrivateSession, shouldPersist: shouldPersist,
    privateSessionGeneration: function () { return privateGeneration; },
    privateSessionLabel: 'Private session: practice is not saved on this device. This does not hide you from the network.' };
  if (typeof module !== 'undefined') module.exports = api;
  root.AnFSpanishSafe = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* A user-tapped, local, allowlisted learning proof receipt — not a backup.
   No learner words, story identifiers, raw logs or device identifiers.
   Only the aggregate stored sentence count can corroborate a progress change;
   it does not prove that any specific story was read or audio was heard. */
(function (root) {
  'use strict';
  var KEY = 'anf-spanish-story-progress';
  var UNKNOWN = 'UNVERIFIED';
  function oneOf(value, values) { return values.indexOf(value) >= 0 ? value : UNKNOWN; }
  function buildReceipt(selection, meta, observed) {
    selection = selection || {}; meta = meta || {};
    var version = typeof meta.version === 'string' && /^\d{1,6}\.\d{1,6}\.\d{1,6}$/.test(meta.version) ? meta.version : UNKNOWN;
    return {
      schema: 1, app: 'anf-spanish', version: version,
      platform: oneOf(meta.platform, ['web', 'native']),
      learner_report: {
        source: 'self-reported',
        reading: oneOf(selection.reading, ['finished', 'partly-read', 'not-tried']),
        audio: oneOf(selection.audio, ['heard', 'not-heard', 'not-tried']),
        level_fit: oneOf(selection.level_fit, ['too-easy', 'appropriate', 'too-hard', 'not-tried'])
      },
      progress_save: observed === 'aggregate-increased' ? 'aggregate-increased' : UNKNOWN,
      self_test: UNKNOWN, crash_status: UNKNOWN
    };
  }
  function gate() {
    try {
      var safe = root.AnFSpanishSafe;
      if (!safe || typeof safe.shouldPersist !== 'function' ||
          typeof safe.privateSessionGeneration !== 'function' || !safe.shouldPersist()) return null;
      var generation = safe.privateSessionGeneration();
      return Number.isSafeInteger(generation) && generation >= 0 ? generation : null;
    } catch (_) { return null; }
  }
  function totalSavedProgress(generation) {
    // Explicit tap only. No raw values, keys or story records leave this function.
    if (generation === null || gate() !== generation) return null;
    try {
      var storage = root.localStorage;
      var raw = storage.getItem(KEY);
      if (gate() !== generation) return null;
      var rows = raw === null ? {} : JSON.parse(raw);
      if (!rows || typeof rows !== 'object' || Array.isArray(rows)) return null;
      var total = 0;
      for (var id of Object.keys(rows)) {
        var row = rows[id];
        if (!row || typeof row !== 'object' || Array.isArray(row)) return null;
        var sentence = row.sentence;
        if (sentence === undefined) continue; // a bookmark alone
        if (!Number.isSafeInteger(sentence) || sentence < 0) return null;
        total += sentence;
        if (!Number.isSafeInteger(total)) return null;
      }
      return total;
    } catch (_) { return null; }
  }
  function mount() {
    var start = document.getElementById('learner-proof-start');
    var download = document.getElementById('learner-proof-export');
    if (!start || !download || start.dataset.bound) return;
    start.dataset.bound = '1';
    var status = document.getElementById('learner-proof-status');
    var read = document.getElementById('learner-proof-reading');
    var audio = document.getElementById('learner-proof-audio');
    var fit = document.getElementById('learner-proof-fit');
    var baseline = null;
    var revision = 0;
    function reset() {
      revision++;
      baseline = null;
      read.value = audio.value = fit.value = UNKNOWN;
      var blocked = gate() === null;
      start.disabled = download.disabled = read.disabled = audio.disabled = fit.disabled = blocked;
      status.textContent = blocked ? 'Private session or storage unavailable — no receipt can be exported.' :
        'Optional: begin a progress check before reading. Your verdict is self-reported.';
    }
    start.addEventListener('click', function () {
      var generation = gate(), rev = revision;
      if (generation === null) { reset(); return; }
      var total = totalSavedProgress(generation);
      if (revision !== rev || gate() !== generation) { reset(); return; }
      baseline = total === null ? null : { total: total, generation: generation };
      status.textContent = baseline ? 'Progress check started. Read or listen, then return here.' :
        'Progress check unavailable. You can still export a self-reported verdict.';
    });
    download.addEventListener('click', function () {
      var generation = gate(), rev = revision;
      if (generation === null) { reset(); return; }
      var observed = UNKNOWN;
      if (baseline && baseline.generation === generation) {
        var total = totalSavedProgress(generation);
        if (total !== null && total > baseline.total) observed = 'aggregate-increased';
      }
      if (revision !== rev || gate() !== generation) { reset(); return; }
      var receipt = buildReceipt({ reading: read.value, audio: audio.value, level_fit: fit.value },
        { version: root.AnFSpanishAutoUpdate && root.AnFSpanishAutoUpdate.CURRENT_VERSION,
          platform: root.__TAURI__ ? 'native' : 'web' }, observed);
      var url;
      try {
        var blob = new root.Blob([JSON.stringify(receipt, null, 2) + '\n'], { type: 'application/json' });
        url = root.URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url; a.download = 'anf-spanish-learning-proof.json';
        if (revision !== rev || gate() !== generation) { reset(); return; }
        document.body.appendChild(a);
        try { a.click(); } finally { a.remove(); }
        status.textContent = 'Local download requested. Nothing uploaded; saving the file is up to this device.';
      } catch (_) {
        status.textContent = 'Could not request a local file on this device.';
      } finally {
        if (url) root.setTimeout(function () { root.URL.revokeObjectURL(url); }, 1000);
      }
    });
    root.addEventListener('anf-private-session-change', reset);
    root.addEventListener('anf-spanish-private-entered', reset);
    root.addEventListener('anf-spanish-private-exited', reset);
    reset();
  }
  if (typeof module !== 'undefined') module.exports = { buildReceipt: buildReceipt };
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);

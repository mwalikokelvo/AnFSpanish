/* Full progress export / import — one versioned JSON file for every
   learner store the app keeps in localStorage, so progress can move
   to a new phone or survive a reinstall. Local only: the file is
   made and read on this device, nothing is uploaded.

   Allowlist, never a localStorage dump. Deliberately NOT exported:
   - 'anf-spanish-explain' — it can hold the user's own cloud API
     keys; keys never leave the device in a backup file.
   - Imported personal books (IndexedDB 'anf-spanish-books') — book
     text the user imported is not copied into a shareable file;
     re-import the book itself on the new device.
   - Session state, offline/PDF caches and audio (all re-creatable).
   Import validates strictly before anything changes: size cap, app
   and schema version, allowlisted stores only, bounded plain data,
   no __proto__ keys, checksum. The user sees a summary first and
   chooses merge or replace; applying is snapshot-then-write with
   rollback on any failure. */
(function (root) {
  'use strict';
  var FORMAT = 'anf-spanish-progress';
  var SCHEMA = 1;
  var LIMIT = 10 * 1024 * 1024; /* same cap as the vocabulary backup */
  /* store key -> expected top-level type ('raw' = plain string in
     localStorage, everything else is JSON there). */
  var STORES = {
    'anf-spanish-voice': 'raw',
    'anf-spanish-theme': 'string',
    'anf-spanish-reader-size': 'number',
    'anf-spanish-points': 'object',
    'anf-spanish-week': 'object',
    'anf-spanish-challenge': 'object',
    'anf-spanish-levels': 'object',
    'anf-spanish-lookups': 'object',
    'anf-spanish-stories': 'object',
    'anf-spanish-story-progress': 'object',
    'anf-spanish-graded': 'object',
    'anf-graded-library-v1': 'object',
    'anf-study-table-v1': 'object',
    'anf-spanish-series-verdict': 'object',
    'anf-spanish-lessons': 'object',
    'anf-spanish-grammar': 'object',
    'anf-spanish-learned': 'object',
    'anf-spanish-fsrs': 'object',
    'anf-spanish-cloze-srs': 'object',
    'anf-frequency-20-v1': 'object',
    'anf-spanish-third-student': 'object',
    'anf-spanish-explain-mastery-v1': 'object',
    'anf-spanish-podcast-ladder-v1': 'object',
    'anf-spanish-student-picks-v1': 'object',
    'anf-spanish-read-room-v1': 'object',
    'anf-spanish-experiment-loop-v1': 'object',
    'anf-spanish-sm2': 'object',
    'anf-spanish-hooks': 'object',
    'anf-spanish-activity': 'object',
    'anf-spanish-today': 'object',
    'anf-spanish-streaks': 'object',
    'anf-spanish-frames-daily': 'object',
    'anf-spanish-listen': 'object',
    'anf-spanish-thinking': 'object',
    'anf-spanish-gaplog': 'object',
    'anf-spanish-companion-v1': 'object',
    'anf-spanish-exposure-v1': 'object',
    'anf-spanish-free-reading-v1': 'object',
    'anf-spanish-reading-encounters-v1': 'object',
    'anf-spanish-retell-v1': 'object',
    'anf-spanish-comprehension-v1': 'object',
    'anf-spanish-starter': 'object',
    'anf-spanish-chains': 'array',
    'anf-spanish-selftalk': 'array',
    'anf-spanish-struggled': 'array',
    'anf-spanish-user-dict': 'array',
    'anf-pattern-drills-saved-v1': 'array',
    'anf-spanish-imported-deck-v1': 'array',
    'anf-spanish-saved-lines-v1': 'array',
    'anf-hook-planned-v3': 'object'
  };
  var EXCLUDES = ['cloud API keys', 'imported book text', 'your retell texts', 'caches and audio', 'earlier hook drill counts (privacy provenance unknown)'];

  function fail(msg) { throw new Error(msg); }
  function isObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }

  /* Bounded plain data only, rebuilt on null-prototype objects.
     '__proto__' is refused anywhere; 'constructor' stays legal data
     (it is a Spanish word and can be a real vocabulary-card key) —
     on a null-prototype object it is just a key. */
  function clean(v, depth, budget) {
    if (depth > 12 || --budget.n < 0) fail('This file is too deeply nested or too large inside.');
    if (v === null || typeof v === 'boolean') return v;
    if (typeof v === 'number') {
      if (!Number.isFinite(v)) fail('This file holds a number that is not real.');
      return v;
    }
    if (typeof v === 'string') {
      if (v.length > 50000) fail('This file holds a text entry that is too long.');
      return v;
    }
    if (Array.isArray(v)) {
      if (v.length > 20000) fail('This file holds a list that is too long.');
      return v.map(function (x) { return clean(x, depth + 1, budget); });
    }
    if (isObj(v)) {
      var keys = Object.keys(v);
      if (keys.length > 20000) fail('This file holds a section that is too large.');
      var out = Object.create(null);
      keys.forEach(function (k) {
        if (k === '__proto__' || k.length > 500) fail('This file holds a key that is not allowed.');
        out[k] = clean(v[k], depth + 1, budget);
      });
      return out;
    }
    fail('This file holds something that is not plain progress data.');
  }

  function hookCore() {
    var hp = root.ANF_HOOK_PLANNED;
    if (!hp && typeof require === 'function') hp = require('./hook-planned.js');
    if (!hp || !hp.validateProgress) fail('Hook drill count validation unavailable.');
    return hp;
  }
  function checkStore(key, v) {
    if (key === 'anf-hook-planned-v2') return hookCore().validateLegacyProgress(v);
    if (key === 'anf-hook-planned-v3') return hookCore().validateCurrentProgress(v);
    var want = STORES[key];
    if (want === 'raw') { if (v !== 'es' && v !== 'mx') fail('Bad voice setting.'); return v; }
    if (want === 'string') { if (['', 'dark', 'light'].indexOf(v) < 0) fail('Bad theme setting.'); return v; }
    if (want === 'number') {
      if (!Number.isFinite(v) || v < 16 || v > 30) fail('Bad reader size.');
      return v;
    }
    if (want === 'array' && !Array.isArray(v)) fail('Section ' + key + ' should be a list.');
    if (want === 'object' && !isObj(v)) fail('Section ' + key + ' should be a set of entries.');
    return clean(v, 0, { n: 500000 });
  }

  function canonical(v) {
    if (Array.isArray(v)) return '[' + v.map(canonical).join(',') + ']';
    if (isObj(v)) return '{' + Object.keys(v).sort().map(function (k) {
      return JSON.stringify(k) + ':' + canonical(v[k]);
    }).join(',') + '}';
    return JSON.stringify(v);
  }
  /* cyrb53 — catches a corrupted or edited file. It is an integrity
     check, not a signature; anyone can make a valid file on purpose,
     which is fine: import only ever writes allowlisted plain data. */
  function checksum(text) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0; i < text.length; i++) {
      var c = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16) + (h1 >>> 0).toString(16);
  }
  function seal(stores) { return checksum(canonical({ schemaVersion: SCHEMA, stores: stores })); }

  function exportProgress(storage, now) {
    var stores = Object.create(null), skipped = [];
    Object.keys(STORES).forEach(function (key) {
      var raw = storage.getItem(key);
      if (raw === null || raw === undefined) return;
      try { stores[key] = checkStore(key, STORES[key] === 'raw' ? raw : JSON.parse(raw)); }
      catch (e) { skipped.push(key); } /* one damaged store never blocks the rest */
    });
    if (storage.getItem('anf-hook-planned-v3') == null) {
      var legacyHook = storage.getItem('anf-hook-planned-v2');
      if (legacyHook !== null && legacyHook !== undefined) {
        try { stores['anf-hook-planned-v3'] = hookCore().validateProgress(checkStore('anf-hook-planned-v2', JSON.parse(legacyHook))); }
        catch (e) { skipped.push('anf-hook-planned-v2'); }
      }
    }
    return {
      skipped: skipped,
      file: {
        format: FORMAT, app: 'anf-spanish', schemaVersion: SCHEMA,
        exportedAt: new Date(now || Date.now()).toISOString(),
        excludes: EXCLUDES.slice(), stores: stores, checksum: seal(stores)
      }
    };
  }

  function parseProgress(text) {
    if (typeof text !== 'string' || text.length > LIMIT) fail('File exceeds 10 MiB.');
    var d;
    try { d = JSON.parse(text); } catch (e) { fail('That is not a progress file (unreadable JSON).'); }
    if (!isObj(d) || d.format !== FORMAT || d.app !== 'anf-spanish') {
      fail('That file is not an AnF Spanish progress backup.');
    }
    var allowed = ['format', 'app', 'schemaVersion', 'exportedAt', 'excludes', 'stores', 'checksum'];
    if (Object.keys(d).some(function (k) { return allowed.indexOf(k) < 0; })) {
      fail('This file holds sections this version does not know.');
    }
    if (!Number.isSafeInteger(d.schemaVersion) || d.schemaVersion < 1) fail('Bad schema version.');
    if (d.schemaVersion > SCHEMA) {
      fail('This backup was made by a newer version of the app — update the app first. Nothing was changed.');
    }
    if (d.exportedAt !== undefined && (typeof d.exportedAt !== 'string' || d.exportedAt.length > 64)) fail('Bad export date.');
    if (!isObj(d.stores)) fail('This backup has no progress sections.');
    var stores = Object.create(null);
    Object.keys(d.stores).forEach(function (key) {
      if (key === 'anf-hook-planned-v2') { stores[key] = checkStore(key, d.stores[key]); return; }
      if (!Object.prototype.hasOwnProperty.call(STORES, key)) {
        fail('This file tries to write a section that is not progress: ' + key);
      }
      stores[key] = checkStore(key, d.stores[key]);
    });
    if (typeof d.checksum !== 'string' || d.checksum !== seal(stores)) {
      fail('This file is corrupted or was edited after export (checksum does not match). Nothing was changed.');
    }
    if ('anf-hook-planned-v2' in stores) {
      var legacy = stores['anf-hook-planned-v2'];
      delete stores['anf-hook-planned-v2'];
      stores['anf-hook-planned-v3'] = stores['anf-hook-planned-v3']
        ? hookCore().mergeProgress(stores['anf-hook-planned-v3'], legacy) : hookCore().validateProgress(legacy);
    }
    return { exportedAt: d.exportedAt || '', stores: stores };
  }

  function countOf(v) { return Array.isArray(v) ? v.length : isObj(v) ? Object.keys(v).length : 1; }
  function summary(data) {
    var s = data.stores, lines = [];
    function add(key, label) { if (key in s && countOf(s[key])) lines.push(countOf(s[key]) + ' ' + label); }
    add('anf-spanish-fsrs', 'vocabulary cards');
    add('anf-spanish-cloze-srs', 'cloze recalls scheduled');
    add('anf-spanish-third-student', 'third-student re-asks scheduled');
    add('anf-spanish-explain-mastery-v1', 'explain-it-simply mastery + saved resources');
    add('anf-spanish-lessons', 'lesson entries');
    add('anf-spanish-grammar', 'grammar entries');
    add('anf-spanish-graded', 'graded stories started');
    add('anf-spanish-story-progress', 'stories in progress');
    add('anf-spanish-learned', 'learned words');
    add('anf-spanish-selftalk', 'self-talk entries');
    if (s['anf-hook-planned-v3']) lines.push(hookCore().doneCount(s['anf-hook-planned-v3']) + ' hook scenarios recalled');
    add('anf-spanish-user-dict', 'own dictionary words');
    add('anf-pattern-drills-saved-v1', 'pattern-drill words saved');
    if (s['anf-spanish-points'] && Number.isFinite(s['anf-spanish-points'].total)) {
      lines.push(s['anf-spanish-points'].total + ' points');
    }
    return { sections: Object.keys(s).length, lines: lines, exportedAt: data.exportedAt };
  }

  function deepMerge(cur, inc) {
    if (isObj(cur) && isObj(inc)) {
      var out = Object.create(null);
      Object.keys(cur).forEach(function (k) { out[k] = cur[k]; });
      Object.keys(inc).forEach(function (k) {
        out[k] = k in out ? deepMerge(out[k], inc[k]) : inc[k];
      });
      return out;
    }
    return inc; /* leaves and nested lists: the file wins */
  }
  function mergeStore(key, cur, inc) {
    if (key === 'anf-hook-planned-v3') return hookCore().mergeProgress(cur, inc);
    /* The free-reading log merges itself: deepMerge would let the
       file's sessions[] replace this device's wholesale, breaking
       the "merge keeps what is here" promise. The core loads before
       this file in the app; require is the Node verifier path. */
    if (key === 'anf-spanish-free-reading-v1') {
      var fr = root.AnFFreeReading;
      if ((!fr || !fr.merge) && typeof require === 'function') {
        try { fr = require('./free-reading.js'); } catch (e) { fr = null; }
      }
      if (fr && fr.merge) return fr.merge(cur, inc);
    }
    if (key === 'anf-spanish-explain-mastery-v1') {
      var mastery = root.ANF_EXPLAIN_MASTERY;
      if (!mastery && typeof require === 'function') mastery = require('./explain-mastery.js');
      var merged = deepMerge(cur, inc);
      var saved = [];
      (Array.isArray(cur.saved) ? cur.saved : []).concat(Array.isArray(inc.saved) ? inc.saved : []).forEach(function (id) {
        if (mastery && mastery.resourceById(id) && saved.indexOf(id) === -1) saved.push(id);
      });
      merged.saved = saved;
      return merged;
  }
    if (key === 'anf-spanish-podcast-ladder-v1' &&
        Array.isArray(cur.marks) && Array.isArray(inc.marks)) {
      // No historical episode IDs: retain existing multiplicity, append
      // only additional occurrences. Re-importing the same file is stable.
      var counts = Object.create(null), incoming = Object.create(null);
      var marks = cur.marks.slice();
      marks.forEach(function (m) { var c = canonical(m); counts[c] = (counts[c] || 0) + 1; });
      inc.marks.forEach(function (m) {
        var c = canonical(m);
        incoming[c] = (incoming[c] || 0) + 1;
        if (incoming[c] > (counts[c] || 0)) marks.push(m);
      });
      var joined = deepMerge(cur, inc);
      // Preserve stable within-day order, but older imported marks must
      // not become the current recommendation merely by being appended.
      joined.marks = marks.sort(function (a, b) {
        return String(a && a.date || '').localeCompare(String(b && b.date || ''));
      });
      return joined;
    }
    if (key === 'anf-spanish-experiment-loop-v1' &&
        (Array.isArray(cur.trials) || Array.isArray(inc.trials))) {
      // Legacy trials lack stable IDs. Union by maximum exact occurrence
      // count, preserving distinct same-day trials and repeat imports.
      var counts = Object.create(null), incoming = Object.create(null);
      var trials = Array.isArray(cur.trials) ? cur.trials.slice() : [];
      trials.forEach(function (t) { var c = canonical(t); counts[c] = (counts[c] || 0) + 1; });
      (Array.isArray(inc.trials) ? inc.trials : []).forEach(function (t) {
        var c = canonical(t);
        incoming[c] = (incoming[c] || 0) + 1;
        if (incoming[c] > (counts[c] || 0)) trials.push(t);
      });
      var joined = deepMerge(cur, inc);
      joined.trials = trials.sort(function (a, b) {
        return String(a && a.date || '').localeCompare(String(b && b.date || ''));
      });
      return joined;
    }
    if (Array.isArray(cur) && Array.isArray(inc)) {
      var seen = Object.create(null), out = [];
      cur.concat(inc).forEach(function (x) {
        var c = canonical(x);
        if (!seen[c]) { seen[c] = 1; out.push(x); }
      });
      return out;
    }
    return deepMerge(cur, inc);
  }

  /* Snapshot every allowlisted store first; any write failure rolls
     the whole thing back, so a half-imported profile cannot happen.
     Replace also clears allowlisted stores absent from the file —
     never keys outside the allowlist (API keys and books stay). */
  function applyProgress(storage, data, mode) {
    if (mode !== 'merge' && mode !== 'replace') fail('Choose merge or replace.');
    var before = Object.create(null);
    Object.keys(STORES).forEach(function (k) { before[k] = storage.getItem(k); });
    var legacyBefore = storage.getItem('anf-hook-planned-v2');
    // Count-only hook history cannot be merged against unreadable data.
    // Reject before writing anything; explicit Replace is a different choice.
    var hookBefore = before['anf-hook-planned-v3'];
    var hookBeforeKey = hookBefore == null ? 'anf-hook-planned-v2' : 'anf-hook-planned-v3';
    if ('anf-hook-planned-v3' in data.stores) {
      checkStore('anf-hook-planned-v3', data.stores['anf-hook-planned-v3']);
      if (mode === 'merge') {
        if (hookBefore == null) hookBefore = storage.getItem('anf-hook-planned-v2');
        if (hookBefore != null) {
          try { checkStore(hookBeforeKey, JSON.parse(hookBefore)); }
          catch (e) { fail('Existing hook drill counts are unreadable; Merge made no changes.'); }
        }
      }
    }
    try {
      Object.keys(STORES).forEach(function (key) {
        if (!(key in data.stores)) {
          if (mode === 'replace') {
            if (key === 'anf-hook-planned-v3') storage.removeItem('anf-hook-planned-v2');
            storage.removeItem(key);
          }
          return;
        }
        var value = data.stores[key];
        var curRaw = key === 'anf-hook-planned-v3' ? hookBefore : before[key];
        if (mode === 'merge' && curRaw !== null && curRaw !== undefined && STORES[key] !== 'raw') {
          try { value = checkStore(key, mergeStore(key, checkStore(key === 'anf-hook-planned-v3' ? hookBeforeKey : key, JSON.parse(curRaw)), value)); }
          catch (e) {
            if (key === 'anf-hook-planned-v3' || key === 'anf-spanish-experiment-loop-v1') throw e;
            value = data.stores[key];
          } /* other damaged current stores: file wins */
        }
        storage.setItem(key, STORES[key] === 'raw' ? value : JSON.stringify(value));
        /* v3 confirmed written: retire legacy v2 counts so they can
           never resurrect over the imported progress. */
        if (key === 'anf-hook-planned-v3') storage.removeItem('anf-hook-planned-v2');
      });
    } catch (e) {
      Object.keys(STORES).forEach(function (k) {
        try {
          if (before[k] === null || before[k] === undefined) storage.removeItem(k);
          else storage.setItem(k, before[k]);
        } catch (e2) { /* best effort; original error is reported */ }
      });
      try {
        if (legacyBefore === null || legacyBefore === undefined) storage.removeItem('anf-hook-planned-v2');
        else storage.setItem('anf-hook-planned-v2', legacyBefore);
      } catch (e2) { /* best effort; original error is reported */ }
      var restored = false;
      try {
        restored = Object.keys(STORES).every(function (k) { return storage.getItem(k) === before[k]; })
          && storage.getItem('anf-hook-planned-v2') === legacyBefore;
      } catch (e2) { /* storage unavailable: rollback cannot be confirmed */ }
      if (!restored) fail('Import failed and previous progress could not be fully confirmed restored. Keep your backup.');
      fail('Import failed and your previous progress was put back. (' + (e && e.message || e) + ')');
    }
    /* Replace removed these stores on purpose: record explicit
       delete intents so account sync propagates the deletion
       instead of resurrecting them. Absence alone never does. */
    if (mode === 'replace' && root.AnFAccountSync &&
        typeof root.AnFAccountSync.noteDeleteIntent === 'function') {
      Object.keys(STORES).forEach(function (key) {
        if (!(key in data.stores) && before[key] !== null &&
            before[key] !== undefined) {
          try { root.AnFAccountSync.noteDeleteIntent(storage, key); }
          catch (e) { /* not a syncable store: nothing to record */ }
        }
      });
    }
  }

  var api = { STORES: STORES, LIMIT: LIMIT, exportProgress: exportProgress,
    parseProgress: parseProgress, summary: summary, applyProgress: applyProgress };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.AnFProgressBackup = api;

  if (typeof document === 'undefined') return;
  function bind() {
    var $ = function (id) { return document.getElementById(id); };
    var status = $('progress-backup-status'), input = $('progress-file'), preview = $('progress-preview');
    if (!status || !input || !preview) return; /* older cached shell */
    try {
      if (sessionStorage.getItem('anf-spanish-progress-imported')) {
        sessionStorage.removeItem('anf-spanish-progress-imported');
        status.textContent = 'Progress imported. Everything below is from your backup file.';
      }
    } catch (e) {}
    $('progress-export').onclick = function () {
      try {
        var made = exportProgress(localStorage);
        var n = Object.keys(made.file.stores).length;
        if (!n && made.skipped.length) {
          status.textContent = 'No valid progress sections could be exported. Skipped damaged sections: ' + made.skipped.join(', ') + '. Keep your existing backup.';
          return;
        }
        var text = JSON.stringify(made.file, null, 2);
        if (text.length > LIMIT) { status.textContent = 'Your progress is too large for one backup file (over 10 MiB).'; return; }
        var link = document.createElement('a');
        link.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
        link.download = 'anf-spanish-progress.json';
        link.click();
        setTimeout(function () { URL.revokeObjectURL(link.href); }, 30000);
        status.textContent = n
          ? 'Exported ' + n + ' progress sections. API keys and imported book text are never included.' +
            (made.skipped.length ? ' Skipped damaged sections: ' + made.skipped.join(', ') + '.' : '')
          : 'No progress on this device yet — the file is an empty backup.';
      } catch (e) { status.textContent = 'Could not export: ' + e.message; }
    };
    $('progress-import').onclick = function () { input.click(); };
    var pending = null;
    input.onchange = async function () {
      var file = input.files[0];
      input.value = '';
      preview.hidden = true; pending = null;
      if (!file) return;
      try {
        if (file.size > LIMIT) { status.textContent = 'File exceeds 10 MiB. Nothing was changed.'; return; }
        pending = parseProgress(new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer()));
        var s = summary(pending);
        $('progress-preview-text').textContent =
          'Backup' + (s.exportedAt ? ' from ' + s.exportedAt.slice(0, 10) : '') + ': ' +
          s.sections + ' sections' + (s.lines.length ? ' — ' + s.lines.join(', ') : ' (empty)') +
          '. Merge keeps what is here and adds the file (the file wins where both have the same entry). ' +
          'Replace makes this device match the file exactly. API keys and imported books are never touched. ' +
          'Tip: export this device first if you might want it back.';
        preview.hidden = false;
        status.textContent = 'File checked. Nothing has changed yet — choose below.';
      } catch (e) { status.textContent = e.message; }
    };
    function go(mode) {
      if (!pending) return;
      try {
        applyProgress(localStorage, pending, mode);
        try { sessionStorage.setItem('anf-spanish-progress-imported', '1'); } catch (e) {}
        location.reload(); /* every module re-reads its store */
      } catch (e) { status.textContent = e.message; preview.hidden = true; pending = null; }
    }
    $('progress-merge').onclick = function () { go('merge'); };
    $('progress-replace').onclick = function () { go('replace'); };
    $('progress-cancel').onclick = function () {
      pending = null; preview.hidden = true; status.textContent = 'Import cancelled. Nothing was changed.';
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})(typeof window !== 'undefined' ? window : globalThis);

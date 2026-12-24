/* Free Reading — a gentle timer and a log the reader controls.
   Canonical copy: this file in AnF Spanish (schema in
   docs/free-reading.md). The core is deliberately language-free so
   the same file can land in a sister reading app in its own PR;
   the repos share no package and this is not a shared library.
   Language extras (a level, say) travel in an opaque meta object.

   Rules this module exists to keep:
   - It writes ONLY its own store. It never touches the automatic
     exposure counter, points, streaks, badges or reading progress,
     so logged minutes can never be double-counted or become a quota,
     and abandoning a book loses nothing.
   - A session is capped at 120 minutes (same honesty cap as the
     exposure counter). Nothing auto-submits: a timer found running
     after the tab was killed is OFFERED back, never assumed, and a
     clock that went backwards discards the timer, never logs
     negative minutes.
   - On-device only; no network, no quiz gate, no score. */
(function (root) {
  'use strict';
  var KEY = 'anf-spanish-free-reading-v1';
  var SCHEMA = 1;
  var CAP_MIN = 120;
  var MAX_SESSIONS = 1000;
  var MAX_FOLDED_KEYS = 5000;
  var TITLE_MAX = 120;
  var OUTCOMES = ['finished', 'abandoned', 'stopped'];
  /* One shelf vocabulary everywhere: the statuses a sitting can end
     in are the statuses a book can be put on, by hand, with no
     sitting and no minutes. "Set aside" is the shelf word for the
     stored 'abandoned' — same status, kinder label, no new schema.
     There is no count to reach: a shelf says where a book rests,
     never how many should rest anywhere. */
  var SHELF = [
    { status: 'reading', label: 'Reading' },
    { status: 'finished', label: 'Finished' },
    { status: 'abandoned', label: 'Set aside' }
  ];

  function empty() { return { v: SCHEMA, active: null, sessions: [], shelf: {}, monthly: {}, folded: [] }; }
  function str(v, max) { return typeof v === 'string' ? v.slice(0, max) : ''; }
  function isObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function dayKey(ms) {
    var d = new Date(ms);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') +
      '-' + String(d.getDate()).padStart(2, '0');
  }
  function clampMinutes(m) {
    m = Math.round(Number(m));
    if (!isFinite(m) || m < 1) return 0;
    return Math.min(m, CAP_MIN);
  }
  /* Opaque, shallow, string-valued extras only — the core never
     learns what a "level" is. */
  function cleanMeta(meta) {
    if (!isObj(meta)) return undefined;
    var out = {};
    Object.keys(meta).slice(0, 8).forEach(function (k) {
      if (k === '__proto__') return;
      if (typeof meta[k] === 'string') out[str(k, 40)] = str(meta[k], 40);
    });
    return Object.keys(out).length ? out : undefined;
  }
  function cleanItem(item) {
    if (!isObj(item) || !str(item.itemId, 200) || !str(item.title, TITLE_MAX).trim()) return null;
    var out = { itemId: str(item.itemId, 200), kind: str(item.kind, 40) || 'manual',
      title: str(item.title, TITLE_MAX).trim() };
    var meta = cleanMeta(item.meta);
    if (meta) out.meta = meta;
    return out;
  }

  /* Identity of a sitting: its id plus its facts. Exact copies and
     same-id copies whose facts agree (even if a title drifted) share
     a key; a same-id collision with different facts does not. When a
     sitting folds into monthly its key is kept in folded[], so a
     backup that still lists it can never add its minutes a second
     time. Keys are capped (newest kept): honest limit below. */
  function sessionKey(x) {
    return x.id + '\n' + x.day + '\n' + x.itemId + '\n' + x.minutes + '\n' + x.outcome;
  }
  function cleanFolded(list) {
    var out = [], seen = Object.create(null);
    (Array.isArray(list) ? list : []).forEach(function (k) {
      if (typeof k !== 'string' || !k || k.length > 400 || seen[k]) return;
      seen[k] = 1; out.push(k);
    });
    return out.slice(-MAX_FOLDED_KEYS);
  }

  /* Damaged or foreign data becomes an empty log, never a crash and
     never invented minutes. Unknown fields are dropped. */
  function normalize(raw) {
    var s = empty();
    if (!isObj(raw) || raw.v !== SCHEMA) return s;
    if (isObj(raw.active)) {
      var a = cleanItem(raw.active);
      if (a && isFinite(raw.active.startedAt) && raw.active.startedAt > 0) {
        a.startedAt = raw.active.startedAt;
        a.plannedMin = clampMinutes(raw.active.plannedMin) || 10;
        s.active = a;
      }
    }
    s.folded = cleanFolded(raw.folded);
    var seenSessions = Object.create(null);
    s.folded.forEach(function (k) { seenSessions[k] = 1; });
    (Array.isArray(raw.sessions) ? raw.sessions : []).forEach(function (x) {
      var it = isObj(x) && cleanItem(x);
      var minutes = it && clampMinutes(x.minutes);
      if (!it || !minutes || OUTCOMES.indexOf(x.outcome) < 0 ||
          !/^\d{4}-\d{2}-\d{2}$/.test(x.day || '')) return;
      it.id = str(x.id, 80) || (x.day + '-' + s.sessions.length);
      it.day = x.day; it.minutes = minutes; it.outcome = x.outcome;
      it.manual = x.manual === true;
      /* Already folded into monthly, or a duplicate copy in the same
         data: its minutes are counted once, never again. */
      if (seenSessions[sessionKey(it)]) return;
      seenSessions[sessionKey(it)] = 1;
      s.sessions.push(it);
    });
    if (isObj(raw.shelf)) Object.keys(raw.shelf).forEach(function (k) {
      var e = raw.shelf[k];
      if (k !== '__proto__' && isObj(e) &&
          ['reading', 'finished', 'abandoned'].indexOf(e.status) >= 0) {
        s.shelf[str(k, 200)] = { status: e.status,
          updatedAt: isFinite(e.updatedAt) ? e.updatedAt : 0 };
      }
    });
    if (isObj(raw.monthly)) Object.keys(raw.monthly).forEach(function (k) {
      var e = raw.monthly[k];
      if (/^\d{4}-\d{2}$/.test(k) && isObj(e)) {
        s.monthly[k] = { minutes: Math.max(0, Math.round(Number(e.minutes)) || 0),
          sessions: Math.max(0, Math.round(Number(e.sessions)) || 0) };
      }
    });
    /* Over the cap the oldest fold into monthly (never a plain slice,
       which would silently lose their minutes from every total). */
    s.sessions.sort(byDayId);
    prune(s);
    return s;
  }
  function byDayId(a, b) {
    return a.day < b.day ? -1 : a.day > b.day ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  }
  /* Backup merge for this store. The generic backup merge lets the
     file win nested lists, which would silently delete this device's
     sessions — so the log merges itself: sessions union by id (an id
     collision with different contents keeps both, told apart
     canonically; exact copies dedupe, so re-importing the same file
     changes nothing), shelf keeps the later updatedAt, a timer
     running here beats the file's, and folded monthly totals take
     the per-month max. Folded session keys union too, and a listed
     sitting whose key is folded on either side is dropped — its
     minutes already live in monthly, so re-importing a backup from
     before the fold changes nothing instead of inventing minutes
     every time. Honest limits: (1) if both devices folded different
     history into the same month, the per-month max undercounts that
     month's folded part (monthly keeps totals, not per-sitting
     minutes, so the keys cannot rebuild the sum); (2) only the
     newest 5,000 folded keys are kept, so re-importing a backup
     older than that could recount sittings whose keys were dropped.
     Sessions still listed never lose. */
  function merge(current, incoming) {
    var cur = normalize(current), inc = normalize(incoming), out = empty();
    out.active = cur.active || inc.active;
    /* Seed from every folded key on both sides before the cap, so a
       sitting folded here but still listed in the file (or the
       reverse) is never re-added in this merge. */
    var seen = Object.create(null);
    cur.folded.concat(inc.folded).forEach(function (k) { seen[k] = 1; });
    out.folded = cleanFolded(cur.folded.concat(inc.folded));
    cur.sessions.concat(inc.sessions).forEach(function (x) {
      if (seen[sessionKey(x)]) return;
      seen[sessionKey(x)] = 1;
      out.sessions.push(x);
    });
    out.sessions.sort(byDayId);
    [cur, inc].forEach(function (side) {
      Object.keys(side.shelf).forEach(function (k) {
        if (!out.shelf[k] || side.shelf[k].updatedAt >= out.shelf[k].updatedAt) {
          out.shelf[k] = side.shelf[k];
        }
      });
      Object.keys(side.monthly).forEach(function (k) {
        var m = out.monthly[k] = out.monthly[k] || { minutes: 0, sessions: 0 };
        m.minutes = Math.max(m.minutes, side.monthly[k].minutes);
        m.sessions = Math.max(m.sessions, side.monthly[k].sessions);
      });
    });
    prune(out);
    return out;
  }

  function manualItem(title) {
    title = str(title, TITLE_MAX).trim();
    if (!title) return null;
    var slug = title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'book';
    return { itemId: 'manual:' + slug, kind: 'manual', title: title };
  }

  function start(state, item, plannedMin, now) {
    var it = cleanItem(item);
    if (!it) return null;
    it.startedAt = now;
    it.plannedMin = clampMinutes(plannedMin) || 10;
    state.active = it;
    state.shelf[it.itemId] = { status: 'reading', updatedAt: now };
    return it;
  }

  /* What a found timer means. 'backwards' discards it here, so no
     caller can log from it; anything else is only an offer. */
  function assess(state, now) {
    var a = state.active;
    if (!a) return null;
    if (now < a.startedAt) { state.active = null; return { status: 'backwards' }; }
    var elapsed = Math.floor((now - a.startedAt) / 60000);
    return { status: elapsed >= a.plannedMin ? 'time-up' : 'running',
      active: a, elapsedMin: elapsed, plannedMin: a.plannedMin,
      cappedMin: clampMinutes(Math.max(elapsed, 1)) };
  }

  /* Beyond ~1,000 sessions the oldest fold into per-month totals, so
     the log stays small and totals stay true. */
  function prune(state) {
    if (!Array.isArray(state.folded)) state.folded = [];
    while (state.sessions.length > MAX_SESSIONS) {
      var x = state.sessions.shift();
      var m = state.monthly[x.day.slice(0, 7)] =
        state.monthly[x.day.slice(0, 7)] || { minutes: 0, sessions: 0 };
      m.minutes += x.minutes; m.sessions += 1;
      if (state.folded.indexOf(sessionKey(x)) < 0) state.folded.push(sessionKey(x));
    }
    state.folded = state.folded.slice(-MAX_FOLDED_KEYS);
  }

  /* The only way minutes enter the log: the reader chose them.
     item defaults to the active timer (which is then cleared);
     manual entries pass their own item and leave a timer alone. */
  function log(state, minutes, outcome, now, item, manual) {
    var it = cleanItem(item || state.active);
    minutes = clampMinutes(minutes);
    if (!it || !minutes || OUTCOMES.indexOf(outcome) < 0) return null;
    it.id = now + '-' + state.sessions.length;
    it.day = dayKey(now); it.minutes = minutes; it.outcome = outcome;
    it.manual = manual === true;
    state.sessions.push(it);
    prune(state);
    state.shelf[it.itemId] = {
      status: outcome === 'stopped' ? 'reading' : outcome, updatedAt: now };
    if (!item) state.active = null;
    return it;
  }

  function discard(state) { state.active = null; }

  /* Shelf by hand: put a book on Reading / Finished / Set aside
     without logging a sitting. Only the shelf entry moves — no
     minutes, no session, no total — so marking a book finished
     can never become a quota or rewrite the log. Passing no
     status takes the book off the shelf again (place and history
     stay). Returns false for anything outside the vocabulary. */
  function shelfStatus(state, itemId) {
    var e = state && state.shelf && state.shelf[str(itemId, 200)];
    return e && SHELF.some(function (s) { return s.status === e.status; })
      ? e.status : null;
  }
  function shelfLabel(status) {
    var hit = SHELF.filter(function (s) { return s.status === status; })[0];
    return hit ? hit.label : '';
  }
  function setShelf(state, itemId, status, now) {
    var id = str(itemId, 200);
    if (!state || !isObj(state.shelf) || !id || id === '__proto__' ||
        id === 'constructor' || id === 'prototype') return false;
    if (!status) { delete state.shelf[id]; return true; }
    if (!shelfLabel(status)) return false;
    state.shelf[id] = { status: status, updatedAt: isFinite(now) ? now : 0 };
    return true;
  }
  /* After a successful imported-book removal, a matching unfinished
     timer must not put the missing book back on the shelf. Keep logged
     sittings and any unrelated timer. Return whether a timer was discarded. */
  function removeImportedShelf(state, itemId) {
    if (!setShelf(state, itemId, null)) return false;
    if (!state.active || state.active.kind !== 'imported' ||
        state.active.itemId !== itemId) return false;
    discard(state);
    return true;
  }
  /* Finished and set-aside books rest below the ones still being
     read: demoted in a suggestion list, never removed from it —
     a re-read is always allowed. Stable: shelf order is kept
     inside each half. Items carry their shelf id as .id. */
  function shelfDemoted(status) {
    return status === 'finished' || status === 'abandoned';
  }
  function sortByShelf(items, shelf) {
    var list = (items || []).slice();
    var rank = function (it) {
      var e = it && shelf && shelf[str(it.id, 200)];
      return shelfDemoted(e && e.status) ? 1 : 0;
    };
    return list.map(function (it, i) { return { it: it, i: i }; })
      .sort(function (a, b) {
        return rank(a.it) - rank(b.it) || a.i - b.i;
      })
      .map(function (x) { return x.it; });
  }

  /* Descriptive only: minutes, sittings, how books ended. No streak,
     no target, no percentage of anything. Week = Monday-first, the
     same boundary the exposure counter uses, so the two labelled
     lines at least cover the same days — they are still never summed. */
  function summarize(state, now) {
    var d = new Date(now);
    var monday = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    var weekStart = dayKey(monday.getTime());
    monday.setDate(monday.getDate() + 7);
    var weekEnd = dayKey(monday.getTime()); /* exclusive: a future-dated sitting is not this week */
    var out = { weekMinutes: 0, weekSessions: 0, totalMinutes: 0, totalSessions: 0,
      finished: 0, abandoned: 0, reading: 0, recent: [] };
    Object.keys(state.monthly).forEach(function (k) {
      out.totalMinutes += state.monthly[k].minutes;
      out.totalSessions += state.monthly[k].sessions;
    });
    state.sessions.forEach(function (x) {
      out.totalMinutes += x.minutes; out.totalSessions += 1;
      if (x.day >= weekStart && x.day < weekEnd) { out.weekMinutes += x.minutes; out.weekSessions += 1; }
    });
    Object.keys(state.shelf).forEach(function (k) {
      var st = state.shelf[k].status;
      if (st in out) out[st] += 1;
    });
    out.recent = state.sessions.slice(-5).reverse();
    return out;
  }

  function load(storage) {
    try { return normalize(JSON.parse(storage.getItem(KEY))); } catch (e) { return empty(); }
  }
  function save(storage, state) {
    try { storage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* full/blocked: log stays in memory */ }
  }

  /* A timer action starts from durable state, not a mutable UI cache.
     Refuse failed reads and changed timers; a failed write never publishes
     a candidate as the current state. No new fields in the backup. */
  function readDurable(storage) {
    try {
      var raw = storage.getItem(KEY);
      var parsed = raw === null ? empty() : JSON.parse(raw);
      if (!isObj(parsed) || parsed.v !== SCHEMA) return { ok: false };
      return { ok: true, state: normalize(parsed) };
    } catch (e) { return { ok: false }; }
  }
  function sameActive(a, b) {
    return JSON.stringify(a || null) === JSON.stringify(b || null);
  }
  function transact(storage, expectedActive, allowed, mutate) {
    if (!allowed()) return { ok: false, reason: 'private' };
    var read = readDurable(storage);
    if (!read.ok) return { ok: false, reason: 'read' };
    var candidate = read.state;
    if (!sameActive(candidate.active, expectedActive)) return { ok: false, reason: 'stale' };
    var value = mutate(candidate);
    if (!value) return { ok: false, reason: 'invalid' };
    if (!allowed()) return { ok: false, reason: 'private' };
    try { storage.setItem(KEY, JSON.stringify(candidate)); }
    catch (e) { return { ok: false, reason: 'write' }; }
    return { ok: true, value: value, state: candidate };
  }
  var api = { KEY: KEY, SCHEMA: SCHEMA, CAP_MIN: CAP_MIN, MAX_SESSIONS: MAX_SESSIONS, MAX_FOLDED_KEYS: MAX_FOLDED_KEYS,
    empty: empty, normalize: normalize, merge: merge, manualItem: manualItem, start: start,
    assess: assess, log: log, discard: discard, summarize: summarize,
    SHELF: SHELF, shelfStatus: shelfStatus, shelfLabel: shelfLabel,
    setShelf: setShelf, removeImportedShelf: removeImportedShelf, shelfDemoted: shelfDemoted, sortByShelf: sortByShelf,
    clampMinutes: clampMinutes, dayKey: dayKey, load: load, save: save };
    setShelf: setShelf, shelfDemoted: shelfDemoted, sortByShelf: sortByShelf,
    clampMinutes: clampMinutes, dayKey: dayKey, load: load, save: save,
    readDurable: readDurable, sameActive: sameActive, transact: transact };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.AnFFreeReading = api;
})(typeof window !== 'undefined' ? window : globalThis);

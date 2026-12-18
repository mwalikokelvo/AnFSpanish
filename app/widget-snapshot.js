/* Home-screen widget snapshot — the shared Always&Forever contract, v1.
   Original code. The web layer owns the real data (WebView localStorage);
   a native widget cannot and must not scrape that store. Instead the app
   writes this small, deliberate snapshot into app-private native storage
   and the widget reads only it. Counts, dates and due epochs only: no word
   lists, no dictionary or imported-book text, nothing personal, no network.
   AnF / AnFBooks should reuse this envelope (version, app, generatedAt,
   date, then app fields) and the render-time honesty rules in derive(),
   with their own privacy call — see docs/home-screen-widget.md. */
(function (root) {
  'use strict';
  var VERSION = 1;
  var MAX_DUE_EPOCHS = 20000; /* the deck backup cap; ~280 KB worst case */
  var MAX_BYTES = 512 * 1024; /* the Rust writer and the widget agree */
  function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function count(v, cap) {
    v = Math.floor(Number(v));
    return isFinite(v) && v > 0 ? Math.min(v, cap || 1000000) : 0;
  }
  function dateKey(v) {
    return typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : '';
  }
  function localKey(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') +
      '-' + String(d.getDate()).padStart(2, '0');
  }
  function yesterdayKey(now) {
    var d = new Date(now);
    /* Calendar arithmetic, not now-86400000: DST days are 23/25 hours. */
    return localKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1));
  }
  /* stores: plain objects exactly as kept in localStorage. Corrupt or
     missing stores become honest empties, never invented numbers. */
  function build(stores, now) {
    stores = obj(stores);
    now = isFinite(Number(now)) ? Number(now) : Date.now();
    var s = obj(stores.streaks), t = obj(stores.today), p = obj(stores.points),
        c = obj(stores.challenge), deck = obj(stores.fsrs);
    var epochs = [];
    Object.keys(deck).forEach(function (k) {
      var due = deck[k] && Number(deck[k].due);
      if (isFinite(due) && due > 0) epochs.push(Math.floor(due));
    });
    epochs.sort(function (a, b) { return a - b; });
    var steps = obj(t.steps);
    /* Field order matters to the Rust writer's cheap prefix check:
       version first, then app. Keep it. */
    return {
      version: VERSION,
      app: 'anf-spanish',
      generatedAt: Math.floor(now),
      date: localKey(new Date(now)),
      streaks: {
        lastVisit: dateKey(s.lastVisit), attend: count(s.attend, 36500),
        lastRetrieval: dateKey(s.lastRetrieval), retrieval: count(s.retrieval, 36500)
      },
      totalWords: Object.keys(deck).length,
      /* Epochs, not a due count: the widget recounts at render time, so
         words keep becoming due honestly while the app stays closed. */
      dueEpochs: epochs.slice(0, MAX_DUE_EPOCHS),
      dueEpochsTruncated: epochs.length > MAX_DUE_EPOCHS,
      today: { date: dateKey(t.date),
        stepsDone: [1, 2, 3].filter(function (n) { return !!steps[n]; }).length,
        stepsTotal: 3 },
      points: { date: dateKey(p.date), today: count(p.today), total: count(p.total, 100000000) },
      challenge: { date: dateKey(c.date), done: !!c.done, score: count(c.score, 10000) }
    };
  }
  function streakState(last, days, today, yesterday) {
    if (!last || !days) return { status: 'none', days: 0 };
    if (last === today) return { status: 'alive', days: days };
    if (last === yesterday) return { status: 'at-risk', days: days };
    return { status: 'ended', days: 0 }; /* a dead streak is never shown alive */
  }
  /* Render-time rules. SpanishWidgetProvider.java implements these same
     rules; change both together. Returns null for anything that is not a
     v1 snapshot, so the widget shows its honest empty state. */
  function derive(snap, now) {
    if (!snap || snap.version !== VERSION || snap.app !== 'anf-spanish' ||
        !isFinite(Number(snap.generatedAt)) || !dateKey(snap.date)) return null;
    now = isFinite(Number(now)) ? Number(now) : Date.now();
    var today = localKey(new Date(now)), yesterday = yesterdayKey(now);
    var s = obj(snap.streaks), epochs = Array.isArray(snap.dueEpochs) ? snap.dueEpochs : [];
    var due = 0;
    epochs.forEach(function (e) { if (isFinite(Number(e)) && Number(e) <= now) due++; });
    /* Date-scoped numbers only when the snapshot itself is from today.
       Yesterday's steps must never pose as today's; a stale snapshot
       says today is not started, with the Updated footer as the truth. */
    var fresh = snap.date === today;
    var t = obj(snap.today), p = obj(snap.points), c = obj(snap.challenge);
    return {
      generatedAt: Number(snap.generatedAt), snapshotDate: snap.date, fresh: fresh,
      attend: streakState(dateKey(s.lastVisit), count(s.attend, 36500), today, yesterday),
      retrieval: streakState(dateKey(s.lastRetrieval), count(s.retrieval, 36500), today, yesterday),
      totalWords: count(snap.totalWords, 1000000), due: due,
      dueAtLeast: !!snap.dueEpochsTruncated && due >= epochs.length && epochs.length > 0,
      stepsDone: fresh ? (t.date === today ? count(t.stepsDone, 3) : 0) : null,
      stepsTotal: 3,
      pointsToday: fresh ? (p.date === today ? count(p.today) : 0) : null,
      challengeDone: fresh && c.date === today && !!c.done
    };
  }
  var api = { VERSION: VERSION, MAX_BYTES: MAX_BYTES, MAX_DUE_EPOCHS: MAX_DUE_EPOCHS,
    build: build, derive: derive, localKey: localKey, yesterdayKey: yesterdayKey };
  if (typeof module !== 'undefined') module.exports = api;
  root.AnFWidgetSnapshot = api;
})(typeof window !== 'undefined' ? window : globalThis);

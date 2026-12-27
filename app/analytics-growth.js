/* Analytics growth — see your reading and words add up, honestly.
   Original Always&Forever slice: the activity calendar shades each
   day by how much was actually recorded that day, a This Month line
   sums reviewed cards and newly saved words, and a 30-day view shows
   the deck growing from the dated "added" evidence each card already
   carries. Backfilled days (marked active from older dated evidence,
   with no counts) stay the lightest shade and say so. Nothing here
   invents a number: no dated evidence means the card says that
   instead of drawing a flat line as an achievement, and no line
   claims fluency or a level — it only describes what happened.
   Pure logic only, exported for verify-analytics-growth.js; the DOM
   lives in renderAnalytics (app.js), which owns the stores. This
   file makes no network calls and stores nothing. */
(function (root) {
  'use strict';

  var DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dateKey(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function parseKey(key) {
    if (!DAY_RE.test(String(key))) return null;
    var p = String(key).split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    /* Reject impossible dates (2026-02-30 rolls over in Date). */
    if (dateKey(d) !== key) return null;
    return d;
  }
  function shiftKey(key, days) {
    var d = parseKey(key);
    if (!d) return null;
    d.setDate(d.getDate() + days);
    return dateKey(d);
  }
  function num(v) {
    return (typeof v === 'number' && isFinite(v) && v > 0) ? Math.floor(v) : 0;
  }

  /* One day's recorded activity. `count` sums the numeric kinds the
     app records (visit, reading, cards, review, speaking); the
     backfilled flag is evidence a day was active, never a count.
     Level 0 = nothing recorded, 1 = backfilled-only or a single
     recorded action (lightest), then 2-3, 4-7, 8+ recorded actions. */
  function dayIntensity(entry) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      return { count: 0, level: 0, backfilled: false };
    }
    var count = 0;
    Object.keys(entry).forEach(function (k) {
      if (k !== 'backfilled') count += num(entry[k]);
    });
    var backfilled = entry.backfilled === true && count === 0;
    var level = 0;
    if (backfilled || count === 1) level = 1;
    else if (count >= 2 && count <= 3) level = 2;
    else if (count >= 4 && count <= 7) level = 3;
    else if (count >= 8) level = 4;
    return { count: count, level: level, backfilled: backfilled };
  }

  function activeKeys(activity) {
    if (!activity || typeof activity !== 'object') return [];
    return Object.keys(activity).filter(function (k) {
      return parseKey(k) && dayIntensity(activity[k]).level > 0;
    }).sort();
  }

  /* Longest run of consecutive active days inside one YYYY-MM month.
     A run that started last month counts only its days in this month;
     the label in the UI says "best run this month", nothing more. */
  function bestRunInMonth(activity, monthPrefix, today) {
    var best = 0, run = 0, prev = null;
    activeKeys(activity).forEach(function (k) {
      if (k.slice(0, 7) !== monthPrefix || (today && k > today)) { run = 0; prev = null; return; }
      run = (prev && shiftKey(prev, 1) === k) ? run + 1 : 1;
      prev = k;
      if (run > best) best = run;
    });
    return best;
  }

  /* Words saved in a month, from each card's own added timestamp.
     Cards without a usable timestamp are not guessed into a month. */
  function addedKey(card) {
    if (!card || typeof card.added !== 'number' || !isFinite(card.added) || card.added <= 0) return null;
    var key = dateKey(new Date(card.added));
    return parseKey(key) ? key : null;
  }

  function addedInMonth(cards, monthPrefix, today) {
    var n = 0;
    (cards || []).forEach(function (c) {
      var k = addedKey(c);
      if (!k) return;
      if (k.slice(0, 7) === monthPrefix && (!today || k <= today)) n++;
    });
    return n;
  }

  /* This Month: cards reviewed (graded) and words newly saved, summed
     from the same stores the rest of Analytics reads, plus the best
     active-day run and how many days were active. Future-dated
     entries in the month are ignored — they have not happened. */
  function monthSummary(activity, cards, today) {
    var month = String(today).slice(0, 7);
    var reviewed = 0, reading = 0, active = 0;
    if (activity && typeof activity === 'object') {
      Object.keys(activity).forEach(function (k) {
        if (k.slice(0, 7) !== month || !parseKey(k) || k > today) return;
        var e = activity[k];
        if (dayIntensity(e).level > 0) active++;
        if (e && typeof e === 'object') {
          reviewed += num(e.cards);
          reading += num(e.reading);
        }
      });
    }
    return {
      month: month,
      reviewed: reviewed,
      reading: reading,
      learned: addedInMonth(cards, month, today),
      activeDays: active,
      bestRun: bestRunInMonth(activity, month, today)
    };
  }

  /* Cumulative deck size over the last `days` days (today included),
     from dated added evidence only. `baseline` is dated cards added
     before the window; `undated` cards exist but carry no usable
     added date, so they are named, never plotted. hasEvidence is
     false when no card has a date at all — the honest empty state. */
  function vocabGrowth(cards, today, days) {
    days = (typeof days === 'number' && days > 0) ? Math.floor(days) : 30;
    var start = shiftKey(today, -(days - 1));
    var perDay = {}, baseline = 0, undated = 0, dated = 0;
    (cards || []).forEach(function (c) {
      var k = addedKey(c);
      if (!k || k > today) { undated++; return; } /* future stamp: not evidence yet */
      dated++;
      if (k < start) baseline++;
      else perDay[k] = (perDay[k] || 0) + 1;
    });
    var points = [], total = baseline;
    for (var i = 0; i < days; i++) {
      var key = shiftKey(start, i);
      total += perDay[key] || 0;
      points.push({ day: key, added: perDay[key] || 0, total: total });
    }
    return {
      points: points,
      baseline: baseline,
      undated: undated,
      dated: dated,
      total: total,
      addedInWindow: total - baseline,
      hasEvidence: dated > 0
    };
  }

  /* The one next thing, from what is actually waiting: due practice
     first, then new words, then reading. Never a scold, never a
     streak threat — just the smallest useful step. */
  function nextAction(counts, todayCount) {
    counts = counts || {};
    if (num(counts.practice) > 0) {
      return { kind: 'practice', n: num(counts.practice),
        label: 'Review ' + num(counts.practice) + ' due card' + (num(counts.practice) === 1 ? '' : 's') };
    }
    if (num(counts.fresh) > 0) {
      return { kind: 'learn', n: num(counts.fresh),
        label: 'Learn ' + num(counts.fresh) + ' new word' + (num(counts.fresh) === 1 ? '' : 's') + ' from your stories' };
    }
    if (!num(todayCount)) {
      return { kind: 'read', n: 0, label: 'Read one story — a few lines count' };
    }
    return { kind: 'read', n: 0, label: 'Keep reading — pick the next story' };
  }

  var api = {
    dayIntensity: dayIntensity,
    activeKeys: activeKeys,
    bestRunInMonth: bestRunInMonth,
    monthSummary: monthSummary,
    vocabGrowth: vocabGrowth,
    nextAction: nextAction,
    shiftKey: shiftKey,
    parseKey: parseKey
  };
  root.ANF_ANALYTICS_GROWTH = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

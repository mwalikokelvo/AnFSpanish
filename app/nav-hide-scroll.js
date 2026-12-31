/* Bottom-nav hide on fast scroll (original Always&Forever code).
 *
 * The 8-tab bar slides away only on a sustained fast scroll down, so
 * reading gets the full screen; it returns on scroll up, slow scroll,
 * scroll stop, near the top, keyboard focus inside the bar, or any
 * open sheet. Under prefers-reduced-motion it never auto-hides.
 *
 * Pure decision core (createState/decide/show) is node-tested in
 * tools/test-nav-hide-scroll.js; the DOM wiring below only feeds it
 * samples and toggles one class. No tracking, no network.
 *
 * Accessibility note: the hidden bar is translated off-screen and
 * pointer-events:none, but it is NOT aria-hidden/inert — tabbing to
 * it reveals it via :focus-within (style.css) and the focusin hook,
 * so keyboard and screen-reader users never lose the sections. */
(function (root) {
  'use strict';

  var TOP_Y = 80;          /* at/above this scroll depth: always shown */
  var MIN_HIDE_Y = 140;    /* never hide in the first screenful-ish */
  var FAST_V = 0.65;        /* px/ms smoothed velocity that may hide */
  var SLOW_V = 0.4;       /* px/ms at/below which a hidden bar returns */
  var FAST_RUN_PX = 56;    /* sustained fast-down distance before hide */
  var UP_RUN_PX = 6;       /* up distance that reveals (jitter-proof) */
  var MAX_STEP_PX = 240;   /* bigger single-step dy is a jump, not a flick */
  var MAX_GAP_MS = 250;    /* longer sample gap: stale velocity, rebase */
  var STOP_MS = 220;       /* no scroll event this long = stopped: show */

  function createState() {
    return { hidden: false, lastY: null, lastT: null,
             velocity: 0, fastRun: 0, upRun: 0 };
  }

  function show(state) {
    state.hidden = false;
    state.velocity = 0;
    state.fastRun = 0;
    state.upRun = 0;
    return state;
  }

  /* decide(state, sample) -> state (mutated). Sample:
     { y, t, reducedMotion, focusWithin, sheetOpen } — y in px
     (clamped >= 0 here), t in ms (any monotonic clock). */
  function decide(state, sample) {
    var y = Math.max(0, Number(sample && sample.y) || 0);
    var t = Number(sample && sample.t);
    if (!isFinite(t)) t = state.lastT || 0;

    /* Hard show conditions win over every velocity reading. */
    if ((sample && (sample.reducedMotion || sample.focusWithin ||
                    sample.sheetOpen)) || y <= TOP_Y) {
      show(state);
      state.lastY = y; state.lastT = t;
      return state;
    }

    if (state.lastY === null || state.lastT === null) {
      state.lastY = y; state.lastT = t;
      return state;
    }

    var dy = y - state.lastY;
    var dt = t - state.lastT;
    state.lastY = y; state.lastT = t;

    /* A jump (anchor, find-in-page, programmatic scroll, restore) or
       a stale baseline after a pause must never hide the bar: the
       user did not flick, and velocity over such a step is fiction. */
    if (dt <= 0 || dt > MAX_GAP_MS || Math.abs(dy) > MAX_STEP_PX) {
      show(state);
      state.lastY = y; state.lastT = t;
      return state;
    }

    if (dy < 0) {
      state.upRun += -dy;
      state.fastRun = 0;
      state.velocity = 0;
      if (state.upRun >= UP_RUN_PX) show(state);
      state.lastY = y; state.lastT = t;
      return state;
    }
    if (dy === 0) return state; /* stop timer in the wiring reveals */

    state.upRun = 0;
    var v = dy / dt;
    /* Smooth so one fast frame inside a slow drag cannot hide, and
       one slow frame inside a flick cannot flicker it back. */
    state.velocity = state.velocity === 0 ? v
      : state.velocity * 0.55 + v * 0.45;

    if (state.velocity >= FAST_V) {
      state.fastRun += dy;
      if (state.fastRun >= FAST_RUN_PX && y > MIN_HIDE_Y) {
        state.hidden = true;
      }
    } else {
      state.fastRun = 0;
      /* Slow scroll reveals; the FAST_V..SLOW_V band keeps the
         current state (hysteresis, no threshold flicker). A bar
         that is already shown simply stays shown when slow. */
      if (state.velocity <= SLOW_V) state.hidden = false;
    }
    return state;
  }

  var api = { createState: createState, decide: decide, show: show,
    TOP_Y: TOP_Y, MIN_HIDE_Y: MIN_HIDE_Y, FAST_V: FAST_V,
    SLOW_V: SLOW_V, FAST_RUN_PX: FAST_RUN_PX, UP_RUN_PX: UP_RUN_PX,
    MAX_STEP_PX: MAX_STEP_PX, MAX_GAP_MS: MAX_GAP_MS, STOP_MS: STOP_MS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.AnFNavHideScroll = api;

  /* ---------- DOM wiring (browser only) ---------- */
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  function init() {
    var nav = document.querySelector('.bottomnav');
    if (!nav) return;
    var state = createState();
    var rafPending = false;
    var stopTimer = null;
    var motion = window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

    function sheetOpen() {
      var sheet = document.getElementById('sheet');
      return !!((sheet && !sheet.hidden) ||
        document.body.classList.contains('bs-open') ||
        document.querySelector('.bs-scrim'));
    }
    function apply() {
      nav.classList.toggle('nav-hidden', state.hidden);
    }
    function reveal() {
      show(state);
      state.lastY = Math.max(0, window.scrollY || 0);
      state.lastT = null; /* next sample rebases, never hides */
      apply();
    }
    function sample() {
      rafPending = false;
      decide(state, {
        y: window.scrollY || 0,
        t: (window.performance && performance.now)
          ? performance.now() : Date.now(),
        reducedMotion: !!(motion && motion.matches),
        focusWithin: nav.contains(document.activeElement),
        sheetOpen: sheetOpen()
      });
      apply();
    }

    window.addEventListener('scroll', function () {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(sample);
      }
      /* Stop = show, even mid-page after a flick. */
      if (stopTimer) clearTimeout(stopTimer);
      stopTimer = setTimeout(reveal, STOP_MS);
    }, { passive: true });

    /* Focus or a tap inside the bar, a sheet opening, rotation, or
       returning to the tab all bring the bar back at once — none of
       them waits for the next scroll sample. */
    nav.addEventListener('focusin', reveal);
    nav.addEventListener('click', reveal, true);
    window.addEventListener('resize', reveal);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) reveal();
    });
    if (motion && motion.addEventListener) {
      motion.addEventListener('change', reveal);
    }
    if (typeof MutationObserver !== 'undefined') {
      var watcher = new MutationObserver(function (records) {
        for (var i = 0; i < records.length; i++) {
          var r = records[i];
          if (r.type === 'attributes' && sheetOpen()) { reveal(); return; }
          for (var j = 0; j < r.addedNodes.length; j++) {
            var n = r.addedNodes[j];
            if (n.nodeType === 1 && n.classList &&
                n.classList.contains('bs-scrim')) { reveal(); return; }
          }
        }
      });
      var sheet = document.getElementById('sheet');
      if (sheet) watcher.observe(sheet,
        { attributes: true, attributeFilter: ['hidden'] });
      watcher.observe(document.body,
        { attributes: true, attributeFilter: ['class'], childList: true });
    }
    reveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);

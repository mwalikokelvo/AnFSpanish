/* Diplomat drill — learn the way the old Foreign Service Institute
   courses worked, without pretending a phone replaces the school.
   Original dialogue and drills written for this app (formal usted
   register, as a first meeting deserves). The historic FSI courses
   themselves are NOT bundled: they are large, dated, and were built
   for six hours of supervised class a day plus tape work. Instead
   this module (a) runs the same core loop here — press play, repeat
   out loud in the gap, grammar after, one lesson tonight — and
   (b) links out to the free public copies and plays audio files the
   user downloaded themselves, locally, never uploaded.
   Mounts in More → Tools & settings (owner Jan 1: home is one next step). No app.js dependency;
   it only reads the voice-choice key app.js writes. Device voice is
   a bonus — every step also works silently with the repeat timer. */
(function (root) {
  'use strict';

  var LESSON = {
    id: 'lesson-one',
    title: 'Lesson one: a first meeting',
    minutes: 10,
    lines: [
      { es: 'Buenos días.', en: 'Good morning.', say: 'BWEH-nohs DEE-ahs' },
      { es: 'Buenos días. ¿Cómo está usted?', en: 'Good morning. How are you? (formal)', say: 'KOH-moh ehs-TAH oos-TEHD' },
      { es: 'Muy bien, gracias. ¿Y usted?', en: 'Very well, thanks. And you?', say: 'mwee BYEHN, GRAH-syahs. ee oos-TEHD' },
      { es: 'Bien, gracias. Soy Ana.', en: 'Well, thanks. I am Ana.', say: 'BYEHN, GRAH-syahs. soy AH-nah' },
      { es: 'Mucho gusto. Soy Carlos.', en: 'Pleased to meet you. I am Carlos.', say: 'MOO-choh GOOS-toh. soy KAR-lohs' },
      { es: 'El gusto es mío. ¿De dónde es usted?', en: 'The pleasure is mine. Where are you from?', say: 'ehl GOOS-toh ehs MEE-oh. deh DOHN-deh ehs oos-TEHD' },
      { es: 'Soy de México. ¿Y usted?', en: 'I am from Mexico. And you?', say: 'soy deh MEH-hee-koh. ee oos-TEHD' },
      { es: 'Soy de España. Hasta luego.', en: 'I am from Spain. See you later.', say: 'soy deh ehs-PAH-nyah. AHS-tah LWEH-goh' },
      { es: 'Hasta luego. Que tenga un buen día.', en: 'See you later. Have a good day.', say: 'AHS-tah LWEH-goh. keh TEHN-gah oon bwehn DEE-ah' }
    ],
    grammarAfter: [
      'Usted is the formal “you” — the register of a first meeting, an elder, an official. Tú is for friends; you will meet it everywhere else in this app.',
      '¿Cómo está usted? uses estar (how you are right now); ¿De dónde es usted? uses ser (where you are from, a lasting fact). Same person, two different “to be” verbs — Spanish insists on the difference.',
      'Que tenga un buen día is a wish, so tenga takes the subjunctive shape. Do not study it tonight; just say the whole chunk until it is automatic. Grammar after, exactly as the old courses ordered it.'
    ],
    blanks: [
      { q: '¿Cómo ___ usted?', a: 'está', why: 'How you are right now takes estar: está.' },
      { q: 'Mucho ___. Soy Carlos.', a: 'gusto', why: 'Mucho gusto is one fixed chunk: pleased to meet you.' },
      { q: 'Soy ___ México.', a: 'de', why: 'Origin takes de: soy de México.' },
      { q: 'Que ___ un buen día.', a: 'tenga', why: 'A wish takes tenga — say it as a chunk tonight.' }
    ]
  };

  /* The historic Spanish shelf, named honestly. Counts and shapes
     from the public course indexes; nothing here is bundled. */
  var COURSES = [
    { name: 'Spanish Basic Course', shape: '55 units, 4 volumes, audio + student text', note: 'The long classroom course (first printed 1957). Built for a trained native-speaking instructor, six class hours a day, plus tape practice — use it as drill material, not as a solo promise.' },
    { name: 'Spanish Programmatic Course', shape: 'About 50 units, 2 volumes, self-study tapes', note: 'The one actually designed for working alone with recordings before class.' },
    { name: 'Spanish FAST Course', shape: 'Short familiarisation course', note: 'A fast survival pass, not the full Basic road.' },
    { name: 'Spanish Headstart — Latin America / Puerto Rico / Spain', shape: 'Three regional starter courses', note: 'Pick the region you will actually land in.' }
  ];

  var LINKS = [
    { label: 'Yojik FSI index (the site shown in the video)', url: 'https://fsi-languages.yojik.eu/languages/fsi.html' },
    { label: 'FSI Spanish Basic — free course index', url: 'https://www.fsi-language-courses.org/fsi-spanish-basic-course/' },
    { label: 'Internet Archive — Spanish Basic student text (1961)', url: 'https://archive.org/details/Fsi-SpanishBasicCourse-StudentText' },
    { label: 'U.S. State Dept — Foreign Language Training & timelines', url: 'https://2017-2021.state.gov/foreign-language-training/' }
  ];

  /* FSI difficulty categories for English speakers, target ILR 3
     (professional working proficiency). Current State Dept figures
     as checked Dec 2026: Spanish moved to 30 weeks / 690 class
     hours; older pages still print 24 weeks / 600. Both are named
     in the UI so nobody plans on a stale number. */
  var CATEGORIES = [
    { n: 1, weeks: '24–30', hours: '552–690', langs: 'Spanish (690), French (690), Italian, Portuguese, Dutch, Danish, Norwegian, Romanian, Swedish' },
    { n: 2, weeks: '36', hours: '828', langs: 'German, Haitian Creole, Indonesian, Malay, Swahili' },
    { n: 3, weeks: '44', hours: '1,012', langs: 'Russian, Greek, Turkish, Hindi, Hebrew, Finnish, Thai, Vietnamese and ~30 more' },
    { n: 4, weeks: '88', hours: '2,200', langs: 'Arabic, Cantonese, Mandarin, Japanese, Korean' }
  ];
  var SPANISH_HOURS = 690;

  function planHours(minutesPerDay, totalHours) {
    var mins = Math.max(1, Math.min(600, Number(minutesPerDay) || 0));
    var total = Number(totalHours) || SPANISH_HOURS;
    var days = Math.ceil(total * 60 / mins);
    return { minutesPerDay: mins, totalHours: total, days: days,
             weeks: Math.round(days / 7 * 10) / 10,
             years: Math.round(days / 365 * 100) / 100 };
  }

  function unitProgress(units) {
    var done = 0;
    for (var i = 1; i <= 55; i++) if (units && units[i]) done++;
    return { done: done, total: 55, pct: Math.round(done / 55 * 100) };
  }
  var VOLUMES = [ [1, 15], [16, 30], [31, 45], [46, 55] ];

  var KEY = 'anf-spanish-diplomat-v1';
  function privacy() {
    var safe = root.AnFSpanishSafe;
    try {
      return { persist: !!(safe && safe.shouldPersist()),
        generation: safe ? safe.privateSessionGeneration() : -1 };
    } catch (e) { return { persist: false, generation: -1 }; }
  }

  function voiceLang() {
    var v = null;
    try { v = root.localStorage && root.localStorage.getItem('anf-spanish-voice'); } catch (e) { v = null; }
    return v === 'es' ? 'es-ES' : v === 'ar' ? 'es-AR' : 'es-MX';
  }
  function speak(text, rate, localOnly, onDone) {
    if (!root.speechSynthesis || !root.SpeechSynthesisUtterance) return false;
    try {
      root.speechSynthesis.cancel();
      var u = new root.SpeechSynthesisUtterance(text);
      u.lang = localOnly ? 'es-MX' : voiceLang(); u.rate = rate || 0.92;
      var vs = root.speechSynthesis.getVoices ? root.speechSynthesis.getVoices() : [];
      if (localOnly) vs = vs.filter(function (v) { return v.localService === true; });
      for (var i = 0; i < vs.length; i++) {
        if (vs[i].lang && vs[i].lang.replace('_', '-').toLowerCase() === u.lang.toLowerCase()) { u.voice = vs[i]; break; }
      }
      if (!u.voice) for (var j = 0; j < vs.length; j++) {
        if (vs[j].lang && vs[j].lang.toLowerCase().indexOf('es') === 0) { u.voice = vs[j]; break; }
      }
      if (localOnly && !u.voice) return false;
      var fired = false;
      function finish(ok) { if (!fired) { fired = true; if (onDone) onDone(ok); } }
      u.onend = function () { finish(true); };
      u.onerror = function () { finish(false); };
      root.speechSynthesis.speak(u);
      /* Some engines never fire onend; never strand the learner. */
      setTimeout(function () { finish(false); }, Math.max(2500, text.length * 160));
      return true;
    } catch (e) { return false; }
  }
  function stopAudio() {
    try { if (root.speechSynthesis) root.speechSynthesis.cancel(); } catch (e) { /* bonus only */ }
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function btn(label, fn) {
    var b = el('button', 'btn', label); b.type = 'button';
    b.addEventListener('click', fn); return b;
  }

  function section(card, title) {
    var d = el('details'); d.style.margin = '14px 0';
    var sum = el('summary', null, title);
    sum.style.cursor = 'pointer'; sum.style.fontWeight = '600'; sum.style.minHeight = '48px';
    d.appendChild(sum); card.appendChild(d); return d;
  }
  function mount(forcePrivate) {
    if (document.getElementById('diplomat-drill')) return;
    var host = document.getElementById('diplomat-host') || document.getElementById('view-more') || document.body;
    var mode = privacy();
    var persist = mode.persist && forcePrivate !== true;
    var disposed = false;
    var state = {};
    if (persist) {
      try { state = JSON.parse(root.localStorage.getItem(KEY) || '{}') || {}; }
      catch (e) { persist = false; state = {}; }
    }
    if (typeof state !== 'object' || Array.isArray(state)) state = {};
    function current() {
      if (disposed) return false;
      var now = privacy();
      if (disposed) return false;
      if (now.generation !== mode.generation || (persist && !now.persist)) {
        reset(true); return false;
      }
      return true;
    }
    function save() {
      if (!current() || !persist) return;
      try { root.localStorage.setItem(KEY, JSON.stringify(state)); }
      catch (e) { reset(true); }
    }
    state.said = state.said || {}; state.units = state.units || {};
    state.days = state.days || [];

    function guarded(fn) { return function () { if (current()) return fn.apply(this, arguments); }; }
    function button(label, fn) { return btn(label, guarded(fn)); }
    function change(node, event, fn) { node.addEventListener(event, guarded(fn)); }
    var card = el('section', 'card diplomat-drill'); card.id = 'diplomat-drill';
    card.setAttribute('aria-label', 'Diplomat drill: one lesson tonight');
    card.appendChild(el('p', 'kicker', 'Diplomat drill · free, like the old FSI courses'));
    card.appendChild(el('h3', null, 'One lesson tonight'));
    card.appendChild(el('p', 'muted small',
      'The U.S. Foreign Service Institute trains diplomats before they live abroad. ' +
      'Its old courses are free online for anybody — audio plus workbook. Here is that ' +
      'same loop, original lines: do not worry about the whole course — press play, repeat out loud in the gap, grammar after. ' +
      'No diplomat salary at the end. A language, yes — if the lessons keep happening.'));

    var status = el('p', 'muted small'); status.setAttribute('role', 'status');
    var receipt = el('p', 'gloss');
    function refreshReceipt() {
      var said = LESSON.lines.filter(function (_, i) { return state.said[i]; }).length;
      var up = unitProgress(state.units);
      receipt.textContent = 'Tonight: ' + said + '/' + LESSON.lines.length + ' lines marked said out loud (self-reported)' +
        (state.days.length ? ' · lesson finished on ' + state.days.length + ' day' + (state.days.length > 1 ? 's' : '') : '') +
        ' · Basic Course units ' + up.done + '/55 (' + up.pct + '%)';
    }

    /* --- the lesson: play, gap, repeat --- */
    var hideBox = el('label', 'muted small');
    var hide = document.createElement('input'); hide.type = 'checkbox';
    hideBox.appendChild(hide);
    hideBox.appendChild(document.createTextNode(' Hide the Spanish (recall mode)'));
    card.appendChild(hideBox);

    var list = el('ol', 'diplomat-lines');
    var lineEls = [];
    LESSON.lines.forEach(function (line, i) {
      var li = el('li');
      var es = el('p', 'gloss', line.es);
      var meta = el('p', 'muted small', line.en + ' · say: ' + line.say);
      var gap = el('span', 'muted small', '');
      var controls = el('div');
      controls.appendChild(button('Play', function () { playLine(i, 0.92); }));
      controls.appendChild(button('Slow', function () { playLine(i, 0.65); }));
      var saidBtn = button(state.said[i] ? 'Said it ✓' : 'I said it out loud', function () {
        state.said[i] = !state.said[i];
        saidBtn.textContent = state.said[i] ? 'Said it ✓' : 'I said it out loud';
        maybeFinish(); save(); if (current()) refreshReceipt();
      });
      controls.appendChild(saidBtn); controls.appendChild(gap);
      li.appendChild(es); li.appendChild(meta); li.appendChild(controls);
      list.appendChild(li);
      lineEls.push({ es: es, gap: gap });
    });
    card.appendChild(list);
    change(hide, 'change', function () {
      lineEls.forEach(function (x) { x.es.style.visibility = hide.checked ? 'hidden' : ''; });
    });

    var gapTimer = null, runToken = 0;
    function repeatGap(i, seconds, next, token) {
      var left = seconds;
      lineEls[i].gap.textContent = ' Your turn — repeat out loud… ' + left;
      clearInterval(gapTimer);
      gapTimer = setInterval(function () {
        if (!current() || token !== runToken) return;
        left--;
        if (left <= 0) {
          clearInterval(gapTimer);
          lineEls[i].gap.textContent = '';
          if (next) next();
        } else lineEls[i].gap.textContent = ' Your turn — repeat out loud… ' + left;
      }, 1000);
    }
    function playLine(i, rate, next, token) {
      if (token == null) { halt(); token = runToken; }
      if (!current() || token !== runToken) return;
      status.textContent = '';
      function done(ok) {
        if (!current() || token !== runToken) return;
        if (!ok) status.textContent = 'No confirmed device voice — read the line aloud yourself, then use the gap.';
        repeatGap(i, ok ? 4 : 5, next, token);
      }
      if (!speak(LESSON.lines[i].es, rate, !persist, done)) done(false);
    }
    function halt() {
      runToken++; stopAudio(); clearInterval(gapTimer); clearInterval(resumeTimer);
      if (player) player.pause();
      lineEls.forEach(function (x) { x.gap.textContent = ''; });
    }
    var runBtn = button('Play whole lesson (hands-free)', function () {
      halt();
      var i = 0, token = runToken;
      (function step() {
        if (!current() || token !== runToken) return;
        if (i >= LESSON.lines.length) { status.textContent = 'Lesson practice finished. Now mark the lines you actually said.'; return; }
        playLine(i, 0.92, function () { i++; step(); }, token);
      })();
    });
    var stopBtn = button('Stop', function () {
      halt(); status.textContent = 'Stopped.';
    });
    var runRow = el('div'); runRow.appendChild(runBtn); runRow.appendChild(stopBtn);
    card.appendChild(runRow);
    card.appendChild(status);

    function maybeFinish() {
      var all = LESSON.lines.every(function (_, i) { return state.said[i]; });
      if (!all) return;
      var now = new Date(); var today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
      if (state.days.indexOf(today) === -1) state.days.push(today);
      status.textContent = 'Lesson one done — every line said out loud. That is the whole method: ' +
        'one lesson tonight, again tomorrow. Grammar notes are below, now that your mouth knows the lines.';
    }

    /* --- workbook: grammar after + blanks --- */
    var wb = section(card, 'Workbook — grammar after, not before');
    LESSON.grammarAfter.forEach(function (g) { wb.appendChild(el('p', 'muted small', g)); });
    LESSON.blanks.forEach(function (b) {
      var row = el('div');
      row.appendChild(el('span', null, b.q + ' '));
      var input = document.createElement('input');
      input.type = 'text'; input.setAttribute('aria-label', 'Fill the blank: ' + b.q);
      input.autocomplete = 'off';
      var verdict = el('span', 'muted small', '');
      row.appendChild(input);
      row.appendChild(button('Check', function () {
        var got = input.value.trim().toLowerCase();
        var bare = function (x) { return x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
        verdict.textContent = got === b.a ? ' ✓ ' + b.why
          : bare(got) === bare(b.a) ? ' Right word — now write the accent: ' + b.a + '. ' + b.why
          : ' Not yet — ' + b.why;
      }));
      row.appendChild(verdict);
      wb.appendChild(row);
    });

    /* --- your own downloaded FSI audio, played locally --- */
    var own = section(card, 'Your downloaded course audio');
    own.appendChild(el('p', 'muted small',
      'Manual step: these tapes are not downloaded inside the app yet, because ' +
      'per-file licence checks are still owed. Download a free FSI tape from the ' +
      'external links below, then open it here. The file stays on ' +
      'this device — nothing is uploaded. Pause, repeat in the gap, resume.'));
    var file = document.createElement('input');
    file.type = 'file'; file.accept = 'audio/*';
    file.setAttribute('aria-label', 'Open a downloaded course audio file');
    var player = document.createElement('audio'); player.controls = true;
    player.style.width = '100%';
    var objUrl = null, resumeTimer = null;
    change(player, 'error', function () { status.textContent = 'That file would not play here — try an MP3 from the course download.'; });
    change(file, 'change', function () {
      if (!file.files || !file.files[0]) return;
      if (objUrl) URL.revokeObjectURL(objUrl);
      objUrl = URL.createObjectURL(file.files[0]);
      player.src = objUrl;
      status.textContent = 'Loaded “' + file.files[0].name + '” locally. Press play, repeat out loud.';
    });
    var audioRow = el('div');
    audioRow.appendChild(button('Pause & repeat (5s)', function () {
      if (!player.src) { status.textContent = 'Open a downloaded audio file first.'; return; }
      halt();
      var token = runToken, left = 5;
      status.textContent = 'Your turn — repeat out loud… ' + left;
      clearInterval(resumeTimer);
      resumeTimer = setInterval(function () {
        if (!current() || token !== runToken) return;
        left--;
        if (left <= 0) { clearInterval(resumeTimer); status.textContent = ''; player.play(); }
        else status.textContent = 'Your turn — repeat out loud… ' + left;
      }, 1000);
    }));
    [0.75, 1].forEach(function (r) {
      audioRow.appendChild(button(r + '×', function () { player.playbackRate = r; }));
    });
    var loopBox = el('label', 'muted small');
    var loop = document.createElement('input'); loop.type = 'checkbox';
    change(loop, 'change', function () { player.loop = loop.checked; });
    loopBox.appendChild(loop);
    loopBox.appendChild(document.createTextNode(' Loop this tape'));
    audioRow.appendChild(loopBox);
    own.appendChild(file); own.appendChild(player); own.appendChild(audioRow);

    /* --- the free shelf + links --- */
    var shelf = section(card, 'The free FSI Spanish shelf + free links');
    COURSES.forEach(function (c) {
      shelf.appendChild(el('p', 'muted small', c.name + ' — ' + c.shape + '. ' + c.note));
    });
    shelf.appendChild(el('p', 'muted small',
      'Honest fine print: these are old U.S. government courses, generally public domain in ' +
      'the United States; that does not cover every file a fan site adds, and the language ' +
      'and examples are dated. Free and deep, not modern and effortless.'));
    var linkList = el('ul');
    LINKS.forEach(function (l) {
      var li = el('li'); var a = el('a', null, l.label + ' — manual, opens external site ↗');
      a.href = l.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      li.appendChild(a); linkList.appendChild(li);
    });
    shelf.appendChild(linkList);

    /* --- 55-unit tracker --- */
    var tracker = section(card, 'Basic Course tracker — 55 units');
    VOLUMES.forEach(function (vol, vi) {
      var row = el('details', 'fsi-volume');
      var vsum = el('summary', null, 'Volume ' + (vi + 1) + ' · Units ' + vol[0] + '–' + vol[1]);
      vsum.style.minHeight = '48px'; vsum.style.cursor = 'pointer';
      row.appendChild(vsum);
      for (var u = vol[0]; u <= vol[1]; u++) (function (unit) {
        var b = button(String(unit), function () {
          state.units[unit] = !state.units[unit];
          b.setAttribute('aria-pressed', state.units[unit] ? 'true' : 'false');
          b.style.fontWeight = state.units[unit] ? 'bold' : '';
          b.style.textDecoration = state.units[unit] ? 'line-through' : '';
          save(); if (current()) refreshReceipt();
        });
        b.style.minWidth = '48px'; b.style.minHeight = '48px'; b.style.margin = '3px';
        b.setAttribute('aria-label', 'Unit ' + unit + ' done');
        b.setAttribute('aria-pressed', state.units[unit] ? 'true' : 'false');
        if (state.units[unit]) { b.style.fontWeight = 'bold'; b.style.textDecoration = 'line-through'; }
        row.appendChild(b);
      })(u);
      tracker.appendChild(row);
    });

    /* --- honest hours planner --- */
    var hoursSec = section(card, 'How long, honestly? (FSI timelines)');
    hoursSec.appendChild(el('p', 'muted small',
      'FSI timelines target professional working proficiency (ILR 3) for English speakers in ' +
      'full-time small classes. Spanish is currently listed at 30 weeks / 690 class hours ' +
      '(older pages: 24 weeks / 600). One lesson tonight is the start, not the shortcut.'));
    CATEGORIES.forEach(function (c) {
      hoursSec.appendChild(el('p', 'muted small',
        'Category ' + c.n + ': ' + c.weeks + ' weeks · ' + c.hours + ' class hours — ' + c.langs));
    });
    var minsRow = el('div');
    minsRow.appendChild(el('span', null, 'Minutes a day: '));
    var mins = document.createElement('input');
    mins.type = 'number'; mins.min = '1'; mins.max = '600';
    mins.value = state.mins || 20;
    mins.setAttribute('aria-label', 'Minutes of study a day');
    var planOut = el('p', 'gloss');
    function refreshPlan() {
      var p = planHours(mins.value, SPANISH_HOURS);
      state.mins = p.minutesPerDay;
      planOut.textContent = p.minutesPerDay + ' min/day → 690 hours in about ' + p.days +
        ' days (' + p.weeks + ' weeks, ' + p.years + ' years). Daily beats heroic.';
    }
    change(mins, 'change', function () { refreshPlan(); save(); });
    minsRow.appendChild(mins);
    hoursSec.appendChild(minsRow); hoursSec.appendChild(planOut);
    refreshPlan();

    /* --- what language would you pick? --- */
    var pickRow = el('div');
    pickRow.appendChild(el('span', null, 'What language would you pick next? '));
    var pick = document.createElement('input');
    pick.type = 'text'; pick.value = state.pick || '';
    pick.setAttribute('aria-label', 'Language you would pick next');
    pick.placeholder = 'e.g. Portuguese';
    change(pick, 'change', function () { state.pick = pick.value.trim(); save(); });
    pickRow.appendChild(pick);
    card.appendChild(pickRow);

    card.appendChild(receipt);
    refreshReceipt();

    var anchor = document.getElementById('home-loop');
    if (anchor && anchor.parentNode === host) host.insertBefore(card, anchor.nextSibling);
    else host.appendChild(card);
    function reset(force) {
      if (disposed) return;
      disposed = true;
      root.removeEventListener('anf-spanish-private-entered', entered);
      root.removeEventListener('anf-private-session-change', changed);
      halt();
      if (objUrl) URL.revokeObjectURL(objUrl);
      card.remove();
      mount(force);
    }
    function entered() { reset(true); }
    function changed() { reset(false); }
    if (typeof root.addEventListener === 'function') {
      root.addEventListener('anf-spanish-private-entered', entered);
      root.addEventListener('anf-private-session-change', changed);
    }
  }

  root.DiplomatDrill = {
    LESSON: LESSON, COURSES: COURSES, LINKS: LINKS, CATEGORIES: CATEGORIES,
    SPANISH_HOURS: SPANISH_HOURS, VOLUMES: VOLUMES,
    planHours: planHours, unitProgress: unitProgress,
    mount: mount, stopAudio: stopAudio
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);

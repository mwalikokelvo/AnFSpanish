/* Podcast ladder — four external Spanish podcasts as listening rungs.
   Catalogue facts checked 2026-12-23 against each show's public RSS
   feed (episode counts, median length, transcript tags). Levels are
   honest estimates, not the video claim: Easy Spanish podcast is
   B1-B2 in practice, so the A2->B1 step has a real gap. No audio,
   transcript or artwork is bundled — links only, opened by the
   learner. Log lives in localStorage on this device; fresh install
   starts empty; this file makes no network calls.
   Method per episode: listen blind, read transcript where free,
   shadow one minute, retell in own words. Practice marks are self-reported, not measured proficiency. */
(function (root) {
  'use strict';

  var RUNGS = [
    { id: 'immersive', name: 'Immersive Spanish', claimed: 'A1 → A2',
      honest: 'A1–A2, English-supported story voyage',
      episodes: 115, medianMin: 15, cadence: 'about weekly',
      transcript: 'Patreon (paid); none in RSS',
      accent: 'Spain story settings, English narration',
      feed: 'https://feeds.simplecast.com/ayz2pQMG',
      page: 'https://bleav.com/shows/immersive-spanish/',
      job: 'Vocabulary and phrases inside a sound-designed story.' },
    { id: 'easy', name: 'Easy Spanish podcast', claimed: 'A2 → B1',
      honest: 'B1–B2 in practice — expect a jump from rung 1',
      episodes: 286, medianMin: 23, cadence: 'weekly',
      transcript: 'Members only (paid); none in RSS',
      accent: 'Mixed Mexico / Colombia / Spain hosts',
      feed: 'https://feeds.fireside.fm/easyspanish/rss',
      page: 'https://www.easyspanish.fm',
      job: 'Everyday conversation confidence at natural speed.' },
    { id: 'intermediate', name: 'Intermediate Spanish Podcast',
      claimed: 'B1 → B2', honest: 'B1–B2, clear single host',
      episodes: 272, medianMin: 20, cadence: 'weekly',
      transcript: 'Free on Buzzsprout for many episodes',
      accent: 'Spain (César, Valencia)',
      feed: 'https://rss.buzzsprout.com/2381323.rss',
      page: 'https://www.buzzsprout.com/2381323',
      job: 'Detailed topics and vocabulary with a free transcript.' },
    { id: 'advanced', name: 'Advanced Spanish Podcast',
      claimed: 'B2 → C1', honest: 'B2–C1, real-speed guests',
      episodes: 111, medianMin: 34, cadence: 'about twice a month',
      transcript: 'Free on Buzzsprout for some episodes',
      accent: 'Spain, varied guests',
      feed: 'https://rss.buzzsprout.com/2531655.rss',
      page: 'https://www.buzzsprout.com/2531655',
      job: 'Native conversation refinement toward fluency.' }
  ];

  var LOOP = ['Escucha sin texto (listen blind, gist first)',
    'Lee la transcripción si es gratis (check what you missed)',
    'Repite un minuto en voz alta (shadow one minute)',
    'Cuenta el episodio con tus palabras (retell it yourself)'];

  function rungById(id) {
    for (var i = 0; i < RUNGS.length; i++) if (RUNGS[i].id === id) return RUNGS[i];
    return null;
  }
  function emptyState() { return { marks: [] }; }
  function normalizeState(v) {
    var s = emptyState();
    if (!v || typeof v !== 'object' || !Array.isArray(v.marks)) return s;
    s.marks = v.marks.filter(function (m) {
      return m && rungById(m.rungId) &&
        typeof m.gist === 'number' && m.gist >= 0 && m.gist <= 100 &&
        /^\d{4}-\d{2}-\d{2}$/.test(m.date || '');
    }).map(function (m) {
      return { rungId: m.rungId, gist: Math.round(m.gist),
        retold: !!m.retold, date: m.date };
    });
    return s;
  }
  function addMark(state, rungId, gist, retold, date) {
    if (!rungById(rungId)) return null;
    if (gist == null || String(gist).trim() === '') return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) return null;
    gist = Number(gist);
    if (!isFinite(gist) || gist < 0 || gist > 100) return null;
    var m = { rungId: rungId, gist: Math.round(gist),
      retold: !!retold, date: date };
    state.marks.push(m);
    return m;
  }
  function removeLastMark(state, rungId) {
    for (var i = state.marks.length - 1; i >= 0; i--) {
      if (state.marks[i].rungId === rungId) return state.marks.splice(i, 1)[0];
    }
    return null;
  }
  function marksFor(state, rungId) {
    return state.marks.filter(function (m) { return m.rungId === rungId; });
  }
  /* Sweet spot 70-90% gist: below is frustration, above is comfort.
     Recommend the highest rung inside the sweet spot from the
     learner's latest mark per rung; no marks, start at rung 1. */
  function recommend(state) {
    var best = null;
    RUNGS.forEach(function (r) {
      var ms = marksFor(state, r.id);
      if (!ms.length) return;
      var last = ms[ms.length - 1];
      if (last.gist >= 70 && last.gist <= 90) best = r;
    });
    if (best) return { rung: best, why: 'Your latest gist there sits in the 70–90% sweet spot.' };
    var comfort = null;
    RUNGS.forEach(function (r, i) {
      var ms = marksFor(state, r.id);
      if (ms.length && ms[ms.length - 1].gist > 90) comfort = i;
    });
    if (comfort !== null && comfort < RUNGS.length - 1) {
      return { rung: RUNGS[comfort + 1],
        why: 'The rung below is comfort (>90% gist) — sample this one.' };
    }
    if (comfort === RUNGS.length - 1) {
      return { rung: RUNGS[comfort],
        why: 'Top rung is comfort — hold it with harder episodes.' };
    }
    var any = state.marks.length > 0;
    return { rung: RUNGS[0],
      why: any ? 'No rung is in the sweet spot yet — rebuild gist at rung 1.'
               : 'No marks yet — sample rung 1 first, then mark your gist.' };
  }
  /* Advisory historical heuristic only; not a measured promotion. */
  function readyToPromote(state, rungId) {
    var ms = marksFor(state, rungId).slice(-3);
    if (ms.length < 3) return false;
    if (!ms.every(function (m) { return m.gist >= 85; })) return false;
    return ms.filter(function (m) { return m.retold; }).length >= 2;
  }

  var api = { RUNGS: RUNGS, LOOP: LOOP, rungById: rungById,
    emptyState: emptyState, normalizeState: normalizeState,
    addMark: addMark, removeLastMark: removeLastMark, marksFor: marksFor, recommend: recommend,
    readyToPromote: readyToPromote };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.PodcastLadder = api;
  if (typeof document === 'undefined') return;

  var KEY = 'anf-spanish-podcast-ladder-v1';
  function load() {
    try { return normalizeState(JSON.parse(root.localStorage.getItem(KEY))); }
    catch (e) { return emptyState(); }
  }
  function save(s) {
    try { root.localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; }
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function mount() {
    var view = document.getElementById('view-learn');
    if (!view || document.getElementById('podcast-ladder-card')) return;
    var state = load();
    var card = el('section', 'card');
    card.id = 'podcast-ladder-card';
    card.appendChild(el('h3', null, 'Escalera de pódcasts — podcast ladder'));
    card.appendChild(el('p', 'muted small',
      'Four external podcasts, honest levels (checked 2026-12-23). ' +
      'No audio is bundled; links open the public show page or RSS feed. ' +
      'Optional self-reported practice marks, not distinct episodes or a proficiency assessment. ' +
      'Rungs 2 and 3 are both B1–B2; order rests on host clarity.'));
    var rec = el('p', 'gloss');
    card.appendChild(rec);
    LOOP.forEach(function (step, i) {
      card.appendChild(el('p', 'muted small', (i + 1) + '. ' + step));
    });
    var list = el('div');
    var note = el('p', 'muted small');
    note.setAttribute('role', 'status');
    note.setAttribute('aria-live', 'polite');
    card.appendChild(note);
    card.appendChild(list);

    function generation() {
      var safe = root.AnFSpanishSafe;
      try {
        return safe && typeof safe.privateSessionGeneration === 'function' &&
          typeof safe.shouldPersist === 'function' && safe.shouldPersist()
          ? safe.privateSessionGeneration() : null;
      } catch (e) { return null; }
    }
    function render() {
      var opened = generation();
      if (opened === null) note.textContent = 'Practice marks and Undo are unavailable in Private session or when privacy state cannot be verified.';
      function mayWrite(button) {
        return typeof opened === 'number' && generation() === opened &&
          button.isConnected && view.classList.contains('active');
      }

      var r = recommend(state);
      rec.textContent = 'Empieza aquí: ' + r.rung.name + ' — ' + r.why;
      list.textContent = '';
      RUNGS.forEach(function (rung, idx) {
        var box = el('div', 'card');
        box.appendChild(el('h4', null,
          (idx + 1) + '. ' + rung.name + ' · ' + rung.claimed));
        box.appendChild(el('p', 'muted small',
          'Honest level: ' + rung.honest + '. ' + rung.episodes +
          ' episodes, ~' + rung.medianMin + ' min median, ' +
          rung.cadence + '. Transcript: ' + rung.transcript +
          '. Accent: ' + rung.accent + '.'));
        box.appendChild(el('p', 'muted small', rung.job));
        var a = el('a', 'btn small', 'Open show page (external ↗)');
        a.href = rung.page; a.target = '_blank'; a.rel = 'noopener noreferrer';
        box.appendChild(a);
        box.appendChild(el('span', 'muted small', ' · '));
        var f = el('a', 'btn small', 'RSS feed (external ↗)');
        f.href = rung.feed; f.target = '_blank'; f.rel = 'noopener noreferrer';
        box.appendChild(f);
        var ms = marksFor(state, rung.id);
        box.appendChild(el('p', 'muted small', ms.length
          ? ms.length + ' self-reported practice mark(s) · last gist ' +
            ms[ms.length - 1].gist + '% (not a proficiency test).'
          : 'No practice marks yet.')); 
        var gist = document.createElement('input');
        gist.type = 'number'; gist.min = '0'; gist.max = '100';
        gist.placeholder = 'Gist %';
        gist.setAttribute('aria-label', 'Gist percent for ' + rung.name);
        var retold = document.createElement('input');
        retold.type = 'checkbox';
        retold.setAttribute('aria-label', 'I retold it in my own words');
        var btn = el('button', 'btn small', 'Save practice mark');
        btn.type = 'button';
        btn.disabled = opened === null;
        btn.addEventListener('click', function () {
          if (!mayWrite(btn)) { note.textContent = 'Private or stale practice: nothing saved.'; return; }
          state = load();
          var today = new Date();
          var key = today.getFullYear() + '-' +
            ('0' + (today.getMonth() + 1)).slice(-2) + '-' +
            ('0' + today.getDate()).slice(-2);
          if (!addMark(state, rung.id, gist.value, retold.checked, key)) {
            note.textContent = 'Enter a gist percent from 0 to 100.';
            return;
          }
          if (!save(state)) { state = load(); note.textContent = 'Practice mark could not be saved.'; return; }
          gist.value = ''; retold.checked = false;
          note.textContent = 'Practice mark saved on this device; included if you export progress.';
          render();
        });
        var row = el('div', 'drill-field');
        row.appendChild(gist);
        var lab = el('label', 'muted small', ' Retold it ');
        lab.appendChild(retold);
        row.appendChild(lab);
        row.appendChild(btn);
        if (ms.length) {
          var undo = el('button', 'btn small', 'Undo last mark');
          undo.type = 'button';
          undo.disabled = opened === null;
          undo.addEventListener('click', function () {
            if (!mayWrite(undo)) { note.textContent = 'Private or stale practice: nothing changed.'; return; }
            state = load();
            removeLastMark(state, rung.id);
            if (!save(state)) { state = load(); note.textContent = 'Undo could not be saved.'; return; }
            note.textContent = 'Last mark removed.';
            render();
          });
          row.appendChild(undo);
        }
        box.appendChild(row);
        list.appendChild(box);
      });
    }
    root.addEventListener('anf-private-session-change', function () {
      state = load();
      render();
      note.textContent = generation() === null
        ? 'Private session: practice marks and Undo are not saved.'
        : 'Private session ended. Use a fresh practice mark.';
    });
    if (typeof MutationObserver !== 'undefined') {
      new MutationObserver(function () {
        state = load();
        render();
      }).observe(view, { attributes: true, attributeFilter: ['class'] });
    }
    render();
    view.appendChild(card);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else { mount(); }
})(typeof window !== 'undefined' ? window : globalThis);

/* Third-student cognate builder — original sentences throughout.
   Pattern: English prompt, a real pause to speak aloud, then a peer
   attempt with one common mistake, its correction, and the model
   slow then normal. First set: cognate families -ción / -ible /
   -mente, word -> phrase -> recombined sentence. The app schedules
   re-asks (missed returns in minutes, correct stretches 1d->3d->7d);
   the learner manages no review queue. Device voice is a practice
   cue only, labelled as such; every step also works silently.
   Self-mounting card in #view-grammar; no app.js dependency. */
(function (root) {
  'use strict';
  var ITEMS = [
    { id:'cion-1', family:'-ción', stage:'word', en:'information', peer:'el información', fix:'-ción words are feminine: la, not el. And the accent sits on the ó.', model:'la información' },
    { id:'cion-2', family:'-ción', stage:'phrase', en:'the station', peer:'la estacion', fix:'Same family, same accent: estación, stress on the ó.', model:'la estación' },
    { id:'cion-3', family:'-ción', stage:'phrase', en:'a simple explanation', peer:'un explicación sencilla', fix:'-ción is feminine: una explicación, not un.', model:'una explicación sencilla' },
    { id:'cion-4', family:'-ción', stage:'sentence', en:'I need information about the station.', peer:'Necesito información sobre la estacion.', fix:'Two -ción words, two accents. Say it again with both.', model:'Necesito información sobre la estación.' },
    { id:'ible-1', family:'-ible', stage:'word', en:'possible', peer:'posiblee', fix:'One e at the end, stress on SI: posible.', model:'posible' },
    { id:'ible-2', family:'-ible', stage:'phrase', en:'a flexible plan', peer:'un plan flexíble', fix:'No written accent: flexible, stress on XI.', model:'un plan flexible' },
    { id:'ible-3', family:'-ible', stage:'phrase', en:'it is visible from here', peer:'es visible desde aqui', fix:'aquí carries an accent — it is a stressed word.', model:'es visible desde aquí' },
    { id:'ible-4', family:'-ible', stage:'sentence', en:'It is possible, and the plan is flexible.', peer:'Es posible y el plan es flexíble.', fix:'Drop that accent on flexible and the sentence is clean.', model:'Es posible y el plan es flexible.' },
    { id:'mente-1', family:'-mente', stage:'word', en:'normally', peer:'normalamente', fix:'Add -mente to the feminine form: normal + mente, no extra a.', model:'normalmente' },
    { id:'mente-2', family:'-mente', stage:'phrase', en:'exactly here', peer:'exacto aquí', fix:'Exactly is an adverb here, so it takes -mente: exactamente.', model:'exactamente aquí' },
    { id:'mente-3', family:'-mente', stage:'phrase', en:'finally, at home', peer:'finalemente en casa', fix:'No extra e: final + mente = finalmente.', model:'finalmente en casa' },
    { id:'mente-4', family:'-mente', stage:'sentence', en:'Normally I arrive exactly on time.', peer:'Normalamente llego exacto a tiempo.', fix:'Both adverbs take -mente: normalmente, exactamente.', model:'Normalmente llego exactamente a tiempo.' }
  ];
  var RETRY_MS = 10 * 60 * 1000;
  var INTERVALS_DAYS = [1, 3, 7];
  var KEY = 'anf-spanish-third-student';
  /* Pure scheduler: miss -> retry in ~10min, box resets; correct at/after
     due -> next interval; early correct never stretches (massed practice
     is not spacing). Returns a new state object. */
  function grade(state, id, correct, now) {
    var next = {}, k;
    for (k in state) next[k] = state[k];
    var cur = next[id] || { box: 0, due: 0, lapses: 0 };
    if (!correct) {
      next[id] = { box: 0, due: now + RETRY_MS, lapses: (cur.lapses || 0) + 1 };
    } else if (now < cur.due) {
      next[id] = cur;
    } else {
      var box = Math.min((cur.box || 0) + 1, INTERVALS_DAYS.length);
      next[id] = { box: box, due: now + INTERVALS_DAYS[box - 1] * 86400000, lapses: cur.lapses || 0 };
    }
    return next;
  }
  function dueItems(state, now) {
    return ITEMS.filter(function (it) { var s = state[it.id]; return !s || s.due <= now; });
  }
  function voiceLang() {
    try {
      var v = root.localStorage && root.localStorage.getItem('anf-spanish-voice');
      if (v === 'es') return 'es-ES';
      if (v === 'ar') return 'es-AR';
      return 'es-MX';
    } catch (e) { return 'es-MX'; }
  }
  var api = { ITEMS: ITEMS, RETRY_MS: RETRY_MS, INTERVALS_DAYS: INTERVALS_DAYS, grade: grade, dueItems: dueItems, voiceLang: voiceLang };
  root.ANF_THIRD_STUDENT = api;
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;

  function load() { try { var v = JSON.parse(root.localStorage.getItem(KEY) || '{}'); return (v && typeof v === 'object' && !Array.isArray(v)) ? v : {}; } catch (e) { return {}; } }
  function save(s) { try { root.localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* private mode */ } }
  var timers = [], playing = false, generation = 0;
  function stop() {
    playing = false; generation++;
    timers.forEach(clearTimeout); timers = [];
    try { if (root.speechSynthesis) root.speechSynthesis.cancel(); } catch (e) { /* bonus */ }
  }
  api.stopAudio = stop;
  function say(text, lang, rate, done) {
    var gen = generation;
    var rawDone = done; done = function () { if (gen === generation) rawDone(); };
    if (!root.speechSynthesis) { timers.push(setTimeout(done, 900)); return; }
    var u = new SpeechSynthesisUtterance(text);
    u.lang = lang; u.rate = rate;
    var finished = false;
    function fin() { if (!finished) { finished = true; done(); } }
    u.onend = fin; u.onerror = fin;
    timers.push(setTimeout(fin, 12000)); /* never hang the loop */
    try { root.speechSynthesis.speak(u); } catch (e) { fin(); }
  }
  function mount() {
    var host = document.getElementById('view-grammar');
    if (!host || document.getElementById('third-student-card')) return;
    var card = document.createElement('div');
    card.className = 'card'; card.id = 'third-student-card';
    card.innerHTML =
      '<h3>Third student — cognate builder</h3>' +
      '<p class="muted small">Hear the English, say the Spanish aloud in the pause, then hear a fellow learner try, get corrected, and hear the model. First set: -ción, -ible, -mente. Device voice is a practice cue. The app re-asks what you miss — no queue for you to manage.</p>' +
      '<p class="muted small" id="ts-due" role="status"></p>' +
      '<div id="ts-stage" aria-live="polite" style="min-height:7em"></div>' +
      '<div style="display:flex;gap:.5rem;flex-wrap:wrap">' +
      '<button type="button" class="btn primary" id="ts-start" style="min-height:48px">Start hands-free</button>' +
      '<button type="button" class="btn" id="ts-stop" style="min-height:48px" hidden>Stop</button>' +
      '<button type="button" class="btn" id="ts-got" style="min-height:48px" hidden>I got it</button>' +
      '<button type="button" class="btn" id="ts-missed" style="min-height:48px" hidden>I missed it</button>' +
      '</div>';
    var firstCard = host.querySelector('.card');
    if (firstCard) host.insertBefore(card, firstCard); else host.appendChild(card);
    var stage = card.querySelector('#ts-stage'), dueEl = card.querySelector('#ts-due');
    var startBtn = card.querySelector('#ts-start'), stopBtn = card.querySelector('#ts-stop');
    var gotBtn = card.querySelector('#ts-got'), missedBtn = card.querySelector('#ts-missed');
    var state = load(), queue = [], idx = 0, current = null, graded = true;
    function refreshDue() {
      var n = dueItems(state, Date.now()).length;
      dueEl.textContent = n ? n + ' of ' + ITEMS.length + ' ready to practise now.' : 'All caught up — re-asks are scheduled.';
      startBtn.disabled = !n && !playing;
    }
    function line(label, text) {
      var p = document.createElement('p');
      var b = document.createElement('strong'); b.textContent = label + ' ';
      p.appendChild(b); p.appendChild(document.createTextNode(text));
      stage.appendChild(p);
    }
    function runItem() {
      if (!playing) return;
      if (idx >= queue.length) {
        stage.innerHTML = ''; line('Done.', 'Missed items return in about ten minutes; correct ones stretch to days.');
        stop(); stopBtn.hidden = true; startBtn.hidden = false; gotBtn.hidden = missedBtn.hidden = true; refreshDue(); return;
      }
      current = queue[idx]; graded = false;
      stage.innerHTML = '';
      line('Say it:', current.en + '  (' + current.family + ' · ' + current.stage + ')');
      say(current.en, 'en-US', 0.95, function () {
        if (!playing) return;
        line('Your turn…', 'speak aloud now');
        timers.push(setTimeout(function () {
          if (!playing) return;
          line('Fellow learner:', current.peer);
          say(current.peer, voiceLang(), 0.85, function () {
            if (!playing) return;
            line('Correction:', current.fix);
            say(current.fix, 'en-US', 0.95, function () {
              if (!playing) return;
              line('Model:', current.model);
              gotBtn.hidden = missedBtn.hidden = false;
              say(current.model, voiceLang(), 0.7, function () {
                if (!playing) return;
                say(current.model, voiceLang(), 0.95, function () {
                  if (!playing) return;
                  timers.push(setTimeout(function () {
                    if (!playing) return;
                    /* silence is neutral: hands-free answers are not penalised */
                    gotBtn.hidden = missedBtn.hidden = true;
                    idx++; refreshDue(); runItem();
                  }, 4000)); /* window to tap Got it / I missed it; silence changes nothing */
                });
              });
            });
          });
        }, 3500));
      });
    }
    startBtn.addEventListener('click', function () {
      stop(); playing = true;
      queue = dueItems(state, Date.now());
      if (!queue.length) { refreshDue(); return; }
      idx = 0; startBtn.hidden = true; stopBtn.hidden = false;
      runItem();
    });
    stopBtn.addEventListener('click', function () {
      stop(); stopBtn.hidden = true; startBtn.hidden = false; gotBtn.hidden = missedBtn.hidden = true;
    });
    gotBtn.addEventListener('click', function () {
      if (current && !graded) { graded = true; state = grade(state, current.id, true, Date.now()); save(state); refreshDue(); }
    });
    missedBtn.addEventListener('click', function () {
      if (current && !graded) { graded = true; state = grade(state, current.id, false, Date.now()); save(state); refreshDue(); }
    });
    api.stopAudio = function () { stopBtn.click(); };
    refreshDue();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);

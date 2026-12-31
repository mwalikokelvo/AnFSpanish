/* speechSynthesis for the Android app: its WebView has none, so every
   voice feature was mute there. TtsBridge.java exposes window.AnFTts;
   this maps the part of the Web Speech API the app uses onto it.
   Does nothing where the browser already speaks. */
(function (root) {
  'use strict';
  var native = root.AnFTts;
  if (!native || root.speechSynthesis) return;

  var live = {}, queue = [], active = null, seq = 0, listeners = [], voices = [];

  function Utterance(text) {
    this.text = String(text == null ? '' : text);
    this.lang = ''; this.voice = null; this.rate = 1; this.pitch = 1;
    this.onstart = this.onend = this.onerror = null;
  }
  function loadVoices() {
    try { voices = JSON.parse(native.voices()); } catch (e) { voices = []; }
  }
  function finish(id, error) {
    var u = live[id];
    if (!u) return;
    delete live[id];
    if (active === id) active = null;
    synth.speaking = Object.keys(live).length > 0;
    synth.pending = queue.length > 0;
    if (error) { if (u.onerror) u.onerror({ error: error, utterance: u }); }
    else if (u.onend) u.onend({ utterance: u });
    pump();
  }
  /* Native settings are global, so dispatch one utterance at a time:
     each keeps its own voice/lang/rate instead of the last one's. */
  function pump() {
    if (active || !queue.length) return;
    var id = queue.shift(), u = live[id];
    if (!u) { pump(); return; }
    active = id; synth.pending = queue.length > 0;
    native.speak(id, u.text, u.lang || (u.voice && u.voice.lang) || 'es-MX',
      (u.voice && u.voice.name) || '', u.rate || 1, u.pitch || 1);
    if (u.onstart) u.onstart({ utterance: u });
  }
  var synth = {
    speaking: false, pending: false, paused: false, onvoiceschanged: null,
    getVoices: function () { if (!voices.length) loadVoices(); return voices.slice(); },
    speak: function (u) {
      var id = 'u' + (++seq);
      live[id] = u; queue.push(id);
      synth.speaking = true; synth.pending = !!active || queue.length > 1;
      pump();
    },
    cancel: function () {
      queue = []; active = null;
      native.stop();
      /* Browsers report cancellation asynchronously; callers rely on it. */
      Object.keys(live).forEach(function (id) {
        var u = live[id];
        delete live[id];
        setTimeout(function () { if (u.onerror) u.onerror({ error: 'canceled', utterance: u }); }, 0);
      });
      synth.speaking = false; synth.pending = false;
    },
    pause: function () {}, resume: function () {},
    addEventListener: function (type, fn) { if (type === 'voiceschanged') listeners.push(fn); },
    removeEventListener: function (type, fn) {
      if (type === 'voiceschanged') listeners = listeners.filter(function (f) { return f !== fn; });
    }
  };
  root.__anfTts = {
    done: function (id) { finish(id); },
    error: function (id) { finish(id, 'synthesis-failed'); },
    voices: function () {
      loadVoices();
      var ev = { type: 'voiceschanged' };
      if (synth.onvoiceschanged) synth.onvoiceschanged(ev);
      listeners.slice().forEach(function (fn) { fn(ev); });
    }
  };
  root.speechSynthesis = synth;
  root.SpeechSynthesisUtterance = Utterance;
})(typeof window !== 'undefined' ? window : globalThis);

/* Local dual-subtitle study player for media the user owns: own
   video/audio file + Spanish/English .vtt or .srt files. Tap a
   Spanish word for its gloss route, loop the line, change speed,
   save the line to Review. No YouTube/Netflix scraping, no bundled
   media, no subtitle download; files stay on this device and are
   cleared on leaving (saved lines are the one deliberate keep). */
(function (root) {
  'use strict';
  var MAX_BYTES = 1024 * 1024;
  function stamp(s) {
    var m = /^(?:(\d{2,}):)?([0-5]\d):([0-5]\d)\.(\d{3})$/.exec(s);
    if (!m) return NaN;
    return Number(m[1] || 0) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4]) / 1000;
  }
  function parse(source) {
    if (typeof source !== 'string' || source.length > MAX_BYTES) throw Error('Caption file is too large.');
    var lines = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n');
    if (!/^WEBVTT(?:[ \t].*)?$/.test(lines[0]) || lines[0].includes('-->')) throw Error('Choose a WebVTT (.vtt) caption file.');
    var i = 1, cues = [];
    while (i < lines.length && lines[i].trim()) {
      if (lines[i].includes('-->')) throw Error('WebVTT header needs a blank line.');
      i++;
    }
    while (i < lines.length) {
      while (i < lines.length && !lines[i].trim()) i++;
      if (i === lines.length) break;
      var block = [];
      while (i < lines.length && lines[i].trim()) block.push(lines[i++]);
      if (/^NOTE(?:[ \t]|$)/.test(block[0]) || /^(STYLE|REGION)$/.test(block[0])) continue;
      var timing = block[0].includes('-->') ? block.shift() : (block.shift(), block.shift());
      var m = /^(\S+)[ \t]+-->[ \t]+(\S+)(?:[ \t].*)?$/.exec(timing || '');
      var start = m && stamp(m[1]), end = m && stamp(m[2]);
      var value = block.join('\n');
      if (!m || !Number.isFinite(start) || !Number.isFinite(end) || end <= start ||
          !value || value.length > 2000 || cues.length >= 5000) throw Error('Invalid or oversized WebVTT cue.');
      cues.push({ start: start, end: end, text: value });
    }
    if (!cues.length) throw Error('No timed captions found.');
    return cues.sort(function (a, b) { return a.start - b.start; });
  }
  function srtStamp(s) {
    var m = /^(\d{1,2}):([0-5]\d):([0-5]\d)[,.](\d{3})$/.exec(s);
    if (!m) return NaN;
    return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4]) / 1000;
  }
  function parseSrt(source) {
    if (typeof source !== 'string' || source.length > MAX_BYTES) throw Error('Caption file is too large.');
    var blocks = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split(/\n\s*\n/);
    var cues = [];
    blocks.forEach(function (block) {
      var lines = block.split('\n').filter(function (l) { return l.trim(); });
      if (!lines.length) return;
      if (/^\d+$/.test(lines[0].trim())) lines.shift();
      var m = /^(\S+)[ \t]+-->[ \t]+(\S+)/.exec(lines[0] || '');
      var start = m && srtStamp(m[1]), end = m && srtStamp(m[2]);
      var value = lines.slice(1).join('\n')
        .replace(/\{\\[^}]*\}/g, '').replace(/<[^>]*>/g, '').trim();
      if (!m || !Number.isFinite(start) || !Number.isFinite(end) || end <= start ||
          !value || value.length > 2000 || cues.length >= 5000) throw Error('Invalid or oversized SRT cue.');
      cues.push({ start: start, end: end, text: value });
    });
    if (!cues.length) throw Error('No timed captions found.');
    return cues.sort(function (a, b) { return a.start - b.start; });
  }
  function parseAny(source) {
    return /^\uFEFF?WEBVTT(?:[ \t]|\r?\n|$)/.test(String(source || '')) ? parse(source) : parseSrt(source);
  }
  function wordsOf(text) {
    return String(text || '').split(/\s+/).map(function (raw) {
      return { raw: raw, word: raw.replace(/^[¿¡"«(\[\-—]+/, '').replace(/[.,;:!?"»)\]]+$/, '') };
    }).filter(function (w) { return w.raw; });
  }
  function active(cues, time) {
    return cues.filter(function (cue) { return cue.start <= time && time < cue.end; });
  }
  var api = { parse: parse, parseSrt: parseSrt, parseAny: parseAny, active: active, wordsOf: wordsOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document === 'undefined') return;

  function mount() {
    var view = document.getElementById('view-learn');
    if (!view || document.getElementById('dual-captions-card')) return;
    function el(tag, cls, value) {
      var node = document.createElement(tag);
      if (cls) node.className = cls;
      if (value != null) node.textContent = value;
      return node;
    }
    var card = el('details', 'card');
    card.id = 'dual-captions-card';
    var styles = el('style');
    styles.textContent = '#dual-captions-card input[type=file]{min-height:48px;width:100%}' +
      '#dual-captions-card input[type=file]::file-selector-button{min-height:48px;margin-right:0.5em}' +
      '#dual-captions-card button{min-height:48px}' +
      '@media(max-width:600px){#dual-captions-card[open]{padding-bottom:5rem}}';
    document.head.appendChild(styles);
    card.appendChild(el('summary', null, 'Subtítulos dobles — your video/audio, two subtitle lines'));
    card.appendChild(el('p', 'muted small', 'Choose a video or audio file you own or have permission to use, plus Spanish and English subtitle files (.vtt or .srt). Both lines stay in sync; tap a Spanish word to look it up, loop the line, slow it down, or save the line to Review. Files stay on this device and are cleared when you leave (saved lines stay). No streaming-site scraping, no subtitle download, no translation invented for you. Honest codec limit: playback is whatever this browser/device can decode — MP4/WebM video and MP3/M4A/WAV/OGG audio usually work; MKV, AVI and some HEVC files may not, and the player will say so instead of pretending.'));
    function picker(label, accept) {
      var lab = el('label', null, label);
      lab.style.display = 'block';
      var input = el('input');
      input.type = 'file'; input.accept = accept;
      input.style.cssText = 'display:block;max-width:100%;margin:0.4em 0 0.8em';
      lab.appendChild(input); card.appendChild(lab);
      var info = el('p', 'muted small'); info.setAttribute('role', 'status');
      card.appendChild(info);
      return { input: input, info: info };
    }
    var media = picker('Your video or audio file', 'video/*,audio/*,.mp4,.webm,.ogv,.mov,.m4v,.mp3,.m4a,.wav,.ogg,.opus,.flac');
    var es = picker('Spanish subtitles (.vtt or .srt)', '.vtt,.srt');
    var en = picker('English subtitles (.vtt or .srt)', '.vtt,.srt');
    var player = el('video');
    player.controls = true; player.playsInline = true; player.preload = 'metadata';
    player.style.cssText = 'width:100%;max-height:45vh;background:#111;border-radius:8px';
    player.setAttribute('aria-label', 'Your local study media');
    card.appendChild(player);
    var lines = [el('p', 'gloss'), el('p', 'muted')];
    lines[0].lang = 'es'; lines[1].lang = 'en';
    lines.forEach(function (p) { p.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere;min-height:1.5em'; card.appendChild(p); });
    var replay = el('button', 'btn', 'Replay cue once');
    replay.setAttribute('aria-label', 'Replay current Spanish cue once');
    card.appendChild(el('p', 'muted small', 'Replay starts at the current Spanish cue and pauses at its end.'));
    replay.type = 'button'; replay.disabled = true; card.appendChild(replay);
    var loopBtn = el('button', 'btn', 'Loop this line: off');
    loopBtn.type = 'button'; loopBtn.disabled = true; loopBtn.setAttribute('aria-pressed', 'false');
    loopBtn.style.marginLeft = '0.5em'; card.appendChild(loopBtn);
    var speedLab = el('label', 'muted small', ' Speed ');
    var speed = el('select'); speed.setAttribute('aria-label', 'Playback speed');
    ['0.5', '0.75', '1', '1.25', '1.5'].forEach(function (v) {
      var o = el('option', null, v + '×'); o.value = v; if (v === '1') o.selected = true; speed.appendChild(o);
    });
    speed.style.minHeight = '48px'; speedLab.appendChild(speed); card.appendChild(speedLab);
    var saveBtn = el('button', 'btn', 'Save line to Review');
    saveBtn.type = 'button'; saveBtn.disabled = true; saveBtn.style.marginLeft = '0.5em';
    card.appendChild(saveBtn);
    var gloss = el('p', 'muted small', ''); gloss.setAttribute('role', 'status'); card.appendChild(gloss);
    var notice = el('p', 'muted small', ''); notice.setAttribute('role', 'status'); card.appendChild(notice);
    var url = '', mediaGeneration = 0, replayGeneration = 0, cueEnd = null, frame = null, looping = false, loopCue = null, renderedEs = null, currentEn = '';
    var tracks = [es, en];
    tracks.forEach(function (t) { t.generation = 0; t.cues = []; t.input.disabled = true; });
    function visible() { return card.open && view.classList.contains('active'); }
    function stopReplay() {
      replayGeneration++; cueEnd = null;
      if (frame !== null) root.cancelAnimationFrame(frame);
      frame = null;
    }
    function tapWord(word, enText) {
      player.pause(); stopReplay();
      var mine = '';
      try {
        var dict = JSON.parse(localStorage.getItem('anf-spanish-user-dict') || '[]');
        var hit = Array.isArray(dict) && dict.filter(function (w) {
          return w && typeof w.es === 'string' && w.es.toLowerCase() === word.toLowerCase();
        })[0];
        if (hit) mine = ' Your dictionary: ' + hit.en + '.';
      } catch (e) {}
      gloss.textContent = '';
      gloss.appendChild(document.createTextNode('“' + word + '”' + mine +
        (enText ? ' Line in English: ' + enText : ' No English line at this moment.') + ' '));
      var open = el('button', 'btn small', 'Open in dictionary');
      open.type = 'button'; open.style.minHeight = '48px';
      open.addEventListener('click', function () {
        var input = document.getElementById('search-input');
        var nav = document.querySelector('[data-view="explore"]');
        var go = document.getElementById('search-go');
        if (nav) nav.click();
        if (input) input.value = word;
        if (go) go.click();
      });
      gloss.appendChild(open);
    }
    function render() {
      var time = player.currentTime || 0;
      var spanish = active(es.cues, time);
      var english = active(en.cues, time);
      var esText = spanish.map(function (c) { return c.text; }).join('\n');
      var enText = english.map(function (c) { return c.text; }).join('\n');
      if (esText !== renderedEs) {
        renderedEs = esText;
        lines[0].textContent = '';
        if (!esText) lines[0].textContent = '—';
        wordsOf(esText).forEach(function (w, i) {
          if (i) lines[0].appendChild(document.createTextNode(' '));
          if (!w.word) { lines[0].appendChild(document.createTextNode(w.raw)); return; }
          var b = el('button', 'story-word', w.raw);
          b.type = 'button'; b.lang = 'es';
          b.setAttribute('aria-label', 'Look up ' + w.word);
          b.style.cssText = 'background:none;border:none;padding:0.35em 0.1em;font:inherit;color:inherit;text-decoration:underline dotted;cursor:pointer;min-height:48px';
          b.addEventListener('click', function () { tapWord(w.word, currentEn); });
          lines[0].appendChild(b);
        });
      }
      currentEn = enText;
      lines[1].textContent = enText || '—';
      var unusable = !url || player.readyState < 1 || !spanish.length || player.error != null ||
        !Number.isFinite(player.duration) || spanish[0].end > player.duration;
      replay.disabled = unusable;
      loopBtn.disabled = unusable && !looping;
      saveBtn.disabled = !spanish.length;
      return spanish[0];
    }
    function clearMedia() {
      mediaGeneration++;
      looping = false; loopCue = null; renderedEs = null;
      loopBtn.textContent = 'Loop this line: off'; loopBtn.setAttribute('aria-pressed', 'false');
      gloss.textContent = '';
      stopReplay(); player.pause(); player.removeAttribute('src'); player.load();
      if (url) root.URL.revokeObjectURL(url);
      url = '';
      tracks.forEach(function (t) {
        t.generation++; t.cues = []; t.input.value = ''; t.info.textContent = ''; t.input.disabled = true;
      });
      render();
    }
    function clearAll() {
      clearMedia();
      media.input.value = ''; media.info.textContent = ''; notice.textContent = '';
      render();
    }
    media.input.addEventListener('change', function () {
      var file = media.input.files[0];
      clearMedia(); media.info.textContent = ''; notice.textContent = '';
      if (!file || !visible()) return;
      if (!/^(video|audio)\//.test(file.type) &&
          !/\.(mp4|webm|ogv|mov|m4v|mp3|m4a|wav|ogg|opus|flac)$/i.test(file.name)) {
        media.info.textContent = 'Choose a video or audio file this device can play (MP4/WebM, MP3/M4A/WAV/OGG usually work).'; return;
      }
      try {
        url = root.URL.createObjectURL(file);
        player.src = url;
        tracks.forEach(function (t) { t.input.disabled = false; });
        media.info.textContent = 'Media selected. Press play when ready.';
      } catch (e) { clearMedia(); media.info.textContent = 'Could not open the selected file.'; }
    });
    tracks.forEach(function (t) {
      t.input.addEventListener('change', async function () {
        var id = ++t.generation;
        t.cues = []; stopReplay(); player.pause(); t.info.textContent = ''; render();
        var file = t.input.files[0];
        if (!file || !visible()) return;
        if (file.size > MAX_BYTES) { t.info.textContent = 'Caption file exceeds 1 MB.'; return; }
        t.info.textContent = 'Reading captions…';
        try {
          var source = await file.text();
          if (id !== t.generation || !visible()) return;
          t.cues = parseAny(source); t.info.textContent = t.cues.length + ' timed cues loaded.'; render();
        } catch (e) {
          if (id === t.generation && visible()) t.info.textContent = 'Could not load subtitles. Use a valid .vtt or .srt file (up to 5,000 cues).';
        }
      });
    });
    function tick() {
      frame = null;
      if (cueEnd === null) return;
      if (!visible() || player.ended) { player.pause(); stopReplay(); render(); return; }
      if (player.currentTime >= cueEnd) {
        if (looping && loopCue) {
          try { player.currentTime = loopCue.start; } catch (e) { player.pause(); stopReplay(); }
          render(); frame = root.requestAnimationFrame(tick); return;
        }
        player.pause(); stopReplay(); render(); return;
      }
      frame = root.requestAnimationFrame(tick);
    }
    player.addEventListener('timeupdate', function () {
      if (cueEnd !== null && player.currentTime >= cueEnd) {
        if (looping && loopCue && visible()) { try { player.currentTime = loopCue.start; } catch (e) {} }
        else { player.pause(); stopReplay(); }
      }
      render();
    });
    ['loadedmetadata', 'seeked', 'durationchange'].forEach(function (event) { player.addEventListener(event, render); });
    player.addEventListener('pause', function () {
      if (looping && loopCue && player.currentTime >= loopCue.end - 0.05 && visible()) return;
      looping = false; loopCue = null;
      loopBtn.textContent = 'Loop this line: off'; loopBtn.setAttribute('aria-pressed', 'false');
      stopReplay();
    });
    player.addEventListener('ended', stopReplay);
    player.addEventListener('error', function () {
      if (!url || !player.error) return;
      stopReplay(); media.info.textContent = 'This browser/device could not decode that file (codec limit). Try MP4/WebM video or MP3/M4A audio.'; render();
    });
    replay.addEventListener('click', function () {
      var cue = render(), generation = mediaGeneration;
      if (!visible() || replay.disabled || !cue) return;
      looping = false; loopCue = null;
      loopBtn.textContent = 'Loop this line: off'; loopBtn.setAttribute('aria-pressed', 'false');
      stopReplay(); notice.textContent = '';
      try {
        player.currentTime = cue.start;
        cueEnd = cue.end;
        var attempt = replayGeneration;
        var result = player.play();
        if (result && result.catch) result.catch(function () {
          if (generation === mediaGeneration && attempt === replayGeneration && visible()) {
            stopReplay(); notice.textContent = 'Playback could not start. Try the video controls.';
          }
        });
        frame = root.requestAnimationFrame(tick);
      } catch (e) { stopReplay(); notice.textContent = 'Playback could not start. Try the video controls.'; }
    });
    speed.addEventListener('change', function () {
      player.playbackRate = Number(speed.value) || 1;
      notice.textContent = 'Speed ' + speed.value + '×.';
    });
    loopBtn.addEventListener('click', function () {
      if (looping) {
        looping = false; loopCue = null; stopReplay();
        loopBtn.textContent = 'Loop this line: off'; loopBtn.setAttribute('aria-pressed', 'false');
        render(); return;
      }
      var cue = render();
      if (!visible() || loopBtn.disabled || !cue) return;
      looping = true; loopCue = cue;
      loopBtn.textContent = 'Loop this line: on'; loopBtn.setAttribute('aria-pressed', 'true');
      stopReplay(); cueEnd = cue.end;
      try {
        player.currentTime = cue.start;
        player.playbackRate = Number(speed.value) || 1;
        var result = player.play();
        if (result && result.catch) result.catch(function () {
          looping = false; loopCue = null; stopReplay();
          loopBtn.textContent = 'Loop this line: off'; loopBtn.setAttribute('aria-pressed', 'false');
          notice.textContent = 'Playback could not start. Try the player controls.';
        });
        frame = root.requestAnimationFrame(tick);
      } catch (e) { looping = false; loopCue = null; stopReplay(); }
    });
    saveBtn.addEventListener('click', function () {
      var cue = render();
      if (!cue) return;
      if (root.AnFSpanishSafe && root.AnFSpanishSafe.shouldPersist &&
          !root.AnFSpanishSafe.shouldPersist()) {
        notice.textContent = 'Private session is on — line not saved.'; return;
      }
      var enText = active(en.cues, cue.start).map(function (c) { return c.text; }).join(' ');
      try {
        var key = 'anf-spanish-saved-lines-v1';
        var list = JSON.parse(localStorage.getItem(key) || '[]');
        if (!Array.isArray(list)) list = [];
        var dupe = list.some(function (l) { return l && l.es === cue.text; });
        if (!dupe) {
          list.unshift({ es: cue.text, en: enText, src: 'dual-subtitles', at: Date.now() });
          localStorage.setItem(key, JSON.stringify(list.slice(0, 200)));
        }
        notice.textContent = dupe ? 'That line is already in Review.' :
          'Saved to Review (Bring your Anki / Quizlet deck card shows saved lines).';
      } catch (e) { notice.textContent = 'Could not save — storage unavailable or full.'; }
    });
    new MutationObserver(function (records) {
      if (!card.open || records.some(function (r) { return r.oldValue !== null; })) clearAll();
    }).observe(card, { attributes: true, attributeFilter: ['open'], attributeOldValue: true });
    new MutationObserver(function () {
      if (!view.classList.contains('active')) { card.open = false; clearAll(); }
    }).observe(view, { attributes: true, attributeFilter: ['class'] });
    root.addEventListener('pagehide', clearAll);
    document.addEventListener('visibilitychange', function () { if (document.hidden) player.pause(); });
    render(); view.appendChild(card);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);

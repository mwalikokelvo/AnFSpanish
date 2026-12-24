/* Local, plain-text WebVTT study companion. No storage or remote media. */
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
  function active(cues, time) {
    return cues.filter(function (cue) { return cue.start <= time && time < cue.end; });
  }
  var api = { parse: parse, active: active };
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
    styles.textContent = '#dual-captions-card input[type=file]{min-height:44px;width:100%}' +
      '#dual-captions-card input[type=file]::file-selector-button{min-height:44px;margin-right:0.5em}' +
      '#dual-captions-card button{min-height:44px}' +
      '@media(max-width:600px){#dual-captions-card[open]{padding-bottom:5rem}}';
    document.head.appendChild(styles);
    card.appendChild(el('summary', null, 'Subtítulos dobles — study a local video'));
    card.appendChild(el('p', 'muted small', 'Choose a video you own or have permission to use, plus Spanish and English .vtt files. Captions stay on this device, are shown as plain text, and are cleared when you leave. No translation or automatic subtitle download.'));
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
    var media = picker('Local video', 'video/*');
    var es = picker('Spanish WebVTT', '.vtt');
    var en = picker('English WebVTT', '.vtt');
    var player = el('video');
    player.controls = true; player.playsInline = true; player.preload = 'metadata';
    player.style.cssText = 'width:100%;max-height:45vh;background:#111;border-radius:8px';
    player.setAttribute('aria-label', 'Local study video');
    card.appendChild(player);
    var lines = [el('p', 'gloss'), el('p', 'muted')];
    lines[0].lang = 'es'; lines[1].lang = 'en';
    lines.forEach(function (p) { p.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere;min-height:1.5em'; card.appendChild(p); });
    var replay = el('button', 'btn', 'Replay cue once');
    replay.setAttribute('aria-label', 'Replay current Spanish cue once');
    card.appendChild(el('p', 'muted small', 'Replay starts at the current Spanish cue and pauses at its end.'));
    replay.type = 'button'; replay.disabled = true; card.appendChild(replay);
    var notice = el('p', 'muted small', ''); notice.setAttribute('role', 'status'); card.appendChild(notice);
    var url = '', mediaGeneration = 0, replayGeneration = 0, cueEnd = null, frame = null;
    var tracks = [es, en];
    tracks.forEach(function (t) { t.generation = 0; t.cues = []; t.input.disabled = true; });
    function visible() { return card.open && view.classList.contains('active'); }
    function stopReplay() {
      replayGeneration++; cueEnd = null;
      if (frame !== null) root.cancelAnimationFrame(frame);
      frame = null;
    }
    function render() {
      var time = player.currentTime || 0;
      var spanish = active(es.cues, time);
      lines[0].textContent = spanish.map(function (c) { return c.text; }).join('\n') || '—';
      lines[1].textContent = active(en.cues, time).map(function (c) { return c.text; }).join('\n') || '—';
      replay.disabled = !url || player.readyState < 1 || !spanish.length || player.error != null ||
        !Number.isFinite(player.duration) || spanish[0].end > player.duration;
      return spanish[0];
    }
    function clearMedia() {
      mediaGeneration++;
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
      if (!file.type.startsWith('video/') && !/\.(mp4|webm|ogv|mov|m4v)$/i.test(file.name)) {
        media.info.textContent = 'Choose a supported local video file.'; return;
      }
      try {
        url = root.URL.createObjectURL(file);
        player.src = url;
        tracks.forEach(function (t) { t.input.disabled = false; });
        media.info.textContent = 'Video selected. Press play when ready.';
      } catch (e) { clearMedia(); media.info.textContent = 'Could not open the selected video.'; }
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
          t.cues = parse(source); t.info.textContent = t.cues.length + ' timed cues loaded.'; render();
        } catch (e) {
          if (id === t.generation && visible()) t.info.textContent = 'Could not load captions. Use a valid plain-text WebVTT file (up to 5,000 cues).';
        }
      });
    });
    function tick() {
      frame = null;
      if (cueEnd === null) return;
      if (!visible() || player.currentTime >= cueEnd || player.ended) {
        player.pause(); stopReplay(); render(); return;
      }
      frame = root.requestAnimationFrame(tick);
    }
    player.addEventListener('timeupdate', function () {
      if (cueEnd !== null && player.currentTime >= cueEnd) { player.pause(); stopReplay(); }
      render();
    });
    ['loadedmetadata', 'seeked', 'durationchange'].forEach(function (event) { player.addEventListener(event, render); });
    player.addEventListener('pause', stopReplay);
    player.addEventListener('ended', stopReplay);
    player.addEventListener('error', function () {
      if (!url || !player.error) return;
      stopReplay(); media.info.textContent = 'This browser could not play the selected video format.'; render();
    });
    replay.addEventListener('click', function () {
      var cue = render(), generation = mediaGeneration;
      if (!visible() || replay.disabled || !cue) return;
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

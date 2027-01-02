/* One story, every version — AnF.
   Pick or type a short Spanish text, keep the word ranges you want,
   and every version is derived from that one cut: level (A1/A2/B1)
   changes gloss density, size (9:16 / 1:1 / 16:9) changes caption
   line length. Captions are computed from the kept words and their
   timings, never stored separately, so a version cannot drift from
   the cut. Word timings may be pasted (one "word start end" line per
   word, seconds); with none, timings are estimated from word length
   and labelled as an estimate everywhere they are used or exported.
   A brief check holds the version to three plain lines — quoted
   words present in the kept cut, total duration, caption line
   length — and names the first failure. Export is a caption .srt
   plus a variant .json, both downloaded in the app. All preset
   texts and glosses are original; computation is local. */
(function (root) {
  'use strict';

  var LEVELS = ['A1', 'A2', 'B1'];
  var SIZES = {
    '9:16': { maxLine: 24, maxLines: 2, label: '9:16 tall' },
    '1:1': { maxLine: 32, maxLines: 2, label: '1:1 square' },
    '16:9': { maxLine: 42, maxLines: 2, label: '16:9 wide' }
  };
  var JOIN_GAP = 0.12;      /* seconds between two kept ranges */
  var MAX_CAPTION_SECONDS = 4;

  var PRESETS = [
    { id: 'mercado', title: 'El mercado de la mañana',
      text: 'María camina al mercado temprano. Compra pan, fruta y flores para su casa. El vendedor sonríe y le da una naranja dulce. Ella vuelve contenta por la calle tranquila.' },
    { id: 'tren', title: 'El tren de la tarde',
      text: 'El tren llega a la estación pequeña. Luis espera con una maleta vieja. Mira el reloj y respira despacio. Cuando sube, busca un asiento cerca de la ventana.' },
    { id: 'lluvia', title: 'Lluvia en el jardín',
      text: 'La lluvia cae sobre el jardín verde. Las plantas beben el agua fresca. Un pájaro canta desde el árbol alto. Después sale el sol y todo brilla.' }
  ];

  /* Small original gloss list. A word with no gloss here is shown
     without one; nothing is invented for unknown words. */
  var GLOSS = {
    'maría': 'Maria', 'camina': 'walks', 'mercado': 'market',
    'temprano': 'early', 'compra': 'buys', 'pan': 'bread',
    'fruta': 'fruit', 'flores': 'flowers', 'casa': 'house',
    'vendedor': 'seller', 'sonríe': 'smiles', 'naranja': 'orange',
    'dulce': 'sweet', 'vuelve': 'returns', 'contenta': 'happy',
    'calle': 'street', 'tranquila': 'quiet', 'tren': 'train',
    'llega': 'arrives', 'estación': 'station', 'pequeña': 'small',
    'espera': 'waits', 'maleta': 'suitcase', 'vieja': 'old',
    'mira': 'looks at', 'reloj': 'clock', 'respira': 'breathes',
    'despacio': 'slowly', 'cuando': 'when', 'sube': 'gets on',
    'busca': 'looks for', 'asiento': 'seat', 'cerca': 'near',
    'ventana': 'window', 'lluvia': 'rain', 'cae': 'falls',
    'sobre': 'over', 'jardín': 'garden', 'verde': 'green',
    'plantas': 'plants', 'beben': 'drink', 'agua': 'water',
    'fresca': 'fresh', 'pájaro': 'bird', 'canta': 'sings',
    'desde': 'from', 'árbol': 'tree', 'alto': 'tall',
    'después': 'afterwards', 'sale': 'comes out', 'sol': 'sun',
    'todo': 'everything', 'brilla': 'shines', 'para': 'for',
    'con': 'with', 'una': 'a', 'para su': 'for her'
  };

  function stripPunct(w) {
    return String(w).toLowerCase().replace(/^[¡¿"«(]+|[.,;:!?"»)]+$/g, '');
  }
  function tokenize(text) {
    return String(text || '').trim().split(/\s+/).filter(Boolean);
  }

  /* Estimate: base per word plus time per letter, a breath after
     sentence punctuation. Deterministic from the text alone. */
  function estimateTimings(words) {
    var t = 0;
    return words.map(function (w) {
      var letters = stripPunct(w).length;
      var dur = 0.24 + 0.045 * letters;
      var start = t, end = t + dur;
      t = end + (/[.!?]$/.test(w) ? 0.35 : /[,;:]$/.test(w) ? 0.18 : 0.04);
      return { word: w, start: round3(start), end: round3(end) };
    });
  }
  function round3(n) { return Math.round(n * 1000) / 1000; }

  /* Pasted timings: "word start end" per line. Accepted only when
     every line parses, count matches the text, words match in order,
     and times do not run backwards; otherwise the caller falls back
     to the labelled estimate and says why. */
  function parseTimings(raw, words) {
    var lines = String(raw || '').split(/\n/).map(function (s) { return s.trim(); })
      .filter(Boolean);
    if (!lines.length) return { ok: false, reason: 'no timings pasted' };
    if (lines.length !== words.length)
      return { ok: false, reason: lines.length + ' timing lines for ' +
               words.length + ' words' };
    var out = [], prevEnd = -Infinity;
    for (var i = 0; i < lines.length; i++) {
      var m = lines[i].match(/^(\S+)\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)$/);
      if (!m) return { ok: false, reason: 'line ' + (i + 1) +
                       ' is not "word start end"' };
      if (stripPunct(m[1]) !== stripPunct(words[i]))
        return { ok: false, reason: 'line ' + (i + 1) + ' word "' + m[1] +
                 '" does not match "' + words[i] + '"' };
      var start = parseFloat(m[2]), end = parseFloat(m[3]);
      if (end <= start) return { ok: false, reason: 'line ' + (i + 1) +
                                 ' ends before it starts' };
      if (start < prevEnd) return { ok: false, reason: 'line ' + (i + 1) +
                                    ' starts before the word before it ends' };
      prevEnd = end;
      out.push({ word: words[i], start: start, end: end });
    }
    return { ok: true, timings: out };
  }

  /* Kept ranges, 1-based inclusive: "1-8, 12-20". Empty means all.
     Overlapping or out-of-order ranges are merged in word order. */
  function parseRanges(raw, wordCount) {
    var s = String(raw || '').trim();
    if (!s) return { ok: true, ranges: wordCount ? [[1, wordCount]] : [] };
    var ranges = [];
    var parts = s.split(',');
    for (var i = 0; i < parts.length; i++) {
      var m = parts[i].trim().match(/^(\d+)\s*-\s*(\d+)$/) ||
              parts[i].trim().match(/^(\d+)$/);
      if (!m) return { ok: false, reason: '"' + parts[i].trim() +
                       '" is not a range like 1-8' };
      var a = parseInt(m[1], 10), b = m[2] ? parseInt(m[2], 10) : a;
      if (a < 1 || b > wordCount || a > b)
        return { ok: false, reason: 'range ' + a + '-' + b +
                 ' is outside 1-' + wordCount };
      ranges.push([a, b]);
    }
    ranges.sort(function (x, y) { return x[0] - y[0]; });
    var merged = [];
    ranges.forEach(function (r) {
      var last = merged[merged.length - 1];
      if (last && r[0] <= last[1] + 1) last[1] = Math.max(last[1], r[1]);
      else merged.push([r[0], r[1]]);
    });
    return { ok: true, ranges: merged };
  }

  /* The cut: kept words with a derived timeline. Gaps inside a kept
     range are preserved; the gap between ranges is closed to a short
     join, and the first kept word starts at zero. */
  function cutWords(timings, ranges) {
    var out = [], offset = null, prevRangeEnd = null;
    ranges.forEach(function (r) {
      for (var i = r[0] - 1; i < r[1]; i++) {
        var w = timings[i];
        if (offset === null) offset = -w.start;
        else if (i === r[0] - 1 && prevRangeEnd !== null)
          offset = prevRangeEnd + JOIN_GAP - w.start;
        var item = { word: w.word, index: i + 1,
                     start: round3(w.start + offset),
                     end: round3(w.end + offset) };
        out.push(item);
        prevRangeEnd = item.end;
      }
    });
    return out;
  }

  /* Gloss density by level: A1 glosses every word we know, A2 only
     longer words, B1 only the longest. Density is a count, checked
     in tests, not a label. */
  function glossFor(word, level) {
    var key = stripPunct(word);
    var gloss = GLOSS[key];
    if (!gloss) return null;
    var min = level === 'A1' ? 0 : level === 'A2' ? 5 : 7;
    return key.length >= min ? gloss : null;
  }
  function displayWord(word, level) {
    var g = glossFor(word, level);
    if (!g) return word;
    var m = word.match(/^(.*?)([.,;:!?]+)?$/);
    return m[1] + ' (' + g + ')' + (m[2] || '');
  }

  function wrapWords(display, maxLine) {
    var lines = [], cur = '';
    display.forEach(function (w) {
      if (!cur) cur = w;
      else if ((cur + ' ' + w).length <= maxLine) cur += ' ' + w;
      else { lines.push(cur); cur = w; }
    });
    if (cur) lines.push(cur);
    return lines;
  }

  /* Captions derived from the kept cut: a caption ends at sentence
     punctuation, at the size's line budget, or at 4 seconds. */
  function buildCaptions(kept, level, size) {
    var spec = SIZES[size];
    if (!spec) throw new Error('unknown size ' + size);
    var captions = [], group = [];
    function flush() {
      if (!group.length) return;
      var display = group.map(function (w) { return displayWord(w.word, level); });
      captions.push({
        start: group[0].start, end: group[group.length - 1].end,
        words: group.map(function (w) { return w.word; }),
        lines: wrapWords(display, spec.maxLine)
      });
      group = [];
    }
    kept.forEach(function (w) {
      var trial = group.concat([w]);
      var display = trial.map(function (x) { return displayWord(x.word, level); });
      var lines = wrapWords(display, spec.maxLine);
      var tooLong = lines.length > spec.maxLines;
      var tooSlow = trial[trial.length - 1].end - trial[0].start > MAX_CAPTION_SECONDS;
      if (group.length && (tooLong || tooSlow)) flush();
      group.push(w);
      if (/[.!?]$/.test(w.word)) flush();
    });
    flush();
    return captions;
  }

  function srtTime(sec) {
    var ms = Math.round(sec * 1000);
    var h = Math.floor(ms / 3600000), m = Math.floor(ms % 3600000 / 60000);
    var s = Math.floor(ms % 60000 / 1000), milli = ms % 1000;
    function p(n, l) { return String(n).padStart(l, '0'); }
    return p(h, 2) + ':' + p(m, 2) + ':' + p(s, 2) + ',' + p(milli, 3);
  }
  function toSrt(captions) {
    return captions.map(function (c, i) {
      return (i + 1) + '\n' + srtTime(c.start) + ' --> ' + srtTime(c.end) +
             '\n' + c.lines.join('\n');
    }).join('\n\n') + (captions.length ? '\n' : '');
  }

  /* Brief: quoted words present in the kept cut, duration within the
     limit, every caption line within the line limit. Checks run in
     that order; the first failure is named. */
  function checkBrief(kept, captions, brief) {
    var checks = [];
    var keptSet = {};
    kept.forEach(function (w) { keptSet[stripPunct(w.word)] = true; });
    var missing = (brief.quoted || []).filter(function (q) {
      return !keptSet[stripPunct(q)];
    });
    checks.push({ id: 'quoted', pass: missing.length === 0,
      detail: missing.length
        ? 'quoted word "' + missing[0] + '" is not in the kept words'
        : (brief.quoted || []).length + ' quoted word(s) present' });
    var duration = kept.length ? kept[kept.length - 1].end : 0;
    checks.push({ id: 'duration', pass: duration <= brief.maxSeconds,
      detail: 'duration ' + duration.toFixed(2) + 's ' +
              (duration <= brief.maxSeconds ? 'within' : 'over') +
              ' the ' + brief.maxSeconds + 's limit' });
    var longest = 0, longestLine = '';
    captions.forEach(function (c) {
      c.lines.forEach(function (l) {
        if (l.length > longest) { longest = l.length; longestLine = l; }
      });
    });
    checks.push({ id: 'line', pass: longest <= brief.maxLine,
      detail: longest <= brief.maxLine
        ? 'longest caption line ' + longest + ' of ' + brief.maxLine + ' characters'
        : 'caption line "' + longestLine + '" is ' + longest +
          ' characters, over the ' + brief.maxLine + ' limit' });
    var first = null;
    for (var i = 0; i < checks.length; i++)
      if (!checks[i].pass) { first = checks[i]; break; }
    return { pass: !first, firstFailure: first, checks: checks,
             duration: round3(duration), longestLine: longest };
  }

  /* One call builds one version; the matrix is the same call across
     every level and size, so "every version" is computed, not typed. */
  function buildVersion(input) {
    var words = tokenize(input.text);
    if (!words.length) return { ok: false, reason: 'no text yet' };
    var parsed = parseTimings(input.timingsRaw, words);
    var timings = parsed.ok ? parsed.timings : estimateTimings(words);
    var timingSource = parsed.ok ? 'pasted' : 'estimate';
    var rangeResult = parseRanges(input.rangesRaw, words.length);
    if (!rangeResult.ok) return { ok: false, reason: rangeResult.reason };
    var kept = cutWords(timings, rangeResult.ranges);
    var captions = buildCaptions(kept, input.level, input.size);
    var brief = {
      quoted: tokenize(String(input.quotedRaw || '').replace(/,/g, ' ')),
      maxSeconds: Number(input.maxSeconds) > 0 ? Number(input.maxSeconds) : 30,
      maxLine: Number(input.maxLine) > 0 ? Number(input.maxLine)
                                        : SIZES[input.size].maxLine
    };
    var check = checkBrief(kept, captions, brief);
    return { ok: true, words: words, timings: timings,
             timingSource: timingSource,
             timingNote: parsed.ok ? 'pasted word timings'
                       : 'estimated timings (' + parsed.reason + ')',
             ranges: rangeResult.ranges, kept: kept, captions: captions,
             brief: brief, check: check,
             level: input.level, size: input.size };
  }

  function variantJson(version) {
    return JSON.stringify({
      app: 'AnF Spanish', kind: 'story-version', version: 1,
      level: version.level, size: version.size,
      timingSource: version.timingSource, timingNote: version.timingNote,
      keptRanges: version.ranges,
      keptWords: version.kept,
      captions: version.captions,
      brief: version.brief,
      check: { pass: version.check.pass,
               firstFailure: version.check.firstFailure
                 ? version.check.firstFailure.detail : null,
               duration: version.check.duration,
               longestLine: version.check.longestLine },
      signature: 'AnF'
    }, null, 2) + '\n';
  }

  var api = { LEVELS: LEVELS, SIZES: SIZES, PRESETS: PRESETS,
              tokenize: tokenize, estimateTimings: estimateTimings,
              parseTimings: parseTimings, parseRanges: parseRanges,
              cutWords: cutWords, glossFor: glossFor,
              displayWord: displayWord, buildCaptions: buildCaptions,
              toSrt: toSrt, srtTime: srtTime, checkBrief: checkBrief,
              buildVersion: buildVersion, variantJson: variantJson };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.AnFStoryVersions = api;

  /* ---------- DOM card (collapsed, labelled) ---------- */
  if (typeof document === 'undefined') return;
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function download(name, content, type) {
    var blob = new Blob([content], { type: type });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
  }

  function mount() {
    var host = document.getElementById('story-versions');
    if (!host || host.dataset.mounted) return;
    host.dataset.mounted = '1';

    var details = el('details', 'card declutter-group story-versions');
    var summary = el('summary');
    summary.appendChild(el('span', 'declutter-title', 'One story, every version'));
    summary.appendChild(el('span', 'muted small declutter-sub',
      ' One cut, captions for every level and size — SRT + variant JSON'));
    details.appendChild(summary);
    details.appendChild(el('p', 'muted small',
      'Pick or type a short Spanish text. Keep the word ranges you want; ' +
      'captions are derived from those kept words. Level changes how many ' +
      'words carry an English gloss, size changes caption line length. ' +
      'Without pasted word timings, timings are estimated and labelled.'));

    var presetLabel = el('label', 'sv-field', 'Story ');
    var preset = el('select'); preset.id = 'sv-preset';
    PRESETS.forEach(function (p) {
      var o = el('option', null, p.title); o.value = p.id; preset.appendChild(o);
    });
    var own = el('option', null, 'My own text'); own.value = 'own';
    preset.appendChild(own);
    presetLabel.appendChild(preset);
    details.appendChild(presetLabel);

    var textLabel = el('label', 'sv-field', 'Spanish text ');
    var text = el('textarea'); text.id = 'sv-text'; text.rows = 4;
    text.value = PRESETS[0].text;
    textLabel.appendChild(text);
    details.appendChild(textLabel);

    var timingsLabel = el('label', 'sv-field',
      'Word timings, optional — one "word start end" line per word (seconds) ');
    var timings = el('textarea'); timings.id = 'sv-timings'; timings.rows = 3;
    timings.placeholder = 'María 0.0 0.5\ncamina 0.5 1.1';
    timingsLabel.appendChild(timings);
    details.appendChild(timingsLabel);

    var rangesLabel = el('label', 'sv-field',
      'Kept word ranges (blank = all; words are numbered in the preview) ');
    var ranges = el('input'); ranges.id = 'sv-ranges';
    ranges.placeholder = 'e.g. 1-12, 20-30';
    rangesLabel.appendChild(ranges);
    details.appendChild(rangesLabel);

    function radioGroup(name, values, checked) {
      var wrap = el('fieldset', 'sv-field');
      wrap.appendChild(el('legend', null, name));
      values.forEach(function (v) {
        var lab = el('label', 'sv-radio');
        var input = el('input'); input.type = 'radio';
        input.name = 'sv-' + name.toLowerCase(); input.value = v;
        if (v === checked) input.checked = true;
        lab.appendChild(input);
        lab.appendChild(document.createTextNode(' ' + v));
        wrap.appendChild(lab);
      });
      return wrap;
    }
    details.appendChild(radioGroup('Level', LEVELS, 'A1'));
    details.appendChild(radioGroup('Size', Object.keys(SIZES), '9:16'));

    var briefLabel = el('label', 'sv-field',
      'Brief — quoted words that must be in the kept cut ');
    var quoted = el('input'); quoted.id = 'sv-quoted';
    quoted.value = 'mercado, naranja';
    briefLabel.appendChild(quoted);
    details.appendChild(briefLabel);

    var limitLabel = el('label', 'sv-field', 'Brief — longest duration (seconds) ');
    var maxSeconds = el('input'); maxSeconds.id = 'sv-max-seconds';
    maxSeconds.type = 'number'; maxSeconds.min = '1'; maxSeconds.value = '30';
    limitLabel.appendChild(maxSeconds);
    details.appendChild(limitLabel);

    var status = el('p', 'small sv-status'); status.id = 'sv-status';
    status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
    details.appendChild(status);
    var preview = el('div', 'sv-preview'); preview.id = 'sv-preview';
    details.appendChild(preview);

    var actions = el('div', 'sv-actions');
    var srtBtn = el('button', 'btn small', 'Download captions (.srt)');
    srtBtn.type = 'button'; srtBtn.id = 'sv-download-srt';
    var jsonBtn = el('button', 'btn small', 'Download variant (.json)');
    jsonBtn.type = 'button'; jsonBtn.id = 'sv-download-json';
    actions.appendChild(srtBtn); actions.appendChild(jsonBtn);
    details.appendChild(actions);
    host.appendChild(details);

    var current = null;
    function picked(name) {
      var n = details.querySelector('input[name="sv-' + name + '"]:checked');
      return n ? n.value : null;
    }
    function render() {
      var input = { text: text.value, timingsRaw: timings.value,
                    rangesRaw: ranges.value, level: picked('level'),
                    size: picked('size'), quotedRaw: quoted.value,
                    maxSeconds: maxSeconds.value };
      current = buildVersion(input);
      preview.textContent = '';
      if (!current.ok) {
        status.textContent = 'Not built: ' + current.reason + '.';
        srtBtn.disabled = jsonBtn.disabled = true;
        return;
      }
      srtBtn.disabled = jsonBtn.disabled = false;
      var keptIdx = {};
      current.kept.forEach(function (w) { keptIdx[w.index] = true; });
      var numbered = el('p', 'small sv-numbered');
      current.words.forEach(function (w, i) {
        var s = el('span', keptIdx[i + 1] ? 'sv-kept' : 'sv-cut',
                   (i + 1) + ' ' + w + '  ');
        numbered.appendChild(s);
      });
      preview.appendChild(numbered);
      preview.appendChild(el('p', 'small muted',
        current.timingNote + ' · kept ' + current.kept.length + ' of ' +
        current.words.length + ' words · ' + current.captions.length +
        ' captions · ' + current.check.duration.toFixed(2) + 's'));
      var list = el('ol', 'sv-captions');
      current.captions.forEach(function (c) {
        list.appendChild(el('li', null,
          c.start.toFixed(2) + '–' + c.end.toFixed(2) + 's  ' +
          c.lines.join(' / ')));
      });
      preview.appendChild(list);

      var matrix = el('table', 'sv-matrix');
      var head = el('tr');
      head.appendChild(el('th', null, 'Captions'));
      Object.keys(SIZES).forEach(function (s) {
        head.appendChild(el('th', null, s));
      });
      matrix.appendChild(head);
      LEVELS.forEach(function (level) {
        var row = el('tr');
        row.appendChild(el('th', null, level));
        Object.keys(SIZES).forEach(function (size) {
          var v = buildVersion({ text: input.text, timingsRaw: input.timingsRaw,
            rangesRaw: input.rangesRaw, level: level, size: size,
            quotedRaw: input.quotedRaw, maxSeconds: input.maxSeconds });
          var cell = el('td', level === current.level && size === current.size
                        ? 'sv-current' : null,
                        v.ok ? String(v.captions.length) : '—');
          row.appendChild(cell);
        });
        matrix.appendChild(row);
      });
      preview.appendChild(matrix);

      status.textContent = current.check.pass
        ? 'Brief check: PASS — ' +
          current.check.checks.map(function (c) { return c.detail; }).join('; ') + '.'
        : 'Brief check: FAIL — first failure: ' +
          current.check.firstFailure.detail + '.';
    }
    preset.addEventListener('change', function () {
      var p = PRESETS.filter(function (x) { return x.id === preset.value; })[0];
      if (p) text.value = p.text;
      render();
    });
    [text, timings, ranges, quoted, maxSeconds].forEach(function (n) {
      n.addEventListener('input', render);
    });
    details.addEventListener('change', render);
    srtBtn.addEventListener('click', function () {
      if (current && current.ok)
        download('anf-story-' + current.level + '-' +
                 current.size.replace(':', 'x') + '.srt',
                 toSrt(current.captions), 'text/plain;charset=utf-8');
    });
    jsonBtn.addEventListener('click', function () {
      if (current && current.ok)
        download('anf-story-' + current.level + '-' +
                 current.size.replace(':', 'x') + '.json',
                 variantJson(current), 'application/json');
    });
    render();
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);

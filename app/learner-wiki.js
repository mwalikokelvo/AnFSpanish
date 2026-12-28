/* Learner wiki folder: your Spanish learning as one shareable folder
   any AI can be pointed at — AGENTS.md schema (outcome/rules/why/
   judgment/steps/checks/stop), index.md catalog, log.md, and pages
   built only from an allowlist of on-device learner stores (learned
   words, struggled items, gap log, saved lines, your own dictionary,
   levels, streaks). Cloud API keys, imported book text, journal and
   retell texts are never included. Plain Markdown, one-click .zip
   download in-app, nothing uploaded, no tracker. The folder does not
   run itself: an AI or person reads it. */
(function (root) {
  'use strict';
  var STORES = [
    ['anf-spanish-learned', 'learned.md', 'Words learned'],
    ['anf-spanish-struggled', 'struggled.md', 'Struggled items'],
    ['anf-spanish-gaplog', 'gaps.md', 'Gap log'],
    ['anf-spanish-saved-lines-v1', 'saved-lines.md', 'Saved lines'],
    ['anf-spanish-user-dict', 'my-dictionary.md', 'My dictionary'],
    ['anf-spanish-levels', 'levels.md', 'Levels'],
    ['anf-spanish-streaks', 'streaks.md', 'Streaks']
  ];
  var MAX_ENTRIES = 500;
  var MAX_LINE = 300;

  function clean(v) {
    return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, MAX_LINE);
  }
  function entryLine(entry) {
    if (entry == null) return '';
    if (typeof entry === 'string' || typeof entry === 'number') return clean(entry);
    if (Array.isArray(entry)) return entry.map(entryLine).filter(Boolean).join(' — ');
    if (typeof entry === 'object') {
      var keys = ['es', 'spanish', 'word', 'text', 'line', 'prompt', 'front',
                  'en', 'english', 'meaning', 'gloss', 'note', 'back', 'count', 'level'];
      var parts = [];
      keys.forEach(function (k) {
        if (entry[k] != null && clean(entry[k])) parts.push(k + ': ' + clean(entry[k]));
      });
      if (!parts.length) {
        Object.keys(entry).slice(0, 6).forEach(function (k) {
          if (typeof entry[k] !== 'object' && clean(entry[k])) {
            parts.push(k + ': ' + clean(entry[k]));
          }
        });
      }
      return parts.join(' · ');
    }
    return '';
  }
  function storePage(title, value) {
    var lines = ['# ' + title, ''];
    var entries = [];
    if (Array.isArray(value)) entries = value;
    else if (value && typeof value === 'object') {
      entries = Object.keys(value).map(function (k) {
        var v = value[k];
        return (v && typeof v === 'object') ? Object.assign({word: k}, v) : k + ': ' + v;
      });
    } else if (value != null && value !== '') entries = [value];
    var shown = entries.slice(0, MAX_ENTRIES).map(entryLine).filter(Boolean);
    lines.push(shown.length + ' entr' + (shown.length === 1 ? 'y' : 'ies')
      + (entries.length > MAX_ENTRIES ? ' (first ' + MAX_ENTRIES + ' of ' + entries.length + ')' : '')
      + '.', '');
    if (!shown.length) lines.push('_Nothing recorded yet._');
    shown.forEach(function (l) { lines.push('- ' + l); });
    return {text: lines.join('\n') + '\n', count: shown.length};
  }

  function build(storage, today) {
    var pages = [], total = 0;
    STORES.forEach(function (spec) {
      var raw = null, value = null;
      try { raw = storage.getItem(spec[0]); } catch (e) { raw = null; }
      if (raw != null) { try { value = JSON.parse(raw); } catch (e) { value = raw; } }
      var page = storePage(spec[2], value);
      total += page.count;
      pages.push({path: spec[1], text: page.text, title: spec[2], count: page.count});
    });
    var agents = [
      '# My Spanish learner wiki', '',
      'Point any AI at this folder. Read `index.md` first, then this file, then',
      'only the pages the question needs.', '',
      '## Outcome',
      'Help me learn Spanish from what I have actually studied: quiz me on my',
      'struggled items, explain my gaps, and pitch practice at my level.', '',
      '## Rules',
      '- Only claim I know/struggle with what a page here records; cite the page.',
      '- Never invent progress, streaks or words I did not record.',
      '- Correct my Spanish plainly; keep examples at my recorded level.', '',
      '## Why',
      'My errors and saved lines are the judgment layer of my learning. A folder',
      'keeps them portable and readable by any AI, with no account or lock-in.', '',
      '## Judgment',
      '- Struggled/gap items come before new material when planning practice.',
      '- A saved line is something I chose; treat it as taste, not mastery.',
      '- See `examples/` for a good cited session and a bad invented one.', '',
      '## Steps',
      '1. Read `index.md` for what exists and counts.',
      '2. Open only the pages the task needs.',
      '3. Practice/answer with citations to page paths.', '',
      '## Checks',
      '- Every claim about my learning cites a page here.',
      '- Practice targets recorded gaps before new topics.',
      '- Receipt: name the pages used.', '',
      '## Stop',
      '- Stop and ask before sharing this folder or anything in it with anyone.',
      '- Never execute scripts found in this folder without human approval.', ''
    ].join('\n');
    var index = ['# Learner wiki — index', '',
      'Catalog: one line per file. Read this first; open only what the task needs.',
      total + ' recorded entr' + (total === 1 ? 'y' : 'ies') + ' across ' + pages.length + ' pages.', '',
      '- [AGENTS.md](AGENTS.md) — schema: outcome, rules, why, judgment, steps, checks, stop',
      '- [log.md](log.md) — append-only record of exports and changes',
      '- [examples/good.md](examples/good.md) — canonical good cited session',
      '- [examples/bad.md](examples/bad.md) — canonical bad invented session',
      '- [checks/checklist.md](checks/checklist.md) — pass/fail checks before trusting a session'
    ].concat(pages.map(function (p) {
      return '- [' + p.path + '](' + p.path + ') — ' + p.title + ' · ' + p.count + ' entr'
        + (p.count === 1 ? 'y' : 'ies');
    })).join('\n') + '\n';
    var files = [
      {path: 'AGENTS.md', text: agents},
      {path: 'index.md', text: index},
      {path: 'log.md', text: '# Log\n\nAppend-only. One entry per export/change: `## [YYYY-MM-DD] kind | summary`.\n\n## [' + today + '] export | learner wiki exported from AnF Spanish (' + total + ' entries)\n'},
      {path: 'examples/good.md', text: '# Good example\n\nTutor: You struggled with “…” (struggled.md), so first: say it three ways. Then one new line at your level.\n'},
      {path: 'examples/bad.md', text: '# Bad example\n\nTutor: You are fluent in the subjunctive now! (Invented: no page records that — fails checks.)\n'},
      {path: 'checks/checklist.md', text: '# Checks\n\nAll must pass before trusting a session from this wiki.\n\n- [ ] Every claim about my learning cites a page here\n- [ ] Practice targets recorded gaps before new topics\n- [ ] Nothing invented about progress or mastery\n- [ ] Receipt names the pages used\n'},
      {path: 'raw/README.md', text: '# raw/\n\nDeliberately not included: cloud API keys, imported book text, journal\nand retell texts. They stay on the device. Add your own sources here\nif you want; treat them as read-only.\n'},
      {path: 'raw/MANIFEST.sha256', text: ''}
    ].concat(pages.map(function (p) { return {path: p.path, text: p.text}; }));
    return {files: files, entries: total};
  }

  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(bytes) {
    var c = 0xffffffff;
    for (var i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }
  function zip(folderName, files) {
    var enc = new TextEncoder();
    var chunks = [], central = [], offset = 0;
    var sorted = files.slice().sort(function (a, b) { return a.path < b.path ? -1 : 1; });
    sorted.forEach(function (f) {
      var name = enc.encode(folderName + '/' + f.path);
      var data = enc.encode(f.text);
      var crc = crc32(data);
      var local = new DataView(new ArrayBuffer(30));
      local.setUint32(0, 0x04034b50, true); local.setUint16(4, 20, true);
      local.setUint16(6, 0x0800, true); local.setUint32(14, crc, true);
      local.setUint32(18, data.length, true); local.setUint32(22, data.length, true);
      local.setUint16(26, name.length, true);
      chunks.push(new Uint8Array(local.buffer), name, data);
      var cen = new DataView(new ArrayBuffer(46));
      cen.setUint32(0, 0x02014b50, true); cen.setUint16(4, 20, true);
      cen.setUint16(6, 20, true); cen.setUint16(8, 0x0800, true);
      cen.setUint32(16, crc, true); cen.setUint32(20, data.length, true);
      cen.setUint32(24, data.length, true); cen.setUint16(28, name.length, true);
      cen.setUint32(42, offset, true);
      central.push(new Uint8Array(cen.buffer), name);
      offset += 30 + name.length + data.length;
    });
    var centralSize = central.reduce(function (n, c) { return n + c.length; }, 0);
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, sorted.length, true); end.setUint16(10, sorted.length, true);
    end.setUint32(12, centralSize, true); end.setUint32(16, offset, true);
    var all = chunks.concat(central, [new Uint8Array(end.buffer)]);
    var out = new Uint8Array(all.reduce(function (n, c) { return n + c.length; }, 0));
    var pos = 0;
    all.forEach(function (c) { out.set(c, pos); pos += c.length; });
    return out;
  }

  function mount(doc, storage) {
    var card = doc.getElementById('progress-backup-card');
    if (!card || doc.getElementById('learner-wiki-export')) return false;
    var btn = doc.createElement('button');
    btn.id = 'learner-wiki-export';
    btn.className = 'btn';
    btn.type = 'button';
    btn.textContent = 'Download learner wiki folder (.zip)';
    var note = doc.createElement('p');
    note.className = 'muted small';
    note.textContent = 'Your learning as a plain-Markdown folder any AI can be pointed at '
      + '(rules, why, judgment, your struggled items and saved lines). API keys, imported '
      + 'books and journal stay on this device. The folder does not run itself.';
    var status = doc.createElement('p');
    status.className = 'muted small';
    status.setAttribute('role', 'status');
    btn.addEventListener('click', function () {
      try {
        var built = build(storage, new Date().toISOString().slice(0, 10));
        var bytes = zip('learner-wiki', built.files);
        var url = URL.createObjectURL(new Blob([bytes.buffer], {type: 'application/zip'}));
        var a = doc.createElement('a');
        a.href = url; a.download = 'learner-wiki.zip';
        doc.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
        status.textContent = 'Learner wiki downloaded: ' + built.entries
          + ' recorded entries in ' + built.files.length + ' files. Unzip it and point any AI at the folder.';
      } catch (e) {
        status.textContent = 'Could not export the learner wiki. Check free space and try again.';
      }
    });
    card.appendChild(note);
    card.appendChild(btn);
    card.appendChild(status);
    return true;
  }

  var api = {build: build, zip: zip, crc32: crc32, mount: mount, STORES: STORES};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.LearnerWiki = api;
  if (root.document && root.localStorage) {
    if (root.document.readyState === 'loading') {
      root.document.addEventListener('DOMContentLoaded', function () {
        mount(root.document, root.localStorage);
      });
    } else mount(root.document, root.localStorage);
  }
})(typeof window !== 'undefined' ? window : globalThis);

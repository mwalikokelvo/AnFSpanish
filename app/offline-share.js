/* Offline share packet + store-and-forward queue — original code.
   Pattern learned (not copied) from offline mesh/share tools: a tiny
   self-describing packet that can travel by any channel (paste, QR
   scan of chunks, a note passed hand to hand), numbered chunks that
   reassemble out of order, a checksum so a mangled copy is caught,
   and a local queue that holds packets until the user sends them —
   the app itself never sends anything. A packet carries only words
   the user ticked (Spanish + English gloss, at most 12): never the
   whole deck, never progress, streaks or schedules. Import previews
   a receipt first; confirming adds only words not already saved,
   as brand-new cards — an existing word's schedule is never touched.
   Private session (safe-links shouldPersist() false): a packet may be
   made and copied in the moment, but nothing is queued, no note or
   receipt is saved, no card is added, and the existing queue is not
   mutated. The receipt is bound to the exact packet that was checked. */
(function (root) {
  'use strict';
  var PREFIX = 'ANFS1.', CHUNK = 120, MAX_WORDS = 12;
  var QUEUE_KEY = 'anf-spanish-offline-share-queue-v1';

  function checksum(s) { // FNV-1a, hex — integrity, not security
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16).padStart(8, '0');
  }
  function b64e(s) { return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function b64d(s) { return decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))); }
  /* cap is the packet limit by default; the selectable list passes a
     larger cap so words past 12 stay tickable for a smaller packet. */
  function cleanWords(words, cap) {
    var limit = (typeof cap === 'number' && cap >= 0) ? cap : MAX_WORDS;
    var seen = {}, out = [];
    (words || []).forEach(function (w) {
      var es = String((w && w.es) || '').trim().slice(0, 60);
      var en = String((w && w.en) || '').trim().slice(0, 80);
      var k = es.toLowerCase();
      if (!es || seen[k] || out.length >= limit) return;
      seen[k] = 1; out.push({ es: es, en: en });
    });
    return out;
  }

  function encodePacket(input) {
    var words = cleanWords(input && input.words);
    if (!words.length) return { error: 'Tick at least one word — a packet needs something to carry.' };
    var body = { v: 1, kind: 'word-share', words: words,
      note: String((input && input.note) || '').trim().slice(0, 140),
      made: (input && input.made) || new Date().toISOString().slice(0, 10) };
    var payload = b64e(JSON.stringify(body));
    return { packet: PREFIX + payload + '.' + checksum(payload), body: body };
  }
  function decodePacket(text) {
    var t = String(text || '').trim();
    if (t.indexOf(PREFIX) !== 0) return { error: 'That is not an AnF Spanish share packet (it should start with ' + PREFIX + ').' };
    var rest = t.slice(PREFIX.length), dot = rest.lastIndexOf('.');
    if (dot < 1) return { error: 'Packet is incomplete — its checksum is missing.' };
    var payload = rest.slice(0, dot), sum = rest.slice(dot + 1);
    if (checksum(payload) !== sum) return { error: 'Checksum mismatch — this copy was mangled in transit. Ask for it again; nothing was imported.' };
    var body;
    try { body = JSON.parse(b64d(payload)); } catch (e) { return { error: 'Packet payload could not be read. Nothing was imported.' }; }
    if (!body || body.v !== 1 || body.kind !== 'word-share' || !cleanWords(body.words).length)
      return { error: 'Packet is not a word-share packet this version understands. Nothing was imported.' };
    return { packet: t,
      body: { words: cleanWords(body.words), note: String(body.note || '').slice(0, 140),
        made: String(body.made || '').slice(0, 10) },
      receipt: 'Packet ' + sum.slice(0, 6) + ' · made ' + (body.made || 'unknown day') };
  }

  /* Numbered chunks for QR-style / hand-copied transfer:
     ANFS1/2/3:<slice> — any order, repeats tolerated, missing named. */
  function chunkPacket(packet) {
    var parts = [];
    for (var i = 0; i < packet.length; i += CHUNK) parts.push(packet.slice(i, i + CHUNK));
    return parts.map(function (p, i) { return 'ANFS1/' + (i + 1) + '/' + parts.length + ':' + p; });
  }
  function reassemble(text) {
    var found = {}, total = 0, any = false;
    String(text || '').split(/\s+/).forEach(function (line) {
      var m = line.match(/^ANFS1\/(\d+)\/(\d+):(.+)$/);
      if (!m) return;
      var n = +m[1], of = +m[2];
      if (n >= 1 && n <= of && of <= 50) { found[n] = m[3]; total = Math.max(total, of); any = true; }
    });
    if (!any) return decodePacket(text);
    var missing = [];
    for (var i = 1; i <= total; i++) if (!found[i]) missing.push(i);
    if (missing.length) return { error: 'Missing chunk' + (missing.length > 1 ? 's' : '') + ' ' + missing.join(', ') +
      ' of ' + total + ' — ask for just those; nothing was imported.', missing: missing, total: total };
    var joined = '';
    for (var j = 1; j <= total; j++) joined += found[j];
    return decodePacket(joined);
  }

  /* Store-and-forward queue: packets wait on this device until the
     user copies/sends them by hand and marks them sent. */
  function loadQueue(store) {
    try { var q = JSON.parse(store.getItem(QUEUE_KEY) || '[]'); return Array.isArray(q) ? q.filter(function (x) { return x && x.packet; }) : []; }
    catch (e) { return []; }
  }
  /* Honest storage: saved is true only when the write really landed
     (read back), so callers never claim "queued" for a lost packet. */
  function saveQueue(store, q) {
    var kept = q.slice(-30), text = JSON.stringify(kept), saved = false;
    try { store.setItem(QUEUE_KEY, text); saved = store.getItem(QUEUE_KEY) === text; } catch (e) {}
    kept.saved = saved;
    return kept;
  }
  function enqueue(store, entry) {
    var q = loadQueue(store);
    if (q.some(function (x) { return x.packet === entry.packet && x.state === entry.state; }))
      return { queue: q, duplicate: true, saved: true };
    q.push({ packet: entry.packet, label: String(entry.label || '').slice(0, 120),
      state: entry.state === 'received' ? 'received' : 'waiting',
      day: entry.day || new Date().toISOString().slice(0, 10) });
    var savedQ = saveQueue(store, q);
    return { queue: savedQ, duplicate: false, saved: savedQ.saved };
  }
  function markSent(store, packet) {
    return saveQueue(store, loadQueue(store).map(function (x) {
      return x.packet === packet && x.state === 'waiting' ? Object.assign({}, x, { state: 'sent' }) : x; }));
  }
  function removeFromQueue(store, packet) {
    return saveQueue(store, loadQueue(store).filter(function (x) { return x.packet !== packet; }));
  }

  /* deps: {words:[{es,en}], addWord(es,en)->'added'|'kept', store,
     shouldPersist()->bool (defaults to AnFSpanishSafe.shouldPersist)} */
  function mount(host, deps) {
    if (!host || !deps) return null;
    function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
    host.replaceChildren();
    var store = deps.store || root.localStorage;
    /* Fail closed: no privacy helper means no persistence claims. */
    function canPersist() {
      if (typeof deps.shouldPersist === 'function') return !!deps.shouldPersist();
      return !!(root.AnFSpanishSafe && root.AnFSpanishSafe.shouldPersist());
    }
    /* Mode latch: a packet/preview made in one session mode must not
       survive into another. Any action after a mode change first
       clears stale output/preview/status and requires a fresh explicit
       make/check in the current mode. Remounting (view change) is
       already fresh: mount() rebuilds the whole panel. */
    var lastMode = canPersist();
    function guardMode() {
      var now = canPersist();
      if (now === lastMode) return true;
      lastMode = now;
      current = ''; out.value = ''; chunkBox.hidden = true; chunkBox.replaceChildren();
      preview.hidden = true; preview.replaceChildren();
      incoming.value = ''; note.value = '';
      boxes.forEach(function (b) { b.box.checked = false; });
      status.textContent = 'Session mode changed — the previous packet and preview were cleared. ' +
        'Make or check a fresh one in the current mode. Nothing was saved or imported by that change.';
      renderQueue();
      return false;
    }
    var PRIVATE_MSG = 'Private session: nothing is saved on this device — no queue, note, receipt or new card. ' +
      'End the private session to queue or import.';
    /* Up to 24 saved words stay selectable; the 12-word cap applies
       only to the packet actually made. */
    var words = cleanWords(deps.words || [], 24);
    host.appendChild(el('p', 'kicker', 'Share offline, by packet'));
    host.appendChild(el('p', 'muted small',
      'Tick up to ' + MAX_WORDS + ' saved words and make a tiny checksummed packet to pass by any channel — paste, ' +
      'message, or numbered chunks for a camera. Packets wait in a queue on this device until you send them ' +
      'yourself; the app sends nothing, and a packet never carries your deck, progress or schedules.'));
    var status = el('p', 'muted small'); status.setAttribute('role', 'status');

    var list = el('div', 'share-word-list');
    var boxes = [];
    if (!words.length) list.appendChild(el('p', 'muted small', 'No saved words yet — save a word first, then it can travel in a packet.'));
    words.forEach(function (w) {
      var label = el('label', 'share-word');
      var box = document.createElement('input'); box.type = 'checkbox'; box.value = w.es;
      label.appendChild(box);
      label.appendChild(document.createTextNode(' ' + w.es + (w.en ? ' — ' + w.en : '')));
      boxes.push({ box: box, word: w }); list.appendChild(label);
    });
    var note = document.createElement('input');
    note.maxLength = 140; note.placeholder = 'Optional short note (140 characters)';
    note.setAttribute('aria-label', 'Optional short note for the packet'); note.className = 'share-note';
    var make = el('button', 'btn primary', 'Make packet & queue it'); make.type = 'button';
    var out = el('textarea', 'share-packet-out'); out.rows = 4; out.readOnly = true;
    out.setAttribute('aria-label', 'Your share packet — copy it, or copy the numbered chunks below');
    var copy = el('button', 'btn', 'Copy packet'); copy.type = 'button';
    var chunksBtn = el('button', 'btn', 'Show numbered chunks'); chunksBtn.type = 'button';
    var chunkBox = el('div', 'share-chunks'); chunkBox.hidden = true;
    var current = '';
    make.addEventListener('click', function () {
      if (!guardMode()) return;
      var picked = boxes.filter(function (b) { return b.box.checked; }).map(function (b) { return b.word; });
      if (picked.length > MAX_WORDS) {
        status.textContent = 'Tick at most ' + MAX_WORDS + ' words for one packet — ' + picked.length +
          ' are ticked, so nothing was made or queued.';
        return;
      }
      var made = encodePacket({ words: picked, note: note.value });
      if (made.error) { status.textContent = made.error; return; }
      current = made.packet; out.value = current; chunkBox.hidden = true;
      if (!canPersist()) {
        status.textContent = 'Packet made for copying now (' + made.body.words.length + ' words). ' + PRIVATE_MSG;
        return;
      }
      var r = enqueue(store, { packet: current, label: made.body.words.map(function (w) { return w.es; }).join(', '), state: 'waiting' });
      status.textContent = r.duplicate ? 'That exact packet is already waiting in your queue.'
        : !r.saved ? 'Packet made, but it could NOT be queued on this device (storage full or blocked). Copy it now — it will not be waiting later.'
        : 'Packet queued on this device (' + made.body.words.length + ' words). Copy it and send it however you like — then mark it sent below.';
      renderQueue();
    });
    copy.addEventListener('click', function () {
      if (!guardMode()) return;
      if (!current) { status.textContent = 'Make a packet first.'; return; }
      function blocked() { out.select(); status.textContent = 'Copy was blocked — the packet is selected, copy it manually. Nothing was sent.'; }
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText(current).then(function () { status.textContent = 'Copied. Nothing was sent by the app.'; }, blocked);
      else blocked();
    });
    chunksBtn.addEventListener('click', function () {
      if (!guardMode()) return;
      if (!current) { status.textContent = 'Make a packet first.'; return; }
      chunkBox.replaceChildren(el('p', 'muted small',
        'Send these numbered chunks in any order; the other side pastes them all in and missing parts are named.'));
      chunkPacket(current).forEach(function (c) {
        var t = el('textarea', 'share-chunk'); t.rows = 3; t.readOnly = true; t.value = c; chunkBox.appendChild(t);
      });
      chunkBox.hidden = false;
    });
    host.appendChild(list); host.appendChild(note); host.appendChild(make);
    host.appendChild(out); host.appendChild(copy); host.appendChild(chunksBtn); host.appendChild(chunkBox);

    host.appendChild(el('h3', null, 'Receive a packet'));
    var incoming = el('textarea', 'share-packet-in'); incoming.rows = 4;
    incoming.placeholder = 'Paste a packet, or all its numbered chunks in any order…';
    incoming.setAttribute('aria-label', 'Paste a received packet or its numbered chunks');
    var check = el('button', 'btn', 'Check packet'); check.type = 'button';
    var preview = el('div', 'share-preview'); preview.hidden = true;
    /* Editing the input invalidates any checked preview, so a receipt
       can never describe different material than what was previewed. */
    incoming.addEventListener('input', function () {
      if (!preview.hidden) {
        preview.hidden = true; preview.replaceChildren();
        status.textContent = 'Packet changed — check it again before importing. Nothing was imported.';
      }
    });
    check.addEventListener('click', function () {
      if (!guardMode()) return;
      var r = reassemble(incoming.value);
      preview.replaceChildren();
      if (r.error) { status.textContent = r.error; preview.hidden = true; return; }
      preview.appendChild(el('p', null, r.body.words.map(function (w) {
        return w.es + (w.en ? ' — ' + w.en : ''); }).join(' · ') + (r.body.note ? ' · Note: ' + r.body.note : '')));
      preview.appendChild(el('p', 'muted small', r.receipt +
        '. Confirming adds only words you have not saved yet, as new cards; words you already have keep their schedule untouched.' +
        (canPersist() ? '' : ' ' + PRIVATE_MSG)));
      var yes = el('button', 'btn primary', 'Confirm & add new words'); yes.type = 'button';
      var no = el('button', 'btn', 'Discard'); no.type = 'button';
      yes.addEventListener('click', function () {
        if (!guardMode()) return;
        if (!canPersist()) {
          status.textContent = PRIVATE_MSG + ' Nothing was added or logged.';
          return;
        }
        var added = 0, kept = 0, failed = 0;
        r.body.words.forEach(function (w) {
          var res;
          try { res = deps.addWord ? deps.addWord(w.es, w.en) : 'failed'; } catch (e) { res = 'failed'; }
          if (res === 'added') added++;
          else if (res === 'kept') kept++;
          else failed++;
        });
        /* Bound to the checked packet (r.packet), never reread from the
           editable input. */
        var logged = enqueue(store, { packet: r.packet, label: r.body.words.map(function (w) { return w.es; }).join(', '), state: 'received' });
        status.textContent = (logged.saved || logged.duplicate
            ? 'Receipt logged: ' : 'Words handled, but the receipt could NOT be saved on this device (storage full or blocked): ') +
          added + ' new word' + (added === 1 ? '' : 's') +
          ' added, ' + kept + ' already yours and left untouched' +
          (failed ? ', and ' + failed + ' could NOT be saved on this device (storage full or blocked) — ' +
            (failed === 1 ? 'it was' : 'they were') + ' not added.' : '.');
        preview.hidden = true; incoming.value = ''; renderQueue();
      });
      no.addEventListener('click', function () { preview.hidden = true; status.textContent = 'Discarded. Nothing was imported.'; });
      preview.appendChild(yes); preview.appendChild(no); preview.hidden = false;
    });
    host.appendChild(incoming); host.appendChild(check); host.appendChild(preview);

    var queueBox = el('div', 'share-queue');
    function renderQueue() {
      var q = loadQueue(store);
      queueBox.replaceChildren(el('h3', null, 'Queue on this device (' + q.length + ')'));
      if (!q.length) queueBox.appendChild(el('p', 'muted small', 'Empty. Packets you make or receive wait here until you act.'));
      q.forEach(function (item) {
        var row = el('div', 'share-queue-item');
        row.appendChild(el('strong', null, item.label || 'Packet'));
        row.appendChild(el('span', 'muted small', ' · ' + item.state + ' · ' + item.day));
        /* Reopen the exact stored packet so a queued packet can still
           be copied/chunked after leaving and returning. Read-only, so
           it stays available in a private session. */
        var open = el('button', 'btn', 'Open packet'); open.type = 'button';
        open.addEventListener('click', function () {
          if (!guardMode()) return;
          current = item.packet; out.value = current; chunkBox.hidden = true;
          status.textContent = 'Queued packet reopened above — copy it or show its numbered chunks. Nothing was sent by the app.';
        });
        row.appendChild(open);
        if (item.state === 'waiting') {
          var sent = el('button', 'btn', 'Mark sent'); sent.type = 'button';
          sent.addEventListener('click', function () {
            if (!guardMode()) return;
            if (!canPersist()) { status.textContent = PRIVATE_MSG + ' The queue was not changed.'; return; }
            var q2 = markSent(store, item.packet);
            status.textContent = q2.saved
              ? 'Marked sent. The packet stays as your receipt until you remove it.'
              : 'Could NOT save that change on this device (storage full or blocked) — it is still marked waiting.';
            renderQueue();
          });
          row.appendChild(sent);
        }
        var rm = el('button', 'btn', 'Remove'); rm.type = 'button';
        rm.addEventListener('click', function () {
          if (!guardMode()) return;
          if (!canPersist()) { status.textContent = PRIVATE_MSG + ' The queue was not changed.'; return; }
          var q3 = removeFromQueue(store, item.packet);
          if (!q3.saved) status.textContent = 'Could NOT remove it on this device (storage full or blocked) — it is still in the queue.';
          renderQueue();
        });
        row.appendChild(rm); queueBox.appendChild(row);
      });
    }
    host.appendChild(queueBox); host.appendChild(status);
    renderQueue();
    return { words: words.length };
  }

  var api = { encodePacket: encodePacket, decodePacket: decodePacket, chunkPacket: chunkPacket, cleanWords: cleanWords,
    reassemble: reassemble, loadQueue: loadQueue, enqueue: enqueue, markSent: markSent,
    removeFromQueue: removeFromQueue, mount: mount, PREFIX: PREFIX, QUEUE_KEY: QUEUE_KEY, MAX_WORDS: MAX_WORDS };
  root.ANF_OFFLINE_SHARE = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

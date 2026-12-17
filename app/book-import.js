/* AnF Spanish — personal book import core (shared-core candidate).
 *
 * Parses the user's own TXT / EPUB book file entirely on this device
 * into chapters of sentences, and stores it in IndexedDB on this
 * device only. Imported text is never uploaded, never sent to any
 * translation or analytics service, and never enters the repo.
 * Rendering is the caller's job and must use textContent / DOM APIs:
 * everything returned here is plain text, never markup.
 *
 * Allocation: this parse + storage core is written to be reusable by
 * AnFBooks later (same guards, same chapter/sentence shape); each app
 * ships only its own reader slice. Guard patterns mirror the AnFBooks
 * document core: EPUB mimetype check, per-entry size caps enforced
 * while reading (not just declared sizes), ".." path rejection.
 *
 * PDF is deliberately not parsed here: there is no PDF text-layer
 * route in this repo, and vendoring a PDF engine would add megabytes
 * to an offline-first web app. The UI says so honestly and the
 * harvest doc queues the PDF slice.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.AnFBookImport = api;
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  var LIMITS = {
    fileBytes: 20 * 1024 * 1024,      /* whole picked file */
    zipEntries: 2000,                  /* EPUB entry count */
    entryBytes: 16 * 1024 * 1024,      /* one uncompressed entry */
    totalUncompressed: 64 * 1024 * 1024,
    ratio: 100,                        /* uncompressed : compressed */
    ratioFloor: 1024 * 1024,           /* ratio guard applies above 1 MB */
    textChars: 6 * 1000 * 1000,        /* extracted book text */
    markupChars: 12 * 1000 * 1000,     /* cumulative spine XHTML processed */
    chapters: 500,
    sentencesPerChapter: 400           /* reader render chunk */
  };

  function fail(msg) { throw new Error(msg); }
  function mb(n) { return Math.round(n / (1024 * 1024)) + ' MB'; }

  /* ---------- sentence + chapter splitting (pure text) ---------- */

  var ABBREV = /^(sr|sra|srta|dr|dra|etc|p\.?\s*ej|cap|núm|num|pág|pag|vol|ed|aprox|ud|uds|vs|art|fig)$/i;

  function splitSentences(text) {
    var clean = String(text || '').replace(/\r\n?/g, '\n')
      .replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
    if (!clean) return [];
    var out = [];
    clean.split(/\n\n+/).forEach(function (para) {
      var p = para.replace(/\n/g, ' ').trim();
      if (!p) return;
      /* Walk terminators; a split needs end-of-text or a following
         capital / opening mark, and must not be an abbreviation,
         initial, or decimal. Dialogue dashes stay with their line. */
      var start = 0, i = 0;
      while (i < p.length) {
        var ch = p[i];
        if (ch !== '.' && ch !== '!' && ch !== '?' && ch !== '…') { i++; continue; }
        var j = i;
        while (j < p.length && '.!?…'.indexOf(p[j]) !== -1) j++;
        while (j < p.length && '"”’»)]'.indexOf(p[j]) !== -1) j++;
        var k = j;
        while (k < p.length && /\s/.test(p[k])) k++;
        var hasRest = k < p.length;
        var hadSpace = k > j;
        if (hasRest && !hadSpace) { i = j; continue; }
        if (hasRest && !/[A-ZÁÉÍÓÚÜÑ¿¡"“«—-]/.test(p[k])) { i = j; continue; }
        if (ch === '.' && j === i + 1) {
          var before = p.slice(Math.max(start, i - 40), i);
          var lastWord = (before.match(/([\p{L}.]+)$/u) || [])[1] || '';
          if (ABBREV.test(lastWord) || /^[A-ZÁÉÍÓÚÜÑ]$/.test(lastWord)) { i = j; continue; }
          if (/\d$/.test(before) && hasRest && /\d/.test(p[k])) { i = j; continue; }
        }
        var s = p.slice(start, j).trim();
        if (s) out.push(s);
        start = k;
        i = start;
      }
      var tail = p.slice(start).trim();
      if (tail) out.push(tail);
    });
    /* Bound sentence length: unpunctuated/OCR text must not become
       one giant line that freezes the reader tokenizing it. */
    var bounded = [];
    out.forEach(function (s) {
      while (s.length > 600) {
        var cut = s.lastIndexOf(' ', 600);
        if (cut < 200) cut = 600;
        bounded.push(s.slice(0, cut).trim());
        s = s.slice(cut).trim();
      }
      if (s) bounded.push(s);
    });
    return bounded;
  }

  var HEADING = /^(cap[íi]tulo|chapter|parte|part|libro|book|secci[óo]n|section)\s+(\d+|[ivxlcdm]+|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|one|two|three|four|five|six|seven|eight|nine|ten)\b\s*[:.\-–—]?\s*(.{0,50})$/i;
  function isHeadingLine(line) {
    var t = line.trim();
    if (!t || t.length > 80) return false;
    if (/^#{1,3}\s+\S/.test(t)) return true;
    var hm = t.match(HEADING);
    if (hm && !/[.!?…]$/.test(hm[3] || '')) return true;
    /* Short all-caps line with letters and no sentence punctuation. */
    if (t.length >= 3 && t === t.toUpperCase() && /[A-ZÁÉÍÓÚÜÑ]/.test(t) &&
        !/[.!?…,:;]$/.test(t) && t.split(/\s+/).length <= 8) return true;
    return false;
  }

  /* Chunk an over-long chapter so the reader renders a bounded number
     of sentence lines at a time; titles keep the chapter name. */
  function chunkChapter(title, sentences, out) {
    if (!sentences.length) return;
    var groups = [], cur = [], curChars = 0;
    sentences.forEach(function (s) {
      var len = (typeof s === 'string' ? s : (s.es || '')).length;
      if (cur.length && (cur.length >= LIMITS.sentencesPerChapter ||
          curChars + len > 80000)) {
        groups.push(cur); cur = []; curChars = 0;
      }
      cur.push(s); curChars += len;
    });
    if (cur.length) groups.push(cur);
    if (groups.length === 1) { out.push({ title: title, sentences: groups[0] }); return; }
    groups.forEach(function (g, i) {
      out.push({ title: title + ' (' + (i + 1) + '/' + groups.length + ')', sentences: g });
    });
  }

  function chaptersFromText(text, fallbackTitle) {
    var lines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
    var raw = [], cur = null;
    lines.forEach(function (line) {
      if (isHeadingLine(line)) {
        cur = { title: line.trim().replace(/^#{1,3}\s+/, ''), body: [] };
        raw.push(cur);
      } else {
        if (!cur) { cur = { title: '', body: [] }; raw.push(cur); }
        cur.body.push(line);
      }
    });
    var chapters = [];
    raw.forEach(function (r) {
      var sents = splitSentences(r.body.join('\n'));
      if (!sents.length) return;
      var title = r.title ||
        (chapters.length === 0 && raw.length > 1 ? 'Inicio' : fallbackTitle || 'Book');
      chunkChapter(title, sents, chapters);
    });
    /* No headings at all: name the chunks Part 1..N when there are
       several, so continue-reading still has a place to point at. */
    if (raw.length === 1 && chapters.length > 1) {
      chapters.forEach(function (c, i) { c.title = 'Part ' + (i + 1) + ' of ' + chapters.length; });
    }
    return chapters;
  }

  function finishBook(meta, chapters) {
    chapters = chapters.filter(function (c) { return c.sentences.length; });
    if (!chapters.length) fail('No readable text was found in that file.');
    if (chapters.length > LIMITS.chapters) {
      fail('That book has more than ' + LIMITS.chapters + ' chapters — too many to import safely.');
    }
    var total = 0, chars = 0;
    chapters.forEach(function (c) {
      total += c.sentences.length;
      c.sentences.forEach(function (s) { chars += s.length; });
    });
    if (chars > LIMITS.textChars) {
      fail('That book\'s text is larger than the ' + Math.round(LIMITS.textChars / 1e6) +
        ' million character import limit.');
    }
    return {
      title: (meta.title || 'Untitled book').trim().slice(0, 200) || 'Untitled book',
      author: (meta.author || '').trim().slice(0, 200),
      format: meta.format,
      chapters: chapters,
      totalSentences: total
    };
  }

  /* ---------- TXT ---------- */

  function decodeText(bytes) {
    var text;
    try {
      text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    } catch (e) {
      /* Older Spanish texts are often Windows-1252; decode that way
         rather than refusing, but never guess beyond it. */
      text = new TextDecoder('windows-1252').decode(bytes);
    }
    return text.replace(/^\uFEFF/, '');
  }

  function parseTxt(bytes, fileName) {
    if (bytes.indexOf(0) !== -1) {
      fail('That does not look like a plain text file (it contains binary data).');
    }
    var text = decodeText(bytes);
    if (text.length > LIMITS.textChars) {
      fail('That book\'s text is larger than the ' +
        Math.round(LIMITS.textChars / 1e6) + ' million character import limit.');
    }
    var rawLines = text.split(/\r?\n/);
    var firstIdx = rawLines.findIndex(function (l) { return l.trim(); });
    var firstLine = firstIdx === -1 ? '' : rawLines[firstIdx].trim();
    var nextRaw = firstIdx === -1 ? '' : (rawLines[firstIdx + 1] || '');
    var separated = !nextRaw.trim() || isHeadingLine(nextRaw.trim());
    var title = '';
    if (firstLine && separated && rawLines.filter(function (l) { return l.trim(); }).length > 1 &&
        firstLine.length <= 80 &&
        !/[.!?…]$/.test(firstLine) && !isHeadingLine(firstLine)) {
      title = firstLine;
      /* The title line is the cover, not the first sentence. */
      text = text.replace(/^\s*[^\n]*\n?/, '');
    }
    if (!title) title = String(fileName || 'Book').replace(/\.[^.]+$/, '');
    return finishBook({ title: title, format: 'TXT' },
      chaptersFromText(text, title));
  }

  /* ---------- ZIP (EPUB container) with bomb/traversal guards ---------- */

  var CRC_TABLE = null;
  function crc32(bytes) {
    if (!CRC_TABLE) {
      CRC_TABLE = [];
      for (var n = 0; n < 256; n++) {
        var c = n;
        for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        CRC_TABLE[n] = c >>> 0;
      }
    }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) {
      crc = CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }

  function checkEntryName(name) {
    if (!name || name.length > 512) fail('That EPUB contains an entry with an invalid name.');
    if (name.indexOf('\\') !== -1 || name.charAt(0) === '/' ||
        /^[a-zA-Z]:/.test(name) ||
        name.split('/').indexOf('..') !== -1) {
      fail('That EPUB contains an unsafe file path ("' + name.slice(0, 60) + '") and was not imported.');
    }
  }

  /* Read the central directory only; nothing is decompressed until
     every declared size has passed the guards. */
  function readZipDirectory(bytes) {
    var view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    var eocd = -1;
    var scanFrom = Math.max(0, bytes.length - 65557);
    for (var i = bytes.length - 22; i >= scanFrom; i--) {
      if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd === -1) fail('That file is not a readable EPUB (no zip directory found).');
    var count = view.getUint16(eocd + 10, true);
    var dirSize = view.getUint32(eocd + 12, true);
    var dirOffset = view.getUint32(eocd + 16, true);
    if (count === 0xFFFF || dirOffset === 0xFFFFFFFF) {
      fail('That EPUB uses ZIP64, which this importer does not support yet.');
    }
    if (count > LIMITS.zipEntries) {
      fail('That EPUB has ' + count + ' files inside — over the ' +
        LIMITS.zipEntries + ' entry safety limit.');
    }
    if (dirOffset + dirSize > bytes.length) fail('That EPUB is damaged (directory past end of file).');
    var entries = [], totalUncompressed = 0, pos = dirOffset;
    var decoder = new TextDecoder('utf-8');
    for (var n = 0; n < count; n++) {
      if (pos + 46 > bytes.length || view.getUint32(pos, true) !== 0x02014b50) {
        fail('That EPUB is damaged (bad directory entry).');
      }
      var flags = view.getUint16(pos + 8, true);
      var method = view.getUint16(pos + 10, true);
      var crc = view.getUint32(pos + 16, true);
      var compSize = view.getUint32(pos + 20, true);
      var uncompSize = view.getUint32(pos + 24, true);
      var nameLen = view.getUint16(pos + 28, true);
      var extraLen = view.getUint16(pos + 30, true);
      var commentLen = view.getUint16(pos + 32, true);
      var localOffset = view.getUint32(pos + 42, true);
      var name = decoder.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
      pos += 46 + nameLen + extraLen + commentLen;
      if (name.slice(-1) === '/') continue; /* directory */
      checkEntryName(name);
      if (flags & 0x1) fail('That EPUB is encrypted/DRM-protected and cannot be imported.');
      if (method !== 0 && method !== 8) {
        fail('That EPUB uses a compression method this importer does not support.');
      }
      if (compSize === 0xFFFFFFFF || uncompSize === 0xFFFFFFFF) {
        fail('That EPUB uses ZIP64, which this importer does not support yet.');
      }
      if (uncompSize > LIMITS.entryBytes) {
        fail('One file inside that EPUB expands past the ' + mb(LIMITS.entryBytes) + ' safety limit.');
      }
      if (uncompSize > LIMITS.ratioFloor &&
          uncompSize > Math.max(1, compSize) * LIMITS.ratio) {
        fail('That EPUB expands at an unsafe ratio (possible zip bomb) and was not imported.');
      }
      totalUncompressed += uncompSize;
      if (totalUncompressed > LIMITS.totalUncompressed) {
        fail('That EPUB expands past the ' + mb(LIMITS.totalUncompressed) + ' safety limit.');
      }
      entries.push({ name: name, method: method, crc: crc, compSize: compSize,
        uncompSize: uncompSize, localOffset: localOffset });
    }
    return entries;
  }

  /* Default inflater: the platform DecompressionStream, read with a
     hard cap so a lying header cannot expand past the limit in
     memory. Tests inject Node zlib instead. */
  function platformInflate(compBytes, cap) {
    if (typeof DecompressionStream === 'undefined') {
      return Promise.reject(new Error(
        'This browser cannot unpack EPUB files (no DecompressionStream). TXT import still works.'));
    }
    var stream = new DecompressionStream('deflate-raw');
    var writer = stream.writable.getWriter();
    writer.write(compBytes).then(function () { return writer.close(); })
      .catch(function () {});
    var reader = stream.readable.getReader();
    var chunks = [], total = 0;
    function pump() {
      return reader.read().then(function (r) {
        if (r.done) {
          var out = new Uint8Array(total), off = 0;
          chunks.forEach(function (c) { out.set(c, off); off += c.length; });
          return out;
        }
        total += r.value.length;
        if (total > cap) {
          try { reader.cancel(); } catch (e) {}
          fail('A file inside that EPUB expands past its declared size and was not imported.');
        }
        chunks.push(r.value);
        return pump();
      });
    }
    return pump().catch(function (e) {
      if (e && /expands past/.test(e.message)) throw e;
      fail('That EPUB is damaged (a file inside could not be unpacked).');
    });
  }

  function extractEntry(bytes, entry, inflate) {
    var view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    var pos = entry.localOffset;
    if (pos + 30 > bytes.length || view.getUint32(pos, true) !== 0x04034b50) {
      fail('That EPUB is damaged (bad local header for "' + entry.name + '").');
    }
    var nameLen = view.getUint16(pos + 26, true);
    var extraLen = view.getUint16(pos + 28, true);
    var dataStart = pos + 30 + nameLen + extraLen;
    var dataEnd = dataStart + entry.compSize;
    if (dataEnd > bytes.length) fail('That EPUB is damaged (truncated file inside).');
    var comp = bytes.subarray(dataStart, dataEnd);
    var done = entry.method === 0
      ? Promise.resolve(new Uint8Array(comp))
      : Promise.resolve().then(function () {
          return inflate(comp, Math.min(entry.uncompSize, LIMITS.entryBytes));
        });
    return done.catch(function (e) {
      if (e && /expands past|larger than|maxOutputLength/i.test(e.message || '')) {
        fail('A file inside that EPUB expands past its declared size and was not imported.');
      }
      fail('That EPUB is damaged (a file inside could not be unpacked).');
    }).then(function (out) {
      if (out.length !== entry.uncompSize) {
        fail('That EPUB is damaged (size mismatch inside).');
      }
      if (crc32(out) !== entry.crc) fail('That EPUB is damaged (checksum mismatch inside).');
      return out;
    });
  }

  /* ---------- EPUB text extraction (markup -> plain text only) ---------- */

  var ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'",
    nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', laquo: '«', raquo: '»',
    lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”',
    aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó', uacute: 'ú',
    Aacute: 'Á', Eacute: 'É', Iacute: 'Í', Oacute: 'Ó', Uacute: 'Ú',
    ntilde: 'ñ', Ntilde: 'Ñ', uuml: 'ü', Uuml: 'Ü',
    iexcl: '¡', iquest: '¿', copy: '©' };

  function decodeEntities(s) {
    return String(s).replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, function (m, body) {
      if (body.charAt(0) === '#') {
        var code = (body.charAt(1) === 'x' || body.charAt(1) === 'X')
          ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
        if (code > 0 && code < 0x110000) {
          try { return String.fromCodePoint(code); } catch (e) { return ''; }
        }
        return '';
      }
      return Object.prototype.hasOwnProperty.call(ENTITIES, body) ? ENTITIES[body] : m;
    });
  }

  /* XHTML -> plain text. Script/style/head content is removed whole,
     block tags become paragraph breaks, every other tag is dropped
     (attributes such as onerror never survive), and entities decode
     to literal characters that the reader renders via textContent. */
  /* Linear scan removing comments and script/style/head/svg/math
     blocks whole. Regexes with lazy [\s\S]*? rescanned to end of
     input per unclosed opener (quadratic freeze on a crafted EPUB);
     this walks the string once with indexOf. Unclosed dangerous
     blocks drop the rest of the document (safe side). */
  /* Bounded scan for a tag's closing '>': stops at the next '<' or
     after 4000 chars, so crafted repeats can never rescan to end of
     input per opener. Returns gt index, or -restartIndex, or -1. */
  function scanTagEnd(s, lt) {
    var limit = Math.min(s.length, lt + 4001);
    for (var k = lt + 1; k < limit; k++) {
      if (s.charAt(k) === '>') return k;
      if (s.charAt(k) === '<') return -k;
    }
    return -1;
  }
  function stripDangerousBlocks(s) {
    var lower = s.toLowerCase();
    var out = [], i = 0;
    var DANGER = ['script', 'style', 'head', 'svg', 'math'];
    while (i < s.length) {
      var lt = s.indexOf('<', i);
      if (lt === -1) { out.push(s.slice(i)); break; }
      out.push(s.slice(i, lt));
      if (lower.startsWith('<!--', lt)) {
        var cEnd = s.indexOf('-->', lt + 4);
        if (cEnd === -1) break;
        out.push(' '); i = cEnd + 3; continue;
      }
      if (lower.startsWith('<![cdata[', lt)) {
        var dEnd = s.indexOf(']]>', lt + 9);
        if (dEnd === -1) break;
        out.push(s.slice(lt + 9, dEnd)); i = dEnd + 3; continue;
      }
      var tag = null;
      for (var d = 0; d < DANGER.length; d++) {
        var open = '<' + DANGER[d];
        if (lower.startsWith(open, lt)) {
          var after = s.charAt(lt + open.length);
          if (after === '' || /[\s/>]/.test(after)) { tag = DANGER[d]; break; }
        }
      }
      if (!tag) { out.push('<'); i = lt + 1; continue; }
      var gt = scanTagEnd(s, lt);
      if (gt === -1) break;
      if (gt < 0) { i = -gt; continue; }
      if (s.charAt(gt - 1) === '/') { out.push(' '); i = gt + 1; continue; }
      var close = lower.indexOf('</' + tag, gt + 1);
      if (close === -1) break; /* unclosed: drop the rest, safe side */
      var closeGt = scanTagEnd(s, close);
      if (closeGt < 0) break;
      out.push(' '); i = closeGt + 1;
    }
    return out.join('');
  }


  var BLOCK_TAGS = { p:1, div:1, section:1, article:1, h1:1, h2:1, h3:1,
    h4:1, h5:1, h6:1, li:1, blockquote:1, tr:1, br:1, hr:1 };
  /* Single-pass tag stripper: block tags become paragraph breaks,
     other tags a space. An unclosed '<' restarts at the next '<'
     instead of rescanning to end of input (quadratic freeze). */
  function stripTagsLinear(s) {
    var out = [], i = 0;
    while (i < s.length) {
      var lt = s.indexOf('<', i);
      if (lt === -1) { out.push(s.slice(i)); break; }
      out.push(s.slice(i, lt));
      var gt = scanTagEnd(s, lt);
      if (gt === -1) { out.push(s.slice(lt)); break; }
      if (gt < 0) { i = -gt; continue; }
      var inner = s.slice(lt + 1, gt).trim().toLowerCase();
      var name = inner.replace(/^\//, '').split(/[\s/>]/)[0];
      out.push(BLOCK_TAGS[name] ? '\n\n' : ' ');
      i = gt + 1;
    }
    return out.join('');
  }
  /* Single-pass extraction of <name ...> tag strings (OPF/container).
     Bounded count and tag length; unclosed tags restart, never rescan. */
  function extractTags(xml, name, cap) {
    var lower = xml.toLowerCase();
    var open = '<' + name;
    var out = [], i = 0;
    while (i < xml.length && out.length < (cap || 20000)) {
      var lt = lower.indexOf(open, i);
      if (lt === -1) break;
      var after = xml.charAt(lt + open.length);
      if (after !== '' && !/[\s/>]/.test(after)) { i = lt + open.length; continue; }
      var gt = scanTagEnd(xml, lt);
      if (gt === -1) break;
      if (gt < 0) { i = -gt; continue; }
      out.push(xml.slice(lt, gt + 1));
      i = gt + 1;
    }
    return out;
  }

  function xhtmlToText(xhtml) {
    var s = stripDangerousBlocks(String(xhtml || ''));
    var heading = '';
    var hLower = s.toLowerCase();
    var hStart = Math.min(
      hLower.indexOf('<h1') === -1 ? Infinity : hLower.indexOf('<h1'),
      hLower.indexOf('<h2') === -1 ? Infinity : hLower.indexOf('<h2'));
    if (hStart !== Infinity) {
      var hGt = scanTagEnd(s, hStart);
      var hClose = hLower.indexOf('</h', hGt + 1);
      if (hGt !== -1 && hClose !== -1 && hClose - hGt < 2000) {
        heading = decodeEntities(stripTagsLinear(s.slice(hGt + 1, hClose)))
          .replace(/\s+/g, ' ').trim().slice(0, 120);
      }
    }
    s = stripTagsLinear(s);
    s = decodeEntities(s);
    s = s.replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n')
      .replace(/\n{3,}/g, '\n\n').trim();
    return { text: s, heading: heading };
  }

  function xmlAttr(tag, name) {
    var m = tag.match(new RegExp(name + '\\s*=\\s*"([^"]*)"')) ||
            tag.match(new RegExp(name + "\\s*=\\s*'([^']*)'"));
    return m ? decodeEntities(m[1]) : '';
  }
  function xmlText(xml, localName) {
    var lower = xml.toLowerCase();
    var needle = localName.toLowerCase();
    var i = 0;
    while (i < xml.length) {
      var lt = lower.indexOf('<', i);
      if (lt === -1) return '';
      var gt = scanTagEnd(xml, lt);
      if (gt === -1) return '';
      if (gt < 0) { i = -gt; continue; }
      var inner = lower.slice(lt + 1, gt).trim();
      var name = inner.split(/[\s/>]/)[0];
      var local = name.indexOf(':') !== -1 ? name.split(':').pop() : name;
      if (local === needle && inner.charAt(inner.length - 1) !== '/') {
        var close = lower.indexOf('</', gt + 1);
        if (close === -1 || close - gt > 4000) return '';
        return decodeEntities(stripTagsLinear(xml.slice(gt + 1, close)))
          .replace(/\s+/g, ' ').trim();
      }
      i = gt + 1;
    }
    return '';
  }

  /* Resolve a manifest href against the OPF folder; reject anything
     that escapes the EPUB (traversal, absolute, remote). */
  function resolveHref(opfDir, href) {
    var h = String(href || '').split('#')[0];
    try { h = decodeURIComponent(h); } catch (e) { /* keep raw */ }
    if (!h || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(h) || h.charAt(0) === '/') return null;
    var parts = (opfDir ? opfDir.split('/') : []).concat(h.split('/'));
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (p === '' || p === '.') continue;
      if (p === '..') {
        if (!out.length) return null; /* escapes the book */
        out.pop();
      } else out.push(p);
    }
    return out.join('/');
  }

  function parseEpub(bytes, fileName, inflate) {
    inflate = inflate || platformInflate;
    var entries = readZipDirectory(bytes);
    var byName = Object.create(null);
    entries.forEach(function (e) { byName[e.name] = e; });

    function readEntry(name) {
      var e = byName[name];
      if (!e) return Promise.resolve(null);
      return extractEntry(bytes, e, inflate);
    }

    var mimeCheck = byName.mimetype
      ? readEntry('mimetype').then(function (b) {
          var t = new TextDecoder('utf-8').decode(b).trim();
          if (t !== 'application/epub+zip') {
            fail('That file is a zip, but not an EPUB (wrong mimetype inside).');
          }
        })
      : Promise.resolve();

    return mimeCheck.then(function () {
      return readEntry('META-INF/container.xml');
    }).then(function (containerBytes) {
      if (!containerBytes) fail('That EPUB is missing its container file and cannot be read.');
      var container = decodeText(containerBytes);
      var rootTag = extractTags(container, 'rootfile', 10)[0] || '';
      var opfPath = resolveHref('', xmlAttr(rootTag, 'full-path'));
      if (!opfPath || !byName[opfPath]) {
        fail('That EPUB points at a missing or unsafe package file.');
      }
      return readEntry(opfPath).then(function (opfBytes) {
        var opf = decodeText(opfBytes);
        var opfDir = opfPath.indexOf('/') !== -1
          ? opfPath.slice(0, opfPath.lastIndexOf('/')) : '';
        var title = xmlText(opf, 'title') ||
          String(fileName || 'Book').replace(/\.[^.]+$/, '');
        var author = xmlText(opf, 'creator');
        var manifest = Object.create(null);
        extractTags(opf, 'item', 20000).forEach(function (tag) {
          var id = xmlAttr(tag, 'id');
          if (id) manifest[id] = {
            href: resolveHref(opfDir, xmlAttr(tag, 'href')),
            type: xmlAttr(tag, 'media-type'),
            properties: xmlAttr(tag, 'properties')
          };
        });
        var spine = [];
        extractTags(opf, 'itemref', 20000).forEach(function (tag) {
          var item = manifest[xmlAttr(tag, 'idref')];
          if (!item || !item.href || !byName[item.href]) return;
          if (/nav/.test(item.properties)) return;
          if (item.type && !/xhtml|html|xml/.test(item.type)) return;
          spine.push(item.href);
        });
        if (!spine.length) fail('That EPUB has no readable chapters in its spine.');
        /* Dedupe repeated spine entries: a crafted EPUB repeating one
           chapter hundreds of times must not re-inflate/re-process it
           or manufacture hundreds of duplicate chapters. */
        var seenHref = Object.create(null);
        spine = spine.filter(function (href) {
          if (seenHref[href]) return false;
          seenHref[href] = true; return true;
        });
        if (spine.length > LIMITS.chapters) {
          fail('That EPUB has more than ' + LIMITS.chapters + ' chapter files — too many to import safely.');
        }
        var chapters = [];
        var totalChars = 0, totalSents = 0, totalMarkup = 0;
        var chain = Promise.resolve();
        spine.forEach(function (href, idx) {
          chain = chain.then(function () {
            return readEntry(href).then(function (docBytes) {
              /* Budget markup volume before processing it: dense-tag
                 XHTML produces almost no text, so the text budget
                 alone never trips while the linear passes grind. */
              totalMarkup += docBytes.length;
              if (totalMarkup > LIMITS.markupChars) {
                fail('That EPUB contains too much markup to import safely.');
              }
              var doc = xhtmlToText(decodeText(docBytes));
              totalChars += doc.text.length;
              if (totalChars > LIMITS.textChars) {
                fail('That book expands past the extracted-text safety limit and was not imported.');
              }
              var sents = splitSentences(doc.text);
              if (!sents.length) return; /* blank page; short chapters kept */
              totalSents += sents.length;
              if (totalSents > LIMITS.chapters * LIMITS.sentencesPerChapter) {
                fail('That book has too many sentences to import safely.');
              }
              if (chapters.length >= LIMITS.chapters) {
                fail('That book has more than ' + LIMITS.chapters + ' chapters — too many to import safely.');
              }
              var name = doc.heading || ('Chapter ' + (chapters.length + 1));
              /* Drop a leading heading repeated as its own sentence. */
              if (doc.heading && sents.length > 1 &&
                  sents[0].replace(/[.!?…]+$/, '') === doc.heading) sents.shift();
              chunkChapter(name, sents, chapters);
              void idx;
            });
          });
        });
        return chain.then(function () {
          return finishBook({ title: title, author: author, format: 'EPUB' }, chapters);
        });
      });
    });
  }

  /* ---------- entry point ---------- */

  function parseBook(fileName, bytes, inflate) {
    /* Always a promise: guard failures reject, never throw sync. */
    return Promise.resolve().then(function () {
      return parseBookInner(fileName, bytes, inflate);
    });
  }
  function parseBookInner(fileName, bytes, inflate) {
    if (!bytes || !bytes.length) fail('That file is empty.');
    if (bytes.length > LIMITS.fileBytes) {
      fail('That file is larger than the ' + mb(LIMITS.fileBytes) +
        ' import limit. Split it or import a smaller copy.');
    }
    var name = String(fileName || '').toLowerCase();
    var isPdf = bytes.length > 4 && bytes[0] === 0x25 && bytes[1] === 0x50 &&
      bytes[2] === 0x44 && bytes[3] === 0x46; /* %PDF */
    if (isPdf || /\.pdf$/.test(name)) {
      fail('PDF import is not supported yet — this app has no PDF reader built in, ' +
        'and adding one would bloat the offline app. Import the EPUB or TXT copy ' +
        'of the book instead; PDF is queued as its own slice.');
    }
    var isZip = bytes.length > 4 && bytes[0] === 0x50 && bytes[1] === 0x4B &&
      bytes[2] === 0x03 && bytes[3] === 0x04;
    if (isZip || /\.epub$/.test(name)) {
      if (!isZip) fail('That EPUB file is damaged (it does not start like a zip).');
      return parseEpub(bytes, fileName, inflate);
    }
    if (/\.txt$/.test(name) || /\.text$/.test(name) || /\.md$/.test(name)) {
      return Promise.resolve().then(function () { return parseTxt(bytes, fileName); });
    }
    fail('Only TXT and EPUB books can be imported right now. ' +
      'PDF is not supported yet (queued as its own slice).');
    return null; /* unreachable */
  }

  /* ---------- on-device storage (IndexedDB; injectable for tests) ---------- */

  function progressPct(meta) {
    if (!meta || !meta.totalSentences) return 0;
    var p = meta.progress || {};
    var done = Math.min(meta.totalSentences,
      Math.max(0, (p.doneSentences || 0)));
    return Math.round(done / meta.totalSentences * 100);
  }

  function makeStore(adapter) {
    return {
      save: function (book) {
        var id = 'book-' + Date.now().toString(36) + '-' +
          Math.random().toString(36).slice(2, 9);
        var meta = { id: id, title: book.title, author: book.author || '',
          format: book.format, addedAt: Date.now(),
          chapterCount: book.chapters.length,
          totalSentences: book.totalSentences,
          progress: { chapter: 0, sentence: 0, doneSentences: 0 } };
        return adapter.put(id, meta, book.chapters).then(function () { return meta; });
      },
      list: function () {
        return adapter.listMeta().then(function (metas) {
          return metas.sort(function (a, b) { return b.addedAt - a.addedAt; });
        });
      },
      get: function (id) {
        return adapter.get(id).then(function (rec) {
          if (!rec) fail('That book is no longer on this device.');
          return rec; /* {meta, chapters} */
        });
      },
      setProgress: function (id, progress) {
        /* Single read-modify-write: interleaving with delete must not
           resurrect a meta record with no chapters. */
        if (adapter.updateMeta) {
          return adapter.updateMeta(id, function (meta) {
            if (!meta) return null;
            if ((meta.progress && meta.progress.doneSentences || 0) >
                (progress.doneSentences || 0)) return meta; /* furthest wins, even across tabs */
            meta.progress = progress;
            return meta;
          });
        }
        return adapter.getMeta(id).then(function (meta) {
          if (!meta) return null;
          meta.progress = progress;
          return adapter.putMeta(meta).then(function () { return meta; });
        });
      },
      remove: function (id) { return adapter.remove(id); }
    };
  }

  function memoryAdapter() {
    var metas = {}, books = {};
    return {
      put: function (id, meta, chapters) {
        metas[id] = JSON.parse(JSON.stringify(meta));
        books[id] = JSON.parse(JSON.stringify(chapters));
        return Promise.resolve();
      },
      listMeta: function () {
        return Promise.resolve(Object.keys(metas).map(function (k) {
          return JSON.parse(JSON.stringify(metas[k]));
        }));
      },
      getMeta: function (id) {
        return Promise.resolve(metas[id] ? JSON.parse(JSON.stringify(metas[id])) : null);
      },
      putMeta: function (meta) {
        metas[meta.id] = JSON.parse(JSON.stringify(meta));
        return Promise.resolve();
      },
      updateMeta: function (id, fn) {
        var meta = metas[id] ? JSON.parse(JSON.stringify(metas[id])) : null;
        var next = fn(meta);
        if (next) metas[id] = JSON.parse(JSON.stringify(next));
        return Promise.resolve(next);
      },
      get: function (id) {
        if (!metas[id]) return Promise.resolve(null);
        return Promise.resolve({ meta: JSON.parse(JSON.stringify(metas[id])),
          chapters: JSON.parse(JSON.stringify(books[id])) });
      },
      remove: function (id) { delete metas[id]; delete books[id]; return Promise.resolve(); }
    };
  }

  function indexedDbAdapter() {
    var DB = 'anf-spanish-books', VERSION = 1;
    function open() {
      return new Promise(function (resolve, reject) {
        if (typeof indexedDB === 'undefined') {
          reject(new Error('This browser has no on-device book storage (IndexedDB), so books cannot be imported here.'));
          return;
        }
        var req = indexedDB.open(DB, VERSION);
        req.onupgradeneeded = function () {
          var db = req.result;
          if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta', { keyPath: 'id' });
          if (!db.objectStoreNames.contains('chapters')) db.createObjectStore('chapters', { keyPath: 'id' });
        };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () {
          reject(new Error('On-device book storage could not be opened.'));
        };
      });
    }
    function tx(stores, mode, work) {
      return open().then(function (db) {
        return new Promise(function (resolve, reject) {
          var t = db.transaction(stores, mode);
          var out;
          t.oncomplete = function () { db.close(); resolve(out); };
          t.onerror = function () {
            db.close();
            reject(new Error('On-device book storage failed — the device may be out of space.'));
          };
          t.onabort = t.onerror;
          work(t, function (v) { out = v; });
        });
      });
    }
    function requestValue(req, set) {
      req.onsuccess = function () { set(req.result); };
    }
    return {
      put: function (id, meta, chapters) {
        return tx(['meta', 'chapters'], 'readwrite', function (t) {
          t.objectStore('meta').put(meta);
          t.objectStore('chapters').put({ id: id, chapters: chapters });
        });
      },
      listMeta: function () {
        return tx(['meta'], 'readonly', function (t, set) {
          requestValue(t.objectStore('meta').getAll(), function (v) { set(v || []); });
        });
      },
      getMeta: function (id) {
        return tx(['meta'], 'readonly', function (t, set) {
          requestValue(t.objectStore('meta').get(id), function (v) { set(v || null); });
        });
      },
      putMeta: function (meta) {
        return tx(['meta'], 'readwrite', function (t) {
          t.objectStore('meta').put(meta);
        });
      },
      updateMeta: function (id, fn) {
        return tx(['meta'], 'readwrite', function (t, set) {
          var store = t.objectStore('meta');
          var req = store.get(id);
          req.onsuccess = function () {
            var next = fn(req.result || null);
            if (next) store.put(next);
            set(next);
          };
        });
      },
      get: function (id) {
        return tx(['meta', 'chapters'], 'readonly', function (t, set) {
          var meta = null, chapters = null, pending = 2;
          function done() {
            if (--pending === 0) set(meta ? { meta: meta, chapters: chapters || [] } : null);
          }
          var r1 = t.objectStore('meta').get(id);
          r1.onsuccess = function () { meta = r1.result || null; done(); };
          var r2 = t.objectStore('chapters').get(id);
          r2.onsuccess = function () { chapters = r2.result ? r2.result.chapters : null; done(); };
        });
      },
      remove: function (id) {
        return tx(['meta', 'chapters'], 'readwrite', function (t) {
          t.objectStore('meta').delete(id);
          t.objectStore('chapters').delete(id);
        });
      }
    };
  }

  var defaultStore = null;
  function store() {
    if (!defaultStore) defaultStore = makeStore(indexedDbAdapter());
    return defaultStore;
  }

  return {
    LIMITS: LIMITS,
    splitSentences: splitSentences,
    chaptersFromText: chaptersFromText,
    xhtmlToText: xhtmlToText,
    resolveHref: resolveHref,
    parseBook: parseBook,
    progressPct: progressPct,
    makeStore: makeStore,
    memoryAdapter: memoryAdapter,
    store: store
  };
});

/* AnF Spanish — personal book import core (shared-core candidate).
 *
 * Parses the user's own TXT / EPUB / PDF / MOBI / RTF / FB2 book
 * file entirely on this device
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
 * PDF text extraction uses the vendored pdf.js engine, lazy-loaded
 * by the app only when a PDF is picked and injected here as an
 * extractor (same pattern as the EPUB inflater injection); the pure
 * cleanup/classification/pairing core below works over its
 * {page, items} output. Builds without the engine (single-file)
 * refuse PDF honestly. Sentences are plain strings, except bilingual
 * PDF lines which may be {es, en} (the book's own translation) or
 * {es, lang: 'en'} (English-only line).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.AnFBookImport = api;
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  var LIMITS = {
    fileBytes: 20 * 1024 * 1024,      /* whole picked book/document/image file */
    audioBytes: 100 * 1024 * 1024,    /* one audiobook/track file */
    archiveBytes: 100 * 1024 * 1024,  /* one ZIP archive of books */
    cbzBytes: 100 * 1024 * 1024,      /* one CBZ page archive */
    djvuBytes: 50 * 1024 * 1024,      /* one DjVu file */
    archiveItems: 50,                 /* books inside archives, nested total */
    archiveDepth: 2,                  /* ZIP inside ZIP, no deeper */
    archiveUncompressed: 200 * 1024 * 1024,
    pages: 1000,                      /* CBZ/DjVu pages */
    pageBytes: 20 * 1024 * 1024,      /* one page image */
    pagesBytes: 150 * 1024 * 1024,    /* all page images together */
    zipEntries: 2000,                  /* EPUB entry count */
    entryBytes: 16 * 1024 * 1024,      /* one uncompressed entry */
    totalUncompressed: 64 * 1024 * 1024,
    ratio: 100,                        /* uncompressed : compressed */
    ratioFloor: 1024 * 1024,           /* ratio guard applies above 1 MB */
    textChars: 6 * 1000 * 1000,        /* extracted book text */
    markupChars: 8 * 1000 * 1000,     /* cumulative spine XHTML processed */
    chapters: 500,
    sentencesPerChapter: 400,          /* reader render chunk */
    pdfPages: 2000,                    /* PDF page cap */
    pdfItemsPerPage: 20000,            /* text fragments on one page */
    pdfItemsTotal: 2000000             /* text fragments in the whole PDF */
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

  function contentHashFor(chapters) {
    var h1 = 0x811c9dc5, h2 = 5381, total = 0, chars = 0;
    function mix(str) {
      var norm = str.toLowerCase()
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/[\u201C\u201D]/g, '"')
        .replace(/[\u2013\u2014]/g, '-')
        .replace(/\s+/g, ' ').trim();
      chars += norm.length;
      for (var i = 0; i < norm.length; i++) {
        var c = norm.charCodeAt(i);
        h1 ^= c; h1 = Math.imul(h1, 0x01000193) >>> 0;
        h2 = (Math.imul(h2, 33) ^ c) >>> 0;
      }
      h1 ^= 0x0a; h1 = Math.imul(h1, 0x01000193) >>> 0;
      h2 = (Math.imul(h2, 33) ^ 0x0a) >>> 0;
    }
    (chapters || []).forEach(function (ch) {
      (ch.sentences || []).forEach(function (sent) {
        total++;
        mix(typeof sent === 'string' ? sent
          : (sent.es || '') + ' ' + (sent.en || ''));
      });
    });
    function hex(h) { return ('0000000' + h.toString(16)).slice(-8); }
    return 'v2-' + hex(h1) + hex(h2) + '-' + total + '-' + chars;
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
      c.sentences.forEach(function (s) {
        chars += typeof s === 'string' ? s.length
          : ((s.es || '').length + (s.en || '').length);
      });
    });
    if (chars > LIMITS.textChars) {
      fail('That book\'s text is larger than the ' + Math.round(LIMITS.textChars / 1e6) +
        ' million character import limit.');
    }
    /* Content hash over the sentences only (never the title), so
       the same book in two formats dedupes even when the metadata
       titles differ. Two independent 32-bit mixes (FNV-1a + a
       djb2-xor variant) over normalised text, plus sentence and
       character counts: a collision must fool all four at once
       before a different book is refused as a duplicate. */
    var book = {
      kind: 'text',
      title: (meta.title || 'Untitled book').trim().slice(0, 200) || 'Untitled book',
      author: (meta.author || '').trim().slice(0, 200),
      format: meta.format,
      chapters: chapters,
      totalSentences: total,
      contentHash: contentHashFor(chapters)
    };
    if (meta.imagesSkipped) book.imagesSkipped = meta.imagesSkipped;
    if (meta.textlessPages) book.textlessPages = meta.textlessPages;
    if (meta.totalPages) book.totalPages = meta.totalPages;
    if (meta.pairedSentences) book.pairedSentences = meta.pairedSentences;
    if (meta.skippedPages) book.skippedPages = meta.skippedPages;
    if (meta.pageCount) book.pageCount = meta.pageCount;
    return book;
  }

  /* ---------- TXT ---------- */

  function decodeText(bytes) {
    var text;
    if (bytes.length >= 2 && bytes[0] === 0xFF && bytes[1] === 0xFE) {
      text = new TextDecoder('utf-16le').decode(bytes);
    } else if (bytes.length >= 2 && bytes[0] === 0xFE && bytes[1] === 0xFF) {
      text = new TextDecoder('utf-16be').decode(bytes);
    } else {
      try {
        text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
      } catch (e) {
        /* Older Spanish texts are often Windows-1252; decode that way
           rather than refusing, but never guess beyond it. */
        text = new TextDecoder('windows-1252').decode(bytes);
      }
    }
    return text.replace(/^\uFEFF/, '');
  }

  function parseTxt(bytes, fileName) {
    var utf16 = bytes.length >= 2 &&
      ((bytes[0] === 0xFF && bytes[1] === 0xFE) ||
       (bytes[0] === 0xFE && bytes[1] === 0xFF));
    if (!utf16 && bytes.indexOf(0) !== -1) {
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
    if (!name || name.length > 512) fail('That book file contains an entry with an invalid name.');
    if (name.indexOf('\\') !== -1 || name.charAt(0) === '/' ||
        /^[a-zA-Z]:/.test(name) ||
        name.split('/').indexOf('..') !== -1) {
      fail('That book file contains an unsafe file path ("' + name.slice(0, 60) + '") and was not imported.');
    }
  }

  /* Read the central directory only; nothing is decompressed until
     every declared size has passed the guards. */
  function readZipDirectory(bytes, opts) {
    opts = opts || {};
    var entryCap = opts.entryBytes || LIMITS.entryBytes;
    var totalCap = opts.totalUncompressed || LIMITS.totalUncompressed;
    var view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    var eocd = -1;
    var scanFrom = Math.max(0, bytes.length - 65557);
    for (var i = bytes.length - 22; i >= scanFrom; i--) {
      if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd === -1) fail('That file is not a readable zip-based book (no zip directory found).');
    var count = view.getUint16(eocd + 10, true);
    var dirSize = view.getUint32(eocd + 12, true);
    var dirOffset = view.getUint32(eocd + 16, true);
    if (count === 0xFFFF || dirOffset === 0xFFFFFFFF) {
      fail('That book file uses ZIP64, which this importer does not support yet.');
    }
    if (count > LIMITS.zipEntries) {
      fail('That book file has ' + count + ' files inside — over the ' +
        LIMITS.zipEntries + ' entry safety limit.');
    }
    if (dirOffset + dirSize > bytes.length) fail('That book file is damaged (directory past end of file).');
    var entries = [], totalUncompressed = 0, pos = dirOffset;
    var decoder = new TextDecoder('utf-8');
    for (var n = 0; n < count; n++) {
      if (pos + 46 > bytes.length || view.getUint32(pos, true) !== 0x02014b50) {
        fail('That book file is damaged (bad directory entry).');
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
      if (flags & 0x1) fail('That book file is encrypted/DRM-protected and cannot be imported.');
      if (method !== 0 && method !== 8) {
        fail('That book file uses a compression method this importer does not support.');
      }
      if (compSize === 0xFFFFFFFF || uncompSize === 0xFFFFFFFF) {
        fail('That book file uses ZIP64, which this importer does not support yet.');
      }
      if (uncompSize > entryCap) {
        fail('One file inside that book expands past the ' + mb(entryCap) + ' safety limit.');
      }
      if (uncompSize > LIMITS.ratioFloor &&
          uncompSize > Math.max(1, compSize) * LIMITS.ratio) {
        fail('That book file expands at an unsafe ratio (possible zip bomb) and was not imported.');
      }
      totalUncompressed += uncompSize;
      if (totalUncompressed > totalCap) {
        fail('That book file expands past the ' + mb(totalCap) + ' safety limit.');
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
        'This browser cannot unpack zipped book files (no DecompressionStream). TXT import still works.'));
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
          fail('A file inside that book expands past its declared size and was not imported.');
        }
        chunks.push(r.value);
        return pump();
      });
    }
    return pump().catch(function (e) {
      if (e && /expands past/.test(e.message)) throw e;
      fail('That book file is damaged (a file inside could not be unpacked).');
    });
  }

  function extractEntry(bytes, entry, inflate) {
    var view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    var pos = entry.localOffset;
    if (pos + 30 > bytes.length || view.getUint32(pos, true) !== 0x04034b50) {
      fail('That book file is damaged (bad local header for "' + entry.name + '").');
    }
    var nameLen = view.getUint16(pos + 26, true);
    var extraLen = view.getUint16(pos + 28, true);
    var dataStart = pos + 30 + nameLen + extraLen;
    var dataEnd = dataStart + entry.compSize;
    if (dataEnd > bytes.length) fail('That book file is damaged (truncated file inside).');
    var comp = bytes.subarray(dataStart, dataEnd);
    var done = entry.method === 0
      ? Promise.resolve(new Uint8Array(comp))
      : Promise.resolve().then(function () {
          return inflate(comp, entry.uncompSize);
        });
    return done.catch(function (e) {
      if (e && /expands past|larger than|maxOutputLength/i.test(e.message || '')) {
        fail('A file inside that book expands past its declared size and was not imported.');
      }
      fail('That book file is damaged (a file inside could not be unpacked).');
    }).then(function (out) {
      if (out.length !== entry.uncompSize) {
        fail('That book file is damaged (size mismatch inside).');
      }
      if (crc32(out) !== entry.crc) fail('That book file is damaged (checksum mismatch inside).');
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
  /* Linear equivalent of s.replace(/<[^>]+>/g, replacement): one
     indexOf pass, '<' to the next '>'. The regex rescanned to end
     of input per '<' with no '>' after it (quadratic freeze on a
     closed DOCX run or Markdown line full of '<x ' repeats). No
     '>' left keeps the rest once, exactly as the regex left it;
     '<>' is not a tag ([^>]+ needs a character) and stays. */
  function stripTagSpans(s, replacement) {
    var out = [], i = 0;
    while (i < s.length) {
      var lt = s.indexOf('<', i);
      if (lt === -1) { out.push(s.slice(i)); break; }
      var gt = s.indexOf('>', lt + 1);
      if (gt === -1) { out.push(s.slice(i)); break; }
      if (gt === lt + 1) { out.push(s.slice(i, lt + 1)); i = lt + 1; continue; }
      out.push(s.slice(i, lt));
      if (replacement) out.push(replacement);
      i = gt + 1;
    }
    return out.join('');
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

  /* ---------- PDF text cleanup (pure; pdf.js is injected) ----------
     The engine (vendored pdf.js, lazy-loaded by the app) only extracts
     positioned text items per page: {page, width, height, items:
     [{str, transform, width, height, hasEOL}]}. Everything after that
     — lines, header/footer stripping, de-hyphenation, chapters,
     Spanish/English classification and pairing — is pure functions
     here, unit-testable without the engine. Extracted text stays on
     this device; nothing here renders pages or runs PDF JavaScript. */

  function sentenceText(s) {
    return typeof s === 'string' ? s : ((s && s.es) || '');
  }

  var ES_STOP = {};
  ('el la los las un una unos unas de del en y o que es son esta estan ' +
   'con por para como mas pero su al lo le les se mi tu nos ya muy ' +
   'tambien cuando donde quien porque hasta desde sobre entre sin ni ' +
   'este estos estas ese esa eso hay fue ser tiene tienen quiero puede ' +
   'vamos gracias hola dia casa vez otro otra todo toda bien mal aqui ' +
   'alli ahora despues antes siempre nunca luego entonces mientras ' +
   'cada algo nada alguien nadie').split(' ').forEach(function (w) { ES_STOP[w] = 1; });
  var EN_STOP = {};
  ('the of and to in is you that it he was for on are as with his they ' +
   'at be this have from or one had by but not what all were we when ' +
   'your can said there use each which she do how their if will up ' +
   'other about out many then them these so some her would make like ' +
   'him into time has look two more go see way could people my than ' +
   'first water been call who oil its now find long down day did get ' +
   'come made may part am an i me him us here went home goes gone ' +
   'says said got gets take took see saw know think want give gave').split(' ').forEach(function (w) { EN_STOP[w] = 1; });

  function classifySentence(text) {
    var t = String(text || '');
    var words = t.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zñ\s']/g, ' ').split(/\s+/).filter(Boolean);
    var es = 0, en = 0;
    words.forEach(function (w) {
      if (ES_STOP[w]) es++;
      if (EN_STOP[w]) en++;
    });
    /* Clearly both languages in one line (e.g. side-by-side columns
       merged into one item): label it mixed, never gloss as Spanish. */
    if (es >= 3 && en >= 3) return 'mixed';
    /* Diacritics: ñ/¿/¡ are strong Spanish markers. A single accented
       name (María, José) must not outvote English stopwords, so
       áéíóú only count when there is Spanish stopword support or no
       English evidence at all. */
    var strong = (t.match(/[ñ¿¡]/gi) || []).length;
    var accents = (t.match(/[áéíóúü]/gi) || []).length;
    var esScore = es + Math.min(strong, 2) +
      ((es > 0 || en === 0) ? Math.min(accents, 2) : 0);
    if (esScore === en) return 'unknown';
    return esScore > en ? 'es' : 'en';
  }

  /* Pair a bilingual book's alternating sentences. When a stable
     alternating pattern is present (>=80% of source-language
     sentences followed by the other language, at least 3 of them),
     the following sentence becomes the line's real translation
     {es, en} — shown labelled "From your book". English-only lines
     are kept as {es: text, lang: 'en'} so the reader can mute and
     label them instead of glossing/reading them as Spanish. Plain
     Spanish/unknown sentences stay plain strings, so existing
     TXT/EPUB books keep the exact same shape. */
  function pairSentences(sentences) {
    var langs = sentences.map(classifySentence);
    var esTotal = 0, esFollowed = 0, enTotal = 0, enFollowed = 0;
    langs.forEach(function (lang, i) {
      if (i + 1 >= langs.length) return;
      if (lang === 'es') { esTotal++; if (langs[i + 1] === 'en') esFollowed++; }
      if (lang === 'en') { enTotal++; if (langs[i + 1] === 'es') enFollowed++; }
    });
    var esFirst = esTotal >= 3 && esFollowed / esTotal >= 0.8;
    var enFirst = enTotal >= 3 && enFollowed / enTotal >= 0.8;
    var source = null;
    if (esFirst && enFirst) {
      var first = langs.filter(function (l) { return l !== 'unknown'; })[0];
      source = first === 'en' ? 'en' : 'es';
    } else if (esFirst) source = 'es';
    else if (enFirst) source = 'en';
    var out = [];
    for (var i = 0; i < sentences.length; i++) {
      var s = sentences[i], lang = langs[i];
      /* Pair only with the exact other language: a 'mixed' line is
         never a translation, it stays labelled mixed. */
      if (source && lang === source && i + 1 < sentences.length &&
          langs[i + 1] === (source === 'es' ? 'en' : 'es')) {
        if (source === 'es') out.push({ es: s, en: sentences[i + 1] });
        else out.push({ es: sentences[i + 1], en: s });
        i++;
      } else if (lang === 'en' || lang === 'mixed') {
        out.push({ es: s, lang: lang });
      } else {
        out.push(s);
      }
    }
    return out;
  }

  function paragraphLang(sentences) {
    var es = 0, en = 0;
    sentences.forEach(function (s) {
      var l = classifySentence(s);
      if (l === 'es') es++;
      else if (l === 'en') en++;
      /* mixed counts for neither side */
    });
    if (es && !en) return 'es';
    if (en && !es) return 'en';
    if (es >= 3 && es >= en * 4) return 'es';
    if (en >= 3 && en >= es * 4) return 'en';
    return 'unknown';
  }

  /* Paragraph-alternating bilingual books: a Spanish paragraph
     followed by an English paragraph with the same sentence count
     pairs sentence-by-sentence. Applied only with real evidence
     (>=2 such paragraph pairs, or >=3 paired sentences), so a lone
     English intro paragraph is labelled, not paired by accident.
     Unpaired paragraphs fall back to sentence-level pairing. */
  function pairParagraphs(paragraphs) {
    var paras = (paragraphs || []).filter(function (p) { return p.length; });
    if (!paras.length) return [];
    var langs = paras.map(paragraphLang);
    var candidates = [], i;
    function paraClean(para, lang) {
      /* Every sentence is this language or unknown — a mixed or
         opposite-language sentence disqualifies the pairing. */
      return para.every(function (s) {
        var l = classifySentence(s);
        return l === lang || l === 'unknown';
      });
    }
    for (i = 0; i + 1 < paras.length; i++) {
      if (langs[i] !== 'unknown' && langs[i + 1] !== 'unknown' &&
          langs[i] !== langs[i + 1] && paras[i].length === paras[i + 1].length &&
          paraClean(paras[i], langs[i]) &&
          paraClean(paras[i + 1], langs[i + 1])) {
        candidates.push(i);
        i++; /* consume both */
      }
    }
    var pairedSents = candidates.reduce(function (n, idx) {
      return n + paras[idx].length;
    }, 0);
    if (!candidates.length || (candidates.length < 2 && pairedSents < 3)) {
      var flat = [];
      paras.forEach(function (p) { flat = flat.concat(p); });
      return pairSentences(flat);
    }
    var isCandidate = {};
    candidates.forEach(function (idx) { isCandidate[idx] = true; });
    var out = [];
    for (i = 0; i < paras.length; i++) {
      if (isCandidate[i]) {
        for (var j = 0; j < paras[i].length; j++) {
          out.push(langs[i] === 'es'
            ? { es: paras[i][j], en: paras[i + 1][j] }
            : { es: paras[i + 1][j], en: paras[i][j] });
        }
        i++;
      } else {
        out = out.concat(pairSentences(paras[i]));
      }
    }
    return out;
  }

  function groupItemsIntoLines(items, pageNum) {
    var sorted = items.slice().sort(function (a, b) {
      return (b.y - a.y) || (a.x - b.x);
    });
    var lines = [], cur = null, forceNew = true;
    sorted.forEach(function (it) {
      var tol = Math.max(2, 0.3 * it.height);
      if (!cur || forceNew || Math.abs(it.y - cur.y) > tol) {
        cur = { text: '', x: it.x, y: it.y, width: 0, height: it.height,
          page: pageNum, parts: [] };
        lines.push(cur);
      }
      cur.parts.push(it);
      cur.height = Math.max(cur.height, it.height);
      forceNew = !!it.hasEOL;
    });
    return lines.map(function (line) {
      var parts = line.parts.slice().sort(function (a, b) { return a.x - b.x; });
      var text = '', endX = null;
      parts.forEach(function (p) {
        if (endX !== null && text && !/\s$/.test(text) && !/^\s/.test(p.str) &&
            p.x - endX > 0.25 * Math.max(p.height, 1)) text += ' ';
        text += p.str;
        endX = Math.max(endX === null ? 0 : endX, p.x + p.width);
      });
      line.text = text.replace(/[ \t]+/g, ' ').trim();
      line.x = parts[0].x;
      line.width = Math.max(0, endX - line.x);
      delete line.parts;
      return line;
    }).filter(function (l) { return l.text; });
  }

  /* One extracted page -> reading-order lines. A persistent vertical
     gutter (both halves populated, almost nothing crossing the
     middle, overlapping vertical ranges) reads column-wise; the
     expected single-column novel is unaffected. */
  function pdfPageLines(page) {
    var raw = (page && page.items) || [];
    if (raw.length > LIMITS.pdfItemsPerPage) {
      fail('One page of that PDF has more text fragments than this ' +
        'importer can handle safely.');
    }
    var items = [];
    raw.forEach(function (it) {
      if (!it || typeof it.str !== 'string' || !it.str) return;
      var tr = it.transform || [];
      items.push({
        str: it.str,
        x: Number(tr[4]) || 0,
        y: Number(tr[5]) || 0,
        width: Number(it.width) || 0,
        height: Number(it.height) || Math.abs(Number(tr[3])) || 10,
        hasEOL: !!it.hasEOL
      });
    });
    var width = Number(page && page.width) || 0;
    if (width > 0 && items.length >= 8) {
      /* Side-by-side columns require a real empty gutter band:
         at least ~18pt (1.5x line height) wide with almost no text
         crossing it. A word-level single-column page has only word
         spaces, never such a band, so it is never false-split.
         The band is found with an O(n log n) coverage sweep, not a
         per-edge rescan, so a 20k-item page stays cheap. */
      var heights = items.map(function (it) { return it.height; })
        .sort(function (a, b) { return a - b; });
      var medianH = heights[Math.floor(heights.length / 2)] || 12;
      var minBand = Math.max(18, 1.5 * medianH);
      var totalChars = items.reduce(function (n, it) {
        return n + it.str.length;
      }, 0);
      var lo = width * 0.2, hi = width * 0.85;
      var events = [];
      items.forEach(function (it) {
        var a = Math.max(it.x, lo), b = Math.min(it.x + it.width, hi);
        if (b <= a) return;
        events.push({ x: a, dChars: it.str.length });
        events.push({ x: b, dChars: -it.str.length });
      });
      events.sort(function (e1, e2) { return e1.x - e2.x; });
      var candidates = [], active = 0, prevX = lo, ei = 0;
      function consider(a, b, crossingChars) {
        if (b - a < minBand || !totalChars ||
            crossingChars / totalChars > 0.1) return;
        candidates.push({ a: a, b: b, width: b - a });
      }
      while (ei < events.length) {
        var x = events[ei].x;
        if (x > prevX) consider(prevX, x, active);
        while (ei < events.length && events[ei].x === x) {
          active += events[ei].dChars;
          ei++;
        }
        prevX = x;
      }
      if (hi > prevX) consider(prevX, hi, active);
      /* The widest empty band is often just the page margin (a
         narrow gloss column leaves a huge empty right margin), so
         candidates are tried in width order — bounded to the top
         few — and the winner is the passing candidate with the
         most balanced text on both sides, never the margin. */
      candidates.sort(function (c1, c2) { return c2.width - c1.width; });
      candidates = candidates.slice(0, 8);
      function rows(list) {
        var seen = {};
        list.forEach(function (it) { seen[Math.round(it.y)] = 1; });
        return Object.keys(seen).length;
      }
      function yRange(list) {
        var ys = list.map(function (i) { return i.y; });
        return [Math.min.apply(null, ys), Math.max.apply(null, ys)];
      }
      var best = null;
      candidates.forEach(function (cand) {
        var mid = (cand.a + cand.b) / 2;
        var left = [], right = [], crossing = [];
        var lc = 0, rc = 0, cc = 0;
        items.forEach(function (it) {
          if (it.x < cand.a && it.x + it.width > cand.b) {
            crossing.push(it); cc += it.str.length; /* full-width line */
          } else if (it.x + it.width / 2 < mid) {
            left.push(it); lc += it.str.length;
          } else {
            right.push(it); rc += it.str.length;
          }
        });
        /* Substantial text both sides, but a narrow gloss column
           or a 4-row column block still counts. Substantial
           crossing text abandons this candidate (single-column
           reading order) rather than dropping or scattering it. */
        /* The actual empty gap between the two sides must be
           gutter-wide: a low-coverage word segment on a word-level
           page (one short word per row) is not a gutter, because
           the neighbouring words sit a word-space away. */
        var leftEnd = left.reduce(function (m, it) {
          return Math.max(m, it.x + it.width);
        }, -Infinity);
        var rightStart = right.reduce(function (m, it) {
          return Math.min(m, it.x);
        }, Infinity);
        if (!totalChars || cc / totalChars > 0.1 ||
            left.length < 4 || right.length < 4 ||
            rows(left) < 4 || rows(right) < 4 ||
            lc / totalChars < 0.08 || rc / totalChars < 0.08 ||
            rightStart - leftEnd < minBand) return;
        var lr = yRange(left), rr = yRange(right);
        var overlap = Math.min(lr[1], rr[1]) - Math.max(lr[0], rr[0]);
        var span = Math.max(lr[1] - lr[0], rr[1] - rr[0], 1);
        if (overlap / span <= 0.5) return;
        var score = Math.min(lc, rc) - cc;
        if (!best || score > best.score) {
          best = { left: left, right: right, crossing: crossing,
            score: score };
        }
      });
      if (best) {
        if (!best.crossing.length) {
          return groupItemsIntoLines(best.left, page.page)
            .concat(groupItemsIntoLines(best.right, page.page));
        }
        /* A few full-width lines (a title) are kept in y-order
           between the column bands they separate. Band assignment
           is a binary search over the sorted crossing lines, so
           the whole partition stays linear-ish. */
        var crossLines = groupItemsIntoLines(best.crossing, page.page);
        var crossYs = crossLines.map(function (cl) { return cl.y; });
        function bandOf(it) {
          var threshold = it.y + medianH;
          var loI = 0, hiI = crossYs.length;
          while (loI < hiI) {
            var midI = (loI + hiI) >> 1;
            if (crossYs[midI] > threshold) loI = midI + 1;
            else hiI = midI;
          }
          return loI;
        }
        var leftBands = [], rightBands = [];
        best.left.forEach(function (it) {
          var b = bandOf(it);
          (leftBands[b] = leftBands[b] || []).push(it);
        });
        best.right.forEach(function (it) {
          var b = bandOf(it);
          (rightBands[b] = rightBands[b] || []).push(it);
        });
        var out = [];
        for (var band = 0; band <= crossLines.length; band++) {
          out = out.concat(
            groupItemsIntoLines(leftBands[band] || [], page.page),
            groupItemsIntoLines(rightBands[band] || [], page.page));
          if (band < crossLines.length) out.push(crossLines[band]);
        }
        return out;
      }
    }
    return groupItemsIntoLines(items, page && page.page);
  }

  var PAGE_NUMBER = /^\s*[-–—]?\s*\d{1,4}\s*[-–—]?\s*$|^(página|pagina|page)\s+\d{1,4}$/i;

  /* Strip running headers/footers: margin-band lines whose text
     (digits normalised) repeats on >=30% of pages, plus standalone
     page-number lines. A line that appears once is never stripped. */
  function stripHeadersFooters(pagesLines) {
    function inMarginBand(p, l) {
      var height = p.height || 0;
      /* Tight bands: body text commonly starts at the 72pt margin
         (y=720 on a 792pt page), so only the outer ~8% counts as
         header/footer territory, and only for short lines. */
      return !!height && l.text.length <= 80 &&
        (l.y > height * 0.92 || l.y < height * 0.08);
    }
    function keyOf(l) {
      return l.text.toLowerCase().replace(/\d+/g, '#')
        .replace(/\s+/g, ' ').trim();
    }
    /* Count margin-band occurrences only: a phrase repeating in the
       body must not make its one margin appearance a running head. */
    /* Null-prototype maps: a margin line reading "Constructor"
       (or "__proto__") is a key, not Object.prototype baggage. */
    var counts = Object.create(null);
    pagesLines.forEach(function (p) {
      var seen = Object.create(null);
      p.lines.forEach(function (l) {
        if (!inMarginBand(p, l)) return;
        var key = keyOf(l);
        if (!seen[key]) { seen[key] = 1; counts[key] = (counts[key] || 0) + 1; }
      });
    });
    /* Truly 3+ pages: repeating on 1-2 pages is never stripped as a
       running head (standalone page numbers still are). */
    var threshold = 3;
    return pagesLines.map(function (p) {
      return {
        page: p.page, width: p.width, height: p.height,
        lines: p.lines.filter(function (l) {
          if (PAGE_NUMBER.test(l.text)) return false;
          if (!inMarginBand(p, l)) return true;
          return (counts[keyOf(l)] || 0) < threshold;
        })
      };
    });
  }

  function cleanPdfText(s) {
    return String(s || '')
      .replace(/\uFB00/g, 'ff').replace(/\uFB01/g, 'fi')
      .replace(/\uFB02/g, 'fl').replace(/\uFB03/g, 'ffi')
      .replace(/\uFB04/g, 'ffl').replace(/\u00AD/g, '')
      .replace(/[ \t]+/g, ' ').trim();
  }

  /* Lines -> paragraph blocks. A large vertical gap or a heading
     line starts a new block; end-of-line hyphens rejoin when the
     next line continues the word. */
  function blocksFromLines(lines) {
    var blocks = [], cur = null, prev = null;
    /* Parts joined once at flush, hyphen state tracked from the
       last line only: testing/concatenating a growing cur.text per
       line is quadratic on a long indent-style chapter with no
       paragraph gaps (one block for hundreds of pages). */
    function flush() {
      if (cur) {
        var text = cur.parts.join('');
        if (text) blocks.push({ text: text, heading: false, page: cur.page });
      }
      cur = null;
    }
    lines.forEach(function (line) {
      var text = cleanPdfText(line.text);
      if (!text) return;
      if (isHeadingLine(text)) {
        flush();
        blocks.push({ text: text, heading: true, page: line.page });
        prev = line;
        return;
      }
      var gap = prev ? (prev.y - line.y) : 0;
      var newPara = !cur || (prev && prev.page === line.page &&
        gap > 1.9 * Math.max(line.height, prev.height, 1));
      if (newPara) {
        flush();
        cur = { parts: [text], page: line.page, endsHyphen: false };
      } else if (cur.endsHyphen && /^[a-záéíóúüñ]/.test(text)) {
        var last = cur.parts.length - 1;
        cur.parts[last] = cur.parts[last].slice(0, -1); /* pala- + bra */
        cur.parts.push(text);
      } else if (cur.endsHyphen) {
        cur.parts.push(text); /* keep the hyphen of a compound/name */
      } else {
        cur.parts.push(' ' + text);
      }
      cur.endsHyphen = /[-‐‑]$/.test(text);
      prev = line;
    });
    flush();
    return blocks;
  }

  function finalizePdfChapters(raw, meta) {
    var chapters = [], totalSents = 0, paired = 0;
    raw.forEach(function (r) {
      if (!r.sentences.length) return;
      var pairedSents = r.paragraphs ? pairParagraphs(r.paragraphs)
        : pairSentences(r.sentences);
      pairedSents.forEach(function (s) {
        if (s && typeof s === 'object' && s.en && s.lang !== 'en') paired++;
      });
      totalSents += pairedSents.length;
      if (totalSents > LIMITS.chapters * LIMITS.sentencesPerChapter) {
        fail('That book has too many sentences to import safely.');
      }
      chunkChapter(r.title, pairedSents, chapters);
    });
    meta.pairedSentences = paired;
    return finishBook(meta, chapters);
  }

  /* Extracted pages + optional outline -> the same chapter/sentence
     shape as TXT/EPUB (sentences may be {es, en} / {es, lang:'en'}
     objects for bilingual books). */
  /* Blocks -> {sentences, paragraphs} for pairing. Heading blocks
     are their own one-sentence paragraph so they never pair. */
  function rawFromBlocks(title, blocks) {
    var paragraphs = blocks.map(function (b) {
      return b.heading ? [b.text] : splitSentences(b.text);
    }).filter(function (p) { return p.length; });
    var sentences = [];
    paragraphs.forEach(function (p) { sentences = sentences.concat(p); });
    return { title: title, sentences: sentences, paragraphs: paragraphs };
  }

  function bookFromPdfPages(input) {
    var pages = (input && input.pages) || [];
    if (!pages.length) fail('That PDF could not be read (no pages found).');
    if (pages.length > LIMITS.pdfPages) {
      fail('That PDF has ' + pages.length + ' pages — over the ' +
        LIMITS.pdfPages + ' page import limit.');
    }
    /* Pages may arrive as raw items (tests) or already converted to
       lines per page by the extractor, which enforces the caps
       while extracting and drops raw items. Either way the caps are
       re-checked here with early failure, never after retaining
       everything. */
    var totalItemChars = 0, totalItems = 0;
    var pagesLines = pages.map(function (p, i) {
      var lines;
      if (p && p.lines) {
        lines = p.lines;
        lines.forEach(function (l) { totalItemChars += (l.text || '').length; });
      } else {
        var items = (p && p.items) || [];
        totalItems += items.length;
        if (totalItems > LIMITS.pdfItemsTotal) {
          fail('That PDF has more text fragments than this importer ' +
            'can handle safely.');
        }
        items.forEach(function (it) {
          if (it && typeof it.str === 'string') totalItemChars += it.str.length;
        });
        lines = pdfPageLines(p);
      }
      if (totalItemChars > LIMITS.textChars) {
        fail('That book\'s text is larger than the ' +
          Math.round(LIMITS.textChars / 1e6) +
          ' million character import limit.');
      }
      return { page: (p && p.page) || (i + 1), width: p && p.width,
        height: p && p.height, lines: lines };
    });
    var totalChars = 0, textlessPages = 0;
    pagesLines.forEach(function (p) {
      var chars = p.lines.reduce(function (n, l) { return n + l.text.length; }, 0);
      totalChars += chars;
      if (chars < 5) textlessPages++;
    });
    /* A short genuine PDF (a poem, a few short pages each with
       text) is not "scanned" just for being under 200 characters;
       only a longer PDF where most pages have no text layer at
       all earns that label. */
    if (totalChars < 10 ||
        (pages.length > 3 && totalChars < 200 &&
          textlessPages >= Math.ceil(pages.length / 2))) {
      fail('This PDF has no text layer (it looks scanned). OCR is not ' +
        'available in this app; import a text PDF, EPUB, or TXT copy instead.');
    }
    pagesLines = stripHeadersFooters(pagesLines);
    var meta = {
      title: input.title ||
        String(input.fileName || 'Book').replace(/\.[^.]+$/, ''),
      author: input.author || '', format: 'PDF',
      textlessPages: textlessPages, totalPages: pages.length
    };

    var outline = (input.outline || []).filter(function (o) {
      return o && o.title && o.page >= 1 && o.page <= pages.length;
    }).sort(function (a, b) { return a.page - b.page; });
    /* Same-page chapters are real (short chapters sharing a page):
       dedupe only exact page+title repeats. */
    var seenOutline = {};
    outline = outline.filter(function (o) {
      var key = o.page + '|' + String(o.title).trim().toLowerCase();
      if (seenOutline[key]) return false;
      seenOutline[key] = 1;
      return true;
    }).slice(0, LIMITS.chapters);

    var raw = [];
    if (outline.length) {
      /* Chapter boundaries in one line stream. A chapter's heading
         is searched (normalised: numbering/punctuation stripped, so
         outline "Uno" matches a printed "1. Uno") on its start
         page, including mid-page starts — lines above the heading
         belong to the previous chapter. If a same-page chapter's
         heading is not found, the page is assigned once to the
         earlier chapter and this chapter starts on the next page:
         never duplicated. */
      function normHeading(s) {
        /* Fold diacritics (Introduccion ≡ Introducción) but keep ñ
           distinct from n — año is not ano. Park ñ on a private-use
           placeholder across the NFD strip, then restore it. */
        return cleanPdfText(s).toLowerCase().normalize('NFC')
          .replace(/ñ/g, '\uE000')
          .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
          .replace(/\uE000/g, 'ñ')
          .replace(/^(cap[íi]tulo|chapter|parte|part)\s+/i, '')
          .replace(/^(\d+|[ivxlcdm]+)[.)\-–—:]\s*/i, '')
          .replace(/[^\p{L}\p{N}\s]/gu, ' ')
          .replace(/\s+/g, ' ').trim();
      }
      var stream = [], pageStart = {}, pageEnd = {};
      pagesLines.forEach(function (p) {
        pageStart[p.page] = stream.length;
        stream = stream.concat(p.lines);
        pageEnd[p.page] = stream.length; /* exclusive */
      });
      /* Normalised stream + heading index computed once, so
         boundary search is a map lookup + binary search per
         chapter, not a rescan of every line per chapter. */
      /* Null-prototype: a standalone "Constructor" line is a key,
         not the inherited Object constructor. */
      var normIndex = Object.create(null);
      stream.forEach(function (line, idx) {
        var key = normHeading(line.text);
        if (key) (normIndex[key] = normIndex[key] || []).push(idx);
      });
      var bounds = [], prevBound = 0;
      outline.forEach(function (o, i) {
        var from = Math.max(pageStart[o.page] || 0, prevBound);
        var to = pageEnd[o.page] !== undefined ? pageEnd[o.page] : stream.length;
        var positions = normIndex[normHeading(o.title)] || [];
        var loI = 0, hiI = positions.length;
        while (loI < hiI) {
          var midI = (loI + hiI) >> 1;
          if (positions[midI] < from) loI = midI + 1;
          else hiI = midI;
        }
        var found = (loI < positions.length && positions[loI] < to)
          ? positions[loI] : -1;
        var bound;
        if (found !== -1) bound = found;
        else if (i > 0 && outline[i - 1].page === o.page) bound = to;
        else bound = Math.max(pageStart[o.page] || 0, prevBound);
        bounds.push(bound);
        prevBound = bound;
      });
      if (bounds[0] > 0) {
        raw.push(rawFromBlocks('Inicio',
          blocksFromLines(stream.slice(0, bounds[0]))));
      }
      outline.forEach(function (o, i) {
        var title = String(o.title).trim().slice(0, 120);
        var lines = stream.slice(bounds[i],
          i + 1 < bounds.length ? bounds[i + 1] : stream.length);
        /* Drop the matched heading line itself before block
           building, or a numbered heading ("1. Uno") merges into
           the first paragraph. */
        if (lines.length > 1 &&
            normHeading(lines[0].text) === normHeading(title)) {
          lines = lines.slice(1);
        }
        var blocks = blocksFromLines(lines);
        /* Drop a leading heading that just repeats the outline
           title (normalised, so "1. Uno" under "Uno" goes too). */
        if (blocks.length > 1 &&
            normHeading(blocks[0].text) === normHeading(title)) {
          blocks.shift();
        }
        raw.push(rawFromBlocks(title, blocks));
      });
      return finalizePdfChapters(raw, meta);
    }

    var allBlocks = [];
    pagesLines.forEach(function (p) {
      allBlocks = allBlocks.concat(blocksFromLines(p.lines));
    });
    if (allBlocks.some(function (b) { return b.heading; })) {
      var cur = null;
      allBlocks.forEach(function (b) {
        if (b.heading) {
          cur = { title: b.text.replace(/^#{1,3}\s+/, ''), blocks: [] };
          raw.push(cur);
        } else {
          if (!cur) { cur = { title: 'Inicio', blocks: [] }; raw.push(cur); }
          cur.blocks.push(b);
        }
      });
      raw = raw.map(function (r) { return rawFromBlocks(r.title, r.blocks); });
      return finalizePdfChapters(raw, meta);
    }

    /* No outline, no headings: chunk by pages so continue-reading
       still has a place to point at. */
    var PAGES_PER_CHUNK = 20;
    for (var start = 0; start < pagesLines.length; start += PAGES_PER_CHUNK) {
      var slice = pagesLines.slice(start, start + PAGES_PER_CHUNK);
      var blocks2 = [];
      slice.forEach(function (p) { blocks2 = blocks2.concat(blocksFromLines(p.lines)); });
      var first = slice[0].page, last = slice[slice.length - 1].page;
      raw.push(rawFromBlocks(
        first === last ? 'Page ' + first : 'Pages ' + first + '–' + last,
        blocks2));
    }
    return finalizePdfChapters(raw, meta);
  }

  /* ---------- RTF / FB2 / MOBI (original parsers, no deps) ----------
     Same contract as TXT/EPUB/PDF: plain-text chapters of sentences,
     parsed on this device, markup never survives, hard caps first.
     Images are counted and skipped (the reader is text + tap-word);
     the count is reported so nothing vanishes silently. */

  function cleanMeta(s) {
    return decodeEntities(String(s || '')).replace(/<[^>]*>/g, ' ')
      .replace(/\u0000/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200);
  }

  /* --- RTF --- */
  var RTF_SKIP = { fonttbl:1, colortbl:1, stylesheet:1, listtable:1,
    listoverridetable:1, rsidtbl:1, generator:1, themedata:1,
    colorschememapping:1, latentstyles:1, datastbl:1, filetbl:1,
    revtbl:1, objdata:1, pict:1, shpict:1, nonshppict:1,
    header:1, footer:1, headerl:1, headerr:1, footerl:1, footerr:1,
    footnote:1, annotation:1, fldinst:1, bkmkstart:1,
    bkmkend:1, pntext:1, listtext:1, xmlnstbl:1, wgrffmtfilter:1 };
  function parseRtf(bytes, fileName) {
    var s = decodeText(bytes);
    if (!/^\s*\{\\rtf/.test(s)) fail('That RTF file is damaged (it does not start like RTF).');
    if (s.length > LIMITS.markupChars) fail('That RTF file is too large to import safely.');
    var title = '', author = '', images = 0;
    var out = [], stack = [], skipDepth = 0, ucSkip = 1, pendingSkip = 0;
    var infoMode = ''; /* 'title' | 'author' while inside \info fields */
    var i = 0, n = s.length;
    function emit(t) {
      if (skipDepth > 0) {
        if (infoMode === 'title') title += t;
        else if (infoMode === 'author') author += t;
        return;
      }
      out.push(t);
    }
    while (i < n) {
      var ch = s.charAt(i);
      if (ch === '{') { stack.push({ skip: skipDepth, info: infoMode, uc: ucSkip }); i++; continue; }
      if (ch === '}') {
        var st = stack.pop();
        if (st) { skipDepth = st.skip; infoMode = st.info; ucSkip = st.uc; }
        i++; continue;
      }
      if (ch === '\\') {
        var rest = s.slice(i + 1, i + 40);
        var m = rest.match(/^([a-zA-Z]+)(-?\d+)? ?/);
        if (m) {
          var word = m[1], arg = m[2] !== undefined ? parseInt(m[2], 10) : null;
          i += 1 + m[0].length;
          if (RTF_SKIP[word]) {
            if (word === 'pict' || word === 'shpict') images++;
            skipDepth = stack.length + 1; infoMode = ''; continue;
          }
          if (word === 'info') { skipDepth = stack.length + 1; continue; }
          if ((word === 'title' || word === 'author') && skipDepth > 0) {
            infoMode = word; continue;
          }
          if (skipDepth > 0) continue;
          if (word === 'par' || word === 'sect') emit('\n\n');
          else if (word === 'line') emit('\n');
          else if (word === 'tab') emit(' ');
          else if (word === 'page') emit('\n\n');
          else if (word === 'uc') ucSkip = Math.max(0, Math.min(8, arg || 0));
          else if (word === 'u' && arg !== null) {
            var code = arg < 0 ? arg + 65536 : arg;
            if (code > 0 && code < 0x10000) emit(String.fromCharCode(code));
            pendingSkip = ucSkip;
          }
          else if (word === 'outlinelevel' && arg !== null && arg <= 1) emit('\n\n');
          continue;
        }
        var sym = s.charAt(i + 1);
        if (sym === "'") {
          var hex = s.slice(i + 2, i + 4);
          if (/^[0-9a-fA-F]{2}$/.test(hex)) {
            if (pendingSkip > 0) pendingSkip--;
            else emit(new TextDecoder('windows-1252')
              .decode(new Uint8Array([parseInt(hex, 16)])));
          }
          i += 4; continue;
        }
        if (sym === '*' ) { /* ignorable destination: skip this group */
          skipDepth = stack.length + 1; infoMode = ''; i += 2; continue;
        }
        if (sym === '\\' || sym === '{' || sym === '}') { emit(sym); i += 2; continue; }
        if (sym === '~') { emit(' '); i += 2; continue; }
        if (sym === '-') { i += 2; continue; }
        if (sym === '_') { emit('-'); i += 2; continue; }
        i += 2; continue;
      }
      if (ch === '\r' || ch === '\n') { i++; continue; }
      if (pendingSkip > 0) { pendingSkip--; i++; continue; }
      emit(ch); i++;
    }
    var text = out.join('').replace(/[ \t]+/g, ' ')
      .replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
    if (!text) fail('No readable text was found in that RTF file.');
    var t = cleanMeta(title) ||
      String(fileName || 'Book').replace(/\.[^.]+$/, '');
    return finishBook({ title: t, author: cleanMeta(author), format: 'RTF',
      imagesSkipped: images }, chaptersFromText(text, t));
  }

  /* --- FB2 (FictionBook XML; XXE refused, binary skipped) --- */
  /* One forward scan of FB2 markup. Attribute values can contain
     '>'; do not stop inside a quote or restart at a tag-looking
     string in a comment/CDATA. An invalid opener restarts at the
     next '<'; a too-long or unclosed quoted tag is refused rather
     than leaking its attributes into readable text. Hidden XML
     blocks are skipped without searching backwards. */
  function walkFb2(xml, onTag, onText) {
    var hidden = '', hiddenDepth = 0, i = 0;
    var hiddenTags = { script:1, style:1, head:1, svg:1, math:1, binary:1, image:1 };
    function text(part, literal) { if (!hidden && onText) onText(part, literal); }
    while (i < xml.length) {
      var lt = xml.indexOf('<', i);
      if (lt === -1) { text(xml.slice(i)); break; }
      text(xml.slice(i, lt));
      if (xml.startsWith('<!--', lt) || xml.startsWith('<![CDATA[', lt) ||
          xml.startsWith('<?', lt)) {
        var cdata = xml.startsWith('<![CDATA[', lt);
        var pi = xml.startsWith('<?', lt);
        var marker = cdata ? ']]>' : pi ? '?>' : '-->';
        var content = lt + (cdata ? 9 : pi ? 2 : 4);
        var close = xml.indexOf(marker, content);
        if (close === -1) break;
        text(cdata ? xml.slice(content, close) : ' ', cdata);
        i = close + marker.length; continue;
      }
      var quote = '', gt = lt + 1, limit = Math.min(xml.length, lt + 4001);
      for (; gt < limit; gt++) {
        var ch = xml.charAt(gt);
        /* Raw '<' is invalid even inside an XML attribute value. */
        if (ch === '<') break;
        if (quote) { if (ch === quote) quote = ''; }
        else if (ch === '"' || ch === "'") quote = ch;
        else if (ch === '>') break;
      }
      if (gt === limit) fail('That FB2 file contains an unclosed or overlong XML tag.');
      if (xml.charAt(gt) === '<') { i = gt; continue; }
      var tag = xml.slice(lt + 1, gt).trim();
      i = gt + 1;
      var m = /^(\/?)([A-Za-z_][\w:.-]*)(?=[\s/>]|$)/.exec(tag);
      if (!m) { text(' '); continue; }
      var name = m[2].toLowerCase(), closing = !!m[1], empty = /\/\s*$/.test(tag);
      if (hidden) {
        if (name === hidden && !empty) {
          if (closing) { if (--hiddenDepth === 0) hidden = ''; }
          else hiddenDepth++;
        }
        continue;
      }
      if (Object.prototype.hasOwnProperty.call(hiddenTags, name)) {
        text(' ');
        if (!closing && !empty) { hidden = name; hiddenDepth = 1; }
        continue;
      }
      if (onTag && onTag(name, closing, empty, lt, i, tag) === false) return;
    }
  }
  /* Top-level spans of one element, with actual tag boundaries.
     Each nested opener/closer is visited once, even 40k sections. */
  function fb2Elements(xml, wanted, visit) {
    var depth = 0, start = 0, contentStart = 0, opener = '';
    walkFb2(xml, function (name, closing, empty, lt, end, tag) {
      if (name.split(':').pop() !== wanted) return;
      if (!closing) {
        if (empty) return;
        if (depth++ === 0) { start = lt; contentStart = end; opener = tag; }
      } else if (depth > 0 && --depth === 0) {
        return visit(start, contentStart, lt, end, opener);
      }
    });
  }
  function fb2SectionText(xml) {
    var out = [];
    var blocks = { p:1, v:1, subtitle:1, 'text-author':1, date:1,
      'empty-line':1, stanza:1, poem:1, cite:1, epigraph:1, annotation:1, title:1 };
    walkFb2(xml, function (name, closing) {
      out.push(Object.prototype.hasOwnProperty.call(blocks, name)
        ? (closing ? '\n\n' : '\n')
        : Object.prototype.hasOwnProperty.call(BLOCK_TAGS, name) ? '\n\n' : ' ');
    }, function (part, literal) { out.push(literal ? part : decodeEntities(part)); });
    return out.join('').replace(/[ \t]+/g, ' ')
      .replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  }
  function fb2MetaText(xml, wanted) {
    var value = '';
    fb2Elements(xml, wanted, function (start, contentStart, close) {
      value = fb2SectionText(xml.slice(contentStart, close))
        .replace(/\s+/g, ' ').trim();
      return false;
    });
    return value;
  }
  function parseFb2(bytes, fileName) {
    var s = decodeText(bytes);
    if (s.length > LIMITS.markupChars) fail('That FB2 file is too large to import safely.');
    /* Keep the bounded XXE scan: no declarations are resolved. */
    checkXmlSafe(s, 'FB2');
    if (!/<FictionBook[\s>]/i.test(s)) {
      fail('That file is not a readable FB2 book (no FictionBook root).');
    }
    var images = (s.match(/<image[\s>]/gi) || []).length;
    var title = fb2MetaText(s, 'book-title') ||
      String(fileName || 'Book').replace(/\.[^.]+$/, '');
    var author = '';
    fb2Elements(s, 'title-info', function (start, contentStart, close, end) {
      var ti = s.slice(contentStart, close);
      var first = fb2MetaText(ti, 'first-name'), last = fb2MetaText(ti, 'last-name'),
        nick = fb2MetaText(ti, 'nickname');
      author = [first, last].filter(Boolean).join(' ') || nick;
      return false;
    });
    var firstBody = null, mainBody = null;
    fb2Elements(s, 'body', function (start, contentStart, close, end, tag) {
      if (!firstBody) firstBody = [contentStart, close];
      var attrs = /\s+([A-Za-z_][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, attr;
      var notes = false;
      while ((attr = attrs.exec(tag)) !== null) {
        if (attr[1].toLowerCase() === 'name') {
          notes = /^(notes|comments)$/i.test(attr[2] === undefined ? attr[3] : attr[2]);
          break;
        }
      }
      if (!notes) {
        mainBody = [contentStart, close];
        return false;
      }
    });
    var selected = mainBody || firstBody;
    var body = selected ? s.slice(selected[0], selected[1]) : s;
    var chapters = [], sections = 0;
    fb2Elements(body, 'section', function (start, contentStart, close, end) {
      if (++sections > LIMITS.chapters + 5) {
        fail('That FB2 file has too many sections to import safely.');
      }
      var sec = body.slice(contentStart, close), secTitle = '';
      fb2Elements(sec, 'title', function (tStart, tContent, tClose, tEnd) {
        secTitle = fb2SectionText(sec.slice(tContent, tClose))
          .replace(/\n+/g, ' ').slice(0, 120);
        sec = sec.slice(0, tStart) + ' ' + sec.slice(tEnd);
        return false;
      });
      var sents = splitSentences(fb2SectionText(sec));
      if (sents.length) chunkChapter(secTitle || title, sents, chapters);
    });
    if (!chapters.length) {
      var allText = fb2SectionText(body);
      chapters = chaptersFromText(allText, title);
    }
    return finishBook({ title: title, author: author, format: 'FB2',
      imagesSkipped: images }, chapters);
  }
  function parseFb2Zip(bytes, fileName, inflate) {
    var entries = readZipDirectory(bytes);
    var fb2 = entries.filter(function (e) { return /\.fb2$/i.test(e.name); });
    if (fb2.length !== 1) {
      fail('That zip does not contain exactly one FB2 book.');
    }
    return extractEntry(bytes, fb2[0], inflate).then(function (inner) {
      return parseFb2(inner, fb2[0].name);
    });
  }


  /* --- HTML / Markdown / DOCX / ODT (original parsers, no deps) --- */
  function baseTitle(fileName) {
    return String(fileName || 'Book').replace(/\.[^.]+$/, '')
      .replace(/[_-]+/g, ' ').trim() || 'Book';
  }
  function chaptersFromSections(sections, fallbackTitle) {
    var chapters = [];
    sections.forEach(function (sec) {
      var sents = splitSentences(sec.text || '');
      if (sents.length) chunkChapter(sec.title || fallbackTitle, sents, chapters);
    });
    return chapters;
  }
  function parseHtml(bytes, fileName) {
    var s = decodeText(bytes);
    if (s.length > LIMITS.markupChars) fail('That HTML file is too large to import safely.');
    var title = cleanMeta(xmlText(s, 'title')) || baseTitle(fileName);
    var author = '';
    var metaTags = extractTags(s, 'meta', 200);
    metaTags.forEach(function (tag) {
      if (/name\s*=\s*["']author["']/i.test(tag)) author = cleanMeta(xmlAttr(tag, 'content'));
    });
    var images = (s.match(/<img[\s>]/gi) || []).length;
    /* Split on h1/h2 so a saved article/book keeps its chapters;
       script/style/head/svg are stripped whole by xhtmlToText. */
    var parts = s.split(/(?=<h[12][\s>])/i);
    var sections = [];
    parts.forEach(function (part) {
      var conv = xhtmlToText(part);
      if (!conv.text) return;
      var text = conv.text;
      if (conv.heading && text.indexOf(conv.heading) === 0) {
        text = text.slice(conv.heading.length).trim();
      }
      if (text) sections.push({ title: conv.heading || title, text: text });
    });
    if (!sections.length) fail('No readable text was found in that HTML file.');
    return finishBook({ title: title, author: author, format: 'HTML',
      imagesSkipped: images }, chaptersFromSections(sections, title));
  }
  function parseMarkdown(bytes, fileName) {
    var s = decodeText(bytes);
    if (s.length > LIMITS.markupChars) fail('That Markdown file is too large to import safely.');
    var title = '', author = '', images = 0;
    var lines = s.replace(/\r\n?/g, '\n').split('\n');
    if (lines[0] && lines[0].trim() === '---') {
      for (var fm = 1; fm < Math.min(lines.length, 60); fm++) {
        if (lines[fm].trim() === '---') { lines = lines.slice(fm + 1); break; }
        var m = lines[fm].match(/^(title|author)\s*:\s*["']?(.+?)["']?\s*$/i);
        if (m) { if (/title/i.test(m[1])) title = cleanMeta(m[2]); else author = cleanMeta(m[2]); }
      }
    }
    var sections = [], cur = { title: '', body: [] }, inFence = false;
    function flush() {
      var text = cur.body.join('\n').trim();
      if (text) sections.push({ title: cur.title, text: text });
      cur = { title: '', body: [] };
    }
    lines.forEach(function (line) {
      if (/^\s*```/.test(line)) { inFence = !inFence; return; }
      if (!inFence) {
        var h = line.match(/^(#{1,3})\s+(.+?)\s*#*\s*$/);
        if (h) {
          flush();
          cur.title = cleanMdInline(h[2]);
          if (!title && h[1] === '#') title = cur.title;
          return;
        }
        if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) { cur.body.push(''); return; }
        line = line.replace(/^\s{0,3}>\s?/, '')
          .replace(/^\s*[-*+]\s+/, '')
          .replace(/^\s*\d+[.)]\s+/, '');
        if (/^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(line) && line.indexOf('-') !== -1) return;
        if (line.indexOf('|') !== -1) line = line.replace(/\|/g, ' ');
      }
      images += mdBracketPass(line, 'image', true);
      cur.body.push(cleanMdInline(line));
    });
    flush();
    if (!sections.length) fail('No readable text was found in that Markdown file.');
    var t = title || baseTitle(fileName);
    sections.forEach(function (sec) { if (!sec.title) sec.title = t; });
    return finishBook({ title: t, author: author, format: 'Markdown',
      imagesSkipped: images }, chaptersFromSections(sections, t));
  }
  /* Linear equivalent of the Markdown bracket regexes
     (image / link / reference-link, in that order, plus the
     image count): one indexOf pass per kind. The regexes
     rescanned to end of line per '[' opener on a crafted line
     ('[x ' repeats, no ']' anywhere) — quadratic freeze, the
     same class as the tag strip above. Semantics match the
     regexes exactly, with no length bound: alt/text/ref run
     to the first ']', the URL to the first ')', link/ref text
     must be non-empty, unmatched constructs stay literal.
     The next-']' position is cached (it only moves forward);
     the closing ')'/']' search is cached per ']' and a miss
     means no closer exists in the rest of the line, so no
     later opener can match either. */
  function mdBracketPass(s, kind, countOnly) {
    var open = kind === 'image' ? '![' : '[';
    var mid = kind === 'ref' ? '[' : '(';
    var closeCh = kind === 'ref' ? ']' : ')';
    var out = [], count = 0, i = 0, copied = 0;
    var rb = -2, end = -2, endFor = -2;
    while (i < s.length) {
      var at = s.indexOf(open, i);
      if (at === -1) break;
      var textStart = at + open.length;
      if (rb === -2 || (rb !== -1 && rb < textStart)) {
        rb = s.indexOf(']', textStart);
      }
      if (rb === -1) break;
      if ((kind !== 'image' && rb === textStart) ||
          s.charAt(rb + 1) !== mid) {
        i = at + 1;
        continue;
      }
      if (endFor !== rb) {
        end = s.indexOf(closeCh, rb + 2);
        endFor = rb;
      }
      if (end === -1) break;
      if (countOnly) {
        count++;
      } else {
        out.push(s.slice(copied, at));
        out.push(kind === 'image' ? ' ' : s.slice(textStart, rb));
      }
      i = end + 1;
      copied = i;
    }
    if (countOnly) return count;
    out.push(s.slice(copied));
    return out.join('');
  }
  function cleanMdInline(line) {
    /* Tag spans (incl. <https://...> autolinks) strip linearly
       first; the old /<[^>]+>/g rescanned per '<' on a crafted
       line. Both strips became a space, as before. */
    var s = stripTagSpans(String(line), ' ');
    s = mdBracketPass(s, 'image');
    s = mdBracketPass(s, 'link');
    s = mdBracketPass(s, 'ref');
    return s
      .replace(/(\*\*|__)(.+?)\1/g, '$2')
      .replace(/(\*|_)(.+?)\1/g, '$2')
      .replace(/~~(.+?)~~/g, '$1')
      .replace(/`([^`]+)`/g, '$1');
  }
  function checkXmlSafe(xml, label) {
    if (xml.length > LIMITS.markupChars) {
      fail('That ' + label + ' file is too large to import safely.');
    }
    /* Linear scan: a <!DOCTYPE ... [ internal subset (or an ENTITY
       declaration) is refused. A lazy regex rescanned to end of
       input per unclosed <!DOCTYPE opener (quadratic freeze). */
    var lower = xml.toLowerCase();
    var bad = lower.indexOf('<!entity') !== -1;
    /* gt/bracket cache the next '>'/'['; -1 (none in the rest of
       the file) is cached too — refetching it per <!DOCTYPE
       opener rescanned to end of input every time (quadratic). */
    var i = 0, gt = -2, bracket = -2;
    while (!bad) {
      var dt = lower.indexOf('<!doctype', i);
      if (dt === -1) break;
      if (gt !== -1 && gt < dt) gt = lower.indexOf('>', dt);
      if (bracket !== -1 && bracket < dt) bracket = lower.indexOf('[', dt);
      if (bracket !== -1 && (gt === -1 || bracket < gt)) bad = true;
      i = dt + 9;
    }
    if (bad || /SYSTEM\s+["']/i.test(xml)) {
      fail('That ' + label + ' file declares external entities (XXE) and was not imported.');
    }
  }
  /* Linear DOCX scans. The old lazy-regex run/footnote matches
     rescanned to end of input per unclosed <w:t>/<w:footnote>
     opener: 60k unclosed runs froze the app for seconds in a
     synchronous parse the queue cancel cannot interrupt. These
     walk once with indexOf; when no closing tag remains, the
     unclosed rest is dropped without rescanning. */
  function docxRunText(s, withBreaks) {
    var out = [], i = 0;
    while (i < s.length) {
      var lt = s.indexOf('<w:', i);
      if (lt === -1) break;
      if (s.startsWith('<w:t', lt) && /[\s>]/.test(s.charAt(lt + 4))) {
        var gt = scanTagEnd(s, lt);
        if (gt === -1) break;
        if (gt < 0) { i = -gt; continue; }
        if (s.charAt(gt - 1) === '/') { i = gt + 1; continue; }
        var close = s.indexOf('</w:t>', gt + 1);
        if (close === -1) break; /* no close left: drop the rest */
        out.push(decodeEntities(
          stripTagSpans(s.slice(gt + 1, close), '')));
        i = close + 6;
      } else if (withBreaks &&
          (s.startsWith('<w:tab', lt) || s.startsWith('<w:br', lt))) {
        var gt2 = scanTagEnd(s, lt);
        if (gt2 === -1) break;
        if (gt2 < 0) { i = -gt2; continue; }
        var tag = s.slice(lt, gt2 + 1);
        if (/^<w:tab\s*\/>$/.test(tag)) out.push(' ');
        else if (/^<w:br\s*\/>$/.test(tag)) out.push('\n');
        i = gt2 + 1;
      } else i = lt + 3;
    }
    return out.join('');
  }
  function docxParagraphs(xml) {
    var paras = [], i = 0;
    while (i < xml.length) {
      var lt = xml.indexOf('<w:p', i);
      if (lt === -1) break;
      if (!/[\s>]/.test(xml.charAt(lt + 4))) { i = lt + 4; continue; }
      var gt = scanTagEnd(xml, lt);
      if (gt === -1) break;
      if (gt < 0) { i = -gt; continue; }
      if (xml.charAt(gt - 1) === '/') { i = gt + 1; continue; }
      var close = xml.indexOf('</w:p>', gt + 1);
      if (close === -1) { paras.push(xml.slice(gt + 1)); break; }
      paras.push(xml.slice(gt + 1, close));
      i = close + 6;
    }
    return paras;
  }
  function docxFootnotes(fnXml) {
    var notes = [], i = 0;
    while (i < fnXml.length) {
      var lt = fnXml.indexOf('<w:footnote', i);
      if (lt === -1) break;
      if (!/[\s>]/.test(fnXml.charAt(lt + 11))) { i = lt + 11; continue; }
      var gt = scanTagEnd(fnXml, lt);
      if (gt === -1) break;
      if (gt < 0) { i = -gt; continue; }
      if (fnXml.charAt(gt - 1) === '/') { i = gt + 1; continue; }
      var close = fnXml.indexOf('</w:footnote>', gt + 1);
      if (close === -1) break; /* no close left: drop the rest */
      var openTag = fnXml.slice(lt, gt + 1);
      if (!/w:type="(separator|continuationSeparator)"/.test(openTag)) {
        var t = docxRunText(fnXml.slice(gt + 1, close), false).trim();
        if (t) notes.push(t);
      }
      i = close + 13;
    }
    return notes;
  }
  function zipEntryMap(entries) {
    var byName = Object.create(null);
    entries.forEach(function (e) { byName[e.name] = e; });
    return byName;
  }
  function parseDocx(bytes, fileName, inflate) {
    inflate = inflate || platformInflate;
    var entries = readZipDirectory(bytes);
    var byName = zipEntryMap(entries);
    if (!byName['word/document.xml']) {
      fail('That file is a zip, but not a DOCX document (no word/document.xml inside).');
    }
    var images = entries.filter(function (e) {
      return /^word\/media\//.test(e.name);
    }).length;
    function read(name) {
      return byName[name] ? extractEntry(bytes, byName[name], inflate)
        : Promise.resolve(null);
    }
    return Promise.all([read('word/document.xml'), read('docProps/core.xml'),
      read('word/footnotes.xml')]).then(function (parts) {
      var xml = decodeText(parts[0]);
      checkXmlSafe(xml, 'DOCX');
      var title = '', author = '';
      if (parts[1]) {
        var core = decodeText(parts[1]);
        checkXmlSafe(core, 'DOCX');
        title = cleanMeta(xmlText(core, 'title'));
        author = cleanMeta(xmlText(core, 'creator'));
      }
      var sections = [], cur = { title: '', body: [] };
      function flush() {
        var text = cur.body.join('\n\n').trim();
        if (text) sections.push({ title: cur.title, text: text });
        cur = { title: '', body: [] };
      }
      docxParagraphs(xml).forEach(function (para) {
        var styleTag = extractTags(para, 'w:pStyle', 1)[0];
        var style = styleTag ? xmlAttr(styleTag, 'w:val') : '';
        var olTag = extractTags(para, 'w:outlineLvl', 1)[0];
        var ol = olTag ? xmlAttr(olTag, 'w:val') : '';
        var text = docxRunText(para, true).replace(/[ \t]+/g, ' ').trim();
        if (!text) return;
        var isHeading = /^(heading|title|subtitle)/i.test(style) ||
          (ol !== '' && Number(ol) <= 1);
        if (isHeading) {
          flush();
          cur.title = text.slice(0, 120);
          if (!title && /^title/i.test(style)) title = cur.title;
        } else cur.body.push(text);
      });
      flush();
      if (parts[2]) {
        var fnXml = decodeText(parts[2]);
        checkXmlSafe(fnXml, 'DOCX');
        var notes = docxFootnotes(fnXml);
        if (notes.length) sections.push({ title: 'Notas', text: notes.join('\n\n') });
      }
      if (!sections.length) fail('No readable text was found in that DOCX file.');
      var t2 = title || baseTitle(fileName);
      sections.forEach(function (sec) { if (!sec.title) sec.title = t2; });
      return finishBook({ title: t2, author: author, format: 'DOCX',
        imagesSkipped: images }, chaptersFromSections(sections, t2));
    });
  }
  function parseOdt(bytes, fileName, inflate) {
    inflate = inflate || platformInflate;
    var entries = readZipDirectory(bytes);
    var byName = zipEntryMap(entries);
    if (!byName['content.xml']) {
      fail('That file is a zip, but not an ODT document (no content.xml inside).');
    }
    var images = entries.filter(function (e) {
      return /^Pictures\//.test(e.name);
    }).length;
    function read(name) {
      return byName[name] ? extractEntry(bytes, byName[name], inflate)
        : Promise.resolve(null);
    }
    return Promise.all([read('content.xml'), read('meta.xml')])
      .then(function (parts) {
        var xml = decodeText(parts[0]);
        checkXmlSafe(xml, 'ODT');
        var title = '', author = '';
        if (parts[1]) {
          var meta = decodeText(parts[1]);
          checkXmlSafe(meta, 'ODT');
          title = cleanMeta(xmlText(meta, 'title'));
          author = cleanMeta(xmlText(meta, 'creator') ||
            xmlText(meta, 'initial-creator'));
        }
        var sections = [], cur = { title: '', body: [] };
        function flush() {
          var text = cur.body.join('\n\n').trim();
          if (text) sections.push({ title: cur.title, text: text });
          cur = { title: '', body: [] };
        }
        var blocks = [];
        xml.split(/(<text:[hp](?:\s[^>]*)?>)/).forEach(function (piece, idx, arr) {
          if (/^<text:[hp][\s>]/.test(piece) && arr[idx + 1] != null) {
            var close = piece.indexOf('<text:h') === 0 ? '</text:h>' : '</text:p>';
            var body = arr[idx + 1];
            var end = body.indexOf(close);
            blocks.push(piece + (end === -1 ? body : body.slice(0, end)));
          }
        });
        blocks.forEach(function (block) {
          var isHeading = block.indexOf('<text:h') === 0;
          var inner = block
            .replace(/<text:s(?:\s[^>]*)?\/>/g, ' ')
            .replace(/<text:tab\s*\/>/g, ' ')
            .replace(/<text:line-break\s*\/>/g, '\n');
          var text = decodeEntities(stripTagsLinear(
            stripDangerousBlocks(inner)))
            .replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').trim();
          if (!text) return;
          if (isHeading) { flush(); cur.title = text.slice(0, 120); }
          else cur.body.push(text);
        });
        flush();
        if (!sections.length) fail('No readable text was found in that ODT file.');
        var t = title || baseTitle(fileName);
        sections.forEach(function (sec) { if (!sec.title) sec.title = t; });
        return finishBook({ title: t, author: author, format: 'ODT',
          imagesSkipped: images }, chaptersFromSections(sections, t));
      });
  }


  /* --- Images (preview only; no OCR is claimed) + audio --- */
  function mediaBook(meta, payload) {
    var book = {
      kind: meta.kind,
      title: (meta.title || 'Untitled').trim().slice(0, 200) || 'Untitled',
      author: (meta.author || '').trim().slice(0, 200),
      format: meta.format, chapters: [], totalSentences: 0,
      contentHash: '', payload: payload
    };
    ['durationSec', 'pageCount', 'width', 'height', 'album', 'mime',
     'tracks', 'skippedPages'].forEach(function (k) {
      if (meta[k] != null) book[k] = meta[k];
    });
    return book;
  }
  function imageInfo(bytes) {
    /* Validate by magic and read real dimensions; returns
       {format, mime, width, height} or null. */
    if (bytes.length >= 24 && bytes[0] === 0x89 && bytes[1] === 0x50 &&
        bytes[2] === 0x4E && bytes[3] === 0x47) {
      var w = u32be(bytes, 16), h = u32be(bytes, 20);
      if (decodeText(bytes.slice(12, 16)) !== 'IHDR' || !w || !h ||
          w > 100000 || h > 100000) return null;
      return { format: 'PNG', mime: 'image/png', width: w, height: h };
    }
    if (bytes.length >= 4 && bytes[0] === 0xFF && bytes[1] === 0xD8) {
      var i = 2;
      while (i + 4 <= bytes.length) {
        if (bytes[i] !== 0xFF) return null;
        var marker = bytes[i + 1];
        if (marker === 0xD9 || marker === 0xDA) break;
        var segLen = u16be(bytes, i + 2);
        if (segLen < 2 || i + 2 + segLen > bytes.length) return null;
        if ((marker >= 0xC0 && marker <= 0xCF) &&
            marker !== 0xC4 && marker !== 0xC8 && marker !== 0xCC) {
          var jh = u16be(bytes, i + 5), jw = u16be(bytes, i + 7);
          if (!jw || !jh) return null;
          return { format: 'JPEG', mime: 'image/jpeg', width: jw, height: jh };
        }
        i += 2 + segLen;
      }
      return null;
    }
    if (bytes.length >= 30 &&
        decodeText(bytes.slice(0, 4)) === 'RIFF' &&
        decodeText(bytes.slice(8, 12)) === 'WEBP') {
      var kind = decodeText(bytes.slice(12, 16));
      if (kind === 'VP8X') {
        var vw = 1 + (bytes[24] | (bytes[25] << 8) | (bytes[26] << 16));
        var vh = 1 + (bytes[27] | (bytes[28] << 8) | (bytes[29] << 16));
        return { format: 'WebP', mime: 'image/webp', width: vw, height: vh };
      }
      if (kind === 'VP8L' && bytes[20] === 0x2F) {
        var bits = bytes[21] | (bytes[22] << 8) | (bytes[23] << 16) |
          (bytes[24] << 24);
        return { format: 'WebP', mime: 'image/webp',
          width: 1 + (bits & 0x3FFF), height: 1 + ((bits >> 14) & 0x3FFF) };
      }
      if (kind === 'VP8 ' && bytes.length >= 30) {
        var fw = (bytes[26] | (bytes[27] << 8)) & 0x3FFF;
        var fh = (bytes[28] | (bytes[29] << 8)) & 0x3FFF;
        if (fw && fh) {
          return { format: 'WebP', mime: 'image/webp', width: fw, height: fh };
        }
      }
      return null;
    }
    if (bytes.length >= 10 && decodeText(bytes.slice(0, 3)) === 'GIF') {
      var gw = bytes[6] | (bytes[7] << 8), gh = bytes[8] | (bytes[9] << 8);
      if (gw && gh) return { format: 'GIF', mime: 'image/gif', width: gw, height: gh };
    }
    return null;
  }
  function parseImage(bytes, fileName) {
    var info = imageInfo(bytes);
    if (!info || info.format === 'GIF') {
      fail('That image is not a readable JPG, PNG or WebP file.');
    }
    return mediaBook({ kind: 'image', title: baseTitle(fileName),
      format: info.format, mime: info.mime,
      width: info.width, height: info.height },
      { kind: 'image', mime: info.mime, data: bytes });
  }
  function cleanTracks(tracks) {
    return (tracks || []).filter(function (t) {
      return t && isFinite(t.startSec) && t.startSec >= 0;
    }).sort(function (a, b) { return a.startSec - b.startSec; })
      .slice(0, 500).map(function (t) {
        return { title: cleanMeta(t.title) || 'Chapter',
          startSec: Math.round(t.startSec * 10) / 10 };
      });
  }
  function audioBook(meta, bytes, mime) {
    meta.kind = 'audio'; meta.mime = mime;
    meta.tracks = cleanTracks(meta.tracks);
    if (meta.durationSec) meta.durationSec = Math.round(meta.durationSec * 10) / 10;
    return mediaBook(meta, { kind: 'audio', mime: mime, data: bytes });
  }
  function id3Text(bytes) {
    if (!bytes.length) return '';
    var enc = bytes[0], body = bytes.slice(1);
    try {
      if (enc === 3) return new TextDecoder('utf-8').decode(body);
      if (enc === 1) return new TextDecoder('utf-16').decode(body);
      if (enc === 2) return new TextDecoder('utf-16be').decode(body);
      return new TextDecoder('windows-1252').decode(body);
    } catch (e) { return decodeText(body); }
  }
  function parseMp3(bytes, fileName) {
    var meta = { format: 'MP3', title: '', author: '', album: '', tracks: [] };
    var audioStart = 0;
    if (bytes.length >= 10 && decodeText(bytes.slice(0, 3)) === 'ID3') {
      var major = bytes[3];
      var tagSize = ((bytes[6] & 0x7F) << 21) | ((bytes[7] & 0x7F) << 14) |
        ((bytes[8] & 0x7F) << 7) | (bytes[9] & 0x7F);
      var tagEnd = Math.min(bytes.length, 10 + tagSize);
      audioStart = tagEnd;
      var pos = 10;
      while (pos + 10 <= tagEnd) {
        var id = decodeText(bytes.slice(pos, pos + 4));
        if (!/^[A-Z0-9]{4}$/.test(id)) break;
        var size = major >= 4
          ? ((bytes[pos + 4] & 0x7F) << 21) | ((bytes[pos + 5] & 0x7F) << 14) |
            ((bytes[pos + 6] & 0x7F) << 7) | (bytes[pos + 7] & 0x7F)
          : u32be(bytes, pos + 4);
        if (size < 0 || pos + 10 + size > tagEnd) break;
        var frame = bytes.slice(pos + 10, pos + 10 + size);
        if (id === 'TIT2') meta.title = cleanMeta(id3Text(frame));
        else if (id === 'TPE1') meta.author = cleanMeta(id3Text(frame));
        else if (id === 'TALB') meta.album = cleanMeta(id3Text(frame));
        else if (id === 'CHAP' && frame.length >= 17) {
          var nul = frame.indexOf(0);
          var startMs = nul >= 0 && nul + 5 <= frame.length
            ? u32be(frame, nul + 1) : 0;
          var chapTitle = '';
          var sub = nul + 17;
          while (sub + 10 <= frame.length) {
            var sid = decodeText(frame.slice(sub, sub + 4));
            var ssize = major >= 4
              ? ((frame[sub + 4] & 0x7F) << 21) | ((frame[sub + 5] & 0x7F) << 14) |
                ((frame[sub + 6] & 0x7F) << 7) | (frame[sub + 7] & 0x7F)
              : u32be(frame, sub + 4);
            if (ssize < 0 || sub + 10 + ssize > frame.length) break;
            if (sid === 'TIT2') {
              chapTitle = cleanMeta(id3Text(frame.slice(sub + 10, sub + 10 + ssize)));
            }
            sub += 10 + ssize;
          }
          meta.tracks.push({ title: chapTitle, startSec: startMs / 1000 });
        }
        pos += 10 + size;
      }
    }
    /* MPEG audio frames: a lone sync header is not a playable
       file. Require a run of at least three complete consecutive
       frames (frame lengths from the real version/layer tables,
       so MPEG-2/2.5 audiobooks validate too) before importing. */
    function mp3Header(pos) {
      if (pos + 4 > bytes.length) return null;
      if (bytes[pos] !== 0xFF || (bytes[pos + 1] & 0xE0) !== 0xE0) return null;
      var verBits = (bytes[pos + 1] >> 3) & 3;
      var layerBits = (bytes[pos + 1] >> 1) & 3;
      if (verBits === 1 || layerBits === 0) return null;
      var layer = 4 - layerBits; /* 1, 2 or 3 */
      var brIdx = (bytes[pos + 2] >> 4) & 0xF;
      var srIdx = (bytes[pos + 2] >> 2) & 0x3;
      if (!brIdx || brIdx === 15 || srIdx === 3) return null;
      var pad = (bytes[pos + 2] >> 1) & 1;
      var rates = verBits === 3 ? [44100, 48000, 32000]
        : verBits === 2 ? [22050, 24000, 16000] : [11025, 12000, 8000];
      var rate = rates[srIdx];
      var tables = verBits === 3
        ? [[32,64,96,128,160,192,224,256,288,320,352,384,416,448],
           [32,48,56,64,80,96,112,128,160,192,224,256,320,384],
           [32,40,48,56,64,80,96,112,128,160,192,224,256,320]]
        : [[32,48,56,64,80,96,112,128,144,160,176,192,224,256],
           [8,16,24,32,40,48,56,64,80,96,112,128,144,160],
           [8,16,24,32,40,48,56,64,80,96,112,128,144,160]];
      var bitrate = tables[layer - 1][brIdx - 1] * 1000;
      var frameLen;
      if (layer === 1) frameLen = (Math.floor(12 * bitrate / rate) + pad) * 4;
      else if (layer === 2) frameLen = Math.floor(144 * bitrate / rate) + pad;
      else frameLen = Math.floor((verBits === 3 ? 144 : 72) * bitrate / rate) + pad;
      if (frameLen < 4) return null;
      return { bitrate: bitrate, rate: rate, frameLen: frameLen,
        samples: layer === 1 ? 384
          : (layer === 3 && verBits !== 3 ? 576 : 1152) };
    }
    var found = -1, first = null, completeFrames = 0;
    var scanEnd = Math.min(bytes.length - 4, audioStart + 65536);
    for (var i = audioStart; i < scanEnd; i++) {
      var h = mp3Header(i);
      if (!h) continue;
      var pos = i, count = 0;
      while (count < 3 && pos + h.frameLen <= bytes.length) {
        count++; pos += h.frameLen;
        if (count >= 3) break;
        h = mp3Header(pos);
        if (!h) break;
      }
      if (found === -1 || count > completeFrames) {
        completeFrames = count; found = i; first = mp3Header(i);
      }
      if (count >= 3) break;
    }
    if (found === -1) fail('That MP3 file is damaged (no MPEG audio frames found).');
    if (completeFrames < 3) {
      fail('That MP3 file is only a fragment of audio (too few ' +
        'complete frames) and was not imported.');
    }
    var bitrate = first.bitrate, rate = first.rate;
    /* Xing/Info header carries the true frame count when present. */
    var head = decodeText(bytes.slice(found, Math.min(bytes.length, found + 200)));
    var xing = Math.max(head.indexOf('Xing'), head.indexOf('Info'));
    if (xing !== -1 && found + xing + 12 <= bytes.length) {
      var flags = u32be(bytes, found + xing + 4);
      if (flags & 1) {
        var frames = u32be(bytes, found + xing + 8);
        if (frames > 0 && frames < 10000000) {
          meta.durationSec = frames * first.samples / rate;
        }
      }
    }
    if (!meta.durationSec && bitrate) {
      meta.durationSec = (bytes.length - found) * 8 / bitrate;
    }
    if (!meta.title) meta.title = baseTitle(fileName);
    return audioBook(meta, bytes, 'audio/mpeg');
  }
  function parseMp4Audio(bytes, fileName, ext) {
    if (bytes.length < 12 || decodeText(bytes.slice(4, 8)) !== 'ftyp') {
      fail('That audio file is damaged (not an MP4/M4A/M4B container).');
    }
    var meta = { format: ext === 'm4b' ? 'M4B' : 'M4A',
      title: '', author: '', album: '', tracks: [] };
    var drm = false, sawMoov = false, audioTrack = false, mdatBytes = 0;
    function walk(start, end, depth) {
      var pos = start;
      while (pos + 8 <= end && pos + 8 <= bytes.length) {
        var size = u32be(bytes, pos);
        var type = decodeText(bytes.slice(pos + 4, pos + 8));
        var header = 8;
        if (size === 1) {
          if (pos + 16 > bytes.length) return;
          size = u32be(bytes, pos + 8) * 4294967296 + u32be(bytes, pos + 12);
          header = 16;
        } else if (size === 0) size = end - pos;
        if (size < header || pos + size > end + 8) return;
        var bodyStart = pos + header, bodyEnd = Math.min(bytes.length, pos + size);
        if (type === 'sinf' || type === 'drms' || type === 'enca' ||
            type === 'encv') drm = true;
        else if (type === 'moov') {
          sawMoov = true;
          if (depth < 6) walk(bodyStart, bodyEnd, depth + 1);
        } else if (type === 'mdat') {
          mdatBytes += Math.max(0, bodyEnd - bodyStart);
        } else if (type === 'hdlr' && bodyEnd - bodyStart >= 12 &&
            decodeText(bytes.slice(bodyStart + 8, bodyStart + 12)) === 'soun') {
          audioTrack = true;
        } else if (type === 'stsd' && depth < 6) {
          /* Sample entries: FairPlay nests sinf INSIDE the drms
             sample entry (stbl/stsd/drms/.../sinf), after the
             entry's fixed fields — a plain container walk never
             sees it. Walk the entries and bounded-scan each
             entry body for a sinf/drms child atom header. */
          var ep = bodyStart + 8; /* version/flags + entry count */
          while (ep + 8 <= bodyEnd) {
            var esize = u32be(bytes, ep);
            var etype = decodeText(bytes.slice(ep + 4, ep + 8));
            /* DRM entry type first: a drms/enca/encv entry with a
               bogus declared size must still refuse, not break
               out of the walk as if it were plain audio. */
            if (etype === 'drms' || etype === 'enca' || etype === 'encv') {
              drm = true;
            }
            var eheader = 8;
            if (esize === 1) {
              if (ep + 16 > bodyEnd) break;
              esize = u32be(bytes, ep + 8) * 4294967296 + u32be(bytes, ep + 12);
              eheader = 16;
            } else if (esize === 0) esize = bodyEnd - ep;
            if (esize < eheader || ep + esize > bodyEnd + 8) break;
            var eEnd = Math.min(bodyEnd, ep + esize);
            var scanTo = Math.min(eEnd, ep + eheader + 262144);
            for (var sp = ep + eheader; sp + 8 <= scanTo; sp++) {
              var isSinf = bytes[sp + 4] === 0x73 && bytes[sp + 5] === 0x69 &&
                bytes[sp + 6] === 0x6E && bytes[sp + 7] === 0x66;
              var isDrms = bytes[sp + 4] === 0x64 && bytes[sp + 5] === 0x72 &&
                bytes[sp + 6] === 0x6D && bytes[sp + 7] === 0x73;
              if (isSinf || isDrms) {
                var ssize = u32be(bytes, sp);
                if (ssize >= 8 && sp + ssize <= eEnd + 8) { drm = true; break; }
              }
            }
            ep += esize;
          }
        }
        else if (type === 'mvhd' && bodyEnd - bodyStart >= 20) {
          var version = bytes[bodyStart];
          var tsOff = bodyStart + (version === 1 ? 20 : 12);
          if (tsOff + 8 <= bodyEnd) {
            var timescale = u32be(bytes, tsOff);
            var duration = version === 1
              ? u32be(bytes, tsOff + 4) * 4294967296 + u32be(bytes, tsOff + 8)
              : u32be(bytes, tsOff + 4);
            if (timescale) meta.durationSec = duration / timescale;
          }
        } else if (type === 'chpl') {
          var p = bodyStart;
          if (p + 5 <= bodyEnd) {
            var ver = bytes[p]; p += 4;
            var count;
            if (ver >= 1) { p += 4; count = bytes[p]; p += 1; }
            else { p += 1; count = u32be(bytes, p); p += 4; }
            for (var c = 0; c < count && c < 500 && p + 9 <= bodyEnd; c++) {
              var start100ns = u32be(bytes, p) * 4294967296 + u32be(bytes, p + 4);
              p += 8;
              var tlen = bytes[p]; p += 1;
              var t = decodeText(bytes.slice(p, Math.min(bodyEnd, p + tlen)));
              p += tlen;
              meta.tracks.push({ title: t, startSec: start100ns / 10000000 });
            }
          }
        } else if (depth < 6 &&
            ['udta','trak','mdia','minf','stbl','edts','dinf'].indexOf(type) !== -1) {
          walk(bodyStart, bodyEnd, depth + 1);
        } else if (type === 'meta' && depth < 6) {
          walk(bodyStart + 4, bodyEnd, depth + 1);
        } else if (type === 'ilst') {
          var ip = bodyStart;
          while (ip + 8 <= bodyEnd) {
            var isize = u32be(bytes, ip);
            if (isize < 8 || ip + isize > bodyEnd) break;
            var itype = decodeText(bytes.slice(ip + 4, ip + 8));
            /* data atom inside the item */
            var dp = ip + 8, dend = ip + isize;
            while (dp + 8 <= dend) {
              var dsize = u32be(bytes, dp);
              if (dsize < 8 || dp + dsize > dend) break;
              if (decodeText(bytes.slice(dp + 4, dp + 8)) === 'data' &&
                  dp + 16 <= dend) {
                var val = cleanMeta(decodeText(
                  bytes.slice(dp + 16, dp + dsize)));
                if (itype === '\u00A9nam') meta.title = val;
                else if (itype === '\u00A9ART' || itype === 'aART') {
                  if (!meta.author) meta.author = val;
                } else if (itype === '\u00A9alb') meta.album = val;
              }
              dp += dsize;
            }
            ip += isize;
          }
        }
        pos += size;
      }
    }
    walk(0, bytes.length, 0);
    if (drm) {
      fail('That audiobook is DRM-protected and cannot be imported. ' +
        'Import a DRM-free copy you own.');
    }
    if (!sawMoov || !audioTrack || !mdatBytes) {
      fail('That audio file is damaged or incomplete (no ' +
        (!sawMoov ? 'movie index' : !audioTrack ? 'audio track' : 'audio data') +
        ') and was not imported.');
    }
    if (!meta.title) meta.title = baseTitle(fileName);
    return audioBook(meta, bytes, ext === 'm4b' ? 'audio/mp4' : 'audio/x-m4a');
  }
  function vorbisComments(bytes, pos) {
    var out = {};
    function u32le(o) {
      return (bytes[o] | (bytes[o + 1] << 8) | (bytes[o + 2] << 16) |
        (bytes[o + 3] << 24)) >>> 0;
    }
    if (pos + 4 > bytes.length) return out;
    var vendorLen = u32le(pos); pos += 4 + vendorLen;
    if (pos + 4 > bytes.length) return out;
    var count = u32le(pos); pos += 4;
    for (var i = 0; i < count && i < 1000 && pos + 4 <= bytes.length; i++) {
      var len = u32le(pos); pos += 4;
      if (len > 100000 || pos + len > bytes.length) break;
      var entry = decodeText(bytes.slice(pos, pos + len));
      pos += len;
      var eq = entry.indexOf('=');
      if (eq > 0) out[entry.slice(0, eq).toUpperCase()] = entry.slice(eq + 1);
    }
    return out;
  }
  function commentMeta(comments, meta) {
    meta.title = cleanMeta(comments.TITLE || '');
    meta.author = cleanMeta(comments.ARTIST || comments.AUTHOR || '');
    meta.album = cleanMeta(comments.ALBUM || '');
    var chapters = {};
    Object.keys(comments).forEach(function (k) {
      var m = k.match(/^CHAPTER(\d+)(NAME)?$/);
      if (!m) return;
      chapters[m[1]] = chapters[m[1]] || {};
      if (m[2]) chapters[m[1]].title = comments[k];
      else {
        var t = comments[k].match(/(?:(\d+):)?(\d+):(\d+(?:\.\d+)?)/);
        if (t) {
          chapters[m[1]].startSec = Number(t[1] || 0) * 3600 +
            Number(t[2]) * 60 + Number(t[3]);
        }
      }
    });
    meta.tracks = Object.keys(chapters).sort().map(function (k) {
      return chapters[k];
    }).filter(function (c) { return c.startSec != null; });
  }
  function parseOgg(bytes, fileName, ext) {
    if (bytes.length < 27 || decodeText(bytes.slice(0, 4)) !== 'OggS') {
      fail('That audio file is damaged (not an Ogg container).');
    }
    var meta = { format: ext === 'opus' ? 'OPUS' : 'OGG',
      title: '', author: '', album: '', tracks: [] };
    var packets = [], lastGranule = 0, pos = 0, pages = 0, packetCount = 0;
    var current = [];
    while (pos + 27 <= bytes.length && pages < 200000) {
      if (decodeText(bytes.slice(pos, pos + 4)) !== 'OggS') break;
      var granule = 0;
      for (var g = 7; g >= 0; g--) granule = granule * 256 + bytes[pos + 6 + g];
      if (granule > 0 && granule < 9007199254740992) lastGranule = granule;
      var segCount = bytes[pos + 26];
      if (pos + 27 + segCount > bytes.length) break;
      var dataPos = pos + 27 + segCount, pageBytes = 0;
      for (var sg = 0; sg < segCount; sg++) {
        var segLen = bytes[pos + 27 + sg];
        pageBytes += segLen;
        /* Only the first packets (id + comments) are accumulated;
           the rest of a 100 MB file is header-scanned for the
           final granule, never copied. */
        if (packets.length < 2) {
          current.push(bytes.slice(dataPos, dataPos + segLen));
        }
        dataPos += segLen;
        if (segLen < 255) {
          packetCount++;
          if (packets.length < 2 && current.length) {
            var total = current.reduce(function (a, c) { return a + c.length; }, 0);
            var packet = new Uint8Array(total), off = 0;
            current.forEach(function (c) { packet.set(c, off); off += c.length; });
            packets.push(packet);
          }
          current = [];
        }
      }
      pos = dataPos; pages++;
    }
    if (!packets.length || packetCount < 3) {
      fail('That Ogg file is damaged (no audio packets).');
    }
    var first = packets[0], sampleRate = 0, isOpus = false;
    if (decodeText(first.slice(0, 8)) === 'OpusHead') {
      isOpus = true; sampleRate = 48000;
      meta.format = 'OPUS';
      if (packets[1] && decodeText(packets[1].slice(0, 8)) === 'OpusTags') {
        commentMeta(vorbisComments(packets[1], 8), meta);
      }
    } else if (first.length >= 16 && first[0] === 1 &&
        decodeText(first.slice(1, 7)) === 'vorbis') {
      sampleRate = (first[12] | (first[13] << 8) | (first[14] << 16) |
        (first[15] << 24)) >>> 0;
      if (packets[1] && packets[1][0] === 3 &&
          decodeText(packets[1].slice(1, 7)) === 'vorbis') {
        commentMeta(vorbisComments(packets[1], 7), meta);
      }
    } else {
      fail('That Ogg file does not contain Vorbis or Opus audio.');
    }
    if (sampleRate && lastGranule) meta.durationSec = lastGranule / sampleRate;
    if (!meta.title) meta.title = baseTitle(fileName);
    return audioBook(meta, bytes, isOpus ? 'audio/opus' : 'audio/ogg');
  }
  function parseWav(bytes, fileName) {
    if (bytes.length < 44 || decodeText(bytes.slice(0, 4)) !== 'RIFF' ||
        decodeText(bytes.slice(8, 12)) !== 'WAVE') {
      fail('That WAV file is damaged (not a RIFF/WAVE file).');
    }
    function u32le(o) {
      return (bytes[o] | (bytes[o + 1] << 8) | (bytes[o + 2] << 16) |
        (bytes[o + 3] << 24)) >>> 0;
    }
    var meta = { format: 'WAV', title: '', author: '', album: '', tracks: [] };
    var byteRate = 0, dataBytes = 0, pos = 12;
    while (pos + 8 <= bytes.length) {
      var id = decodeText(bytes.slice(pos, pos + 4));
      var size = u32le(pos + 4);
      var body = pos + 8;
      if (body + size > bytes.length + 8) break;
      if (id === 'fmt ' && size >= 12) byteRate = u32le(body + 8);
      else if (id === 'data') dataBytes = Math.min(size, bytes.length - body);
      else if (id === 'LIST' && size >= 4 &&
          decodeText(bytes.slice(body, body + 4)) === 'INFO') {
        var ip = body + 4, iend = body + size;
        while (ip + 8 <= iend) {
          var iid = decodeText(bytes.slice(ip, ip + 4));
          var isize = u32le(ip + 4);
          var val = cleanMeta(decodeText(
            bytes.slice(ip + 8, Math.min(iend, ip + 8 + isize))));
          if (iid === 'INAM') meta.title = val;
          else if (iid === 'IART') meta.author = val;
          else if (iid === 'IPRD') meta.album = val;
          ip += 8 + isize + (isize % 2);
        }
      }
      pos = body + size + (size % 2);
    }
    if (!byteRate || !dataBytes) fail('That WAV file has no readable audio data.');
    meta.durationSec = dataBytes / byteRate;
    if (!meta.title) meta.title = baseTitle(fileName);
    return audioBook(meta, bytes, 'audio/wav');
  }
  function parseFlac(bytes, fileName) {
    if (bytes.length < 42 || decodeText(bytes.slice(0, 4)) !== 'fLaC') {
      fail('That FLAC file is damaged (no fLaC marker).');
    }
    var meta = { format: 'FLAC', title: '', author: '', album: '', tracks: [] };
    var pos = 4, sampleRate = 0, totalSamples = 0, frameStart = -1;
    while (pos + 4 <= bytes.length) {
      var last = bytes[pos] & 0x80;
      var type = bytes[pos] & 0x7F;
      var len = (bytes[pos + 1] << 16) | (bytes[pos + 2] << 8) | bytes[pos + 3];
      var body = pos + 4;
      if (body + len > bytes.length) break;
      if (type === 0 && len >= 18) {
        sampleRate = (bytes[body + 10] << 12) | (bytes[body + 11] << 4) |
          (bytes[body + 12] >> 4);
        totalSamples = ((bytes[body + 13] & 0xF) * 4294967296) +
          ((bytes[body + 14] << 24) >>> 0) + (bytes[body + 15] << 16) +
          (bytes[body + 16] << 8) + bytes[body + 17];
      } else if (type === 4) {
        commentMeta(vorbisComments(bytes.slice(body, body + len), 0), meta);
      }
      pos = body + len;
      if (last) { frameStart = pos; break; }
    }
    if (!sampleRate) fail('That FLAC file is damaged (no stream info).');
    if (frameStart === -1 || bytes.length - frameStart < 16 ||
        bytes[frameStart] !== 0xFF ||
        (bytes[frameStart + 1] & 0xFE) !== 0xF8) {
      fail('That FLAC file has no audio frames (metadata only) ' +
        'and was not imported.');
    }
    if (totalSamples) meta.durationSec = totalSamples / sampleRate;
    if (!meta.title) meta.title = baseTitle(fileName);
    return audioBook(meta, bytes, 'audio/flac');
  }


  /* --- CBZ page reader + DjVu text layer --- */
  function naturalCompare(a, b) {
    var ax = String(a).split(/(\d+)/), bx = String(b).split(/(\d+)/);
    for (var i = 0; i < Math.min(ax.length, bx.length); i++) {
      if (ax[i] === bx[i]) continue;
      var an = /^\d+$/.test(ax[i]), bn = /^\d+$/.test(bx[i]);
      if (an && bn) return Number(ax[i]) - Number(bx[i]);
      return ax[i] < bx[i] ? -1 : 1;
    }
    return ax.length - bx.length;
  }
  function parseCbz(bytes, fileName, inflate) {
    inflate = inflate || platformInflate;
    var entries = readZipDirectory(bytes, {
      entryBytes: LIMITS.pageBytes, totalUncompressed: LIMITS.pagesBytes });
    var pageEntries = entries.filter(function (e) {
      return /\.(jpe?g|png|webp|gif)$/i.test(e.name) &&
        e.name.indexOf('__MACOSX/') !== 0;
    }).sort(function (a, b) { return naturalCompare(a.name, b.name); });
    if (!pageEntries.length) {
      fail('That CBZ file contains no readable page images (JPG/PNG/WebP/GIF).');
    }
    if (pageEntries.length > LIMITS.pages) {
      fail('That CBZ file has more than ' + LIMITS.pages + ' pages — too many to import safely.');
    }
    var byName = zipEntryMap(entries);
    var comicInfo = entries.filter(function (e) {
      return /(^|\/)ComicInfo\.xml$/i.test(e.name);
    })[0];
    var metaPromise = comicInfo
      ? extractEntry(bytes, comicInfo, inflate).then(function (b) {
          var xml = decodeText(b);
          return { title: cleanMeta(xmlText(xml, 'Title')),
            author: cleanMeta(xmlText(xml, 'Writer')) };
        }).catch(function () { return {}; })
      : Promise.resolve({});
    var pages = [], skipped = 0;
    var chain = Promise.resolve();
    pageEntries.forEach(function (entry) {
      chain = chain.then(function () {
        return extractEntry(bytes, entry, inflate).then(function (data) {
          var info = imageInfo(data);
          if (!info) { skipped++; return; }
          pages.push({ name: entry.name, mime: info.mime,
            width: info.width, height: info.height, data: data });
        }).catch(function () { skipped++; });
      });
    });
    return chain.then(function () { return metaPromise; }).then(function (cm) {
      if (!pages.length) {
        fail('That CBZ file contains no readable page images (JPG/PNG/WebP/GIF).');
      }
      return mediaBook({ kind: 'pages',
        title: cm.title || baseTitle(fileName), author: cm.author || '',
        format: 'CBZ', pageCount: pages.length, skippedPages: skipped },
        { kind: 'pages', pages: pages });
    });
  }
  function parseDjvu(bytes, fileName) {
    /* IFF85 container: 'AT&T' then FORM chunks. We read the text
       layer (TXTa, plain) and metadata honestly: BZZ-compressed
       text (TXTz) and the IW44 page images are not decoded, and
       a file with only those is refused by name, never faked. */
    if (bytes.length < 16 || decodeText(bytes.slice(0, 4)) !== 'AT&T' ||
        decodeText(bytes.slice(12, 16)).indexOf('DJV') !== 0) {
      fail('That file is not a readable DjVu document.');
    }
    var pages = [], title = '', author = '', sawCompressedText = false;
    function u32beAt(o) { return u32be(bytes, o); }
    function walk(start, end, depth) {
      var pos = start;
      while (pos + 8 <= end && pos + 8 <= bytes.length) {
        var id = decodeText(bytes.slice(pos, pos + 4));
        var size = u32beAt(pos + 4);
        var body = pos + 8;
        if (size < 0 || body + size > bytes.length) return;
        var bodyEnd = body + size;
        if (id === 'FORM' && size >= 4) {
          var formType = decodeText(bytes.slice(body, body + 4));
          if (formType === 'DJVU') {
            var page = { text: '', width: 0, height: 0 };
            pages.push(page);
            walkPage(body + 4, bodyEnd, page);
          } else if (formType === 'DJVI') {
            /* Included/shared file (shared dictionary, annotations):
               not a page. Read its metadata, never its text as a
               page, and never count it in the page count. */
            walkPage(body + 4, bodyEnd, null);
          } else if (depth < 3) {
            walk(body + 4, bodyEnd, depth + 1);
          }
        }
        pos = bodyEnd + (size % 2);
      }
    }
    function walkPage(start, end, page) {
      var pos = start;
      while (pos + 8 <= end && pos + 8 <= bytes.length) {
        var id = decodeText(bytes.slice(pos, pos + 4));
        var size = u32beAt(pos + 4);
        var body = pos + 8;
        if (body + size > bytes.length) return;
        var bodyEnd = body + size;
        if (id === 'INFO' && size >= 10 && page) {
          page.width = u16be(bytes, body);
          page.height = u16be(bytes, body + 2);
        } else if (id === 'TXTa' && size >= 3 && page) {
          var textLen = (bytes[body] << 16) | (bytes[body + 1] << 8) |
            bytes[body + 2];
          if (3 + textLen <= size) {
            page.text = decodeText(bytes.slice(body + 3, body + 3 + textLen))
              .replace(/[\u000B\u001D\u001F]/g, '\n\n')
              .replace(/\u0000/g, ' ');
          }
        } else if (id === 'TXTz' && page) {
          sawCompressedText = true;
        } else if (id === 'ANTa') {
          var ant = decodeText(bytes.slice(body, bodyEnd));
          var tm = ant.match(/\(Title\s+"((?:[^"\\]|\\.)*)"\)/i);
          var am = ant.match(/\(Author\s+"((?:[^"\\]|\\.)*)"\)/i);
          if (tm && !title) title = cleanMeta(tm[1].replace(/\\"/g, '"'));
          if (am && !author) author = cleanMeta(am[1].replace(/\\"/g, '"'));
        }
        pos = bodyEnd + (size % 2);
      }
    }
    walk(4, bytes.length, 0);
    if (pages.length > LIMITS.pages) {
      fail('That DjVu file has more than ' + LIMITS.pages + ' pages — too many to import safely.');
    }
    var sections = [], skipped = 0;
    pages.forEach(function (page, i) {
      var text = (page.text || '').trim();
      if (text) sections.push({ title: 'Página ' + (i + 1), text: text });
      else skipped++;
    });
    if (!sections.length) {
      fail(sawCompressedText
        ? 'That DjVu book stores its text layer BZZ-compressed (TXTz), ' +
          'which this importer cannot decode yet, and its page images ' +
          'use IW44. Convert it to PDF or EPUB and import that copy.'
        : 'That DjVu book has no text layer to read (image-only pages), ' +
          'and this importer does not decode DjVu page images yet. ' +
          'Convert it to PDF or EPUB and import that copy.');
    }
    var t = title || baseTitle(fileName);
    return finishBook({ title: t, author: author, format: 'DjVu',
      pageCount: pages.length,
      skippedPages: skipped },
      chaptersFromSections(sections, t));
  }

  /* --- MOBI (PalmDOC; DRM/HUFF refused honestly, never bypassed) --- */
  function u16be(b, o) { return (b[o] << 8) | b[o + 1]; }
  function u32be(b, o) {
    return ((b[o] * 16777216) + (b[o + 1] << 16) + (b[o + 2] << 8) + b[o + 3]) >>> 0;
  }
  function palmdocDecompress(src, cap) {
    var out = [], i = 0;
    while (i < src.length) {
      var c = src[i++];
      if (c === 0) out.push(0);
      else if (c >= 1 && c <= 8) {
        for (var k = 0; k < c && i < src.length; k++) out.push(src[i++]);
      } else if (c <= 0x7f) out.push(c);
      else if (c <= 0xbf) {
        if (i >= src.length) break;
        var pair = (c << 8) | src[i++];
        var dist = (pair >> 3) & 0x7ff, len = (pair & 7) + 3;
        if (!dist || dist > out.length) fail('That MOBI file is damaged (bad compression).');
        for (var r = 0; r < len; r++) out.push(out[out.length - dist]);
      } else { out.push(0x20); out.push(c ^ 0x80); }
      if (out.length > cap) fail('That MOBI book expands past the import safety limit.');
    }
    return new Uint8Array(out);
  }
  function mobiTrailingSize(rec, flags) {
    /* Strip MOBI extra-data entries from a record tail. */
    var size = 0, test = flags >> 1;
    while (test) {
      if (test & 1) {
        var v = 0, shift = 0, p = rec.length - size - 1;
        while (p >= 0 && shift < 28) {
          var byte = rec[p--];
          v |= (byte & 0x7f) << shift; shift += 7;
          if (byte & 0x80) break;
        }
        size += v;
        if (size >= rec.length) return rec.length;
      }
      test >>= 1;
    }
    if (flags & 1) size += (rec[rec.length - size - 1] & 3) + 1;
    return Math.min(size, rec.length);
  }

  /* KF8 INDX indexes (skeleton/fragment): meta INDX record with a
     TAGX table, then entry INDX records with IDXT offsets. Entry
     values are forward-encoded variable-width integers (7 bits per
     byte, high bit set on the last byte). Original implementation
     from the documented layout; every offset is bounds-checked. */
  function readVwi(bytes, pos, end) {
    var value = 0, count = 0;
    while (pos < end && count < 5) {
      var b = bytes[pos++];
      value = value * 128 + (b & 0x7F);
      count++;
      if (b & 0x80) return { value: value, next: pos };
    }
    fail('That AZW3 book is damaged (bad index integer).');
    return null;
  }
  function parseIndx(record, base, indexRecord, numRecords) {
    if (indexRecord == null || indexRecord === 0xFFFFFFFF ||
        base + indexRecord >= numRecords) return null;
    var meta = record(base + indexRecord);
    if (meta.length < 192 || decodeText(meta.slice(0, 4)) !== 'INDX') return null;
    var headerLen = u32be(meta, 4);
    var entryRecords = u32be(meta, 24);
    var totalEntries = u32be(meta, 36);
    var tagxStart = meta.length >= 184 ? u32be(meta, 180) : 0;
    if (!tagxStart || tagxStart + 12 > meta.length) tagxStart = headerLen;
    if (tagxStart + 12 > meta.length ||
        decodeText(meta.slice(tagxStart, tagxStart + 4)) !== 'TAGX') return null;
    var tagxLen = u32be(meta, tagxStart + 4);
    var controlBytes = u32be(meta, tagxStart + 8);
    if (controlBytes < 1 || controlBytes > 8 ||
        tagxStart + tagxLen > meta.length || tagxLen < 12) return null;
    var tags = [];
    for (var tp = tagxStart + 12; tp + 4 <= tagxStart + tagxLen; tp += 4) {
      tags.push({ tag: meta[tp], values: meta[tp + 1],
        mask: meta[tp + 2], end: meta[tp + 3] });
    }
    if (!tags.length || entryRecords > 1000 || totalEntries > 100000) return null;
    var entries = [];
    for (var r = 1; r <= entryRecords; r++) {
      if (base + indexRecord + r >= numRecords) return null;
      var rec = record(base + indexRecord + r);
      if (rec.length < 192 || decodeText(rec.slice(0, 4)) !== 'INDX') return null;
      var idxtStart = u32be(rec, 20);
      var count = u32be(rec, 24);
      if (count > 10000 || idxtStart + 4 + count * 2 > rec.length ||
          decodeText(rec.slice(idxtStart, idxtStart + 4)) !== 'IDXT') return null;
      for (var e = 0; e < count; e++) {
        var off = u16be(rec, idxtStart + 4 + e * 2);
        if (off >= rec.length) return null;
        var keyLen = rec[off];
        var keyEnd = off + 1 + keyLen;
        if (keyEnd + controlBytes > rec.length) return null;
        var key = decodeText(rec.slice(off + 1, keyEnd));
        var pos = keyEnd + controlBytes;
        var controlIdx = 0;
        var values = {};
        for (var ti = 0; ti < tags.length; ti++) {
          var t = tags[ti];
          if (t.end) { controlIdx++; continue; }
          if (controlIdx >= controlBytes) break;
          var masked = rec[keyEnd + controlIdx] & t.mask;
          if (!masked) continue;
          var groups;
          if (masked === t.mask && (t.mask & (t.mask - 1)) !== 0) {
            var byteCount = readVwi(rec, pos, rec.length);
            pos = byteCount.next;
            var valueEnd = pos + byteCount.value;
            if (valueEnd > rec.length) return null;
            var list = [];
            while (pos < valueEnd) {
              var v = readVwi(rec, pos, valueEnd);
              list.push(v.value); pos = v.next;
            }
            values[t.tag] = list;
            continue;
          }
          var shift = 0, mask = t.mask;
          while (mask && !(mask & 1)) { mask >>= 1; shift++; }
          groups = masked >> shift;
          var vals = [];
          for (var vi = 0; vi < groups * t.values; vi++) {
            var vv = readVwi(rec, pos, rec.length);
            vals.push(vv.value); pos = vv.next;
          }
          values[t.tag] = vals;
        }
        entries.push({ key: key, values: values });
        if (entries.length > 100000) return null;
      }
    }
    return entries;
  }
  function kf8Chapters(flow, record, base, numRecords, header, title) {
    /* Rebuild each XHTML file: skeleton bytes from flow 0 with its
       fragments inserted at their insert positions (which count in
       the text as it is built). */
    var skeletons = parseIndx(record, base, header.skeletonIndex, numRecords);
    var fragments = parseIndx(record, base, header.fragmentIndex, numRecords);
    if (!skeletons || !skeletons.length || !fragments) {
      fail('That AZW3 book is missing its KF8 skeleton/fragment index, ' +
        'so it cannot be rebuilt faithfully. Convert it to EPUB and ' +
        'import that copy.');
    }
    if (skeletons.length > LIMITS.chapters) {
      fail('That AZW3 book has more than ' + LIMITS.chapters + ' parts — too many to import safely.');
    }
    /* Group fragments by file once: filtering all fragments per
       skeleton is O(skeletons x fragments) on a large AZW3. */
    var fragByFile = {};
    fragments.forEach(function (f) {
      var fn = (f.values[3] || [])[0];
      if (fn == null) return;
      (fragByFile[fn] = fragByFile[fn] || []).push(f);
    });
    var chapters = [], images = 0, builtTotal = 0;
    skeletons.forEach(function (skel, fileNo) {
      var pair = skel.values[6] || [];
      var start = pair[0], len = pair[1];
      if (start == null || len == null || start + len > flow.length) {
        fail('That AZW3 book is damaged (skeleton outside the text).');
      }
      /* Rope of byte pieces: inserting a fragment splits one
         piece instead of copying the whole built file each time. */
      var pieces = [flow.slice(start, start + len)];
      var builtLen = len;
      var mine = fragByFile[fileNo] || [];
      /* Insert positions normally advance through the file, so
         resume the piece scan where the last insertion landed
         instead of rescanning from piece 0 per fragment. */
      var scanIdx = 0, scanAcc = 0, lastAt = 0;
      mine.forEach(function (frag) {
        var fp = frag.values[6] || [];
        var fragStart = start + len + (fp[0] || 0);
        var fragLen = fp[1] || 0;
        var insertPos = parseInt(frag.key, 10);
        if (!isFinite(insertPos) || fragStart + fragLen > flow.length) {
          fail('That AZW3 book is damaged (fragment outside the text).');
        }
        var at = insertPos - start;
        if (at < 0 || at > builtLen) {
          fail('That AZW3 book is damaged (fragment insert position).');
        }
        var fragBytes = flow.slice(fragStart, fragStart + fragLen);
        if (at < lastAt) { scanIdx = 0; scanAcc = 0; }
        var acc = scanAcc, idx = scanIdx;
        while (idx < pieces.length && acc + pieces[idx].length < at) {
          acc += pieces[idx].length; idx++;
        }
        if (idx >= pieces.length) {
          pieces.push(fragBytes);
          scanIdx = idx; scanAcc = acc;
        } else {
          var cut = at - acc;
          var piece = pieces[idx];
          pieces.splice(idx, 1, piece.slice(0, cut), fragBytes,
            piece.slice(cut));
          scanIdx = idx + 1; scanAcc = at;
        }
        lastAt = at;
        builtLen += fragLen;
        builtTotal += fragLen;
        if (builtTotal > LIMITS.markupChars) {
          fail('That AZW3 book expands past the import safety limit.');
        }
      });
      var built = new Uint8Array(builtLen), boff = 0;
      pieces.forEach(function (piece) { built.set(piece, boff); boff += piece.length; });
      var html = decodeText(built);
      images += (html.match(/<img[\s>]/gi) || []).length;
      images += (html.match(/kindle:embed:/gi) || []).length;
      var conv = xhtmlToText(html);
      if (!conv.text) return;
      var text = conv.text;
      if (conv.heading && text.indexOf(conv.heading) === 0) {
        text = text.slice(conv.heading.length).trim();
      }
      var sents = splitSentences(text);
      if (sents.length) {
        chunkChapter(conv.heading || title || 'Book', sents, chapters);
      }
    });
    return { chapters: chapters, images: images };
  }
  function parseMobiPart(bytes, fileName, base, record, numRecords) {
    var rec0 = record(base);
    if (rec0.length < 16) fail('That MOBI file is damaged (header).');
    var compression = u16be(rec0, 0);
    var textLength = u32be(rec0, 4);
    var textRecords = u16be(rec0, 8);
    var encryption = u16be(rec0, 12);
    if (encryption !== 0) {
      fail('That MOBI book is DRM-protected/encrypted and cannot be imported. ' +
        'Import a DRM-free copy you own.');
    }
    if (compression === 17480) {
      fail('That MOBI book uses HUFF/CDIC compression, which this importer ' +
        'does not support yet. Convert it to EPUB or TXT and import that.');
    }
    if (compression !== 1 && compression !== 2) {
      fail('That MOBI book uses an unsupported compression method.');
    }
    if (textLength > LIMITS.markupChars) {
      fail('That MOBI book is larger than the import safety limit.');
    }
    if (!textRecords || base + textRecords >= numRecords) {
      fail('That MOBI file is damaged (text records).');
    }
    var title = '', author = '', encoding = 65001, extraFlags = 0;
    var fileVersion = 0, kf8Boundary = 0;
    var kf8Header = {};
    if (rec0.length >= 20 && decodeText(rec0.slice(16, 20)) === 'MOBI') {
      /* MOBI header field offsets are counted from the start of
         record 0 (the PalmDOC header is 16 bytes, then 'MOBI'):
         header length 20, text encoding 28, file version 36,
         full-name offset/length 84/88, EXTH flags 128, and the
         extra-record-data flags u32 at 240 — inside even the
         shortest common header (headerLen 228 ends at 244).
         Unknown/reserved fields are never read. */
      var headerLen = u32be(rec0, 20);
      var headerEnd = 16 + headerLen;
      if (headerLen >= 24 && headerEnd <= rec0.length + 512) {
        encoding = u32be(rec0, 28);
        fileVersion = u32be(rec0, 36);
        if (headerLen >= 76 && rec0.length >= 92) {
          var nameOff = u32be(rec0, 84), nameLen = u32be(rec0, 88);
          if (nameOff >= headerEnd && nameLen > 0 && nameLen <= 512 &&
              nameOff + nameLen <= rec0.length) {
            title = cleanMeta(decodeText(rec0.slice(nameOff, nameOff + nameLen)));
          }
        }
        var exthFlags = headerLen >= 116 && rec0.length >= 132
          ? u32be(rec0, 128) : 0;
        if (headerLen >= 228 && rec0.length >= 244) {
          extraFlags = u32be(rec0, 240) & 0xffff;
        }
        /* KF8 fields (record-0 offsets): FDST record 192, flow
           count 196, fragment index 248, skeleton index 252.
           Record numbers count from this part's own record 0. */
        if (rec0.length >= 256) {
          kf8Header.fdstRecord = u32be(rec0, 192);
          kf8Header.fdstFlowCount = u32be(rec0, 196);
          kf8Header.fragmentIndex = u32be(rec0, 248);
          kf8Header.skeletonIndex = u32be(rec0, 252);
        }
        var exthStart = headerEnd;
        if ((exthFlags & 0x40) && exthStart + 12 <= rec0.length &&
            decodeText(rec0.slice(exthStart, exthStart + 4)) === 'EXTH') {
          var exthLen = Math.min(u32be(rec0, exthStart + 4), rec0.length - exthStart);
          var count = u32be(rec0, exthStart + 8), p = exthStart + 12;
          for (var e = 0; e < count && e < 200 && p + 8 <= exthStart + exthLen; e++) {
            var etype = u32be(rec0, p), elen = u32be(rec0, p + 4);
            if (elen < 8 || p + elen > exthStart + exthLen) break;
            if (etype === 121 && elen >= 12) {
              kf8Boundary = u32be(rec0, p + 8); /* KF8 boundary record */
            } else {
              var val = cleanMeta(decodeText(rec0.slice(p + 8, p + elen)));
              if (etype === 100 && val) author = val;
              if (etype === 503 && val) title = val;
            }
            p += elen;
          }
        }
      }
    }
    var chunks = [], total = 0;
    for (var t = 1; t <= textRecords; t++) {
      var rec = record(base + t);
      if (extraFlags) rec = rec.slice(0, rec.length - mobiTrailingSize(rec, extraFlags));
      var plain = compression === 2
        ? palmdocDecompress(rec, LIMITS.markupChars - total) : rec;
      chunks.push(plain); total += plain.length;
      if (total > LIMITS.markupChars) {
        fail('That MOBI book expands past the import safety limit.');
      }
    }
    var all = new Uint8Array(total), off = 0;
    chunks.forEach(function (c) { all.set(c, off); off += c.length; });
    if (textLength && total > textLength) all = all.slice(0, textLength);
    var ext = (String(fileName || '').toLowerCase().match(/\.([a-z0-9]+)$/) || [])[1] || '';
    var format = fileVersion >= 8 || ext === 'azw3' ? 'AZW3'
      : ext === 'azw' ? 'AZW' : ext === 'prc' ? 'PRC' : 'MOBI';
    if (fileVersion >= 8) {
      /* KF8: flow 0 is the XHTML (skeletons + fragments); later
         flows are CSS/SVG. FDST gives the flow boundaries. */
      var flow = all;
      if (kf8Header.fdstFlowCount > 1 &&
          kf8Header.fdstRecord !== 0xFFFFFFFF &&
          base + kf8Header.fdstRecord < numRecords) {
        var fdst = record(base + kf8Header.fdstRecord);
        if (fdst.length >= 20 && decodeText(fdst.slice(0, 4)) === 'FDST') {
          var flowStart = u32be(fdst, 12), flowEnd = u32be(fdst, 16);
          if (flowStart <= flowEnd && flowEnd <= all.length) {
            flow = all.slice(flowStart, flowEnd);
          }
        }
      }
      var kf8 = kf8Chapters(flow, record, base, numRecords, kf8Header,
        title || baseTitle(fileName));
      if (!kf8.chapters.length) {
        fail('No readable text was found in that AZW3 file.');
      }
      return finishBook({ title: title || baseTitle(fileName),
        author: author, format: 'AZW3', imagesSkipped: kf8.images },
        kf8.chapters);
    }
    var html;
    try {
      html = new TextDecoder(encoding === 1252 ? 'windows-1252' : 'utf-8')
        .decode(all);
    } catch (e) { html = decodeText(all); }
    var images = (html.match(/<img[\s>]/gi) || []).length;
    html = html.replace(/<mbp:pagebreak[^>]*>/gi, '\n\n<chapterbreak/>\n\n');
    var parts = html.split(/<chapterbreak\/>/i);
    var chapters = [];
    parts.forEach(function (part) {
      var conv = xhtmlToText(part);
      if (!conv.text) return;
      var sents = splitSentences(conv.text);
      /* Drop a leading heading repeated as first sentence. */
      if (conv.heading && sents.length > 1 &&
          sents[0].replace(/[.!?…]+$/, '') === conv.heading) sents = sents.slice(1);
      if (sents.length) chunkChapter(conv.heading || title || 'Book', sents, chapters);
    });
    if (!chapters.length) {
      chapters = chaptersFromText(xhtmlToText(html).text, title || 'Book');
    }
    var t2 = title || baseTitle(fileName);
    return finishBook({ title: t2, author: author, format: format,
      imagesSkipped: images }, chapters);
  }


  function parseMobi(bytes, fileName) {
    if (bytes.length < 78) fail('That MOBI file is damaged (too small).');
    var type = decodeText(bytes.slice(60, 68));
    if (type !== 'BOOKMOBI' && type !== 'TEXtREAd') {
      fail('That file is not a readable MOBI/AZW book.');
    }
    var numRecords = u16be(bytes, 76);
    if (!numRecords || numRecords > 100000) fail('That MOBI file is damaged (record count).');
    if (78 + numRecords * 8 > bytes.length) fail('That MOBI file is damaged (truncated).');
    var offsets = [];
    for (var r = 0; r < numRecords; r++) offsets.push(u32be(bytes, 78 + r * 8));
    function record(idx) {
      var start = offsets[idx];
      var end = idx + 1 < numRecords ? offsets[idx + 1] : bytes.length;
      if (start > bytes.length || end > bytes.length || end < start) {
        fail('That MOBI file is damaged (record offsets).');
      }
      return bytes.slice(start, end);
    }
    /* Dual MOBI6+KF8: EXTH 121 in record 0 names the BOUNDARY
       record; a complete KF8 book follows it with record numbers
       counting from its own record 0. Prefer the KF8 half (real
       chapters/CSS structure); if that half is damaged, the
       MOBI6 half is still a faithful read. DRM/HUFF refusals
       are never masked by the fallback. */
    var rec0 = record(0);
    var boundary = 0, version = 0;
    if (rec0.length >= 40 && decodeText(rec0.slice(16, 20)) === 'MOBI') {
      version = u32be(rec0, 36);
      var headerLen = u32be(rec0, 20);
      var exthStart = 16 + headerLen;
      if (version < 8 && rec0.length >= 132 &&
          (u32be(rec0, 128) & 0x40) && exthStart + 12 <= rec0.length &&
          decodeText(rec0.slice(exthStart, exthStart + 4)) === 'EXTH') {
        var exthLen = Math.min(u32be(rec0, exthStart + 4), rec0.length - exthStart);
        var count = u32be(rec0, exthStart + 8), p = exthStart + 12;
        for (var e = 0; e < count && e < 200 && p + 8 <= exthStart + exthLen; e++) {
          var etype = u32be(rec0, p), elen = u32be(rec0, p + 4);
          if (elen < 8 || p + elen > exthStart + exthLen) break;
          if (etype === 121 && elen >= 12) boundary = u32be(rec0, p + 8);
          p += elen;
        }
      }
    }
    if (boundary > 0 && boundary + 1 < numRecords &&
        decodeText(record(boundary).slice(0, 8)) === 'BOUNDARY') {
      var kf8Rec0 = record(boundary + 1);
      if (kf8Rec0.length >= 40 &&
          decodeText(kf8Rec0.slice(16, 20)) === 'MOBI' &&
          u32be(kf8Rec0, 36) >= 8) {
        try {
          return parseMobiPart(bytes, fileName, boundary + 1, record, numRecords);
        } catch (err) {
          if (/DRM-protected|HUFF\/CDIC/.test(err.message || '')) throw err;
          /* damaged KF8 half: fall through to the MOBI6 half */
        }
      }
    }
    return parseMobiPart(bytes, fileName, 0, record, numRecords);
  }

  /* ---------- entry point ---------- */

  var PARKED = {
    cbr: 'CBR (RAR comic archive)', cb7: 'CB7 (7z comic archive)',
    chm: 'CHM (compiled HTML help)', xps: 'XPS', oxps: 'OXPS',
    lit: 'LIT (Microsoft Reader)', pdb: 'PDB (Palm database book)',
    doc: 'legacy DOC (binary Word)', kfx: 'KFX (Kindle Format 10)'
  };
  function limitForFile(fileName) {
    var ext = (String(fileName || '').toLowerCase()
      .match(/\.([a-z0-9]+)$/) || [])[1] || '';
    if (['mp3','m4a','m4b','ogg','opus','wav','flac'].indexOf(ext) !== -1) {
      return LIMITS.audioBytes;
    }
    if (ext === 'zip') return LIMITS.archiveBytes;
    if (ext === 'cbz') return LIMITS.cbzBytes;
    if (ext === 'djvu' || ext === 'djv') return LIMITS.djvuBytes;
    return LIMITS.fileBytes;
  }
  function ensureContentHash(book) {
    if (!book || book.contentHash || !book.payload) {
      return Promise.resolve(book);
    }
    var parts = [];
    if (book.payload.data) parts.push(book.payload.data);
    if (book.payload.pages) {
      book.payload.pages.forEach(function (pg) { parts.push(pg.data); });
    }
    var total = parts.reduce(function (a, c) { return a + c.length; }, 0);
    function fallbackHash() {
      var h1 = 0x811c9dc5, h2 = 5381;
      parts.forEach(function (part) {
        var step = part.length > 1048576 ? Math.floor(part.length / 1048576) : 1;
        for (var i = 0; i < part.length; i += step) {
          h1 ^= part[i]; h1 = Math.imul(h1, 0x01000193) >>> 0;
          h2 = (Math.imul(h2, 33) ^ part[i]) >>> 0;
        }
      });
      function hex(h) { return ('0000000' + h.toString(16)).slice(-8); }
      return 'm1-' + hex(h1) + hex(h2) + '-' + total;
    }
    var subtle = typeof crypto !== 'undefined' && crypto.subtle &&
      crypto.subtle.digest;
    if (!subtle || total > 32 * 1024 * 1024) {
      book.contentHash = fallbackHash();
      return Promise.resolve(book);
    }
    var all = new Uint8Array(total), off = 0;
    parts.forEach(function (part) { all.set(part, off); off += part.length; });
    return crypto.subtle.digest('SHA-256', all).then(function (digest) {
      book.contentHash = 'm1-' + Array.prototype.map.call(
        new Uint8Array(digest), function (b) {
          return ('0' + b.toString(16)).slice(-2);
        }).join('') + '-' + total;
      return book;
    }).catch(function () {
      book.contentHash = fallbackHash();
      return book;
    });
  }
  function parseBook(fileName, bytes, inflate, opts) {
    /* Always a promise: guard failures reject, never throw sync.
       opts.pdfExtractor (injected by the app) extracts {title, author,
       pages, outline} from PDF bytes; opts.onProgress / opts.isCancelled
       are passed through to it. A ZIP archive returns
       {kind:'archive', items:[{name, ok, book|error}]} — the app
       saves each book and shows a receipt per item. */
    opts = opts || {};
    function throwIfCancelled() {
      if (opts.isCancelled && opts.isCancelled()) {
        var err = new Error('Import cancelled — nothing was saved.');
        err.code = 'cancelled'; throw err;
      }
    }
    return Promise.resolve().then(function () {
      throwIfCancelled();
      return parseBookInner(fileName, bytes, inflate, opts);
    }).then(function (book) {
      return ensureContentHash(book);
    }).then(function (book) {
      /* A cancel that landed while an async stage (EPUB unzip,
         PDF pages, archive items) was running still stops the
         save. A purely synchronous parse cannot be interrupted
         mid-run; the app yields a macrotask after parsing and
         re-checks before saving, so a cancel tap during parsing
         is honoured. */
      throwIfCancelled();
      return book;
    });
  }
  function parseArchive(bytes, fileName, inflate, opts) {
    var depth = opts.depth || 0;
    if (depth >= LIMITS.archiveDepth) {
      fail('That ZIP archive is nested too deeply (more than ' +
        LIMITS.archiveDepth + ' levels) and was not imported.');
    }
    var budget = opts.budget || { items: 0, uncompressed: 0 };
    var entries = readZipDirectory(bytes, {
      entryBytes: LIMITS.archiveBytes,
      totalUncompressed: LIMITS.archiveUncompressed });
    var items = [];
    var chain = Promise.resolve();
    entries.forEach(function (entry) {
      chain = chain.then(function () {
        if (opts.isCancelled && opts.isCancelled()) {
          var err = new Error('Import cancelled — nothing was saved.');
          err.code = 'cancelled'; throw err;
        }
        budget.items++;
        budget.uncompressed += entry.uncompSize;
        if (budget.items > LIMITS.archiveItems) {
          items.push({ name: entry.name, ok: false,
            error: 'Skipped: archive item limit (' + LIMITS.archiveItems + ') reached.' });
          return null;
        }
        if (budget.uncompressed > LIMITS.archiveUncompressed) {
          items.push({ name: entry.name, ok: false,
            error: 'Skipped: archive expands past the ' +
              mb(LIMITS.archiveUncompressed) + ' safety limit.' });
          return null;
        }
        return extractEntry(bytes, entry, inflate || platformInflate)
          .then(function (data) {
            var base = entry.name.split('/').pop();
            return parseBookInner(base, data, inflate,
              Object.assign({}, opts, { depth: depth + 1, budget: budget }));
          }).then(function (book) {
            return ensureContentHash(book).then(function () { return book; });
          }).then(function (book) {
            if (book.kind === 'archive') {
              book.items.forEach(function (sub) {
                items.push({ name: entry.name + ' › ' + sub.name,
                  ok: sub.ok, book: sub.book, error: sub.error });
              });
            } else {
              items.push({ name: entry.name, ok: true, book: book });
            }
          }).catch(function (e) {
            if (e && e.code === 'cancelled') throw e;
            items.push({ name: entry.name, ok: false,
              error: (e && e.message) || 'Could not be imported.' });
          });
      });
    });
    return chain.then(function () {
      var okCount = items.filter(function (i) { return i.ok; }).length;
      if (!okCount) {
        var first = items.filter(function (i) { return !i.ok; })[0];
        fail('No readable books were found in that ZIP archive.' +
          (first ? ' First problem: ' + first.name + ' — ' + first.error : ''));
      }
      return { kind: 'archive', format: 'ZIP',
        title: baseTitle(fileName), author: '', chapters: [],
        totalSentences: 0, contentHash: '', items: items };
    });
  }
  function parseBookInner(fileName, bytes, inflate, opts) {
    opts = opts || {};
    if (!bytes || !bytes.length) fail('That file is empty.');
    var name = String(fileName || '').toLowerCase();
    var ext = (name.match(/\.([a-z0-9]+)$/) || [])[1] || '';
    var limit = limitForFile(fileName);
    if (bytes.length > limit) {
      fail('That file is larger than the ' + mb(limit) +
        ' import limit for its format. Split it or import a smaller copy.');
    }
    if (PARKED[ext]) {
      fail(PARKED[ext] + ' import is not supported yet. Convert it to ' +
        'EPUB, PDF or TXT and import that copy.');
    }
    /* Legacy DOC is an OLE compound file; name it even misnamed. */
    if (bytes.length >= 8 && bytes[0] === 0xD0 && bytes[1] === 0xCF &&
        bytes[2] === 0x11 && bytes[3] === 0xE0) {
      fail('legacy DOC (binary Word) import is not supported yet. ' +
        'Save it as DOCX and import that copy.');
    }
    var isPdf = bytes.length > 4 && bytes[0] === 0x25 && bytes[1] === 0x50 &&
      bytes[2] === 0x44 && bytes[3] === 0x46; /* %PDF */
    if (isPdf || ext === 'pdf') {
      if (!isPdf) fail('That PDF file is damaged (it does not start like a PDF).');
      if (!opts.pdfExtractor) {
        fail('PDF import is unavailable in this build — the single-file ' +
          'build does not include the PDF engine. Import the EPUB or TXT ' +
          'copy here, or use the full app for PDF.');
      }
      return Promise.resolve()
        .then(function () { return opts.pdfExtractor(bytes, opts); })
        .then(function (extracted) {
          extracted = extracted || {};
          extracted.fileName = fileName;
          return bookFromPdfPages(extracted);
        });
    }
    var isZip = bytes.length > 4 && bytes[0] === 0x50 && bytes[1] === 0x4B &&
      bytes[2] === 0x03 && bytes[3] === 0x04;
    if (/\.fb2\.zip$/.test(name)) {
      if (!isZip) fail('That FB2 zip file is damaged (it does not start like a zip).');
      return parseFb2Zip(bytes, fileName, inflate);
    }
    if (isZip || ['epub','docx','odt','cbz','zip'].indexOf(ext) !== -1) {
      if (!isZip) {
        fail('That ' + (ext || 'zip-based') +
          ' file is damaged (it does not start like a zip).');
      }
      if (ext === 'cbz') return parseCbz(bytes, fileName, inflate);
      if (ext === 'docx') return parseDocx(bytes, fileName, inflate);
      if (ext === 'odt') return parseOdt(bytes, fileName, inflate);
      if (ext === 'epub') return parseEpub(bytes, fileName, inflate);
      if (ext === 'zip') return parseArchive(bytes, fileName, inflate, opts);
      /* Misnamed zip: sniff the container contents. */
      var entries = readZipDirectory(bytes, {
        entryBytes: LIMITS.archiveBytes,
        totalUncompressed: LIMITS.archiveUncompressed });
      var names = entries.map(function (e) { return e.name; });
      if (names.indexOf('word/document.xml') !== -1) {
        return parseDocx(bytes, fileName, inflate);
      }
      if (names.indexOf('content.xml') !== -1 &&
          names.indexOf('META-INF/manifest.xml') !== -1) {
        return parseOdt(bytes, fileName, inflate);
      }
      if (names.indexOf('META-INF/container.xml') !== -1) {
        return parseEpub(bytes, fileName, inflate);
      }
      if (names.length && names.every(function (n) {
        return /\.(jpe?g|png|webp|gif)$/i.test(n) ||
          /(^|\/)ComicInfo\.xml$/i.test(n);
      })) {
        return parseCbz(bytes, fileName, inflate);
      }
      return parseArchive(bytes, fileName, inflate, opts);
    }
    if (['mobi','azw','azw3','prc'].indexOf(ext) !== -1 ||
        (bytes.length > 68 && decodeText(bytes.slice(60, 68)) === 'BOOKMOBI')) {
      return Promise.resolve().then(function () { return parseMobi(bytes, fileName); });
    }
    if (ext === 'djvu' || ext === 'djv' ||
        decodeText(bytes.slice(0, 4)) === 'AT&T') {
      return Promise.resolve().then(function () { return parseDjvu(bytes, fileName); });
    }
    if (ext === 'mp3') return Promise.resolve().then(function () { return parseMp3(bytes, fileName); });
    if (ext === 'm4a' || ext === 'm4b') {
      return Promise.resolve().then(function () { return parseMp4Audio(bytes, fileName, ext); });
    }
    if (ext === 'ogg' || ext === 'opus') {
      return Promise.resolve().then(function () { return parseOgg(bytes, fileName, ext); });
    }
    if (ext === 'wav') return Promise.resolve().then(function () { return parseWav(bytes, fileName); });
    if (ext === 'flac') return Promise.resolve().then(function () { return parseFlac(bytes, fileName); });
    if (['jpg','jpeg','png','webp'].indexOf(ext) !== -1) {
      return Promise.resolve().then(function () { return parseImage(bytes, fileName); });
    }
    /* Content sniffing (a misnamed file imports as what it is). */
    var head = decodeText(bytes.slice(0, 8192));
    if (ext === 'rtf' || /^\s*\{\\rtf/.test(head)) {
      return Promise.resolve().then(function () { return parseRtf(bytes, fileName); });
    }
    if (ext === 'fb2' || /<FictionBook[\s>]/i.test(head)) {
      return Promise.resolve().then(function () { return parseFb2(bytes, fileName); });
    }
    if (ext === 'html' || ext === 'htm' ||
        /^\s*(<!doctype\s+html|<html[\s>])/i.test(head)) {
      return Promise.resolve().then(function () { return parseHtml(bytes, fileName); });
    }
    if (ext === 'md' || ext === 'markdown') {
      return Promise.resolve().then(function () { return parseMarkdown(bytes, fileName); });
    }
    var sniffedImage = imageInfo(bytes);
    if (sniffedImage && sniffedImage.format !== 'GIF') {
      return Promise.resolve().then(function () { return parseImage(bytes, fileName); });
    }
    if (ext === 'txt' || ext === 'text') {
      return Promise.resolve().then(function () { return parseTxt(bytes, fileName); });
    }
    fail('That format cannot be imported yet. Supported: TXT, Markdown, ' +
      'HTML, EPUB, PDF, MOBI/AZW/AZW3/PRC, RTF, FB2, DOCX, ODT, CBZ, ' +
      'DjVu, ZIP archives of books, M4B/MP3/M4A/OGG/OPUS/WAV/FLAC ' +
      'audio, and JPG/PNG/WebP images.');
    return null; /* unreachable */
  }

  /* ---------- on-device storage (IndexedDB; injectable for tests) ---------- */

  function progressPct(meta) {
    if (!meta) return 0;
    var mp = meta.progress || {};
    if (meta.kind === 'audio') {
      var dur = mp.durationSec || meta.durationSec || 0;
      if (!dur) return 0;
      return Math.min(100, Math.round((mp.positionSec || 0) / dur * 100));
    }
    if (meta.kind === 'pages') {
      if (!meta.pageCount) return 0;
      return Math.min(100, Math.round(((mp.page || 0) + (mp.page != null ? 1 : 0)) /
        meta.pageCount * 100));
    }
    if (meta.kind === 'image') return mp.viewed ? 100 : 0;
    if (!meta.totalSentences) return 0;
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
          format: book.format, kind: book.kind || 'text',
          addedAt: Date.now(),
          chapterCount: (book.chapters || []).length,
          totalSentences: book.totalSentences || 0,
          contentHash: book.contentHash || '',
          progress: { chapter: 0, sentence: 0, doneSentences: 0 } };
        ['durationSec', 'pageCount', 'width', 'height', 'album',
         'mime', 'tracks', 'skippedPages'].forEach(function (k) {
          if (book[k] != null) meta[k] = book[k];
        });
        /* Dedupe: same content already on the shelf returns the
           existing copy (flagged duplicate), progress untouched.
           Shelf books from before content hashes (or with the old
           32-bit title-mixed hash) are compared by recomputing
           the hash from their stored chapters once, and the meta
           is backfilled — so a legacy copy is never duplicated,
           and a garbled old copy never locks out a good import
           (its recomputed hash simply will not match). */
        var check = book.contentHash && adapter.listMeta
          ? adapter.listMeta() : Promise.resolve([]);
        return check.then(function (metas) {
          metas = metas || [];
          var existing = metas.filter(function (m) {
            return m.contentHash && m.contentHash === book.contentHash;
          })[0];
          if (existing) {
            var dup = JSON.parse(JSON.stringify(existing));
            dup.duplicate = true;
            return dup;
          }
          var legacy = metas.filter(function (m) {
            return (!m.kind || m.kind === 'text') &&
              !/^v2-/.test(m.contentHash || '');
          });
          var found = null;
          var chain = Promise.resolve();
          legacy.forEach(function (m) {
            chain = chain.then(function () {
              if (found || !adapter.get) return null;
              return adapter.get(m.id).then(function (rec) {
                if (!rec || !rec.chapters) return null;
                var hash = contentHashFor(rec.chapters);
                var backfill = adapter.updateMeta
                  ? adapter.updateMeta(m.id, function (fresh) {
                      if (!fresh) return null;
                      fresh.contentHash = hash; return fresh;
                    })
                  : (adapter.putMeta
                      ? adapter.putMeta(Object.assign({}, m,
                          { contentHash: hash }))
                      : Promise.resolve());
                return Promise.resolve(backfill).catch(function () {})
                  .then(function () {
                    if (hash === book.contentHash) found = m;
                  });
              }).catch(function () { /* unreadable legacy copy: skip */ });
            });
          });
          return chain.then(function () {
            if (found) {
              var dup2 = JSON.parse(JSON.stringify(found));
              dup2.contentHash = book.contentHash;
              dup2.duplicate = true;
              return dup2;
            }
            return adapter.put(id, meta, book.chapters || [], book.payload || null)
              .then(function () { return meta; });
          });
        });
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
      setProgress: function (id, progress, allowed) {
        if (allowed && !allowed()) return Promise.resolve(null);
        /* Single read-modify-write: interleaving with delete must not
           resurrect a meta record with no chapters. */
        if (adapter.updateMeta) {
          return adapter.updateMeta(id, function (meta) {
            if (!meta || (allowed && !allowed())) return null;
            var mediaPos = progress.positionSec != null ||
              progress.page != null || progress.viewed;
            if (!mediaPos &&
                (meta.progress && meta.progress.doneSentences || 0) >
                (progress.doneSentences || 0)) return meta; /* furthest wins, even across tabs */
            meta.progress = progress;
            return meta;
          });
        }
        return adapter.getMeta(id).then(function (meta) {
          if (!meta || (allowed && !allowed())) return null;
          meta.progress = progress;
          return adapter.putMeta(meta).then(function () { return meta; });
        });
      },
      remove: function (id) { return adapter.remove(id); }
    };
  }

  function clonePayload(payload) {
    if (!payload) return null;
    if (typeof structuredClone === 'function') {
      try { return structuredClone(payload); } catch (e) { /* fall through */ }
    }
    var copy = Object.assign({}, payload);
    if (payload.data) copy.data = new Uint8Array(payload.data);
    if (payload.pages) {
      copy.pages = payload.pages.map(function (pg) {
        return Object.assign({}, pg, { data: new Uint8Array(pg.data) });
      });
    }
    return copy;
  }
  function memoryAdapter() {
    var metas = {}, books = {}, payloads = {};
    return {
      put: function (id, meta, chapters, payload) {
        metas[id] = JSON.parse(JSON.stringify(meta));
        books[id] = JSON.parse(JSON.stringify(chapters || []));
        payloads[id] = clonePayload(payload);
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
          chapters: JSON.parse(JSON.stringify(books[id] || [])),
          payload: clonePayload(payloads[id]) });
      },
      remove: function (id) {
        delete metas[id]; delete books[id]; delete payloads[id];
        return Promise.resolve();
      }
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
      put: function (id, meta, chapters, payload) {
        return tx(['meta', 'chapters'], 'readwrite', function (t) {
          t.objectStore('meta').put(meta);
          t.objectStore('chapters').put(
            { id: id, chapters: chapters || [], payload: payload || null });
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
          var meta = null, chapters = null, payload = null, pending = 2;
          function done() {
            if (--pending === 0) {
              set(meta ? { meta: meta, chapters: chapters || [],
                payload: payload || null } : null);
            }
          }
          var r1 = t.objectStore('meta').get(id);
          r1.onsuccess = function () { meta = r1.result || null; done(); };
          var r2 = t.objectStore('chapters').get(id);
          r2.onsuccess = function () {
            chapters = r2.result ? r2.result.chapters : null;
            payload = r2.result ? r2.result.payload : null;
            done();
          };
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
    parseRtf: parseRtf,
    parseFb2: parseFb2,
    parseMobi: parseMobi,
    contentHashFor: contentHashFor,
    limitForFile: limitForFile,
    parseHtml: parseHtml,
    parseMarkdown: parseMarkdown,
    parseImage: parseImage,
    sentenceText: sentenceText,
    classifySentence: classifySentence,
    pairSentences: pairSentences,
    pairParagraphs: pairParagraphs,
    pdfPageLines: pdfPageLines,
    stripHeadersFooters: stripHeadersFooters,
    blocksFromLines: blocksFromLines,
    bookFromPdfPages: bookFromPdfPages,
    progressPct: progressPct,
    makeStore: makeStore,
    memoryAdapter: memoryAdapter,
    store: store
  };
});

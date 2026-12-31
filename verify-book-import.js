#!/usr/bin/env node
/* Verifier: personal book import core (app/book-import.js).
   Synthetic original sample book only — no real book text anywhere.
   Covers TXT + EPUB parse (MOBI/RTF/FB2 in verify-book-formats.js), chapter/sentence split, zip traversal /
   zip-bomb / XSS rejection, PDF no-engine refusal (PDF core itself
   is verified in verify-pdf-import.js), persistence + delete
   (in-memory adapter; real IndexedDB is exercised in the browser),
   and offline shape (parse + store need no network at all).
   Run: node verify-book-import.js */
'use strict';
const assert = require('assert');
const zlib = require('zlib');
const BI = require('./app/book-import.js');

const inflate = (comp, cap) => {
  const out = zlib.inflateRawSync(comp, { maxOutputLength: cap + 1 });
  if (out.length > cap) throw new Error('expands past cap');
  return new Uint8Array(out);
};

/* --- minimal zip writer for fixtures --- */
const CRC_TABLE = [];
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
  CRC_TABLE[n] = c >>> 0;
}
function crc32(buf) {
  let crc = 0xFFFFFFFF;
  for (const b of buf) crc = CRC_TABLE[(crc ^ b) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}
function makeZip(entries) {
  const locals = [], centrals = [];
  let offset = 0;
  for (const e of entries) {
    const name = Buffer.from(e.name, 'utf8');
    const data = Buffer.isBuffer(e.data) ? e.data : Buffer.from(e.data, 'utf8');
    const method = e.method !== undefined ? e.method : 8;
    const comp = method === 8 ? zlib.deflateRawSync(data) : data;
    const crc = e.crc !== undefined ? e.crc : crc32(data);
    const uncomp = e.uncompSize !== undefined ? e.uncompSize : data.length;
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4);
    lh.writeUInt16LE(method, 8); lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(comp.length, 18); lh.writeUInt32LE(uncomp, 22);
    lh.writeUInt16LE(name.length, 26);
    locals.push(lh, name, comp);
    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6);
    ch.writeUInt16LE(method, 10); ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(comp.length, 20); ch.writeUInt32LE(uncomp, 24);
    ch.writeUInt16LE(name.length, 28); ch.writeUInt32LE(offset, 42);
    centrals.push(ch, name);
    offset += 30 + name.length + comp.length;
  }
  const dir = Buffer.concat(centrals);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(entries.length, 8); eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(dir.length, 12); eocd.writeUInt32LE(offset, 16);
  return new Uint8Array(Buffer.concat([...locals, dir, eocd]));
}

const CONTAINER = '<?xml version="1.0"?><container xmlns="urn:oasis:names:tc:opendocument:xmlns:container" version="1.0"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>';
function opf(items, spine) {
  return '<?xml version="1.0"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0">' +
    '<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">' +
    '<dc:title>La farola de papel</dc:title><dc:creator>Autora Sintética</dc:creator></metadata>' +
    '<manifest>' + items + '</manifest><spine>' + spine + '</spine></package>';
}
function sampleEpub(chapterDocs) {
  const items = chapterDocs.map((_, i) =>
    `<item id="c${i}" href="cap${i}.xhtml" media-type="application/xhtml+xml"/>`).join('');
  const spine = chapterDocs.map((_, i) => `<itemref idref="c${i}"/>`).join('');
  return makeZip([
    { name: 'mimetype', data: 'application/epub+zip', method: 0 },
    { name: 'META-INF/container.xml', data: CONTAINER },
    { name: 'OEBPS/content.opf', data: opf(items, spine) },
    ...chapterDocs.map((doc, i) => ({ name: `OEBPS/cap${i}.xhtml`, data: doc }))
  ]);
}
const CH1 = '<html><head><title>x</title><script>alert(1)</script></head><body>' +
  '<h1>Capítulo uno</h1><p>Marina llegó al puerto al amanecer. ¿Dónde estaba la farola?</p>' +
  '<p>El Sr. Tomás señaló la torre &amp; sonrió.</p></body></html>';
const CH2 = '<html><body><h1>Capítulo dos</h1>' +
  '<p>La luz giraba despacio sobre el agua. ¡Qué bonita era la bahía!</p>' +
  '<img src="x" onerror="alert(2)"><p>Marina abrió su cuaderno azul.</p></body></html>';

async function rejects(promiseOrFn, pattern, label) {
  try {
    const v = typeof promiseOrFn === 'function' ? promiseOrFn() : promiseOrFn;
    await v;
  } catch (e) {
    assert.match(e.message, pattern, label + ' (got: ' + e.message + ')');
    console.log('ok -', label);
    return;
  }
  assert.fail(label + ': expected rejection');
}

(async () => {
  /* sentence splitting */
  assert.deepStrictEqual(
    BI.splitSentences('El Sr. Tomás llegó a las 3.30. ¿Vienes? ¡Claro! Esperó… luego entró.'),
    ['El Sr. Tomás llegó a las 3.30.', '¿Vienes?', '¡Claro!', 'Esperó… luego entró.']);
  console.log('ok - sentence split (abbrev, decimal, ¿¡, ellipsis)');

  /* TXT */
  const txt = 'La farola de papel\n\nCapítulo 1\nMarina llegó al puerto. ¿Dónde estaba la farola?\n\n' +
    'Capítulo 2: La bahía\nLa luz giraba despacio. Marina abrió su cuaderno.';
  const txtBook = await BI.parseBook('farola.txt', new TextEncoder().encode(txt), inflate);
  assert.strictEqual(txtBook.format, 'TXT');
  assert.strictEqual(txtBook.title, 'La farola de papel');
  assert.strictEqual(txtBook.chapters.length, 2);
  assert.strictEqual(txtBook.chapters[0].title, 'Capítulo 1');
  assert.deepStrictEqual(txtBook.chapters[0].sentences,
    ['Marina llegó al puerto.', '¿Dónde estaba la farola?']);
  console.log('ok - TXT parse + chapters');

  /* Windows-1252 TXT (older Spanish texts) */
  const latin = Buffer.from('El ni\xf1o comi\xf3 jam\xf3n. Despu\xe9s durmi\xf3.', 'latin1');
  const latinBook = await BI.parseBook('nino.txt', new Uint8Array(latin), inflate);
  assert.match(latinBook.chapters[0].sentences[0], /niño comió jamón/);
  console.log('ok - TXT windows-1252 fallback');

  /* EPUB happy path + XSS stripping */
  const epub = sampleEpub([CH1, CH2]);
  const book = await BI.parseBook('farola.epub', epub, inflate);
  assert.strictEqual(book.format, 'EPUB');
  assert.strictEqual(book.title, 'La farola de papel');
  assert.strictEqual(book.author, 'Autora Sintética');
  assert.strictEqual(book.chapters.length, 2);
  assert.strictEqual(book.chapters[0].title, 'Capítulo uno');
  const allText = book.chapters.flatMap(c => c.sentences).join(' ');
  assert.ok(!/alert|onerror|script/.test(allText), 'script/onerror must not survive: ' + allText);
  assert.match(allText, /torre & sonrió/);
  assert.match(allText, /¿Dónde estaba la farola\?/);
  console.log('ok - EPUB parse, metadata, script/onerror stripped');

  /* entity-encoded markup stays literal text */
  const xss = BI.xhtmlToText('<p>&lt;script&gt;alert(3)&lt;/script&gt; Hola.</p>');
  assert.strictEqual(xss.text, '<script>alert(3)</script> Hola.');
  console.log('ok - entity markup decodes to literal text (rendered via textContent)');

  /* traversal entry */
  const evil = makeZip([
    { name: 'mimetype', data: 'application/epub+zip', method: 0 },
    { name: '../evil.xhtml', data: '<p>hola hola hola hola hola hola</p>' }
  ]);
  await rejects(BI.parseBook('evil.epub', evil, inflate), /unsafe file path/, 'traversal entry rejected');

  /* manifest href escaping the book */
  assert.strictEqual(BI.resolveHref('OEBPS', '../../etc/passwd'), null);
  assert.strictEqual(BI.resolveHref('OEBPS', 'cap%201.xhtml'), 'OEBPS/cap 1.xhtml');
  assert.strictEqual(BI.resolveHref('OEBPS', 'https://example.com/x.xhtml'), null);
  console.log('ok - href resolution guards');

  /* zip bomb: declared ratio */
  const bombData = Buffer.alloc(2 * 1024 * 1024, 0x61);
  const bomb = makeZip([
    { name: 'mimetype', data: 'application/epub+zip', method: 0 },
    { name: 'big.xhtml', data: bombData }
  ]);
  await rejects(BI.parseBook('bomb.epub', bomb, inflate), /zip bomb|expands/, 'zip-bomb ratio rejected');

  /* lying header: declared small, actually expands bigger */
  const liar = makeZip([
    { name: 'mimetype', data: 'application/epub+zip', method: 0 },
    { name: 'META-INF/container.xml', data: CONTAINER },
    { name: 'OEBPS/content.opf', data: opf('<item id="c0" href="cap0.xhtml" media-type="application/xhtml+xml"/>', '<itemref idref="c0"/>') },
    { name: 'OEBPS/cap0.xhtml', data: '<p>' + 'hola '.repeat(5000) + '</p>', uncompSize: 100 }
  ]);
  await rejects(BI.parseBook('liar.epub', liar, inflate), /expands past|size mismatch|checksum/, 'lying size header rejected');

  /* entry count cap */
  const many = makeZip(Array.from({ length: BI.LIMITS.zipEntries + 1 },
    (_, i) => ({ name: 'f' + i + '.txt', data: 'x', method: 0 })));
  await rejects(BI.parseBook('many.epub', many, inflate), /entry safety limit/, 'entry count cap');

  /* wrong mimetype / damaged / empty / oversize / PDF / unknown */
  const notEpub = makeZip([{ name: 'mimetype', data: 'text/plain', method: 0 }]);
  await rejects(BI.parseBook('x.epub', notEpub, inflate), /not an EPUB/, 'wrong mimetype rejected');
  await rejects(BI.parseBook('x.epub', new Uint8Array([0x50, 0x4B, 3, 4, 1, 2]), inflate),
    /not a readable zip-based book|damaged/, 'truncated epub rejected');
  await rejects(() => BI.parseBook('x.txt', new Uint8Array(0), inflate), /empty/, 'empty file rejected');
  await rejects(() => BI.parseBook('x.txt', new Uint8Array(BI.LIMITS.fileBytes + 1), inflate),
    /import limit/, 'oversize file rejected');
  await rejects(() => BI.parseBook('novela.pdf',
    new TextEncoder().encode('%PDF-1.7 fake'), inflate),
    /PDF import is unavailable in this build/, 'PDF no-engine honest refusal');
  await rejects(() => BI.parseBook('libro.xyz',
    new TextEncoder().encode('hola'), inflate), /cannot be imported yet/, 'unknown format rejected');
  await rejects(() => BI.parseBook('libro.docx',
    new TextEncoder().encode('hola'), inflate), /damaged/, 'corrupt DOCX rejected');
  await rejects(BI.parseBook('bin.txt', new Uint8Array([104, 0, 105]), inflate),
    /binary/, 'binary txt rejected');

  /* persistence + progress + delete (adapter contract) */
  const store = BI.makeStore(BI.memoryAdapter());
  const meta = await store.save(book);
  assert.strictEqual(meta.totalSentences, book.totalSentences);
  const listed = await store.list();
  assert.strictEqual(listed.length, 1);
  assert.strictEqual(BI.progressPct(listed[0]), 0);
  const got = await store.get(meta.id);
  assert.deepStrictEqual(got.chapters, book.chapters);
  const half = Math.floor(book.totalSentences / 2);
  await store.setProgress(meta.id, { chapter: 1, sentence: 1, doneSentences: half });
  const relisted = await store.list();
  assert.strictEqual(BI.progressPct(relisted[0]),
    Math.round(half / book.totalSentences * 100));
  await store.remove(meta.id);
  assert.strictEqual((await store.list()).length, 0);
  await rejects(store.get(meta.id), /no longer on this device/, 'deleted book is gone');
  console.log('ok - persistence, progress %, delete');

  /* repeated spine entries deduped (no manufactured chapters) */
  const repItems = '<item id="c0" href="cap0.xhtml" media-type="application/xhtml+xml"/>';
  const repRefs = '<itemref idref="c0"/>'.repeat(500);
  const repeated = makeZip([
    { name: 'mimetype', data: 'application/epub+zip', method: 0 },
    { name: 'META-INF/container.xml', data: CONTAINER },
    { name: 'OEBPS/content.opf', data: opf(repItems, repRefs) },
    { name: 'OEBPS/cap0.xhtml', data: CH1 }
  ]);
  const repBook = await BI.parseBook('rep.epub', repeated, inflate);
  assert.strictEqual(repBook.chapters.length, 1);
  console.log('ok - repeated spine entries deduped');

  /* unclosed script openers: linear strip, no quadratic freeze */
  const nasty = '<p>Hola mundo.</p>' + '<script foo '.repeat(80000);
  const t0 = Date.now();
  const stripped = BI.xhtmlToText(nasty);
  assert.ok(Date.now() - t0 < 2000, 'xhtml strip too slow: ' + (Date.now() - t0) + 'ms');
  assert.match(stripped.text, /Hola mundo/);
  assert.ok(!/script/.test(stripped.text));
  console.log('ok - unclosed-tag XHTML stripped in linear time');

  /* short chapter (poem/interlude) is kept, not silently dropped */
  const shortBook = await BI.parseBook('short.epub',
    sampleEpub(['<html><body><h1>Interludio</h1><p>La luna sube.</p></body></html>']), inflate);
  assert.strictEqual(shortBook.chapters.length, 1);
  assert.match(shortBook.chapters[0].sentences.join(' '), /La luna sube/);
  console.log('ok - short chapter kept');

  /* progress write after delete does not resurrect the book */
  const store2 = BI.makeStore(BI.memoryAdapter());
  const meta2 = await store2.save(book);
  await store2.remove(meta2.id);
  const after = await store2.setProgress(meta2.id, { chapter: 0, sentence: 1, doneSentences: 1 });
  assert.strictEqual(after, null);
  assert.strictEqual((await store2.list()).length, 0);
  console.log('ok - progress after delete does not resurrect');

  /* unclosed block/inline tags + OPF items: linear, no freeze */
  for (const pat of ['<p foo ', '<a foo ', '<div ']) {
    const t1 = Date.now();
    const out = BI.xhtmlToText('<p>Hola.</p>' + pat.repeat(80000));
    assert.ok(Date.now() - t1 < 2000, pat + ' strip too slow');
    assert.match(out.text, /Hola/);
  }
  const evilOpf = makeZip([
    { name: 'mimetype', data: 'application/epub+zip', method: 0 },
    { name: 'META-INF/container.xml', data: CONTAINER },
    { name: 'OEBPS/content.opf', data: opf('<item '.repeat(40000), '') },
    { name: 'OEBPS/cap0.xhtml', data: CH1 }
  ]);
  const t2 = Date.now();
  await rejects(BI.parseBook('evilopf.epub', evilOpf, inflate),
    /no readable chapters|damaged|missing/, 'crafted OPF rejected without freeze');
  assert.ok(Date.now() - t2 < 5000, 'OPF parse too slow');
  console.log('ok - unclosed block/inline/OPF tags linear');

  /* 501 repeats of one chapter dedupe to one, not rejected */
  const rep501 = makeZip([
    { name: 'mimetype', data: 'application/epub+zip', method: 0 },
    { name: 'META-INF/container.xml', data: CONTAINER },
    { name: 'OEBPS/content.opf', data: opf(repItems, '<itemref idref="c0"/>'.repeat(501)) },
    { name: 'OEBPS/cap0.xhtml', data: CH1 }
  ]);
  assert.strictEqual((await BI.parseBook('rep501.epub', rep501, inflate)).chapters.length, 1);
  console.log('ok - 501 spine repeats deduped');

  /* one-line TXT without punctuation is a book, not just a title */
  const oneLine = await BI.parseBook('una.txt',
    new TextEncoder().encode('Lucía camina hacia la farola'), inflate);
  assert.strictEqual(oneLine.totalSentences, 1);
  console.log('ok - one-line TXT kept');

  /* trailing '>' far ahead must not reintroduce quadratic scans */
  for (const pat of ['<p foo ', '<a foo ', '<script foo ']) {
    const t3 = Date.now();
    BI.xhtmlToText(pat.repeat(80000) + '>');
    assert.ok(Date.now() - t3 < 2000, pat + ' trailing-> strip too slow');
  }
  const evilOpf2 = makeZip([
    { name: 'mimetype', data: 'application/epub+zip', method: 0 },
    { name: 'META-INF/container.xml', data: CONTAINER },
    { name: 'OEBPS/content.opf', data: opf('<item '.repeat(80000) + '>', '<itemref '.repeat(80000) + '>') },
    { name: 'OEBPS/cap0.xhtml', data: CH1 }
  ]);
  const t4 = Date.now();
  await rejects(BI.parseBook('evilopf2.epub', evilOpf2, inflate),
    /no readable chapters|damaged|missing|unsafe ratio/, 'crafted OPF trailing-> rejected without freeze');
  assert.ok(Date.now() - t4 < 5000, 'OPF trailing-> parse too slow');
  console.log('ok - trailing-> crafted tags linear');

  /* abbreviation/initial runs split in linear time */
  const t5 = Date.now();
  const drs = BI.splitSentences('Dr. '.repeat(25000) + 'Tomás llegó.');
  assert.ok(Date.now() - t5 < 2000, 'abbrev split too slow');
  assert.ok(drs.length >= 1);
  console.log('ok - abbreviation runs linear');

  /* unpunctuated mega-sentence is bounded for the reader */
  const mega = BI.splitSentences('palabra '.repeat(20000));
  assert.ok(mega.length > 100 && mega.every(x => x.length <= 600));
  console.log('ok - mega-sentence bounded');

  /* markup volume budget: dense-tag chapters fail fast, before grinding */
  const pad = require('crypto').randomBytes(700000).toString('base64');
  const dense = '<html><body><!--' + pad + '-->' + '<a'.repeat(2000000) + '<p>Hola.</p></body></html>';
  const denseBook = sampleEpub([dense, dense, dense, dense]);
  const t6 = Date.now();
  await rejects(BI.parseBook('dense.epub', denseBook, inflate),
    /too much markup/, 'markup volume budget rejects dense-tag EPUB');
  assert.ok(Date.now() - t6 < 5000, 'markup budget check too slow');
  console.log('ok - markup volume budget');

  await require('./verify-import-cancel-receipt.js')();
  console.log('\nAll book-import checks passed.');
})().catch(e => { console.error(e); process.exit(1); });

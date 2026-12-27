#!/usr/bin/env node
/* Verifier: MOBI / RTF / FB2 / UTF-16 TXT personal-book import +
   dedupe (app/book-import.js). Synthetic original text only.
   Run: node verify-book-formats.js */
'use strict';
const assert = require('assert');
const zlib = require('zlib');
const BI = require('./app/book-import.js');
const inflate = (comp, cap) => {
  const out = zlib.inflateRawSync(comp, { maxOutputLength: cap + 1 });
  if (out.length > cap) throw new Error('expands past cap');
  return new Uint8Array(out);
};
async function rejects(p, re, label) {
  try { await (typeof p === 'function' ? p() : p); }
  catch (e) { assert.match(e.message, re, label + ' (got: ' + e.message + ')'); return; }
  assert.fail(label + ': expected rejection');
}
const enc = s => new TextEncoder().encode(s);

/* --- MOBI fixture builder (PalmDB + PalmDOC literal compression) --- */
function palmdocCompress(buf) {
  const out = [];
  for (let i = 0; i < buf.length;) {
    const chunk = buf.slice(i, i + 8);
    out.push(chunk.length); chunk.forEach(b => out.push(b));
    i += chunk.length;
  }
  return Buffer.from(out);
}
function makeMobi({ html, title = 'La farola', author = 'Ana Prueba',
  compression = 2, encryption = 0, encoding = 65001, headerLen = 232,
  exth = true, extraFlags = 0, trailing = Buffer.alloc(0),
  fileVersion = 6, kf8Boundary = 0, exthTitle = true }) {
  /* Built to the MobileRead MOBI layout, offsets from record 0:
     PalmDOC 0-15, 'MOBI' 16, header length 20, encoding 28,
     file version 36, full-name offset/length 84/88, EXTH flags
     128, extra-record-data flags u32 at 240. Unknown/reserved
     fields carry 0xFFFFFFFF, as real files do — a parser reading
     the wrong offset must fail this fixture, not pass it. */
  const text = Buffer.from(html, 'utf8');
  const recText = Buffer.concat([
    compression === 2 ? palmdocCompress(text) : text, trailing]);
  const name = Buffer.from(title, 'utf8');
  const exthRec = (type, val) => {
    const v = Buffer.isBuffer(val) ? val : Buffer.from(val, 'utf8');
    const b = Buffer.alloc(8 + v.length);
    b.writeUInt32BE(type, 0); b.writeUInt32BE(8 + v.length, 4); v.copy(b, 8);
    return b;
  };
  let exthBuf = Buffer.alloc(0);
  if (exth) {
    const recs = [exthRec(100, author)];
    if (exthTitle) recs.push(exthRec(503, title));
    if (kf8Boundary) {
      const b = Buffer.alloc(4); b.writeUInt32BE(kf8Boundary, 0);
      recs.push(exthRec(121, b));
    }
    const body = Buffer.concat(recs);
    exthBuf = Buffer.alloc(12 + body.length);
    exthBuf.write('EXTH', 0); exthBuf.writeUInt32BE(exthBuf.length, 4);
    exthBuf.writeUInt32BE(recs.length, 8); body.copy(exthBuf, 12);
  }
  const rec0 = Buffer.alloc(16 + headerLen + exthBuf.length + name.length);
  rec0.writeUInt16BE(compression, 0);
  rec0.writeUInt32BE(text.length, 4);
  rec0.writeUInt16BE(1, 8); /* one text record */
  rec0.writeUInt16BE(encryption, 12);
  rec0.write('MOBI', 16);
  rec0.writeUInt32BE(headerLen, 20);
  rec0.writeUInt32BE(2, 24); /* MOBI type: book */
  rec0.writeUInt32BE(encoding, 28);
  rec0.writeUInt32BE(fileVersion, 36);
  for (const off of [40, 44, 48, 52, 92, 96, 100, 104, 132, 136, 140]) {
    if (off + 4 <= 16 + headerLen) rec0.writeUInt32BE(0xffffffff, off);
  }
  const nameOff = 16 + headerLen + exthBuf.length;
  rec0.writeUInt32BE(nameOff, 84);
  rec0.writeUInt32BE(name.length, 88);
  rec0.writeUInt32BE(exth ? 0x40 : 0, 128); /* EXTH present flag */
  if (headerLen >= 228) rec0.writeUInt32BE(extraFlags, 240);
  exthBuf.copy(rec0, 16 + headerLen);
  name.copy(rec0, nameOff);
  const records = [rec0, recText];
  const pdb = Buffer.alloc(78 + records.length * 8);
  pdb.write(title.slice(0, 31), 0);
  pdb.write('BOOKMOBI', 60);
  pdb.writeUInt16BE(records.length, 76);
  let off = pdb.length;
  records.forEach((r, i) => { pdb.writeUInt32BE(off, 78 + i * 8); off += r.length; });
  return new Uint8Array(Buffer.concat([pdb, ...records]));
}


/* --- KF8 fixture: INDX skeleton/fragment + FDST, spec layout --- */
function vwi(n) {
  const bytes = [n & 0x7f];
  n = Math.floor(n / 128);
  while (n > 0) { bytes.unshift(n & 0x7f); n = Math.floor(n / 128); }
  bytes[bytes.length - 1] |= 0x80;
  return Buffer.from(bytes);
}
function indxIndex(tagDefs, entries) {
  /* tagDefs: [tag, valuesPerEntry, mask]; entries: {key, values:{tag:[..]}} */
  const tagx = Buffer.alloc(12 + (tagDefs.length + 1) * 4);
  tagx.write('TAGX', 0); tagx.writeUInt32BE(tagx.length, 4);
  tagx.writeUInt32BE(1, 8); /* one control byte */
  tagDefs.forEach((t, i) => {
    tagx[12 + i * 4] = t[0]; tagx[13 + i * 4] = t[1]; tagx[14 + i * 4] = t[2];
  });
  tagx[12 + tagDefs.length * 4 + 3] = 1; /* end-of-control-byte */
  const meta = Buffer.alloc(192 + tagx.length);
  meta.write('INDX', 0); meta.writeUInt32BE(192, 4);
  meta.writeUInt32BE(192 + tagx.length, 20); /* idxtStart (summary, unused) */
  meta.writeUInt32BE(1, 24); /* one entry record follows */
  meta.writeUInt32BE(65001, 28);
  meta.writeUInt32BE(entries.length, 36);
  meta.writeUInt32BE(192, 180); /* tagxStart */
  tagx.copy(meta, 192);
  const entryBufs = entries.map(e => {
    let control = 0;
    const valueBufs = [];
    for (const [tag, , mask] of tagDefs) {
      const vals = e.values[tag];
      if (!vals) continue;
      /* one group of values per tag in these fixtures */
      let shift = 0, m = mask;
      while (m && !(m & 1)) { m >>= 1; shift++; }
      control |= (1 << shift) & mask;
      vals.forEach(v => valueBufs.push(vwi(v)));
    }
    const key = Buffer.from(e.key, 'utf8');
    return Buffer.concat([Buffer.from([key.length]), key,
      Buffer.from([control]), ...valueBufs]);
  });
  const entriesLen = entryBufs.reduce((a, b) => a + b.length, 0);
  const rec = Buffer.alloc(192 + entriesLen + 4 + entries.length * 2);
  rec.write('INDX', 0); rec.writeUInt32BE(192, 4);
  rec.writeUInt32BE(192 + entriesLen, 20);
  rec.writeUInt32BE(entries.length, 24);
  rec.writeUInt32BE(65001, 28);
  let off = 192;
  entryBufs.forEach((b, i) => {
    b.copy(rec, off);
    rec.writeUInt16BE(off, 192 + entriesLen + 4 + i * 2);
    off += b.length;
  });
  rec.write('IDXT', 192 + entriesLen);
  return [meta, rec];
}
function kf8Records() {
  const skel1 = '<html><head><title>Uno</title></head><body></body></html>';
  const frag1 = '<h1>Capítulo uno</h1><p>Lucía miró el mar desde la farola. El viento soplaba.</p>';
  const skel2 = '<html><head><title>Dos</title></head><body></body></html>';
  const frag2 = '<h1>Capítulo dos</h1><p>Tomás llegó al puerto temprano. El barco salió.</p>';
  const css = 'p { color: red; }';
  const flow0 = skel1 + frag1 + skel2 + frag2;
  const allText = Buffer.from(flow0 + css, 'utf8');
  const insert1 = skel1.indexOf('</body>');
  const insert2 = flow0.indexOf('</body>', skel1.length + frag1.length);
  const fragIndex = indxIndex([[2,1,1],[3,1,2],[4,1,4],[6,2,8]], [
    { key: String(insert1), values: { 2:[0], 3:[0], 4:[0], 6:[0, Buffer.byteLength(frag1)] } },
    { key: String(insert2), values: { 2:[0], 3:[1], 4:[1], 6:[0, Buffer.byteLength(frag2)] } },
  ]);
  const skelIndex = indxIndex([[1,1,1],[6,2,2]], [
    { key: 'SKEL0000000000', values: { 1:[1], 6:[0, Buffer.byteLength(skel1)] } },
    { key: 'SKEL0000000001', values: { 1:[1],
      6:[Buffer.byteLength(skel1 + frag1), Buffer.byteLength(skel2)] } },
  ]);
  const fdst = Buffer.alloc(12 + 16);
  fdst.write('FDST', 0); fdst.writeUInt32BE(12, 4); fdst.writeUInt32BE(2, 8);
  fdst.writeUInt32BE(0, 12); fdst.writeUInt32BE(Buffer.byteLength(flow0), 16);
  fdst.writeUInt32BE(Buffer.byteLength(flow0), 20);
  fdst.writeUInt32BE(allText.length, 24);
  /* record layout relative to KF8 record 0:
     0 header, 1 text, 2-3 fragment INDX, 4-5 skeleton INDX, 6 FDST */
  const headerLen = 264;
  const title = 'La farola KF8', author = 'Ana Prueba';
  const exthRec = (type, val) => {
    const v = Buffer.from(val, 'utf8');
    const b = Buffer.alloc(8 + v.length);
    b.writeUInt32BE(type, 0); b.writeUInt32BE(8 + v.length, 4); v.copy(b, 8);
    return b;
  };
  const exthBody = Buffer.concat([exthRec(100, author), exthRec(503, title)]);
  const exth = Buffer.alloc(12 + exthBody.length);
  exth.write('EXTH', 0); exth.writeUInt32BE(exth.length, 4);
  exth.writeUInt32BE(2, 8); exthBody.copy(exth, 12);
  const name = Buffer.from(title, 'utf8');
  const rec0 = Buffer.alloc(16 + headerLen + exth.length + name.length);
  rec0.writeUInt16BE(2, 0); /* PalmDOC */
  rec0.writeUInt32BE(allText.length, 4);
  rec0.writeUInt16BE(1, 8); /* one text record */
  rec0.write('MOBI', 16);
  rec0.writeUInt32BE(headerLen, 20);
  rec0.writeUInt32BE(248, 24);
  rec0.writeUInt32BE(65001, 28);
  rec0.writeUInt32BE(8, 36); /* file version KF8 */
  for (const o of [40,44,48,52,92,96,100,104]) rec0.writeUInt32BE(0xffffffff, o);
  const nameOff = 16 + headerLen + exth.length;
  rec0.writeUInt32BE(nameOff, 84);
  rec0.writeUInt32BE(name.length, 88);
  rec0.writeUInt32BE(0x40, 128);
  rec0.writeUInt32BE(6, 192); /* FDST record */
  rec0.writeUInt32BE(2, 196); /* flow count */
  rec0.writeUInt32BE(0, 240); /* extra data flags */
  rec0.writeUInt32BE(0xffffffff, 244); /* NCX none */
  rec0.writeUInt32BE(2, 248); /* fragment index */
  rec0.writeUInt32BE(4, 252); /* skeleton index */
  exth.copy(rec0, 16 + headerLen);
  name.copy(rec0, nameOff);
  return [rec0, palmdocCompress(allText), ...fragIndex, ...skelIndex, fdst];
}
function pdbWrap(records, title) {
  const pdb = Buffer.alloc(78 + records.length * 8);
  pdb.write(title.slice(0, 31), 0);
  pdb.write('BOOKMOBI', 60);
  pdb.writeUInt16BE(records.length, 76);
  let off = pdb.length;
  records.forEach((r, i) => { pdb.writeUInt32BE(off, 78 + i * 8); off += r.length; });
  return new Uint8Array(Buffer.concat([pdb, ...records]));
}
function makeKf8() { return pdbWrap(kf8Records(), 'La farola KF8'); }
function makeDual() {
  const mobi6Html = '<p>Versión MOBI6 antigua. No debe leerse esta.</p>';
  const mobi6 = makeMobi({ html: mobi6Html, kf8Boundary: 3 });
  /* Extract MOBI6 records from the standalone file, then append
     BOUNDARY + KF8 records. MOBI6: rec0, text (2 records), so
     BOUNDARY is record 2... EXTH 121 must name it: rebuild with 2. */
  const mobi6b = makeMobi({ html: mobi6Html, kf8Boundary: 2 });
  const numRecords = mobi6b[76] * 256 + mobi6b[77];
  const offsets = [];
  for (let i = 0; i < numRecords; i++) {
    offsets.push(Buffer.from(mobi6b).readUInt32BE(78 + i * 8));
  }
  const records = offsets.map((o, i) => Buffer.from(mobi6b).slice(o,
    i + 1 < numRecords ? offsets[i + 1] : mobi6b.length));
  return pdbWrap([...records, Buffer.from('BOUNDARY'), ...kf8Records()],
    'La farola KF8');
}

/* --- zip writer for DOCX/ODT/CBZ/archive fixtures --- */
const CRC_TABLE = (() => {
  const t = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(buf) {
  let crc = 0xFFFFFFFF;
  for (const b of buf) crc = CRC_TABLE[(crc ^ b) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}
function makeZip(entries) {
  /* entries: [{name, data:Buffer, deflate?:bool}] */
  const locals = [], centrals = [];
  let offset = 0;
  for (const e of entries) {
    const name = Buffer.from(e.name, 'utf8');
    const comp = e.deflate ? zlib.deflateRawSync(e.data) : e.data;
    const method = e.deflate ? 8 : 0;
    const crc = crc32(e.data);
    const local = Buffer.alloc(30 + name.length);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(method, 8);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(comp.length, 18);
    local.writeUInt32LE(e.data.length, 22);
    local.writeUInt16LE(name.length, 26);
    name.copy(local, 30);
    locals.push(local, comp);
    const central = Buffer.alloc(46 + name.length);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(method, 10);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(comp.length, 20);
    central.writeUInt32LE(e.data.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt32LE(offset, 42);
    name.copy(central, 46);
    centrals.push(central);
    offset += local.length + comp.length;
  }
  const centralSize = centrals.reduce((a, c) => a + c.length, 0);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralSize, 12);
  eocd.writeUInt32LE(offset, 16);
  return new Uint8Array(Buffer.concat([...locals, ...centrals, eocd]));
}
const PNG_1PX = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=',
  'base64');
const JPG_1PX = Buffer.from(
  '/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDASIAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AvwH/2Q==',
  'base64');
const WEBP_1PX = Buffer.from(
  'UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAwA0JaQAA3AA/vuUAAA=',
  'base64');

(async () => {
  /* UTF-16LE / BE TXT with Unicode */
  const txt = 'El faro\n\nCapítulo 1\nLucía miró el mar. ¡Qué luz tan clara!\n';
  for (const [label, bytes] of [
    ['utf16le', Buffer.concat([Buffer.from([0xFF, 0xFE]), Buffer.from(txt, 'utf16le')])],
    ['utf16be', Buffer.concat([Buffer.from([0xFE, 0xFF]),
      Buffer.from(Buffer.from(txt, 'utf16le')).swap16()])]
  ]) {
    const b = await BI.parseBook('faro.txt', new Uint8Array(bytes), inflate);
    assert.strictEqual(b.format, 'TXT', label);
    assert.match(b.chapters[0].sentences.join(' '), /Lucía miró el mar/, label);
  }
  console.log('ok - TXT UTF-16LE/BE + Unicode');

  /* RTF: metadata, escapes, skipped destinations, list, image counted */
  const rtf = String.raw`{\rtf1\ansi\ansicpg1252{\fonttbl{\f0 Times;}}{\colortbl;\red0\green0\blue0;}
{\info{\title La farola azul}{\author Ana Prueba}}
{\*\generator EvilGen}Cap\'edtulo 1\par
Luc\'eda mir\'f3 el mar \u8212? y sonri\'f3.\par
{\pntext\pard\plain\f0 1.\tab}Primera cosa clara.\par
{\pict\pngblip 89504e47}El faro brillaba.\par}`;
  const rb = await BI.parseBook('farola.rtf', enc(rtf), inflate);
  assert.strictEqual(rb.format, 'RTF');
  assert.strictEqual(rb.title, 'La farola azul');
  assert.strictEqual(rb.author, 'Ana Prueba');
  assert.strictEqual(rb.imagesSkipped, 1);
  const rtext = rb.chapters.map(c => c.sentences.join(' ')).join(' ');
  assert.match(rtext, /Lucía miró el mar — y sonrió/);
  assert.match(rtext, /Primera cosa clara/);
  assert.ok(!/EvilGen|Times|89504e47/.test(rtext), 'RTF destinations stripped');
  await rejects(BI.parseBook('x.rtf', enc('not rtf'), inflate), /damaged/, 'corrupt RTF');
  /* Hyperlink field: instruction skipped, visible result kept.
     Embedded object: objdata skipped, result text kept. */
  const fieldRtf = String.raw`{\rtf1\ansi Antes {\field{\*\fldinst HYPERLINK "https://example.invalid/x"}{\fldrslt el enlace visible}} después del faro.\par
{\object\objemb{\*\objdata 01020304}{\result Texto del objeto incrustado.}}\par
Emoji \u55357?\u56832? en el puerto.\par}`;
  const frb = await BI.parseBook('campo.rtf', enc(fieldRtf), inflate);
  const ftext2 = frb.chapters.map(c => c.sentences.join(' ')).join(' ');
  assert.match(ftext2, /el enlace visible/, 'RTF field result text kept');
  assert.ok(!/HYPERLINK|example\.invalid/.test(ftext2), 'RTF field instruction skipped');
  assert.match(ftext2, /Texto del objeto incrustado/, 'RTF object result kept');
  assert.ok(!/01020304/.test(ftext2), 'RTF objdata skipped');
  assert.ok(ftext2.includes('\u{1F600}'), 'RTF \\u surrogate pair combines');
  /* Misnamed RTF (renamed .txt) imports as RTF, never raw markup. */
  const sniffed = await BI.parseBook('renombrado.txt', enc(fieldRtf), inflate);
  assert.strictEqual(sniffed.format, 'RTF', 'RTF content sniffed');
  console.log('ok - RTF metadata/escapes/destinations/image-count/field/object');

  /* FB2: metadata, sections, nested, binary/image skipped, XXE refused */
  const fb2 = `<?xml version="1.0" encoding="utf-8"?>
<FictionBook><description><title-info>
<author><first-name>Ana</first-name><last-name>Prueba</last-name></author>
<book-title>La farola &amp; el mar</book-title></title-info></description>
<body>
<section><title><p>Capítulo 1</p></title>
<p>Lucía miró el mar. El faro brillaba.</p>
<image l:href="#img1"/>
<section><title><p>Interludio</p></title><p>La luna subió despacio.</p></section>
</section>
<section><title><p>Capítulo 2</p></title><p>Tomás llegó al puerto.</p>
<script>alert(1)</script></section>
</body><binary id="img1">aGVsbG8=</binary></FictionBook>`;
  const fb = await BI.parseBook('farola.fb2', enc(fb2), inflate);
  assert.strictEqual(fb.format, 'FB2');
  assert.strictEqual(fb.title, 'La farola & el mar');
  assert.strictEqual(fb.author, 'Ana Prueba');
  assert.strictEqual(fb.imagesSkipped, 1);
  assert.ok(fb.chapters.length >= 2, 'FB2 sections become chapters');
  const ftext = fb.chapters.map(c => c.title + ' ' + c.sentences.join(' ')).join(' ');
  assert.match(ftext, /Capítulo 1/); assert.match(ftext, /Tomás llegó/);
  assert.ok(!/alert|aGVsbG8/.test(ftext), 'FB2 script/binary stripped');
  await rejects(BI.parseBook('x.fb2', enc(
    '<?xml version="1.0"?><!DOCTYPE FictionBook [<!ENTITY x SYSTEM "file:///etc/passwd">]><FictionBook/>'),
    inflate), /XXE/, 'FB2 XXE refused');
  await rejects(BI.parseBook('x.fb2', enc('<html>hola</html>'), inflate),
    /not a readable FB2/, 'corrupt FB2');
  /* Notes body is not a chapter; XXE is refused wherever declared. */
  const fb2Notes = fb2.replace('</body><binary',
    '</body><body name="notes"><section><p>Nota al pie secreta.</p></section></body><binary');
  const fnb = await BI.parseBook('notas.fb2', enc(fb2Notes), inflate);
  assert.ok(!/Nota al pie secreta/.test(
    fnb.chapters.map(c => c.title + c.sentences.join(' ')).join(' ')),
    'FB2 notes body not a chapter');
  await rejects(BI.parseBook('x.fb2', enc(
    '<?xml version="1.0"?><FictionBook><!--' + 'x'.repeat(9000) +
    '--><!ENTITY x SYSTEM "file:///etc/passwd"></FictionBook>'), inflate),
    /XXE/, 'FB2 late XXE refused');
  /* Unclosed <!DOCTYPE repeats: the FB2 XXE scan is the linear
     checkXmlSafe, not the old quadratic regex (29 s at 40k). A
     benign DOCTYPE with '[sic]' in body text still imports. */
  const fbDoctype = await BI.parseBook('roto.fb2', enc(
    '<!DOCTYPE x '.repeat(60000) + fb2), inflate);
  assert.strictEqual(fbDoctype.title, 'La farola & el mar',
    'FB2 DOCTYPE-repeat junk imports readable book');
  const fbBenign = await BI.parseBook('sic.fb2', enc(
    '<!DOCTYPE FictionBook>' +
    fb2.replace('El faro brillaba.', 'El faro [sic] brillaba.')), inflate);
  assert.strictEqual(fbBenign.format, 'FB2', 'benign DOCTYPE + [sic] imports');
  const fbSniff = await BI.parseBook('renombrado.bin', enc(fb2), inflate);
  assert.strictEqual(fbSniff.format, 'FB2', 'FB2 content sniffed');
  /* Attributes must never become learner-visible text, even a
     quoted '>' or a tag-name-like value. Keep true text and order. */
  const plainAttrs = await BI.parseBook('atributos-simples.fb2', enc(
    '<FictionBook><body><section><p id="p1" xml:lang="es">Lucía miró el mar.</p>' +
    '</section></body></FictionBook>'), inflate);
  assert.deepStrictEqual(plainAttrs.chapters[0].sentences, ['Lucía miró el mar.'],
    'FB2 paragraph attributes do not become visible text');
  const fbAttrs = '<FictionBook><description><title-info>' +
    '<author><first-name data-note="x > y">Ana</first-name><last-name>Prueba</last-name></author>' +
    '<book-title data-note="a > b">El jardín</book-title></title-info></description>' +
    '<body name="notes"><section><p>Nota inicial.</p></section></body>' +
    `<body data-note="name='notes' > a" name="main">` +
    '<section id="one"><title lang="es"><p>Capítulo azul</p></title>' +
    '<p id="p1" xml:lang="es" data-note="x > y">Lucía encendió la luz.</p>' +
    '<!-- <section><p>Oculto.</p></section> -->' +
    '<section id="nested"><p xml:lang="es">Tomás abrió la puerta.</p></section>' +
    '<image l:href="#picture"/><binary id="picture">bnVsbA==</binary>' +
    '<script><section><p>Oculto.</p></section></script></section>' +
    '<section id="two"><title><p>Capítulo verde</p></title>' +
    '<p>El patio estaba tranquilo.</p></section></body>' +
    '<body name="notes"><section><p>Una nota excluida.</p></section></body></FictionBook>';
  const fbVisible = await BI.parseBook('atributos.fb2', enc(fbAttrs), inflate);
  assert.strictEqual(fbVisible.title, 'El jardín');
  assert.strictEqual(fbVisible.author, 'Ana Prueba');
  assert.deepStrictEqual(fbVisible.chapters.map(c => c.title),
    ['Capítulo azul', 'Capítulo verde']);
  assert.deepStrictEqual(fbVisible.chapters.map(c => c.sentences), [
    ['Lucía encendió la luz.', 'Tomás abrió la puerta.'],
    ['El patio estaba tranquilo.']
  ], 'FB2 visible text only, complete quoted attributes stripped');
  assert.strictEqual(fbVisible.imagesSkipped, 1);

  /* CDATA is literal XML text, not markup or entity references.
     Metadata already contains plain text; never scan its raw angle
     brackets as tags again. */
  const literalAngles = '<'.repeat(40000);
  const cdataFb2 = '<FictionBook><description><title-info><book-title><![CDATA[' +
    literalAngles + ']]></book-title><author><first-name><![CDATA[Ana &amp; <luz>]]></first-name>' +
    '</author></title-info></description><body><section><p>La flor ' +
    '<![CDATA[<section> &amp; >]]> cayó.</p><p>La luz &amp; el mar.</p></section></body></FictionBook>';
  const cdataStart = Date.now();
  const fbCdata = await BI.parseBook('literal.fb2', enc(cdataFb2), inflate);
  assert.strictEqual(fbCdata.title, '<'.repeat(200), 'FB2 metadata literal angles kept and bounded');
  assert.strictEqual(fbCdata.author, 'Ana &amp; <luz>');
  assert.deepStrictEqual(fbCdata.chapters[0].sentences,
    ['La flor <section> &amp; > cayó.', 'La luz & el mar.']);
  assert.ok(Date.now() - cdataStart < 3000, 'FB2 literal metadata scan bounded');

  /* The old nested-section loop scanned the whole remaining opening
     sequence for a closing tag once per opener. A large valid book
     must remain readable and bounded rather than freezing the UI. */
  const nested = '<FictionBook><body>' + '<section>'.repeat(40000) +
    '<p>La hoja cayó.</p>' + '</section>'.repeat(40000) + '</body></FictionBook>';
  const startedFb2 = Date.now();
  const fbDeep = await BI.parseBook('profundo.fb2', enc(nested), inflate);
  assert.deepStrictEqual(fbDeep.chapters.map(c => c.sentences), [['La hoja cayó.']]);
  assert.ok(Date.now() - startedFb2 < 5000, 'FB2 nested section scan bounded');
  const malformedFb2 = '<FictionBook><body><section>' +
    '<p id="unterminated '.repeat(20000) +
    '<p>La flor abrió.</p></section></body></FictionBook>';
  const fbMalformed = await BI.parseBook('roto.fb2', enc(malformedFb2), inflate);
  assert.deepStrictEqual(fbMalformed.chapters.map(c => c.sentences), [['La flor abrió.']],
    'FB2 malformed openers neither leak attributes nor rescan');
  console.log('ok - FB2 metadata/sections/XXE/script/binary/notes');

  /* MOBI PalmDOC + uncompressed, metadata, chapters, DRM/HUFF honest */
  const html = '<html><body><h1>Capítulo 1</h1><p>Lucía miró el mar. ' +
    'El faro brillaba mucho.</p><mbp:pagebreak/><h1>Capítulo 2</h1>' +
    '<p>Tomás llegó al puerto temprano.</p><img src="x.jpg"/></body></html>';
  for (const compression of [2, 1]) {
    const mb = await BI.parseBook('farola.mobi', makeMobi({ html, compression }), inflate);
    assert.strictEqual(mb.format, 'MOBI');
    assert.strictEqual(mb.title, 'La farola');
    assert.strictEqual(mb.author, 'Ana Prueba');
    assert.strictEqual(mb.imagesSkipped, 1);
    assert.ok(mb.chapters.length >= 2, 'MOBI pagebreak chapters');
    assert.match(mb.chapters.map(c => c.sentences.join(' ')).join(' '), /Lucía miró/);
  }
  await rejects(BI.parseBook('x.mobi', makeMobi({ html, encryption: 2 }), inflate),
    /DRM-protected/, 'MOBI DRM refused, no bypass');
  await rejects(BI.parseBook('x.mobi', makeMobi({ html, compression: 17480 }), inflate),
    /HUFF\/CDIC/, 'MOBI HUFF honest refusal');
  await rejects(BI.parseBook('x.mobi', enc('hola'), inflate), /damaged/, 'corrupt MOBI');
  const trunc = makeMobi({ html }).slice(0, 90);
  await rejects(BI.parseBook('x.mobi', trunc, inflate), /damaged|no readable|No readable/,
    'truncated MOBI');
  /* Spec-offset proof: trailing-data entry stripped via the u32
     flags at 240 (0xFFFFFFFF unknown fields must not be read as
     flags), no-EXTH title from full-name 84/88, headerLen 228. */
  const trailEntry = Buffer.from([0xaa, 0xbb, 0xcc, 0xdd, 0x85]); /* 5-byte entry */
  const mt = await BI.parseBook('trail.mobi', makeMobi({
    html, extraFlags: 0x2, trailing: trailEntry }), inflate);
  assert.match(mt.chapters.map(c => c.sentences.join(' ')).join(' '),
    /Tomás llegó al puerto/, 'MOBI trailing entry stripped, text intact');
  const m228 = await BI.parseBook('sin-exth.mobi', makeMobi({
    html, headerLen: 228, exth: false, title: 'Título sin EXTH',
    extraFlags: 0x3,
    trailing: Buffer.concat([Buffer.from([0xc3, 0x01]), trailEntry])
  }), inflate);
  assert.strictEqual(m228.title, 'Título sin EXTH',
    'MOBI headerLen-228 no-EXTH full-name title');
  assert.match(m228.chapters.map(c => c.sentences.join(' ')).join(' '),
    /Lucía miró el mar/, 'MOBI 228 trailing+multibyte stripped');
  /* KF8/AZW3 skeleton+fragment reconstruction (fixture below);
     a header without the KF8 index is refused honestly, and a
     dual MOBI6+KF8 file reads its KF8 half. */
  await rejects(BI.parseBook('libro.azw3', makeMobi({
    html, fileVersion: 8, kf8Boundary: 3 }), inflate),
    /skeleton\/fragment index/, 'KF8 without index honest refusal');
  const kf8 = await BI.parseBook('libro.azw3', makeKf8(), inflate);
  assert.strictEqual(kf8.format, 'AZW3');
  assert.strictEqual(kf8.title, 'La farola KF8');
  assert.strictEqual(kf8.author, 'Ana Prueba');
  const kf8Text = kf8.chapters.map(c => c.title + ' ' +
    c.sentences.join(' ')).join(' ');
  assert.match(kf8Text, /Capítulo uno/);
  assert.match(kf8Text, /Lucía miró el mar desde la farola/);
  assert.match(kf8Text, /Tomás llegó al puerto temprano/);
  assert.ok(!/color: red/.test(kf8Text), 'KF8 CSS flow not in text');
  const dual = await BI.parseBook('dual.azw3', makeDual(), inflate);
  assert.strictEqual(dual.format, 'AZW3');
  assert.match(dual.chapters.map(c => c.sentences.join(' ')).join(' '),
    /Lucía miró el mar desde la farola/, 'dual reads KF8 half');
  await rejects(BI.parseBook('drm.azw3', makeMobi({
    html, fileVersion: 8, encryption: 2 }), inflate),
    /DRM-protected/, 'AZW3 DRM refused, no bypass');
  for (const ext of ['azw', 'prc']) {
    const b = await BI.parseBook('libro.' + ext, makeMobi({ html }), inflate);
    assert.strictEqual(b.format, ext.toUpperCase(), ext + ' label');
    assert.match(b.chapters.map(c => c.sentences.join(' ')).join(' '),
      /Lucía miró/, ext + ' reads');
  }
  console.log('ok - MOBI PalmDOC/plain/metadata/chapters/DRM/HUFF/spec-offsets/KF8');

  /* PalmDOC back-reference decoding */
  const backrefHtml = '<p>abcabcabcabc. Lucía sonrió.</p>';
  const mb2 = await BI.parseBook('b.mobi', makeMobi({ html: backrefHtml }), inflate);
  assert.match(mb2.chapters[0].sentences.join(' '), /abcabcabcabc/);

  /* Dedupe + progress + delete through the store */
  const store = BI.makeStore(BI.memoryAdapter());
  const m1 = await store.save(rb);
  await store.setProgress(m1.id, { chapter: 0, sentence: 1, doneSentences: 1 });
  const rb2 = await BI.parseBook('copia.rtf', enc(rtf), inflate);
  const m2 = await store.save(rb2);
  assert.strictEqual(m2.id, m1.id, 'duplicate returns existing copy');
  assert.strictEqual(m2.duplicate, true);
  assert.strictEqual((await store.list()).length, 1);
  assert.strictEqual((await store.list())[0].progress.doneSentences, 1,
    'dedupe keeps progress');
  await store.remove(m1.id);
  assert.strictEqual((await store.list()).length, 0);
  assert.match(rb.contentHash, /^v2-[0-9a-f]{16}-\d+-\d+$/,
    'content hash is the widened v2 form');
  /* Cross-format: same sentences, different metadata titles. */
  const crossTxt = await BI.parseBook('otro-nombre.txt', enc(
    'Un título distinto\n\nLucía miró el mar. El faro brillaba mucho.\n'), inflate);
  const crossRtf = await BI.parseBook('otro.rtf', enc(String.raw`{\rtf1\ansi{\info{\title Título RTF distinto}}Luc\'eda mir\'f3 el mar. El faro brillaba mucho.\par}`), inflate);
  assert.notStrictEqual(crossTxt.title, crossRtf.title);
  assert.strictEqual(crossTxt.contentHash, crossRtf.contentHash,
    'cross-format same content hashes equal');
  const storeX = BI.makeStore(BI.memoryAdapter());
  const x1 = await storeX.save(crossTxt);
  const x2 = await storeX.save(crossRtf);
  assert.strictEqual(x2.id, x1.id, 'cross-format duplicate deduped');
  assert.strictEqual((await storeX.list()).length, 1);
  /* Legacy shelf copies: no hash at all, and old 32-bit hash.
     Both dedupe by recomputation and get backfilled to v2. */
  for (const legacyHash of ['', 'deadbeef-2']) {
    const adapter = BI.memoryAdapter();
    await adapter.put('legacy-1', {
      id: 'legacy-1', title: 'Copia antigua', author: '', format: 'TXT',
      addedAt: 1, chapterCount: crossTxt.chapters.length,
      totalSentences: crossTxt.totalSentences, contentHash: legacyHash,
      progress: { chapter: 0, sentence: 1, doneSentences: 1 }
    }, crossTxt.chapters);
    const storeL = BI.makeStore(adapter);
    const again = await storeL.save(crossRtf);
    assert.strictEqual(again.id, 'legacy-1',
      'legacy copy (' + (legacyHash || 'no hash') + ') deduped, not duplicated');
    assert.strictEqual(again.duplicate, true);
    const metas = await storeL.list();
    assert.strictEqual(metas.length, 1);
    assert.strictEqual(metas[0].contentHash, crossTxt.contentHash,
      'legacy meta backfilled to v2 hash');
    assert.strictEqual(metas[0].progress.doneSentences, 1,
      'legacy dedupe keeps progress');
  }
  /* Cancel flag set before parsing: nothing is produced to save. */
  await rejects(BI.parseBook('campo.rtf', enc(fieldRtf), inflate,
    { isCancelled: () => true }), /cancelled/, 'pre-cancelled parse refused');
  console.log('ok - dedupe one copy + progress, cross-format, legacy backfill, delete');


  /* --- HTML / Markdown --- */
  const htmlBook = await BI.parseBook('articulo.html', enc(
    '<!doctype html><html><head><title>El puerto &amp; la luz</title>' +
    '<meta name="author" content="Ana Prueba"><script>alert(1)</script></head>' +
    '<body><h1>Capítulo 1</h1><p>Lucía miró el mar. El faro brillaba.</p>' +
    '<img src="x.jpg"><h2>Capítulo 2</h2><p>Tomás llegó temprano.</p></body></html>'),
    inflate);
  assert.strictEqual(htmlBook.format, 'HTML');
  assert.strictEqual(htmlBook.title, 'El puerto & la luz');
  assert.strictEqual(htmlBook.author, 'Ana Prueba');
  assert.strictEqual(htmlBook.imagesSkipped, 1);
  assert.ok(htmlBook.chapters.length >= 2, 'HTML h1/h2 chapters');
  assert.ok(!/alert/.test(htmlBook.chapters.map(c =>
    c.sentences.join(' ')).join(' ')), 'HTML script stripped');
  const mdBook = await BI.parseBook('notas.md', enc(
    '---\ntitle: Diario del puerto\nauthor: Ana Prueba\n---\n' +
    '# Capítulo 1\n\nLucía **miró** el [mar](https://example.invalid). ' +
    'El faro brillaba.\n\n![foto](x.jpg)\n\n## Capítulo 2\n\n- Tomás llegó.\n- El barco salió.\n'),
    inflate);
  assert.strictEqual(mdBook.format, 'Markdown');
  assert.strictEqual(mdBook.title, 'Diario del puerto');
  assert.strictEqual(mdBook.author, 'Ana Prueba');
  assert.strictEqual(mdBook.imagesSkipped, 1);
  const mdText = mdBook.chapters.map(c => c.title + ' ' +
    c.sentences.join(' ')).join(' ');
  assert.match(mdText, /Lucía miró el mar/);
  assert.ok(!/example\.invalid|\*\*/.test(mdText), 'Markdown markup cleaned');
  /* Quadratic-freeze regression: one Markdown line of '<x '
     repeats (no '>' anywhere) rescanned to end of line per '<'
     in the old tag-strip regex (~1.7 s at 20k). The linear strip
     keeps the unmatched rest and imports the readable lines. */
  const mdJunk = await BI.parseBook('roto.md', enc(
    '# Diario\n\nLucía miró el mar.\n\n' + '<x '.repeat(20000) +
    '\n\nEl faro brillaba.\n'), inflate);
  const mdJunkText = mdJunk.chapters.map(c =>
    c.sentences.join(' ')).join(' ');
  assert.match(mdJunkText, /Lucía miró el mar/);
  assert.match(mdJunkText, /El faro brillaba/);
  /* Same freeze class in the bracket regexes: unclosed '[',
     '![' and '[x](y' repeats rescanned to end of line per
     opener (seconds at 20k, minutes at the markup cap). The
     linear scan imports the readable lines around them. */
  for (const junk of ['[x ', '![x ', '[x](y ']) {
    const mdBracket = await BI.parseBook('roto.md', enc(
      '# Diario\n\nLucía miró el mar.\n\n' + junk.repeat(20000) +
      '\n\nEl faro brillaba.\n'), inflate);
    const mdBracketText = mdBracket.chapters.map(c =>
      c.sentences.join(' ')).join(' ');
    assert.match(mdBracketText, /Lucía miró el mar/, 'bracket junk ' + junk);
    assert.match(mdBracketText, /El faro brillaba/, 'bracket junk ' + junk);
    assert.strictEqual(mdBracket.imagesSkipped || 0, 0,
      'unclosed image not counted ' + junk);
  }
  /* Normal link / image / reference-link cleaning + image count
     still work, with no length bound on text/alt/URL. */
  const mdLinks = await BI.parseBook('enlaces.md', enc(
    '# Puerto\n\nLucía miró el [mar](https://example.invalid/mar) ' +
    'y el [faro][f1].\n\n![foto del puerto](puerto.jpg) ' +
    '![otra](otra.png)\n\nEl barco salió temprano.\n'), inflate);
  assert.strictEqual(mdLinks.imagesSkipped, 2, 'Markdown images counted');
  const mdLinksText = mdLinks.chapters.map(c =>
    c.sentences.join(' ')).join(' ');
  assert.match(mdLinksText, /miró el mar y el faro/);
  assert.ok(!/example\.invalid|puerto\.jpg|otra\.png|\[f1\]/.test(mdLinksText),
    'Markdown link/image/reflink markup cleaned');
  const mdLong = await BI.parseBook('largo.md', enc(
    '# Puerto\n\nLucía vio [' + 'el faro '.repeat(80) +
    '](https://example.invalid/' + 'a'.repeat(2500) + '). ' +
    '![' + 'foto '.repeat(120) + '](larga.jpg)\n\n' +
    'El barco salió temprano.\n'), inflate);
  assert.strictEqual(mdLong.imagesSkipped, 1, 'long-alt image counted');
  const mdLongText = mdLong.chapters.map(c =>
    c.sentences.join(' ')).join(' ');
  assert.match(mdLongText, /Lucía vio el faro/);
  assert.ok(!/example\.invalid|larga\.jpg/.test(mdLongText),
    'long link/image markup cleaned');
  console.log('ok - HTML/Markdown metadata/chapters/cleaning');

  /* --- DOCX / ODT --- */
  const docx = makeZip([
    { name: '[Content_Types].xml', data: enc('<Types/>') },
    { name: 'word/document.xml', deflate: true, data: enc(
      '<?xml version="1.0"?><w:document xmlns:w="urn:x"><w:body>' +
      '<w:p><w:pPr><w:pStyle w:val="Title"/></w:pPr><w:r><w:t>La farola DOCX</w:t></w:r></w:p>' +
      '<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>Capítulo 1</w:t></w:r></w:p>' +
      '<w:p><w:r><w:t>Lucía miró el mar. </w:t></w:r><w:hyperlink><w:r><w:t>El faro brillaba.</w:t></w:r></w:hyperlink></w:p>' +
      '<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>Capítulo 2</w:t></w:r></w:p>' +
      '<w:p><w:r><w:t>Tomás llegó al puerto.</w:t></w:r></w:p>' +
      '</w:body></w:document>') },
    { name: 'docProps/core.xml', data: enc(
      '<cp:coreProperties xmlns:dc="urn:x"><dc:title>La farola DOCX</dc:title>' +
      '<dc:creator>Ana Prueba</dc:creator></cp:coreProperties>') },
    { name: 'word/footnotes.xml', data: enc(
      '<w:footnotes xmlns:w="urn:x"><w:footnote w:id="1"><w:p><w:r>' +
      '<w:t>Nota sobre la farola.</w:t></w:r></w:p></w:footnote></w:footnotes>') },
    { name: 'word/media/image1.png', data: PNG_1PX },
  ]);
  const docxBook = await BI.parseBook('farola.docx', docx, inflate);
  assert.strictEqual(docxBook.format, 'DOCX');
  assert.strictEqual(docxBook.title, 'La farola DOCX');
  assert.strictEqual(docxBook.author, 'Ana Prueba');
  assert.strictEqual(docxBook.imagesSkipped, 1);
  const docxText = docxBook.chapters.map(c => c.title + ' ' +
    c.sentences.join(' ')).join(' ');
  assert.match(docxText, /Lucía miró el mar\. El faro brillaba/);
  assert.match(docxText, /Nota sobre la farola/);
  await rejects(BI.parseBook('x.docx', makeZip([
    { name: 'word/document.xml', data: enc(
      '<!DOCTYPE x [<!ENTITY e SYSTEM "file:///etc/passwd">]><w:document/>') }]),
    inflate), /XXE/, 'DOCX XXE refused');
  /* XXE declarations in core/footnotes are refused too, not just
     in document.xml. */
  const goodDoc = '<w:document xmlns:w="urn:x"><w:body>' +
    '<w:p><w:r><w:t>Lucía miró el mar.</w:t></w:r></w:p></w:body></w:document>';
  await rejects(BI.parseBook('x.docx', makeZip([
    { name: 'word/document.xml', data: enc(goodDoc) },
    { name: 'docProps/core.xml', data: enc(
      '<!ENTITY e SYSTEM "file:///etc/passwd"><cp:coreProperties/>') }]),
    inflate), /XXE/, 'DOCX core.xml XXE refused');
  await rejects(BI.parseBook('x.docx', makeZip([
    { name: 'word/document.xml', data: enc(goodDoc) },
    { name: 'word/footnotes.xml', data: enc(
      '<!ENTITY e SYSTEM "file:///etc/passwd"><w:footnotes/>') }]),
    inflate), /XXE/, 'DOCX footnotes.xml XXE refused');
  /* Quadratic-freeze regression (stored entries: deflated repeats
     would trip the zip-ratio guard before reaching the parser): 60k unclosed <w:t> runs in one
     paragraph + 30k unclosed footnotes. The old lazy regexes took
     ~9 s / ~5 s on these; the linear scan drops the unclosed rest
     and still imports the readable text around them. (No wall-clock
     assert: a regression is visibly slow in CI.) */
  const unclosedDocx = makeZip([
    { name: 'word/document.xml', data: enc(
      '<w:document xmlns:w="urn:x"><w:body>' +
      '<w:p><w:r><w:t>Lucía miró el mar.</w:t></w:r></w:p>' +
      '<w:p><w:r>' + '<w:t>abc '.repeat(60000) + '</w:r></w:p>' +
      '<w:p><w:r><w:t>El faro brillaba.</w:t></w:r></w:p>' +
      '</w:body></w:document>') },
    { name: 'word/footnotes.xml', data: enc(
      '<w:footnotes xmlns:w="urn:x">' +
      '<w:footnote w:id="1"><w:p><w:r><w:t>Nota buena.</w:t></w:r></w:p></w:footnote>' +
      '<w:footnote w:id="2"><w:p><w:r><w:t>nota '.repeat(30000) +
      '</w:footnotes>') },
  ]);
  const unclosedBook = await BI.parseBook('roto.docx', unclosedDocx, inflate);
  const unclosedText = unclosedBook.chapters.map(c =>
    c.title + ' ' + c.sentences.join(' ')).join(' ');
  assert.match(unclosedText, /Lucía miró el mar/);
  assert.match(unclosedText, /El faro brillaba/);
  assert.match(unclosedText, /Nota buena/);
  assert.ok(!/abc abc/.test(unclosedText),
    'unclosed DOCX runs dropped, not imported as text');
  /* Same freeze, one level in: a CLOSED <w:t> full of '<x ' with
     no '>' rescanned per '<' in the run-text tag strip (10.7 s
     at 40k). Stored entry, readable paragraphs around it. */
  const closedJunkDocx = makeZip([
    { name: 'word/document.xml', data: enc(
      '<w:document xmlns:w="urn:x"><w:body>' +
      '<w:p><w:r><w:t>Lucía miró el mar.</w:t></w:r></w:p>' +
      '<w:p><w:r><w:t>' + '<x '.repeat(40000) + '</w:t></w:r></w:p>' +
      '<w:p><w:r><w:t>El faro brillaba.</w:t></w:r></w:p>' +
      '</w:body></w:document>') },
  ]);
  const closedJunkBook = await BI.parseBook('roto2.docx',
    closedJunkDocx, inflate);
  const closedJunkText = closedJunkBook.chapters.map(c =>
    c.sentences.join(' ')).join(' ');
  assert.match(closedJunkText, /Lucía miró el mar/);
  assert.match(closedJunkText, /El faro brillaba/);
  /* DOCTYPE repeats with no '[' anywhere: the XXE scan must
     cache "no bracket in the rest", not rescan to end of input
     per opener (8.6 s at 240k). No subset declared, so the
     document still imports. */
  const doctypeDocx = makeZip([
    { name: 'word/document.xml', data: enc(
      '<!DOCTYPE '.repeat(60000) + goodDoc) },
  ]);
  const doctypeBook = await BI.parseBook('roto3.docx',
    doctypeDocx, inflate);
  assert.match(doctypeBook.chapters.map(c =>
    c.sentences.join(' ')).join(' '), /Lucía miró el mar/);
  const odt = makeZip([
    { name: 'mimetype', data: enc('application/vnd.oasis.opendocument.text') },
    { name: 'content.xml', deflate: true, data: enc(
      '<?xml version="1.0"?><office:document-content xmlns:text="urn:x">' +
      '<office:body><office:text>' +
      '<text:h text:outline-level="1">Capítulo 1</text:h>' +
      '<text:p>Lucía miró el mar. El faro brillaba.</text:p>' +
      '<text:h text:outline-level="1">Capítulo 2</text:h>' +
      '<text:p>Tomás llegó al puerto.</text:p>' +
      '</office:text></office:body></office:document-content>') },
    { name: 'meta.xml', data: enc(
      '<office:document-meta xmlns:dc="urn:x"><office:meta>' +
      '<dc:title>La farola ODT</dc:title><dc:creator>Ana Prueba</dc:creator>' +
      '</office:meta></office:document-meta>') },
    { name: 'META-INF/manifest.xml', data: enc('<manifest/>') },
    { name: 'Pictures/img1.png', data: PNG_1PX },
  ]);
  const odtBook = await BI.parseBook('farola.odt', odt, inflate);
  assert.strictEqual(odtBook.format, 'ODT');
  assert.strictEqual(odtBook.title, 'La farola ODT');
  assert.strictEqual(odtBook.author, 'Ana Prueba');
  assert.strictEqual(odtBook.imagesSkipped, 1);
  assert.ok(odtBook.chapters.length >= 2, 'ODT heading chapters');
  await rejects(BI.parseBook('x.odt', makeZip([
    { name: 'otro.txt', data: enc('hola') }]), inflate),
    /not an ODT/, 'corrupt ODT refused');
  console.log('ok - DOCX/ODT metadata/headings/footnotes/XXE');

  /* --- CBZ page reader --- */
  const cbz = makeZip([
    { name: 'ComicInfo.xml', data: enc(
      '<ComicInfo><Title>La farola cómic</Title><Writer>Ana Prueba</Writer></ComicInfo>') },
    { name: 'page10.png', data: PNG_1PX },
    { name: 'page2.png', data: PNG_1PX },
    { name: 'page1.jpg', data: JPG_1PX },
    { name: 'roto.png', data: enc('no es imagen') },
  ]);
  const cbzBook = await BI.parseBook('farola.cbz', cbz, inflate);
  assert.strictEqual(cbzBook.kind, 'pages');
  assert.strictEqual(cbzBook.format, 'CBZ');
  assert.strictEqual(cbzBook.title, 'La farola cómic');
  assert.strictEqual(cbzBook.author, 'Ana Prueba');
  assert.strictEqual(cbzBook.pageCount, 3);
  assert.strictEqual(cbzBook.skippedPages, 1);
  assert.deepStrictEqual(cbzBook.payload.pages.map(pg => pg.name),
    ['page1.jpg', 'page2.png', 'page10.png'], 'CBZ natural page order');
  await rejects(BI.parseBook('x.cbz', makeZip([
    { name: 'a.txt', data: enc('hola') }]), inflate),
    /no readable page images \(JPG\/PNG\/WebP\/GIF\)/,
    'CBZ without pages refused, GIF labelled');
  const gifPage = Buffer.concat([Buffer.from('GIF89a'),
    Buffer.from([1, 0, 1, 0, 0, 0, 0, 0x3B])]);
  const gifCbz = await BI.parseBook('gif.cbz', makeZip([
    { name: 'page1.gif', data: gifPage }]), inflate);
  assert.strictEqual(gifCbz.pageCount, 1, 'CBZ GIF page accepted');
  assert.strictEqual(gifCbz.payload.pages[0].mime, 'image/gif');
  console.log('ok - CBZ metadata/natural order/page payload');

  /* --- DjVu text layer --- */
  function djvuChunk(id, body) {
    const b = Buffer.alloc(8 + body.length + (body.length % 2));
    b.write(id, 0); b.writeUInt32BE(body.length, 4); body.copy(b, 8);
    return b;
  }
  function djvuPage(text, compressed, formType) {
    const info = Buffer.alloc(10);
    info.writeUInt16BE(1200, 0); info.writeUInt16BE(1600, 2);
    info.writeUInt16BE(300, 6);
    const ant = Buffer.from('(metadata (Title "La farola DjVu") (Author "Ana Prueba"))');
    let textChunk;
    if (compressed) {
      textChunk = djvuChunk('TXTz', Buffer.from([1, 2, 3, 4, 5, 6]));
    } else {
      const tb = Buffer.from(text, 'utf8');
      const body = Buffer.alloc(3 + tb.length + 1);
      body[0] = (tb.length >> 16) & 255; body[1] = (tb.length >> 8) & 255;
      body[2] = tb.length & 255; tb.copy(body, 3); body[3 + tb.length] = 1;
      textChunk = djvuChunk('TXTa', body);
    }
    const inner = Buffer.concat([djvuChunk('INFO', info),
      djvuChunk('ANTa', ant), textChunk]);
    return djvuChunk('FORM',
      Buffer.concat([Buffer.from(formType || 'DJVU'), inner]));
  }
  const djvu = new Uint8Array(Buffer.concat([Buffer.from('AT&T'),
    djvuChunk('FORM', Buffer.concat([Buffer.from('DJVM'),
      djvuPage('Lucía miró el mar.\nEl faro brillaba.', false),
      djvuPage('Tomás llegó al puerto.', false)]))]));
  const djvuBook = await BI.parseBook('farola.djvu', djvu, inflate);
  assert.strictEqual(djvuBook.format, 'DjVu');
  assert.strictEqual(djvuBook.title, 'La farola DjVu');
  assert.strictEqual(djvuBook.author, 'Ana Prueba');
  assert.strictEqual(djvuBook.pageCount, 2);
  assert.match(djvuBook.chapters.map(c => c.sentences.join(' ')).join(' '),
    /Lucía miró el mar/);
  /* DJVI is an included/shared file, not a page: its text must
     not become "Página 1" and it must not inflate the page count. */
  const djvuShared = new Uint8Array(Buffer.concat([Buffer.from('AT&T'),
    djvuChunk('FORM', Buffer.concat([Buffer.from('DJVM'),
      djvuPage('Texto incluido compartido.', false, 'DJVI'),
      djvuPage('Página real del libro.', false)]))]));
  const djvuSharedBook = await BI.parseBook('compartido.djvu',
    djvuShared, inflate);
  assert.strictEqual(djvuSharedBook.pageCount, 1, 'DJVI not counted as page');
  const djvuSharedText = djvuSharedBook.chapters.map(c =>
    c.title + ' ' + c.sentences.join(' ')).join(' ');
  assert.match(djvuSharedText, /Página real del libro/);
  assert.ok(!/compartido/.test(djvuSharedText),
    'DJVI shared text not imported as a page');
  const djvuZ = new Uint8Array(Buffer.concat([Buffer.from('AT&T'),
    djvuPage('', true)]));
  await rejects(BI.parseBook('z.djvu', djvuZ, inflate),
    /BZZ-compressed \(TXTz\)/, 'DjVu TXTz honest refusal');
  await rejects(BI.parseBook('x.djvu', enc('no djvu'), inflate),
    /not a readable DjVu/, 'corrupt DjVu refused');
  console.log('ok - DjVu TXTa text/metadata, TXTz honest refusal');

  /* --- Images --- */
  for (const [name, data, format] of [
    ['foto.png', PNG_1PX, 'PNG'], ['foto.jpg', JPG_1PX, 'JPEG'],
    ['foto.webp', WEBP_1PX, 'WebP']]) {
    const img = await BI.parseBook(name, new Uint8Array(data), inflate);
    assert.strictEqual(img.kind, 'image', name);
    assert.strictEqual(img.format, format, name);
    assert.ok(img.width >= 1 && img.height >= 1, name + ' dimensions');
    assert.ok(img.payload.data.length === data.length, name + ' payload kept');
    assert.match(img.contentHash, /^m1-/, name + ' media hash');
  }
  await rejects(BI.parseBook('foto.png', enc('no es png'), inflate),
    /not a readable JPG, PNG or WebP/, 'corrupt image refused');
  console.log('ok - JPG/PNG/WebP preview payload + dimensions');

  /* --- Audio: MP3/M4B/OGG/OPUS/WAV/FLAC metadata + chapters --- */
  function id3Frame(id, body) {
    const b = Buffer.alloc(10 + body.length);
    b.write(id, 0); b.writeUInt32BE(body.length, 4); body.copy(b, 10);
    return b;
  }
  function id3TextFrame(id, text) {
    return id3Frame(id, Buffer.concat([Buffer.from([3]), Buffer.from(text, 'utf8')]));
  }
  const chapBody = Buffer.concat([
    Buffer.from('chap1\0', 'latin1'),
    (() => { const b = Buffer.alloc(16); b.writeUInt32BE(60000, 0);
      b.writeUInt32BE(120000, 4); return b; })(),
    id3TextFrame('TIT2', 'Capítulo dos')]);
  const id3Body = Buffer.concat([
    id3TextFrame('TIT2', 'La farola audio'),
    id3TextFrame('TPE1', 'Ana Prueba'),
    id3TextFrame('TALB', 'Cuentos del puerto'),
    id3Frame('CHAP', chapBody)]);
  const id3 = Buffer.alloc(10 + id3Body.length);
  id3.write('ID3', 0); id3[3] = 3;
  id3[6] = (id3Body.length >> 21) & 0x7f; id3[7] = (id3Body.length >> 14) & 0x7f;
  id3[8] = (id3Body.length >> 7) & 0x7f; id3[9] = id3Body.length & 0x7f;
  id3Body.copy(id3, 10);
  /* MPEG-1 Layer III 128 kbps/44.1 kHz frames are 417 bytes. */
  const mp3Frame = Buffer.concat([
    Buffer.from([0xFF, 0xFB, 0x90, 0x00]), Buffer.alloc(413)]);
  const mp3 = new Uint8Array(Buffer.concat([id3,
    ...Array.from({ length: 40 }, () => mp3Frame)]));
  const mp3Book = await BI.parseBook('farola.mp3', mp3, inflate);
  assert.strictEqual(mp3Book.kind, 'audio');
  assert.strictEqual(mp3Book.title, 'La farola audio');
  assert.strictEqual(mp3Book.author, 'Ana Prueba');
  assert.strictEqual(mp3Book.album, 'Cuentos del puerto');
  assert.ok(mp3Book.durationSec > 0.5 && mp3Book.durationSec < 2,
    'MP3 duration estimate ' + mp3Book.durationSec);
  assert.deepStrictEqual(mp3Book.tracks,
    [{ title: 'Capítulo dos', startSec: 60 }]);
  await rejects(BI.parseBook('x.mp3', enc('no mp3'), inflate),
    /no MPEG audio frames/, 'corrupt MP3 refused');
  /* A lone sync header / single frame is a fragment, not audio. */
  await rejects(BI.parseBook('tiny.mp3', new Uint8Array(Buffer.concat([
    Buffer.from([0xFF, 0xFB, 0x90, 0x00]), Buffer.alloc(8)])),
    inflate), /fragment of audio/, '12-byte MP3 refused');
  await rejects(BI.parseBook('one.mp3', new Uint8Array(mp3Frame),
    inflate), /fragment of audio/, 'single-frame MP3 refused');

  function atom(type, body) {
    const b = Buffer.alloc(8 + body.length);
    b.writeUInt32BE(b.length, 0);
    if (Buffer.isBuffer(type)) type.copy(b, 4); else b.write(type, 4, 'latin1');
    body.copy(b, 8);
    return b;
  }
  function ilstItem(typeBytes, value) {
    const data = Buffer.alloc(8 + Buffer.byteLength(value));
    data.writeUInt32BE(1, 0); /* UTF-8 */
    data.write(value, 8, 'utf8');
    return atom(typeBytes, atom('data', data));
  }
  const mvhd = Buffer.alloc(32);
  mvhd.writeUInt32BE(1000, 12); mvhd.writeUInt32BE(3661000, 16);
  const chplBody = Buffer.concat([
    Buffer.from([1, 0, 0, 0, 0, 0, 0, 0, 2]),
    (() => { const b = Buffer.alloc(8); b.writeBigUInt64BE(0n); return b; })(),
    Buffer.from([10]), Buffer.from('Capítulo 1', 'utf8').slice(0, 10),
    (() => { const b = Buffer.alloc(8);
      b.writeBigUInt64BE(1800n * 10000000n); return b; })(),
    Buffer.from([10]), Buffer.from('Capítulo 2', 'utf8').slice(0, 10)]);
  function stsd(entry) {
    return atom('stsd', Buffer.concat([Buffer.alloc(8), entry]));
  }
  function audioTrak(entry) {
    const hdlr = Buffer.concat([Buffer.alloc(8),
      Buffer.from('soun'), Buffer.alloc(12)]);
    return atom('trak', atom('mdia', Buffer.concat([
      atom('hdlr', hdlr),
      atom('minf', atom('stbl', stsd(entry)))])));
  }
  const mp4aEntry = atom('mp4a', Buffer.concat([
    Buffer.alloc(28), atom('esds', Buffer.alloc(4))]));
  const m4b = new Uint8Array(Buffer.concat([
    atom('ftyp', Buffer.from('M4B \0\0\0\0M4B mp42', 'latin1')),
    atom('mdat', Buffer.alloc(4096)),
    atom('moov', Buffer.concat([
      atom('mvhd', mvhd),
      audioTrak(mp4aEntry),
      atom('udta', Buffer.concat([
        atom('chpl', chplBody),
        atom('meta', Buffer.concat([Buffer.alloc(4),
          atom('ilst', Buffer.concat([
            ilstItem(Buffer.from([0xA9, 0x6E, 0x61, 0x6D]), 'La farola M4B'),
            ilstItem(Buffer.from([0xA9, 0x41, 0x52, 0x54]), 'Ana Prueba'),
          ]))]))]))]))]));
  const m4bBook = await BI.parseBook('farola.m4b', m4b, inflate);
  assert.strictEqual(m4bBook.format, 'M4B');
  assert.strictEqual(m4bBook.title, 'La farola M4B');
  assert.strictEqual(m4bBook.author, 'Ana Prueba');
  assert.strictEqual(m4bBook.durationSec, 3661);
  assert.strictEqual(m4bBook.tracks.length, 2);
  assert.strictEqual(m4bBook.tracks[1].startSec, 1800);
  const m4aBook = await BI.parseBook('farola.m4a', m4b, inflate);
  assert.strictEqual(m4aBook.format, 'M4A');
  /* Real FairPlay nesting: sinf inside the drms sample entry,
     moov>trak>mdia>minf>stbl>stsd>drms>sinf. */
  const drmsEntry = atom('drms', Buffer.concat([Buffer.alloc(28),
    atom('sinf', Buffer.concat([
      atom('frma', Buffer.from('mp4a')),
      atom('schm', Buffer.alloc(8))]))]));
  const drmM4b = new Uint8Array(Buffer.concat([
    atom('ftyp', Buffer.from('M4B \0\0\0\0M4B ', 'latin1')),
    atom('mdat', Buffer.alloc(4096)),
    atom('moov', Buffer.concat([atom('mvhd', mvhd),
      audioTrak(drmsEntry)]))]));
  await rejects(BI.parseBook('drm.m4b', drmM4b, inflate),
    /DRM-protected/, 'M4B nested-sinf DRM refused');
  /* A drms entry with a bogus oversized declared size is still
     DRM: the entry-type check runs before size validation, so
     it cannot break out of the stsd walk as plain audio. */
  const oversizedDrms = Buffer.alloc(36);
  oversizedDrms.writeUInt32BE(0x7fffffff, 0);
  oversizedDrms.write('drms', 4, 'latin1');
  const oversizedDrmM4b = new Uint8Array(Buffer.concat([
    atom('ftyp', Buffer.from('M4B \0\0\0\0M4B ', 'latin1')),
    atom('mdat', Buffer.alloc(4096)),
    atom('moov', Buffer.concat([atom('mvhd', mvhd),
      audioTrak(oversizedDrms)]))]));
  await rejects(BI.parseBook('drm2.m4b', oversizedDrmM4b, inflate),
    /DRM-protected/, 'M4B oversized-drms entry refused');
  /* Empty containers are not playable audio. */
  await rejects(BI.parseBook('vacio.m4b', new Uint8Array(
    atom('ftyp', Buffer.from('M4B \0\0\0\0M4B ', 'latin1'))),
    inflate), /damaged or incomplete/, 'ftyp-only M4B refused');
  await rejects(BI.parseBook('sin-datos.m4b', new Uint8Array(Buffer.concat([
    atom('ftyp', Buffer.from('M4B \0\0\0\0M4B ', 'latin1')),
    atom('moov', Buffer.concat([atom('mvhd', mvhd),
      audioTrak(mp4aEntry)]))])),
    inflate), /no audio data/, 'M4B without mdat refused');

  function oggPage(packet, granule, seq) {
    const segs = [];
    let rest = packet.length;
    while (rest >= 255) { segs.push(255); rest -= 255; }
    segs.push(rest);
    const head = Buffer.alloc(27 + segs.length);
    head.write('OggS', 0);
    head.writeBigUInt64LE(BigInt(granule), 6);
    head.writeUInt32LE(1, 14);
    head.writeUInt32LE(seq, 18);
    head[26] = segs.length;
    segs.forEach((v, i) => { head[27 + i] = v; });
    return Buffer.concat([head, packet]);
  }
  function vorbisCommentPacket(prefix, comments) {
    const parts = [prefix];
    const vendor = Buffer.from('anf-test');
    const vl = Buffer.alloc(4); vl.writeUInt32LE(vendor.length);
    parts.push(vl, vendor);
    const count = Buffer.alloc(4); count.writeUInt32LE(comments.length);
    parts.push(count);
    comments.forEach(c => {
      const b = Buffer.from(c, 'utf8');
      const l = Buffer.alloc(4); l.writeUInt32LE(b.length);
      parts.push(l, b);
    });
    parts.push(Buffer.from([1]));
    return Buffer.concat(parts);
  }
  const vorbisId = Buffer.alloc(30);
  vorbisId[0] = 1; vorbisId.write('vorbis', 1);
  vorbisId.writeUInt32LE(44100, 12);
  const ogg = new Uint8Array(Buffer.concat([
    oggPage(vorbisId, 0, 0),
    oggPage(vorbisCommentPacket(Buffer.from([3, ...Buffer.from('vorbis')]), [
      'TITLE=La farola OGG', 'ARTIST=Ana Prueba',
      'CHAPTER001=00:00:00.000', 'CHAPTER001NAME=Inicio',
      'CHAPTER002=00:01:30.000', 'CHAPTER002NAME=Capítulo dos']), 0, 1),
    oggPage(Buffer.from([0, 1, 2, 3]), 44100 * 65, 2)]));
  const oggBook = await BI.parseBook('farola.ogg', ogg, inflate);
  assert.strictEqual(oggBook.format, 'OGG');
  assert.strictEqual(oggBook.title, 'La farola OGG');
  assert.strictEqual(oggBook.durationSec, 65);
  assert.deepStrictEqual(oggBook.tracks.map(t => t.startSec), [0, 90]);
  const opusHead = Buffer.alloc(19);
  opusHead.write('OpusHead', 0); opusHead[8] = 1; opusHead[9] = 2;
  const opus = new Uint8Array(Buffer.concat([
    oggPage(opusHead, 0, 0),
    oggPage(vorbisCommentPacket(Buffer.from('OpusTags'), [
      'TITLE=La farola Opus', 'ARTIST=Ana Prueba']), 0, 1),
    oggPage(Buffer.from([0, 1]), 48000 * 30, 2)]));
  const opusBook = await BI.parseBook('farola.opus', opus, inflate);
  assert.strictEqual(opusBook.format, 'OPUS');
  assert.strictEqual(opusBook.title, 'La farola Opus');
  assert.strictEqual(opusBook.durationSec, 30);
  await rejects(BI.parseBook('x.ogg', enc('no ogg'), inflate),
    /not an Ogg/, 'corrupt OGG refused');

  function riffChunk(id, body) {
    const b = Buffer.alloc(8 + body.length + (body.length % 2));
    b.write(id, 0); b.writeUInt32LE(body.length, 4); body.copy(b, 8);
    return b;
  }
  const fmt = Buffer.alloc(16);
  fmt.writeUInt16LE(1, 0); fmt.writeUInt16LE(1, 2);
  fmt.writeUInt32LE(8000, 4); fmt.writeUInt32LE(16000, 8);
  fmt.writeUInt16LE(2, 12); fmt.writeUInt16LE(16, 14);
  const infoList = Buffer.concat([Buffer.from('INFO'),
    riffChunk('INAM', Buffer.from('La farola WAV\0')),
    riffChunk('IART', Buffer.from('Ana Prueba\0'))]);
  const wavBody = Buffer.concat([Buffer.from('WAVE'),
    riffChunk('fmt ', fmt), riffChunk('LIST', infoList),
    riffChunk('data', Buffer.alloc(16000 * 3))]);
  const wavHead = Buffer.alloc(8);
  wavHead.write('RIFF', 0); wavHead.writeUInt32LE(wavBody.length, 4);
  const wavBook = await BI.parseBook('farola.wav',
    new Uint8Array(Buffer.concat([wavHead, wavBody])), inflate);
  assert.strictEqual(wavBook.format, 'WAV');
  assert.strictEqual(wavBook.title, 'La farola WAV');
  assert.strictEqual(wavBook.author, 'Ana Prueba');
  assert.strictEqual(wavBook.durationSec, 3);

  const streamInfo = Buffer.alloc(34);
  /* sample rate 44100 (20 bits), total samples 44100*42 (36 bits) */
  streamInfo[10] = 44100 >> 12;
  streamInfo[11] = (44100 >> 4) & 255;
  streamInfo[12] = ((44100 & 15) << 4) | 0;
  const totalSamples = 44100 * 42;
  streamInfo[13] = Math.floor(totalSamples / 4294967296) & 15;
  streamInfo.writeUInt32BE(totalSamples >>> 0, 14);
  const flacComment = vorbisCommentPacket(Buffer.alloc(0), [
    'TITLE=La farola FLAC', 'ARTIST=Ana Prueba']).slice(0, -1);
  function flacBlock(type, body, last) {
    const b = Buffer.alloc(4 + body.length);
    b[0] = (last ? 0x80 : 0) | type;
    b[1] = (body.length >> 16) & 255; b[2] = (body.length >> 8) & 255;
    b[3] = body.length & 255;
    body.copy(b, 4);
    return b;
  }
  const flacFrame = Buffer.concat([
    Buffer.from([0xFF, 0xF8, 0x69, 0x18]), Buffer.alloc(200)]);
  const flac = new Uint8Array(Buffer.concat([Buffer.from('fLaC'),
    flacBlock(0, streamInfo, false), flacBlock(4, flacComment, true),
    flacFrame]));
  const flacBook = await BI.parseBook('farola.flac', flac, inflate);
  assert.strictEqual(flacBook.format, 'FLAC');
  assert.strictEqual(flacBook.title, 'La farola FLAC');
  assert.strictEqual(flacBook.durationSec, 42);
  await rejects(BI.parseBook('x.flac', enc('no flac'), inflate),
    /no fLaC/, 'corrupt FLAC refused');
  await rejects(BI.parseBook('sin-marcos.flac',
    new Uint8Array(Buffer.concat([Buffer.from('fLaC'),
      flacBlock(0, streamInfo, false), flacBlock(4, flacComment, true)])),
    inflate), /no audio frames/, 'frameless FLAC refused');
  console.log('ok - audio MP3/M4B/M4A/OGG/OPUS/WAV/FLAC metadata/chapters/duration');

  /* Media store: save, dedupe, resume progress, delete. */
  const mediaStore = BI.makeStore(BI.memoryAdapter());
  const am1 = await mediaStore.save(mp3Book);
  await mediaStore.setProgress(am1.id,
    { positionSec: 30, durationSec: 60, doneSentences: 0 });
  const am2 = await mediaStore.save(
    await BI.parseBook('copia.mp3', mp3, inflate));
  assert.strictEqual(am2.id, am1.id, 'audio duplicate deduped');
  assert.strictEqual(BI.progressPct((await mediaStore.list())[0]), 50,
    'audio resume percent');
  const rec = await mediaStore.get(am1.id);
  assert.ok(rec.payload && rec.payload.data.length === mp3.length,
    'audio payload stored');
  await mediaStore.remove(am1.id);
  assert.strictEqual((await mediaStore.list()).length, 0);
  console.log('ok - media store dedupe/resume/payload/delete');

  /* --- ZIP archive of books: receipts, nesting, guards --- */
  const innerZip = makeZip([
    { name: 'interior.txt', data: enc('Interior\n\nLucía miró el mar.\n') }]);
  const archive = makeZip([
    { name: 'uno.txt', data: enc('Uno\n\nLucía miró el mar. El faro brillaba.\n') },
    { name: 'dos.rtf', data: enc(rtf) },
    { name: 'roto.rtf', data: enc('no es rtf') },
    { name: 'anidado.zip', data: Buffer.from(innerZip) },
    { name: 'comic.cbr', data: enc('rar') },
    { name: 'foto.png', data: PNG_1PX },
  ]);
  const arch = await BI.parseBook('libros.zip', archive, inflate);
  assert.strictEqual(arch.kind, 'archive');
  const receipts = arch.items.map(i => i.name + '=' + (i.ok ? 'ok' : 'fail'));
  assert.ok(receipts.includes('uno.txt=ok'), receipts.join(','));
  assert.ok(receipts.includes('dos.rtf=ok'), receipts.join(','));
  assert.ok(receipts.includes('roto.rtf=fail'), receipts.join(','));
  assert.ok(receipts.some(r => r.includes('interior.txt=ok')),
    'nested zip book imported: ' + receipts.join(','));
  assert.ok(receipts.includes('comic.cbr=fail'), 'parked in archive receipt');
  assert.ok(receipts.includes('foto.png=ok'), receipts.join(','));
  const traversal = makeZip([
    { name: '../evil.txt', data: enc('Evil\n\nTexto malo.\n') }]);
  await rejects(BI.parseBook('evil.zip', traversal, inflate),
    /unsafe file path/, 'archive traversal refused');
  const bomb = Buffer.from(makeZip([
    { name: 'bomba.txt', data: enc('x'.repeat(100)), deflate: true }]));
  /* Lie in the central directory: declared uncompressed 500 MB. */
  const cdAt = bomb.indexOf(Buffer.from([0x50, 0x4B, 0x01, 0x02]));
  bomb.writeUInt32LE(500 * 1024 * 1024, cdAt + 24);
  await rejects(BI.parseBook('bomba.zip', new Uint8Array(bomb), inflate),
    /expands past|unsafe ratio/, 'archive zip bomb refused');
  const deep = makeZip([
    { name: 'ok.txt', data: enc('Ok\n\nLucía miró el mar.\n') },
    { name: 'a.zip', data: Buffer.from(makeZip([
    { name: 'b.zip', data: Buffer.from(makeZip([
      { name: 'c.txt', data: enc('C\n\nLucía miró.\n') }])) }])) }]);
  const deepArch = await BI.parseBook('deep.zip', deep, inflate);
  assert.ok(deepArch.items.some(i => !i.ok && /nested too deeply/.test(i.error)),
    'archive nesting limit receipt');
  console.log('ok - ZIP archive receipts/nesting/traversal/bomb guards');

  /* --- Parked formats: honest named refusal, never claimed --- */
  for (const ext of ['cbr','cb7','chm','xps','oxps','lit','pdb','doc','kfx']) {
    await rejects(BI.parseBook('libro.' + ext, enc('contenido'), inflate),
      /not supported yet/, 'parked ' + ext + ' honest refusal');
  }
  assert.strictEqual(BI.limitForFile('a.m4b'), BI.LIMITS.audioBytes);
  assert.strictEqual(BI.limitForFile('a.zip'), BI.LIMITS.archiveBytes);
  assert.strictEqual(BI.limitForFile('a.epub'), BI.LIMITS.fileBytes);
  console.log('ok - parked formats honest refusal + per-format limits');

  /* Oversized + fuzz: never hang, always a clean Error */
  await rejects(BI.parseBook('big.rtf', new Uint8Array(BI.LIMITS.fileBytes + 1), inflate),
    /import limit/, 'oversized RTF');
  let seed = 42;
  const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  for (const ext of ['mobi', 'rtf', 'fb2', 'txt', 'epub']) {
    for (let k = 0; k < 20; k++) {
      const junk = new Uint8Array(200 + Math.floor(rnd() * 2000));
      for (let i = 0; i < junk.length; i++) junk[i] = Math.floor(rnd() * 256);
      if (ext === 'mobi' && junk.length > 68) junk.set(enc('BOOKMOBI'), 60);
      const t0 = Date.now();
      try { await BI.parseBook('fuzz.' + ext, junk, inflate); }
      catch (e) { assert.ok(e instanceof Error); }
      assert.ok(Date.now() - t0 < 2000, 'fuzz ' + ext + ' too slow');
    }
  }
  console.log('ok - oversized + malformed fuzz bounded');

  /* Picker path regression guard: the change handler must copy
     the live FileList BEFORE clearing the input (clearing empties
     the list). The DOM behaviour itself is harness-proven. */
  const appSrc = require('fs').readFileSync(__dirname + '/app/app.js', 'utf8');
  const handler = appSrc.slice(appSrc.indexOf("input.addEventListener('change'"));
  const sliceAt = handler.indexOf('Array.prototype.slice.call(input.files');
  const clearAt = handler.indexOf("input.value = ''");
  assert.ok(sliceAt !== -1 && clearAt !== -1 && sliceAt < clearAt,
    'picker slices FileList before clearing input');
  console.log('ok - picker FileList slice-before-clear guard');

  /* Share-target cap: files past 20 must be counted rejected,
     never silently sliced away. Manifest must offer .fb2.zip as
     a file handler and .djv in the share target. */
  const fs = require('fs');
  const swSrc = fs.readFileSync(__dirname + '/app/sw.js', 'utf8');
  assert.ok(swSrc.includes('files.length >= MAX_FILES'),
    'SW share counts files past the cap as rejected');
  assert.ok(!swSrc.includes('.slice(0, 20)'),
    'SW share does not silently slice past 20 files');
  const manifest = JSON.parse(
    fs.readFileSync(__dirname + '/app/manifest.webmanifest', 'utf8'));
  const handlerExts = Object.values(
    manifest.file_handlers[0].accept).flat();
  assert.ok(handlerExts.includes('.fb2.zip'),
    'manifest file_handlers include .fb2.zip');
  assert.ok(manifest.share_target.params.files[0].accept.includes('.djv'),
    'manifest share_target includes .djv');
  console.log('ok - SW share cap counted + manifest fb2.zip/djv');

  console.log('\nAll book-format checks passed.');
})().catch(e => { console.error(e); process.exit(1); });

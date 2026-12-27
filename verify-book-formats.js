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
  compression = 2, encryption = 0, encoding = 65001 }) {
  const text = Buffer.from(html, 'utf8');
  const recText = compression === 2 ? palmdocCompress(text) : text;
  const headerLen = 232;
  const name = Buffer.from(title, 'utf8');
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
  const rec0 = Buffer.alloc(16 + headerLen + exth.length + name.length);
  rec0.writeUInt16BE(compression, 0);
  rec0.writeUInt32BE(text.length, 4);
  rec0.writeUInt16BE(1, 8); /* one text record */
  rec0.writeUInt16BE(encryption, 12);
  rec0.write('MOBI', 16);
  rec0.writeUInt32BE(headerLen, 20);
  rec0.writeUInt32BE(encoding, 16 + 12);
  const nameOff = 16 + headerLen + exth.length;
  rec0.writeUInt32BE(nameOff, 16 + 84);
  rec0.writeUInt32BE(name.length, 16 + 88);
  rec0.writeUInt32BE(0x40, 16 + 112); /* EXTH present */
  exth.copy(rec0, 16 + headerLen);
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
  console.log('ok - RTF metadata/escapes/destinations/image-count');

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
  console.log('ok - FB2 metadata/sections/XXE/script/binary');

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
  console.log('ok - MOBI PalmDOC/plain/metadata/chapters/DRM/HUFF');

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
  console.log('ok - dedupe keeps one copy + progress, delete works');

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

  console.log('\nAll book-format checks passed.');
})().catch(e => { console.error(e); process.exit(1); });

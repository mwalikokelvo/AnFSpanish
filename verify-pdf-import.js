/* Verifier: PDF personal-book-import core (app/book-import.js pure
   cleanup/classification/pairing over injected pdf.js extraction)
   plus the vendored-engine pin and loading rules.
   Synthetic original fixtures only — no real book text, ever.
   Run: node verify-pdf-import.js */
'use strict';
const assert = require('assert');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const BI = require('./app/book-import.js');

let checks = 0;
function ok(cond, msg) { checks++; assert.ok(cond, msg); console.log('ok - ' + msg); }

/* One extracted page from plain lines, top line first. */
function page(num, lines, opts) {
  opts = opts || {};
  const height = opts.height || 792, width = opts.width || 612;
  let y = opts.topY || 680;
  const items = [];
  lines.forEach(line => {
    if (typeof line === 'object') { items.push(line); return; }
    items.push({ str: line, transform: [12, 0, 0, 12, opts.x || 72, y],
      width: line.length * 6, height: 12, hasEOL: true });
    y -= opts.leading || 18;
  });
  return { page: num, width, height, items };
}
const ES_FILL = 'La casa de la colina es grande y el jardín tiene flores de muchos colores.';
const EN_FILL = 'The house on the hill is big and the garden has flowers of many colors.';

(async () => {
  /* line grouping: order, x-gap spaces, hasEOL */
  const grouped = BI.pdfPageLines({ page: 1, width: 612, height: 792, items: [
    { str: 'mundo', transform: [12, 0, 0, 12, 140, 700], width: 36, height: 12, hasEOL: true },
    { str: 'Hola', transform: [12, 0, 0, 12, 72, 700], width: 30, height: 12, hasEOL: false },
    { str: 'Otra línea aquí', transform: [12, 0, 0, 12, 72, 680], width: 90, height: 12, hasEOL: true }
  ] });
  assert.deepStrictEqual(grouped.map(l => l.text), ['Hola mundo', 'Otra línea aquí']);
  ok(true, 'line grouping sorts by position and inserts gap spaces');

  /* two-column page reads left column, then right */
  const colItems = [];
  for (let i = 0; i < 12; i++) {
    colItems.push({ str: 'Izquierda ' + i + ' de la casa grande',
      transform: [12, 0, 0, 12, 60, 700 - i * 18], width: 180, height: 12, hasEOL: true });
    colItems.push({ str: 'Derecha ' + i + ' de la casa grande',
      transform: [12, 0, 0, 12, 340, 700 - i * 18], width: 180, height: 12, hasEOL: true });
  }
  const cols = BI.pdfPageLines({ page: 1, width: 612, height: 792, items: colItems });
  ok(cols[0].text.startsWith('Izquierda 0') && cols[11].text.startsWith('Izquierda 11') &&
     cols[12].text.startsWith('Derecha 0'), 'two-column page reads column-wise');

  /* classification */
  assert.strictEqual(BI.classifySentence(ES_FILL), 'es');
  assert.strictEqual(BI.classifySentence(EN_FILL), 'en');
  assert.strictEqual(BI.classifySentence('Ana corre.'), 'unknown');
  ok(true, 'ES/EN/unknown classification');

  /* bilingual alternating pairing >=95% on a 40-pair fixture */
  const pairs = [];
  for (let i = 1; i <= 40; i++) {
    pairs.push('La casa número ' + i + ' es grande y tranquila.');
    pairs.push('House number ' + i + ' is big and quiet.');
  }
  const paired = BI.pairSentences(pairs);
  const good = paired.filter((s, i) => s && typeof s === 'object' && s.en &&
    s.es === pairs[i * 2] && s.en === pairs[i * 2 + 1]).length;
  ok(paired.length === 40 && good / 40 >= 0.95,
    'alternating ES/EN pairing ' + good + '/40 (>=95%)');

  /* no stable pattern: English lines labelled, never paired/glossed as ES */
  const mixed = BI.pairSentences([ES_FILL, ES_FILL, EN_FILL, ES_FILL]);
  ok(typeof mixed[0] === 'string' && mixed[2].lang === 'en' && !mixed[2].en,
    'unpaired English line labelled lang=en, Spanish stays a string');

  /* header/footer/page-number strip; a once-only margin line survives */
  const hfPages = [];
  for (let n = 1; n <= 10; n++) {
    const lines = [
      { str: 'Mi novela sintética', transform: [10, 0, 0, 10, 72, 750],
        width: 120, height: 10, hasEOL: true },
      ES_FILL, ES_FILL, ES_FILL,
      { str: String(n), transform: [10, 0, 0, 10, 300, 30],
        width: 8, height: 10, hasEOL: true }
    ];
    if (n === 1) lines.splice(1, 0,
      { str: 'Dedicatoria especial para la familia',
        transform: [10, 0, 0, 10, 72, 735], width: 200, height: 10, hasEOL: true });
    hfPages.push(page(n, lines));
  }
  const hfBook = BI.bookFromPdfPages({ title: 'Sintética', pages: hfPages });
  const hfText = hfBook.chapters.flatMap(c => c.sentences.map(BI.sentenceText)).join(' ');
  ok(!/Mi novela sintética/.test(hfText), 'running header stripped');
  ok(/Dedicatoria especial/.test(hfText), 'once-only margin line kept');
  ok(!/(^|\s)\d+(\s|$)/.test(hfText.replace(/número \d+/g, '')),
    'standalone page numbers stripped');

  /* de-hyphenation */
  const hyph = BI.bookFromPdfPages({ title: 'H', pages: [page(1, [
    'La pala-', 'bra bonita está en el libro de la casa grande.',
    ES_FILL, ES_FILL, ES_FILL])] });
  const hyphText = hyph.chapters.flatMap(c => c.sentences.map(BI.sentenceText)).join(' ');
  ok(/La palabra bonita/.test(hyphText), 'end-of-line hyphen rejoined');

  /* chapters from outline */
  const outlinePages = [1, 2, 3, 4].map(n =>
    page(n, [ES_FILL, EN_FILL, ES_FILL, EN_FILL, ES_FILL, EN_FILL]));
  const outlineBook = BI.bookFromPdfPages({ title: 'O', pages: outlinePages,
    outline: [{ title: 'Capítulo uno', page: 1 }, { title: 'Capítulo dos', page: 3 }] });
  assert.deepStrictEqual(outlineBook.chapters.map(c => c.title),
    ['Capítulo uno', 'Capítulo dos']);
  ok(outlineBook.pairedSentences >= 10, 'outline chapters + bilingual pairing in book');

  /* chapters from headings, no outline */
  const headingBook = BI.bookFromPdfPages({ title: 'H2', pages: [
    page(1, ['Capítulo 1', ES_FILL, ES_FILL, ES_FILL]),
    page(2, ['Capítulo 2', ES_FILL, ES_FILL, ES_FILL])] });
  assert.deepStrictEqual(headingBook.chapters.map(c => c.title),
    ['Capítulo 1', 'Capítulo 2']);
  ok(true, 'heading chapters without outline');

  /* no outline/headings: page chunks */
  const chunkPages = [];
  for (let n = 1; n <= 25; n++) chunkPages.push(page(n, [ES_FILL, ES_FILL, ES_FILL]));
  const chunkBook = BI.bookFromPdfPages({ title: 'C', pages: chunkPages });
  assert.deepStrictEqual(chunkBook.chapters.map(c => c.title),
    ['Pages 1–20', 'Pages 21–25']);
  ok(true, 'page-chunk chapters when no outline or headings');

  /* scanned/image-only: honest failure, no OCR claim */
  await assert.rejects(async () => BI.bookFromPdfPages({ title: 'S',
    pages: [page(1, []), page(2, []), page(3, [])] }),
    /no text layer \(it looks scanned\)\. OCR is not/, 'scanned PDF fails honestly');
  ok(true, 'scanned PDF honest failure');

  /* partial text: imports with a textless-page count */
  const partial = BI.bookFromPdfPages({ title: 'P', pages: [
    page(1, [ES_FILL, ES_FILL, ES_FILL]), page(2, []),
    page(3, [ES_FILL, ES_FILL, ES_FILL])] });
  ok(partial.textlessPages === 1 && partial.totalPages === 3,
    'partial text imports with textless-page warning count');

  /* caps */
  await assert.rejects(async () => BI.bookFromPdfPages({ title: 'X',
    pages: Array.from({ length: 2001 }, (_, i) => page(i + 1, [])) }),
    /2000 page import limit/, 'page cap');
  ok(true, 'page cap 2000');
  await assert.rejects(async () => BI.bookFromPdfPages({ title: 'X',
    pages: [{ page: 1, width: 612, height: 792,
      items: Array.from({ length: BI.LIMITS.pdfItemsPerPage + 1 },
        () => ({ str: 'x', transform: [12, 0, 0, 12, 72, 700], width: 6, height: 12 })) }] }),
    /more text fragments/, 'per-page item cap');
  ok(true, 'per-page item cap');

  /* parseBook routing: no engine -> honest unavailable; injected -> book */
  await assert.rejects(
    BI.parseBook('novela.pdf', new TextEncoder().encode('%PDF-1.7 fake')),
    /PDF import is unavailable in this build/, 'no-engine PDF refusal');
  ok(true, 'PDF without injected engine refuses honestly (single-file)');
  await assert.rejects(
    BI.parseBook('novela.pdf', new TextEncoder().encode('not a pdf')),
    /damaged \(it does not start like a PDF\)/, 'damaged pdf');
  ok(true, 'damaged .pdf rejected by magic bytes');
  const viaExtractor = await BI.parseBook('sintetica.pdf',
    new TextEncoder().encode('%PDF-1.7 fake'), null, {
      pdfExtractor: async () => ({ title: 'Sintética', author: 'Autor Sintético',
        pages: [page(1, [ES_FILL, EN_FILL, ES_FILL, EN_FILL, ES_FILL, EN_FILL])],
        outline: [] })
    });
  ok(viaExtractor.format === 'PDF' && viaExtractor.author === 'Autor Sintético' &&
     viaExtractor.chapters[0].sentences[0].en === EN_FILL,
    'parseBook PDF via injected extractor, paired sentence shape');
  /* stored shape survives the store round-trip (objects included) */
  const store = BI.makeStore(BI.memoryAdapter());
  const meta = await store.save(viaExtractor);
  const got = await store.get(meta.id);
  assert.deepStrictEqual(got.chapters, viaExtractor.chapters);
  ok(true, 'paired {es,en} sentences survive storage round-trip');

  /* classification: accented name must not outvote English */
  ok(BI.classifySentence('María is here.') !== 'es',
    'María is here is not confidently Spanish');
  ok(BI.classifySentence('José went home.') !== 'es',
    'José went home is not confidently Spanish');
  ok(BI.classifySentence('José corrió rápido.') === 'es',
    'accented Spanish without English evidence stays Spanish');
  ok(BI.classifySentence(ES_FILL + ' ' + EN_FILL) === 'mixed',
    'merged ES+EN line classified mixed, never glossed as Spanish');
  const mixedLine = BI.pairSentences([ES_FILL + ' ' + EN_FILL]);
  ok(mixedLine[0].lang === 'mixed', 'mixed line labelled lang=mixed');

  /* paragraph-alternating bilingual blocks of equal count pair up */
  const paraPairs = BI.pairParagraphs([
    ['La casa es grande y tranquila.', 'El jardín tiene flores de colores.'],
    ['The house is big and quiet.', 'The garden has colored flowers.'],
    ['La puerta de la casa es azul.', 'La ventana mira al jardín verde.'],
    ['The door of the house is blue.', 'The window looks at the green garden.']
  ]);
  ok(paraPairs.length === 4 && paraPairs.every(s => s.en) &&
     paraPairs[0].en.startsWith('The house') &&
     paraPairs[3].es.startsWith('La ventana'),
    'paragraph-alternating ES/EN blocks pair sentence-by-sentence');
  /* unequal paragraph counts do not pair; English stays labelled */
  const unequalParas = BI.pairParagraphs([
    ['La casa es grande y tranquila.', 'El jardín tiene flores de colores.'],
    ['The house is big and quiet.'],
    ['La puerta de la casa es azul.', 'La ventana mira al jardín verde.'],
    ['The door of the house is blue.']
  ]);
  ok(!unequalParas.some(s => s && s.en) &&
     unequalParas.some(s => s && s.lang === 'en'),
    'unequal paragraph blocks never silently pair');
  /* same, through a whole book with paragraph gaps */
  function paraPage(num, paras) {
    let y = 700; const items = [];
    paras.forEach(lines => {
      lines.forEach(line => {
        items.push({ str: line, transform: [12, 0, 0, 12, 72, y],
          width: line.length * 6, height: 12, hasEOL: true });
        y -= 18;
      });
      y -= 30; /* paragraph gap */
    });
    return { page: num, width: 612, height: 792, items };
  }
  const paraBook = BI.bookFromPdfPages({ title: 'Párrafos', pages: [paraPage(1, [
    ['La casa es grande y tranquila.', 'El jardín tiene flores de colores.'],
    ['The house is big and quiet.', 'The garden has colored flowers.'],
    ['La puerta de la casa es azul.', 'La ventana mira al jardín verde.'],
    ['The door of the house is blue.', 'The window looks at the green garden.']
  ])] });
  ok(paraBook.pairedSentences === 4,
    'paragraph-alternating book pairs 4 sentences (got ' +
    paraBook.pairedSentences + ')');

  /* unequal side-by-side columns: gutter off-centre, no merging */
  const unequalItems = [];
  for (let i = 0; i < 10; i++) {
    unequalItems.push({ str: 'La casa grande de la colina ' + i + ' es tranquila',
      transform: [12, 0, 0, 12, 50, 700 - i * 18], width: 330, height: 12, hasEOL: true });
    unequalItems.push({ str: 'The big house ' + i,
      transform: [12, 0, 0, 12, 420, 700 - i * 18], width: 130, height: 12, hasEOL: true });
  }
  const unequalCols = BI.pdfPageLines(
    { page: 1, width: 612, height: 792, items: unequalItems });
  ok(unequalCols.length === 20 &&
     unequalCols.slice(0, 10).every(l => l.text.startsWith('La casa')) &&
     unequalCols.slice(10).every(l => l.text.startsWith('The big')),
    'unequal columns read column-wise, never merged ES+EN');

  /* running head on 3 of 20 pages (<30%) still stripped */
  const rhPages = [];
  for (let n = 1; n <= 20; n++) {
    const lines = [ES_FILL, ES_FILL, ES_FILL];
    if (n <= 3) lines.unshift({ str: 'Revista sintética semanal',
      transform: [10, 0, 0, 10, 72, 750], width: 140, height: 10, hasEOL: true });
    rhPages.push(page(n, lines));
  }
  const rhBook = BI.bookFromPdfPages({ title: 'R', pages: rhPages });
  const rhText = rhBook.chapters.flatMap(c => c.sentences.map(BI.sentenceText)).join(' ');
  ok(!/Revista sintética/.test(rhText),
    'running head repeating on 3 pages stripped even under 30%');

  /* outline: two chapters starting on the same page both kept */
  const samePage = BI.bookFromPdfPages({ title: 'SP', pages: [
    page(1, ['Capítulo uno', ES_FILL, ES_FILL, 'Capítulo dos', ES_FILL, ES_FILL]),
    page(2, [ES_FILL, ES_FILL, ES_FILL])
  ], outline: [
    { title: 'Capítulo uno', page: 1 },
    { title: 'Capítulo dos', page: 1 },
    { title: 'Capítulo dos', page: 1 } /* exact dupe dropped */
  ] });
  assert.deepStrictEqual(samePage.chapters.map(c => c.title),
    ['Capítulo uno', 'Capítulo dos']);
  ok(samePage.chapters[0].sentences.length === 2 &&
     samePage.chapters[1].sentences.length >= 4,
    'same-page outline chapters kept and split at the heading');

  /* short genuine PDF is not called scanned */
  const shortBook = BI.bookFromPdfPages({ title: 'Corto', pages: [
    page(1, ['La luna sale sobre la casa.', 'El río canta en la noche.'])
  ] });
  ok(shortBook.chapters[0].sentences.length === 2,
    'short genuine PDF (<200 chars, 1 page) imports, not scanned');

  /* extractor shape: pages pre-converted to lines are accepted */
  const linesBook = BI.bookFromPdfPages({ title: 'Líneas', pages: [{
    page: 1, width: 612, height: 792,
    lines: [0, 1, 2].map(i => ({ text: ES_FILL, x: 72, y: 700 - i * 18,
      width: 300, height: 12, page: 1 }))
  }] });
  ok(linesBook.chapters[0].sentences.length === 3,
    'pre-converted lines pages import (raw items dropped upstream)');

  /* columns: full-width title kept in y-order, never dropped */
  const titleColItems = [{ str: 'Título ancho de la página entera',
    transform: [14, 0, 0, 14, 60, 740], width: 480, height: 14, hasEOL: true }];
  for (let i = 0; i < 10; i++) {
    titleColItems.push({ str: 'Izquierda ' + i + ' de la casa grande',
      transform: [12, 0, 0, 12, 60, 700 - i * 18], width: 180, height: 12, hasEOL: true });
    titleColItems.push({ str: 'Derecha ' + i + ' de la casa grande',
      transform: [12, 0, 0, 12, 340, 700 - i * 18], width: 180, height: 12, hasEOL: true });
  }
  const titleCols = BI.pdfPageLines(
    { page: 1, width: 612, height: 792, items: titleColItems });
  ok(titleCols.length === 21 &&
     titleCols[0].text.startsWith('Título ancho') &&
     titleCols[1].text.startsWith('Izquierda 0') &&
     titleCols[11].text.startsWith('Derecha 0'),
    'full-width line kept before columns, nothing dropped');

  /* word-level single-column page is never false-split */
  const wordItems = [];
  for (let r = 0; r < 12; r++) {
    let x = 60;
    ['La', 'casa', 'grande', 'de', 'la', 'colina', 'es', 'muy',
     'tranquila', 'y', 'bonita', 'siempre'].forEach(w => {
      wordItems.push({ str: w, transform: [12, 0, 0, 12, x, 700 - r * 18],
        width: w.length * 6, height: 12, hasEOL: false });
      x += w.length * 6 + 7;
    });
    wordItems[wordItems.length - 1].hasEOL = true;
  }
  const wordLines = BI.pdfPageLines(
    { page: 1, width: 612, height: 792, items: wordItems });
  ok(wordLines.length === 12 &&
     wordLines.every(l => l.text ===
       'La casa grande de la colina es muy tranquila y bonita siempre'),
    'word-level single-column page reads in line order, no false split');

  /* mixed lines are never paired as a translation */
  const mixedPair = BI.pairSentences([
    ES_FILL, ES_FILL + ' ' + EN_FILL,
    ES_FILL, ES_FILL + ' ' + EN_FILL,
    ES_FILL, ES_FILL + ' ' + EN_FILL]);
  ok(!mixedPair.some(s => s && s.en) &&
     mixedPair.filter(s => s && s.lang === 'mixed').length === 3,
    'mixed line never paired as translation (sentence level)');
  const mixedPara = BI.pairParagraphs([
    ['La casa es grande y tranquila.', 'El jardín tiene flores de colores.'],
    [ES_FILL + ' ' + EN_FILL, ES_FILL + ' ' + EN_FILL],
    ['La puerta de la casa es azul.', 'La ventana mira al jardín verde.'],
    [ES_FILL + ' ' + EN_FILL, ES_FILL + ' ' + EN_FILL]
  ]);
  ok(!mixedPara.some(s => s && s.en),
    'mixed paragraph never paired as translation (paragraph level)');

  /* same-page outline: printed numbering vs outline titles */
  const numbered = BI.bookFromPdfPages({ title: 'N', pages: [
    page(1, ['1. Uno', ES_FILL, ES_FILL, '2. Dos', ES_FILL, ES_FILL]),
    page(2, [ES_FILL, ES_FILL, ES_FILL])
  ], outline: [{ title: 'Uno', page: 1 }, { title: 'Dos', page: 1 }] });
  assert.deepStrictEqual(numbered.chapters.map(c => c.title), ['Uno', 'Dos']);
  ok(numbered.chapters[0].sentences.length === 2 &&
     numbered.chapters[1].sentences.length === 5,
    'same-page outline matches numbered headings, split once');
  /* same-page heading not found: page assigned once, no duplication */
  const noHeading = BI.bookFromPdfPages({ title: 'NH', pages: [
    page(1, [ES_FILL, ES_FILL, ES_FILL]),
    page(2, [ES_FILL, ES_FILL, ES_FILL])
  ], outline: [{ title: 'Uno', page: 1 }, { title: 'Dos', page: 1 }] });
  const nhTotal = noHeading.chapters.reduce(
    (n, c) => n + c.sentences.length, 0);
  ok(nhTotal === 6 && noHeading.chapters[0].sentences.length === 3,
    'same-page heading missing: page assigned once, no duplication');

  /* short genuine 4-page PDF under 200 chars, text on every page */
  const short4 = BI.bookFromPdfPages({ title: 'Corto4', pages: [1, 2, 3, 4].map(n =>
    page(n, ['La luna sale sobre la casa tranquila.'])) });
  ok(short4.chapters.length >= 1,
    'short 4-page PDF with per-page text is not called scanned');

  /* running head: 2 pages is not enough; body repeats do not count */
  const rh2 = BI.bookFromPdfPages({ title: 'RH2', pages: [1, 2].map(n =>
    page(n, [{ str: 'Revista sintética semanal',
      transform: [10, 0, 0, 10, 72, 750], width: 140, height: 10, hasEOL: true },
      ES_FILL, ES_FILL, ES_FILL])) });
  ok(/Revista sintética/.test(
    rh2.chapters.flatMap(c => c.sentences.map(BI.sentenceText)).join(' ')),
    'margin line on only 2 pages is not stripped as running head');

  /* narrow right gloss column: empty margin must not win */
  const glossItems = [];
  for (let i = 0; i < 10; i++) {
    glossItems.push({ str: 'La casa grande de la colina ' + i,
      transform: [12, 0, 0, 12, 60, 700 - i * 18], width: 200, height: 12, hasEOL: true });
    glossItems.push({ str: 'house ' + i,
      transform: [12, 0, 0, 12, 340, 700 - i * 18], width: 60, height: 12, hasEOL: true });
  }
  const glossCols = BI.pdfPageLines(
    { page: 1, width: 612, height: 792, items: glossItems });
  ok(glossCols.length === 20 &&
     glossCols.slice(0, 10).every(l => l.text.startsWith('La casa')) &&
     glossCols.slice(10).every(l => l.text.startsWith('house')),
    'narrow gloss column split at real gutter, not empty margin');
  /* indented columns with margins both sides */
  const indentedItems = [];
  for (let i = 0; i < 8; i++) {
    indentedItems.push({ str: 'Izquierda ' + i + ' de la casa',
      transform: [12, 0, 0, 12, 150, 700 - i * 18], width: 170, height: 12, hasEOL: true });
    indentedItems.push({ str: 'Derecha ' + i + ' de la casa',
      transform: [12, 0, 0, 12, 380, 700 - i * 18], width: 150, height: 12, hasEOL: true });
  }
  const indentedCols = BI.pdfPageLines(
    { page: 1, width: 612, height: 792, items: indentedItems });
  ok(indentedCols.length === 16 &&
     indentedCols[0].text.startsWith('Izquierda 0') &&
     indentedCols[8].text.startsWith('Derecha 0'),
    'indented columns read column-wise');
  /* 4-row column block still splits */
  const fourRowItems = [];
  for (let i = 0; i < 4; i++) {
    fourRowItems.push({ str: 'Izquierda ' + i + ' de la casa grande',
      transform: [12, 0, 0, 12, 60, 700 - i * 18], width: 180, height: 12, hasEOL: true });
    fourRowItems.push({ str: 'Derecha ' + i + ' de la casa grande',
      transform: [12, 0, 0, 12, 340, 700 - i * 18], width: 180, height: 12, hasEOL: true });
  }
  const fourRows = BI.pdfPageLines(
    { page: 1, width: 612, height: 792, items: fourRowItems });
  ok(fourRows.length === 8 && fourRows[4].text.startsWith('Derecha 0'),
    '4-row columns still split');

  /* outline heading diacritics fold */
  const folded = BI.bookFromPdfPages({ title: 'F', pages: [
    page(1, ['Introducción', ES_FILL, ES_FILL, 'Capítulo final', ES_FILL, ES_FILL]),
    page(2, [ES_FILL, ES_FILL, ES_FILL])
  ], outline: [
    { title: 'Introduccion', page: 1 }, { title: 'Capitulo final', page: 1 }] });
  assert.deepStrictEqual(folded.chapters.map(c => c.title),
    ['Introduccion', 'Capitulo final']);
  ok(folded.chapters[0].sentences.length === 2,
    'outline heading search folds diacritics');

  /* timing: many crossing lines + columns stays linear-ish */
  const crossItems = [];
  for (let i = 0; i < 2000; i++) {
    crossItems.push({ str: 'Izquierda ' + i + ' de la casa grande y tranquila',
      transform: [12, 0, 0, 12, 60, 7000 - i * 18], width: 180, height: 12, hasEOL: true });
    crossItems.push({ str: 'Derecha ' + i + ' de la casa grande y tranquila',
      transform: [12, 0, 0, 12, 340, 7000 - i * 18], width: 180, height: 12, hasEOL: true });
    if (i % 20 === 0) crossItems.push({ str: 'Sección ' + i,
      transform: [12, 0, 0, 12, 60, 7009 - i * 18], width: 460, height: 12, hasEOL: true });
  }
  let t0 = Date.now();
  const crossLines = BI.pdfPageLines(
    { page: 1, width: 612, height: 8000, items: crossItems });
  const crossMs = Date.now() - t0;
  ok(crossLines.length === 4100 && crossMs < 2000,
    'crossing-band partition linear-ish (' + crossMs + 'ms)');
  /* timing: many outline chapters over many pages */
  const manyPages = [], manyOutline = [];
  for (let n = 1; n <= 200; n++) {
    manyPages.push(page(n, ['Capítulo ' + n, ES_FILL, ES_FILL, ES_FILL]));
    manyOutline.push({ title: 'Capítulo ' + n, page: n });
  }
  t0 = Date.now();
  const manyBook = BI.bookFromPdfPages(
    { title: 'Muchos', pages: manyPages, outline: manyOutline });
  const outlineMs = Date.now() - t0;
  ok(manyBook.chapters.length === 200 && outlineMs < 2000,
    'outline heading search precomputed (' + outlineMs + 'ms)');

  /* prototype keys are content, not Object.prototype: a standalone
     "Constructor" outline heading and a "Constructor" running head */
  const ctorBook = BI.bookFromPdfPages({ title: 'Ctor', pages: [
    page(1, ['Constructor', ES_FILL, ES_FILL]),
    page(2, [ES_FILL, ES_FILL, ES_FILL])
  ], outline: [{ title: 'Constructor', page: 1 }] });
  ok(ctorBook.chapters[0].title === 'Constructor' &&
     ctorBook.chapters[0].sentences.length === 5,
    'standalone Constructor heading indexed, no prototype crash');
  const ctorMargin = BI.bookFromPdfPages({ title: 'CtorM',
    pages: [1, 2, 3, 4].map(n => page(n, [
      { str: 'Constructor', transform: [10, 0, 0, 10, 72, 750],
        width: 70, height: 10, hasEOL: true },
      ES_FILL, ES_FILL, ES_FILL])) });
  ok(!/Constructor/.test(
    ctorMargin.chapters.flatMap(c => c.sentences.map(BI.sentenceText)).join(' ')),
    'margin Constructor counted and stripped as running head');

  /* ñ stays distinct from n in outline heading matching */
  const enye = BI.bookFromPdfPages({ title: 'Eñe', pages: [
    page(1, ['Año nuevo', ES_FILL, ES_FILL, 'Ano nuevo', ES_FILL, ES_FILL]),
    page(2, [ES_FILL, ES_FILL, ES_FILL])
  ], outline: [{ title: 'Ano nuevo', page: 1 }] });
  assert.deepStrictEqual(enye.chapters.map(c => c.title),
    ['Inicio', 'Ano nuevo']);
  ok(enye.chapters[1].sentences.length === 5,
    'outline Ano does not match printed Año (ñ not folded to n)');
  const enyeMatch = BI.bookFromPdfPages({ title: 'Eñe2', pages: [
    page(1, ['An\u0303o nuevo', ES_FILL, ES_FILL]),
    page(2, [ES_FILL, ES_FILL, ES_FILL])
  ], outline: [{ title: 'Año nuevo', page: 1 }] });
  ok(enyeMatch.chapters.length === 1 &&
     enyeMatch.chapters[0].title === 'Año nuevo',
    'outline Año matches decomposed printed Año');

  /* timing: 400-page single outline chapter, indent-style (no
     paragraph gaps) — one giant block must stay linear */
  const longPages = [];
  for (let n = 1; n <= 400; n++) {
    const lines = [];
    for (let i = 0; i < 40; i++) {
      lines.push({ text: ES_FILL, x: i % 10 === 0 ? 90 : 72,
        y: 720 - i * 16, width: 400, height: 12, page: n });
    }
    longPages.push({ page: n, width: 612, height: 792, lines });
  }
  t0 = Date.now();
  const longBook = BI.bookFromPdfPages({ title: 'Largo', pages: longPages,
    outline: [{ title: 'Capítulo único', page: 1 }] });
  const longMs = Date.now() - t0;
  const longSents = longBook.chapters.reduce(
    (n, c) => n + c.sentences.length, 0);
  ok(longSents === 16000 && longMs < 2000,
    '400pp single-chapter no-gap block linear (' + longMs + 'ms)');

  /* vendored engine pin: files, hashes, licence, loading rules */
  const vendor = path.join(__dirname, 'app/vendor/pdfjs-6.5.438');
  const pins = {
    'pdf.min.mjs': '3a88402882cfa3e7e72c2c9b5149f52f0f88baf1c5b62aa11a41abdbc2072440',
    'pdf.worker.min.mjs': '1e64c8240e54735ec5913b37acd5134747799cb8c6bb3777c70adbc01232d2aa'
  };
  for (const [file, sha] of Object.entries(pins)) {
    const data = fs.readFileSync(path.join(vendor, file));
    assert.strictEqual(crypto.createHash('sha256').update(data).digest('hex'), sha, file);
  }
  ok(fs.existsSync(path.join(vendor, 'LICENSE')), 'vendored pdf.js hashes pinned + LICENSE shipped');
  const sw = fs.readFileSync(path.join(__dirname, 'app/sw.js'), 'utf8');
  const precache = sw.slice(sw.indexOf('var PRECACHE'), sw.indexOf('];', sw.indexOf('var PRECACHE')));
  ok(!/vendor|pdfjs/.test(precache) && /anf-spanish-pdf/.test(sw),
    'PDF engine absent from SW precache, cache-first preserved cache present');
  const appJs = fs.readFileSync(path.join(__dirname, 'app/app.js'), 'utf8');
  ok(!/vendor\/pdfjs/.test(appJs.slice(appJs.indexOf('GRADED_OFFLINE_CORE'),
      appJs.indexOf('];', appJs.indexOf('GRADED_OFFLINE_CORE')))),
    'PDF engine absent from offline CORE list');
  ok(/enableXfa: false/.test(appJs) && /disableFontFace: true/.test(appJs) &&
     /workerPort/.test(appJs) && !/getDocument\([^)]*isEvalSupported/.test(appJs),
    'extraction-only flags + workerPort (no main-thread fallback)');
  /* poisoned-cache shape/eviction rules (static: extractPdf is
     browser-only, so pin the loader contract in source) */
  ok(/typeof pdfjs\.GlobalWorkerOptions !== 'object'/.test(appJs) &&
     /typeof pdfjs\.GlobalWorkerOptions !== 'function'/.test(appJs) &&
     /Array\.isArray\(pdfjs\.GlobalWorkerOptions\)/.test(appJs),
    'GlobalWorkerOptions validated object-or-class, not a primitive');
  ok(/typeof loadingTask\.promise\.then !== 'function'/.test(appJs) &&
     /typeof loadingTask\.destroy !== 'function'/.test(appJs),
    'loading-task shape validated (promise + destroy)');
  const setupAt = appJs.indexOf('pdfjs.GlobalWorkerOptions.workerSrc');
  const setupSlice = appJs.slice(setupAt - 200, setupAt);
  ok(/try \{/.test(setupSlice) &&
     /throw engineStartError\(\)/.test(
       appJs.slice(setupAt, appJs.indexOf('return guard(loadingTask.promise)'))),
    'getDocument setup wrapped as could-not-start');
  const evictLine = (appJs.match(/var engineStartFailed[\s\S]*?;/) || [''])[0];
  ok(/does not match the Worker version/.test(evictLine) &&
     !/password|damaged/i.test(evictLine),
    'version mismatch evicts; damaged/password never evict');
  const single = fs.readFileSync(path.join(__dirname, 'build-single-file.py'), 'utf8');
  ok(/__ANF_SINGLE_FILE__/.test(single) && !/vendor.*read_text|read_text.*vendor/.test(single),
    'single-file build flags PDF unavailable, does not inline engine');

  console.log('\nAll ' + checks + ' PDF import checks passed.');
})().catch(e => { console.error(e); process.exit(1); });

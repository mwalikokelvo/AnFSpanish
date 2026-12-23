#!/usr/bin/env node
'use strict';
/* Exercise the shipped card renderer with real story/word-count data and
   synthetic UI/storage adapters, without opening, downloading, or saving anything. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const app = read('app/app.js');
const begin = app.indexOf('  function renderGraded(wrap) {');
const end = app.indexOf('  /* One continue card', begin);
assert.ok(begin >= 0 && end > begin);
class Element {
  constructor(tag, className, text) {
    this.tag = tag; this.className = className; this.text = text || '';
    this.children = []; this.attrs = {}; this.listeners = {}; this.style = {};
  }
  appendChild(child) { this.children.push(child); return child; }
  setAttribute(name, value) { this.attrs[name] = value; }
  addEventListener(name, handler) { this.listeners[name] = handler; }
  get textContent() { return this.text + this.children.map(c => c.textContent).join(''); }
}
const actions = [];
const saved = {'mercado-manana': {level: 'B1'}};
const ctx = {
  GRADED_LEVELS: ['A1', 'A2', 'B1'], NOVEL_CHAPTERS: [], SERIES: null,
  el: (...args) => new Element(...args), gradedSaved: () => saved,
  renderNovel: () => {}, vocabLines: () => {},
  fillGradedOffline(slot, title) { actions.push(['offline-slot', slot.className, title]); },
  vocabLevel(collection, level) { return ctx.ANF_VOCAB_REPORT[collection].levels[level]; },
  vocabNum: count => Number(count).toLocaleString('en-US'),
  storyProgress: () => ({sentence: 0}), gradedPseudo: (st, level) => ({st, level}),
  openGraded(st, level) { actions.push(['open', st.id, level]); }
};
vm.createContext(ctx);
vm.runInContext(read('app/data/graded-stories.js'), ctx);
vm.runInContext(read('app/data/vocab-report.js'), ctx);
ctx.GRADED = ctx.ANF_GRADED;
vm.runInContext(app.slice(begin, end), ctx);
const has = (node, token) => (node.className || '').split(' ').includes(token);
const part = (node, token) => node.children.find(c => has(c, token));
const render = () => {
  const wrap = new Element('main');
  ctx.renderGraded(wrap);
  return part(wrap, 'graded-grid').children;
};
const [market, train] = render();
assert.equal(part(market, 'graded-cover').children[0].textContent, 'México');
assert.equal(part(train, 'graded-cover').children[0].textContent, 'España');
const hook = part(market, 'graded-about');
assert.equal(hook.attrs.lang, 'es');
assert.equal(hook.textContent, 'Antes de leer: Te falta una moneda en el mercado. ¿Qué haces?');
assert.equal(new Set(ctx.ANF_GRADED.map(s => s.hook)).size, ctx.ANF_GRADED.length);
for (const st of ctx.ANF_GRADED) {
  assert.match(st.hook, /¿.+\?$/);
  for (const level of ctx.GRADED_LEVELS) {
    assert.ok(st.levels[level].every(line => line.es !== st.hook), 'no story sentence reused');
  }
}
const details = market.children.find(c => c.tag === 'details');
assert.equal(details.children[0].tag, 'summary');
assert.equal(details.children[0].textContent, 'Vocabulario previo');
assert.equal(details.attrs.open, undefined, 'preview collapsed by default');
assert.deepEqual(details.children.slice(1).map(c => c.textContent), ['mercado — market', 'vendedor — vendor/seller']);
assert.equal(details.children[1].children[0].attrs.lang, 'en');
const report = ctx.ANF_VOCAB_REPORT.gradedStories.levels;
const estimates = ctx.GRADED_LEVELS.map(lv => {
  const count = report[lv].units.find(u => u.id === 'mercado-manana').tokens;
  return lv + ': ' + count.toLocaleString('es') + ' palabras (~' + Math.ceil(count / 120) + ' min)';
});
const line = part(market, 'vocab-line');
assert.equal(line.attrs.lang, 'es');
assert.equal(line.textContent, 'Lectura estimada: ' + estimates.join(' · '));
assert.equal(actions.filter(x => x[0] === 'offline-slot').length, ctx.ANF_GRADED.length);
assert.equal(actions.filter(x => x[0] === 'open').length, 0);
part(market, 'graded-cover').listeners.click();
part(market, 'graded-chips').children[1].listeners.click();
part(train, 'graded-cover').listeners.click();
assert.deepEqual(actions.filter(x => x[0] === 'open'), [
  ['open', 'mercado-manana', 'B1'], ['open', 'mercado-manana', 'A2'], ['open', 'tren-costa', 'A1']
]);
assert.deepEqual(saved, {'mercado-manana': {level: 'B1'}});
const story = ctx.GRADED[0];
ctx.GRADED = [{...story, id: 'missing', hook: ' ', glossary: [null, {es:'x', en:' '}]},
  {...story, id: 'fixture'}];
ctx.vocabLevel = (_collection, lv) => ({
  units: [{id:'fixture', tokens:{A1:120, A2:121, B1:0}[lv]},
    {id:'missing', tokens:NaN}]
});
const [missing, fixture] = render();
assert.equal(part(missing, 'graded-about'), undefined);
assert.equal(part(missing, 'vocab-line'), undefined);
assert.equal(missing.children.some(c => c.tag === 'details'), false);
assert.equal(part(missing, 'graded-chips').children.length, 3);
assert.equal(part(fixture, 'vocab-line').textContent, 'Lectura estimada: A1: 120 palabras (~1 min) · A2: 121 palabras (~2 min)');
console.log('PASS graded story cards: prediction, glossary, level estimates, missing data, offline slots, and unchanged open handlers.');

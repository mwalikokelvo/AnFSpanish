// Tap-any-word dictionary + one-tap save to review — end-to-end check.
// Usage: node tools/sheet-lookup-check.js   (run from the repo root)
// Loads the real app/app.js in a vm with stubbed DOM/fetch/localStorage
// (no browser, no network — dictionary shards are read from app/data),
// opens a story, taps an inflected word and a headword, and asserts:
//   - the inflected tap resolves to its dictionary lemma ("form of …")
//     with the lemma's gloss and examples, not "not in the dictionary";
//   - Save to Review stores the LEMMA (not the tapped form) in the FSRS
//     deck, and reopening the word shows "Already in Review ✓".
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
let fail = 0;
function check(ok, msg) {
  if (ok) console.log('ok   ' + msg);
  else { fail++; console.log('FAIL ' + msg); }
}

/* ---------- stub DOM ---------- */
function makeEl(tag, id) {
  const e = {
    tagName: (tag || 'div').toUpperCase(),
    children: [], parentNode: null, firstChild: null, nextSibling: null,
    className: '', id: id || '', hidden: false, disabled: false,
    value: '', type: '', name: '', _text: '', _html: '',
    style: { setProperty: function () {} },
    _listeners: {}, _attrs: {},
    classList: null, // set below (needs `this` binding via closure)
    appendChild: function (child) {
      if (child && child.__fragment) {
        child.children.slice().forEach(function (c) { e.appendChild(c); });
        return child;
      }
      if (this.children.length) this.children[this.children.length - 1].nextSibling = child;
      child.parentNode = this;
      this.children.push(child);
      this.firstChild = this.children[0] || null;
      return child;
    },
    insertBefore: function (node, ref) {
      const i = ref ? this.children.indexOf(ref) : -1;
      if (i === -1) return this.appendChild(node);
      node.parentNode = this;
      this.children.splice(i, 0, node);
      this.firstChild = this.children[0] || null;
      return node;
    },
    removeChild: function (child) {
      const i = this.children.indexOf(child);
      if (i !== -1) this.children.splice(i, 1);
      child.parentNode = null;
      this.firstChild = this.children[0] || null;
      return child;
    },
    addEventListener: function (type, fn) {
      (this._listeners[type] = this._listeners[type] || []).push(fn);
    },
    __click: function () {
      const ev = { target: this, stopPropagation: function () {}, preventDefault: function () {} };
      (this._listeners.click || []).forEach(function (fn) { fn(ev); });
    },
    click: function () { this.__click(); },
    setAttribute: function (k, v) { this._attrs[k] = String(v); },
    getAttribute: function (k) { return this._attrs[k] !== undefined ? this._attrs[k] : null; },
    removeAttribute: function (k) { delete this._attrs[k]; },
    querySelector: function () { return null; },
    querySelectorAll: function () { return []; },
    contains: function () { return false; },
    scrollIntoView: function () {},
    focus: function () {},
    getBoundingClientRect: function () { return { left: 0, top: 0, width: 100, height: 100 }; }
  };
  const cls = new Set();
  e.classList = {
    add: function (c) { cls.add(c); },
    remove: function (c) { cls.delete(c); },
    contains: function (c) { return cls.has(c); },
    toggle: function (c) { if (cls.has(c)) cls.delete(c); else cls.add(c); }
  };
  Object.defineProperty(e, 'textContent', {
    get: function () {
      return this._text + this.children.map(function (c) { return c.textContent || ''; }).join('');
    },
    set: function (v) {
      this._text = (v === undefined || v === null) ? '' : String(v);
      this.children = []; this.firstChild = null;
    }
  });
  Object.defineProperty(e, 'innerHTML', {
    get: function () { return this._html; },
    set: function (v) {
      this._html = String(v);
      this.children = []; this._text = ''; this.firstChild = null;
    }
  });
  return e;
}

const docListeners = {};
const byId = {};
const documentStub = {
  getElementById: function (id) {
    if (!byId[id]) {
      byId[id] = makeEl('div', id);
      byId[id].parentNode = documentStub.body; // the app appends to el.parentNode in places
    }
    return byId[id];
  },
  createElement: function (tag) { return makeEl(tag); },
  createTextNode: function (text) { return { textContent: text, nodeType: 3, parentNode: null }; },
  createDocumentFragment: function () {
    const f = makeEl('fragment');
    f.__fragment = true;
    return f;
  },
  querySelector: function () { return null; },
  querySelectorAll: function () { return []; },
  addEventListener: function (type, fn) {
    (docListeners[type] = docListeners[type] || []).push(fn);
  },
  body: makeEl('body'),
  documentElement: makeEl('html')
};

const storage = {
  _d: {},
  getItem: function (k) { return k in this._d ? this._d[k] : null; },
  setItem: function (k, v) { this._d[k] = String(v); },
  removeItem: function (k) { delete this._d[k]; }
};

function AudioStub(src) { this.src = src || ''; }
AudioStub.prototype.play = function () { return Promise.reject(new Error('no audio in test')); };
AudioStub.prototype.pause = function () {};
AudioStub.prototype.addEventListener = function () {};

const sandbox = {
  console: console,
  setTimeout: setTimeout, clearTimeout: clearTimeout,
  requestAnimationFrame: function (fn) { return setTimeout(fn, 0); },
  document: documentStub,
  navigator: {},
  location: { protocol: 'file:' },
  localStorage: storage,
  fetch: function (url) {
    const p = path.join(ROOT, 'app', url);
    return Promise.resolve({
      ok: true,
      json: function () { return Promise.resolve(JSON.parse(fs.readFileSync(p, 'utf8'))); }
    });
  },
  Audio: AudioStub,
  matchMedia: undefined,
  getComputedStyle: function () { return { position: 'static' }; }
};
sandbox.window = sandbox;
vm.createContext(sandbox);

/* ---------- load the real data + app, in index.html order ---------- */
[
  'app/data/v3-content.js', 'app/data/irregular-tenses.js',
  'app/data/grammar-lessons-1.js', 'app/data/grammar-lessons-2.js',
  'app/data/grammar-lessons-3.js', 'app/data/audio-manifest.js',
  'app/data/audio-manifest-mx.js', 'app/data/audio-manifest-mx-ext.js',
  'app/data/v6-content.js', 'app/data/learn-levels.js', 'app/app.js'
].forEach(function (rel) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), sandbox, { filename: rel });
});

/* ---------- pick test words from the real dictionary + stories ---------- */
const norm = s => (s || '').toLowerCase()
  .replace(/ñ/g, '\uE000').normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/\uE000/g, 'ñ').replace(/\s+/g, ' ').trim();

function loadJson(rel) { return JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8')); }
const headwords = {};
['app/data/dict-entries-1.json', 'app/data/dict-entries-2.json', 'app/data/dict-entries-3.json']
  .forEach(function (rel) { loadJson(rel).entries.forEach(function (e) { headwords[norm(e.es)] = e; }); });
const inflected = {}; // form -> lemma
['app/data/dict-inflected-1.json', 'app/data/dict-inflected-2.json']
  .forEach(function (rel) {
    const d = loadJson(rel).inflected || {};
    Object.keys(d).forEach(function (lemma) {
      d[lemma].split(',').forEach(function (f) { inflected[norm(f)] = lemma; });
    });
  });
const examples = loadJson('app/data/dict-examples.json').examples || {};

const stories = sandbox.ANF_V3.STORIES;
let pick = null;
for (const st of stories) {
  const words = (st.es.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g) || []);
  const verbs = st.verbs || {};
  let w1 = null, w2 = null;
  for (const w of words) {
    const n = norm(w);
    if (verbs[n]) continue; // verb-annotated words take the annotation path
    if (!w1 && !headwords[n] && inflected[n] && headwords[norm(inflected[n])]
        && examples[norm(inflected[n])]) w1 = { form: w, lemma: inflected[n] };
    if (!w2 && headwords[n] && n.length > 2) w2 = { form: w, lemma: w };
    if (w1 && w2) break;
  }
  if (w1 && w2) { pick = { story: st, w1: w1, w2: w2 }; break; }
}
if (!pick) { console.log('FAIL no story yielded an inflected word + a headword to tap'); process.exit(1); }
console.log('story: ' + pick.story.id + ' · inflected tap "' + pick.w1.form + '" -> lemma "' +
  pick.w1.lemma + '" · headword tap "' + pick.w2.form + '"');

/* ---------- drive the app ---------- */
function sheetText() { return byId['sheet-body'].textContent; }
function sheetSaveButton() {
  return byId['sheet-body'].children.filter(function (c) {
    return c.tagName === 'BUTTON' && /Review/.test(c.textContent);
  })[0] || null;
}
function fsrsDeck() {
  try { return JSON.parse(storage.getItem('anf-spanish-fsrs') || '{}'); } catch (e) { return {}; }
}
function wordButton(word) {
  return byId['story-text'].children.filter(function (c) {
    return c.tagName === 'BUTTON' && c.textContent === word;
  })[0] || null;
}
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

(async function () {
  (docListeners.DOMContentLoaded || []).forEach(function (fn) { fn(); });
  // wait for loadData -> initAfterLoad -> renderStories
  for (let i = 0; i < 400 && (!byId['story-list'] || byId['story-list'].children.length === 0); i++) await sleep(25);
  check(byId['story-list'] && byId['story-list'].children.length > 0, 'story list rendered after dictionary load');
  if (!byId['story-list'] || byId['story-list'].children.length === 0) {
    console.log('sheet-lookup-check: FAIL (story list never rendered)');
    process.exit(1);
  }

  const card = byId['story-list'].children.filter(function (c) {
    return c.textContent.indexOf(pick.story.title) !== -1;
  })[0] || byId['story-list'].children[0];
  card.__click();
  check(byId['story-text'].children.length > 0, 'story reader opened with tappable words');

  // 1. Tap the inflected word: must resolve to the lemma, not "not in the dictionary".
  const b1 = wordButton(pick.w1.form);
  check(!!b1, 'inflected word button "' + pick.w1.form + '" exists in the reader');
  b1.__click();
  const lemmaEntry = headwords[norm(pick.w1.lemma)];
  check(sheetText().indexOf('is a form of ' + pick.w1.lemma) !== -1,
    'sheet says "' + pick.w1.form + '" is a form of ' + pick.w1.lemma);
  check(sheetText().indexOf(lemmaEntry.en.split(';')[0]) !== -1,
    'sheet shows the lemma gloss (' + lemmaEntry.en.split(';')[0] + ')');
  check(sheetText().indexOf('Not in the offline dictionary') === -1,
    'sheet does NOT say "not in the offline dictionary" for the inflected tap');
  const ex = examples[norm(pick.w1.lemma)];
  const exEs = Array.isArray(ex) ? ex[0][0] : ex.es;
  check(sheetText().indexOf(exEs) !== -1, 'sheet shows a lemma example sentence, not the tapped form’s (none)');

  // 2. One-tap save: stores the lemma, not the tapped form.
  const save1 = sheetSaveButton();
  check(!!save1 && save1.textContent === 'Save to Review', 'sheet offers "Save to Review"');
  save1.__click();
  const deck = fsrsDeck();
  check(!!deck[norm(pick.w1.lemma)] && deck[norm(pick.w1.lemma)].lemma === pick.w1.lemma,
    'FSRS deck holds the lemma "' + pick.w1.lemma + '" after save');
  check(!deck[norm(pick.w1.form)], 'FSRS deck does NOT hold the raw tapped form "' + pick.w1.form + '"');
  check(save1.textContent.indexOf('Saved') !== -1 && save1.disabled === true,
    'save button confirms and disables after saving');

  // 3. Reopen the same word: already-saved state, no second save offered.
  b1.__click();
  const saveAgain = sheetSaveButton();
  check(!!saveAgain && saveAgain.textContent === 'Already in Review ✓' && saveAgain.disabled === true,
    'reopening a saved word shows "Already in Review ✓" (disabled)');

  // 4. Tap a plain headword: gloss, no "form of" line, save stores it as-is.
  const b2 = wordButton(pick.w2.form);
  check(!!b2, 'headword button "' + pick.w2.form + '" exists in the reader');
  b2.__click();
  check(sheetText().indexOf('is a form of') === -1, 'headword sheet has no "form of" line');
  check(sheetText().indexOf(headwords[norm(pick.w2.form)].en.split(';')[0]) !== -1,
    'headword sheet shows its gloss');
  const save2 = sheetSaveButton();
  check(!!save2 && save2.textContent === 'Save to Review', 'headword sheet offers "Save to Review"');
  save2.__click();
  check(!!fsrsDeck()[norm(pick.w2.form)], 'FSRS deck holds the headword after save');

  console.log(fail ? 'sheet-lookup-check: FAIL (' + fail + ' failed)' : 'sheet-lookup-check: PASS');
  process.exit(fail ? 1 : 0);
})().catch(function (err) {
  console.log('FAIL harness error: ' + (err && err.stack || err));
  process.exit(1);
});

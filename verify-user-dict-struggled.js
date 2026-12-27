// Behaviour checks for "Add your own words" (custom user dictionary) and
// "Words you struggled with" (f7aa9b3). Runs the real app.js functions in a
// small fake page; no browser needed.
// Usage: node verify-user-dict-struggled.js <repo-root>
const fs = require('fs');
const vm = require('vm');
const ROOT = process.argv[2] || '.';
const rd = f => fs.readFileSync(ROOT + '/' + f, 'utf8').replace(/\r\n/g, '\n');
let fail = 0, n = 0;
const check = (ok, m) => { n++; if (!ok) { fail++; console.log('FAIL ' + m); } };

const html = rd('app/index.html');
const js = rd('app/app.js');

// 1. The two new cards are their own cards, not nested inside the tip-jar card.
function divDepthBefore(marker) {
  const start = html.indexOf('id="tipjar-card"');
  const end = html.indexOf(marker, start);
  const seg = html.slice(html.lastIndexOf('<div', start), html.lastIndexOf('<div', end));
  return (seg.match(/<div\b/g) || []).length - (seg.match(/<\/div>/g) || []).length;
}
check(divDepthBefore('id="struggled-card"') === 0, 'tip-jar card is closed before "Words you struggled with"');
check(divDepthBefore('id="user-dict-card"') === 0, 'tip-jar card is closed before "Add your own words"');
check(divDepthBefore('id="street-fillers-card"') === 0, 'tip-jar card is closed before "Street fillers"');

// 2. Fake page.
function slice(from, to) {
  const a = js.indexOf(from), b = js.indexOf(to, a);
  if (a < 0 || b < 0) throw new Error('missing ' + from);
  return js.slice(a, b);
}
function node(tag, cls, text) {
  return {
    tag, className: cls || '', textContent: text == null ? '' : String(text), children: [], hidden: false, value: '',
    set innerHTML(v) { this.children = []; this.textContent = ''; }, get innerHTML() { return ''; },
    appendChild(c) { this.children.push(c); return c; }, addEventListener() {}
  };
}
function texts(x) { return [x.textContent].concat(...x.children.map(texts)).filter(Boolean); }
function page() {
  const store = {};
  const nodes = {};
  ['struggled-list', 'user-dict-list', 'user-dict-status', 'result', 'result-empty'].forEach(id => { nodes[id] = node('div'); });
  nodes['search-input'] = node('input'); nodes['search-input'].value = 'chela';
  const ctx = {
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { getElementById: id => nodes[id] || null, createElement: tag => node(tag) },
    Date, JSON, console,
    state: { examples: {}, byEs: { casa: { es: 'casa', en: 'house', src: 'curated' } } },
    speak() {}, fsrsAdd() {}, relatedWords: () => []
  };
  vm.createContext(ctx);
  const code = slice('  function norm(s)', '  function daySeed(')
    + slice('  function storeGet(key, fallback)', '\n\n')
    + slice('  function lookupSpanish(q)', '\n')
    + slice('  function examplesFor(word)', '  function showEnglishResults(')
    + slice('  function dictationRead(key, fallback)', '  function listenSaveScore(')
    + slice('  /* ---------- Struggled words', '  /* ---------- Usage-doubt');
  vm.runInContext(code + '\nthis.api = { recordStruggle, struggledGet, renderStruggled, addUserWord, userDictGet, lookupSpanish: function (q) { return lookupSpanish(q); }, showResult };', ctx);
  return { api: ctx.api, nodes };
}

// 3. Struggled words.
{
  const { api, nodes } = page();
  api.renderStruggled();
  check(texts(nodes['struggled-list']).join(' ').includes('Nothing yet'), 'empty struggled list says so');
  api.recordStruggle('Me duele la cabeza.', 'dictation');
  check(texts(nodes['struggled-list']).includes('Me duele la cabeza.'), 'a missed sentence shows in the list straight away, without a reload');
  api.recordStruggle('me duele la cabeza.', 'dictation');
  check(api.struggledGet().length === 1, 'the same sentence (case/accents aside) is kept once');
  for (let i = 0; i < 60; i++) api.recordStruggle('Frase ' + i);
  const list = api.struggledGet();
  check(list.length === 50, 'list keeps at most 50 entries');
  check(list[0].text === 'Frase 59', 'newest miss first');
}

// 4. Custom words.
{
  const { api, nodes } = page();
  api.addUserWord('chela', 'beer (Mexico, informal)', 'Vamos por unas chelas.', "Let's go for some beers.");
  api.addUserWord('Chela', 'beer (informal)');
  const words = api.userDictGet();
  check(words.length === 1 && words[0].en === 'beer (informal)', 'saving a word again updates it instead of adding a copy');
  check(words[0].exEs === 'Vamos por unas chelas.', 'an update without an example keeps the earlier example');
  const hit = api.lookupSpanish('chela');
  check(hit && hit.en === 'beer (informal)', 'lookup finds your own word');
  check(api.lookupSpanish('casa') && api.lookupSpanish('casa').en === 'house', 'built-in words still found');
  api.showResult(hit, 'es-en', null);
  const shown = texts(nodes.result);
  check(shown.includes('Vamos por unas chelas.'), 'your own example sentence is shown under your word');
  check(!shown.some(t => /Wiktionary|Written for this app|Tatoeba/.test(t)), 'your own word and example are not credited to Wiktionary, Tatoeba or the app');
}

console.log(n + ' checks, ' + fail + ' failed');
process.exit(fail ? 1 : 0);

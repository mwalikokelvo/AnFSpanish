// Mock tests for the explain-sentence three-tier slice:
//  - local explanation is deterministic, names unknown words, never guesses;
//  - private text is Tier A only (Groq/Cerebras/OpenRouter), Tier B blocked;
//  - no bundled key: empty key is refused before any fetch;
//  - cloud request shape is OpenAI-compatible and carries the user's key
//    only to the chosen provider; mock fetch, no network, no real keys.
// Usage: node verify-explain-sentence.js <repo-root>
const fs = require('fs');
const path = require('path');
const ROOT = process.argv[2] || '.';
let failures = 0;
function check(cond, msg) { if (!cond) { failures++; console.error('FAIL: ' + msg); } }
const src = fs.readFileSync(path.join(ROOT, 'app/app.js'), 'utf8');
function extractFn(name) {
  const re = new RegExp('function ' + name + '\\([^)]*\\) \\{[\\s\\S]*?\\n  \\}');
  const m = src.match(re);
  if (!m) { console.error('FAIL: could not find ' + name); process.exit(1); }
  return m[0];
}
const provMatch = src.match(/var EXPLAIN_PROVIDERS = \[[\s\S]*?\n  \];/);
check(!!provMatch, 'EXPLAIN_PROVIDERS present');
const EXPLAIN_PROVIDERS = eval('(' + provMatch[0].replace('var EXPLAIN_PROVIDERS = ', '').replace(/;$/, '') + ')');
const explainProvider = eval('(' + extractFn('explainProvider').replace('function explainProvider(', 'function (') + ')');
const explainCloudAllowed = eval('(' + extractFn('explainCloudAllowed').replace('function explainCloudAllowed(', 'function (') + ')');
const buildExplainRequest = eval('(' + extractFn('buildExplainRequest').replace('function buildExplainRequest(', 'function (') + ')');
// localExplainSentence depends on sentenceBreakdown; stub it deterministically.
function sentenceBreakdown() {
  return {
    mainVerb: { w: 'fueron', verb: { inf: 'ir', tense: 'preterite', person: 'ellos', note: 'Irregular preterite.' } },
    words: [
      { w: 'Ellos', en: 'they' }, { w: 'fueron', en: 'to go' }, { w: 'al', en: 'to the' }, { w: 'zorblax', en: '' }
    ]
  };
}
const localExplainSentence = eval('(' + extractFn('localExplainSentence').replace('function localExplainSentence(', 'function (') + ')');
const fetchExplainCloud = eval('(' + extractFn('fetchExplainCloud').replace('function fetchExplainCloud(', 'function (') + ')');

// Tier table: A = private-ok, B = public only, every provider labelled.
check(EXPLAIN_PROVIDERS.filter(p => p.tier === 'A').map(p => p.id).join() === 'groq,cerebras,openrouter', 'Tier A set');
check(EXPLAIN_PROVIDERS.filter(p => p.tier === 'B').map(p => p.id).join() === 'gemini,mistral,nvidia', 'Tier B set');
check(EXPLAIN_PROVIDERS.every(p => p.privacy && p.url.startsWith('https://')), 'every provider labelled, https only');
check(!/sk-[A-Za-z0-9]/.test(src), 'no bundled key material in app.js');

// Private text: Tier A only, failover never crosses to B.
check(explainCloudAllowed(explainProvider('groq'), true), 'private -> Groq allowed');
check(!explainCloudAllowed(explainProvider('gemini'), true), 'private -> Gemini blocked');
check(explainCloudAllowed(explainProvider('gemini'), false), 'public -> Gemini allowed');
check(!explainCloudAllowed(null, false), 'no provider blocked');
check(!explainCloudAllowed(explainProvider('openrouter'), true), 'private OpenRouter needs opt-out attestation');
check(explainCloudAllowed(explainProvider('openrouter'), true, true), 'private OpenRouter with attestation allowed');

// Local explanation: meaning, verb, gloss, unknown named not guessed.
const lines = localExplainSentence({ es: 'Ellos fueron al zorblax.', en: 'They went to the zorblax.' }, null);
check(lines[0] === 'Meaning: They went to the zorblax.', 'local meaning line');
check(lines.some(l => l.includes('fueron') && l.includes('ir') && l.includes('preterite')), 'local main verb line');
check(lines.some(l => l.includes('zorblax = ?')), 'unknown glossed as ?');
check(lines.some(l => l.includes('Not in the dictionary yet: zorblax')), 'unknown named, unguessed');

// Request shape + mock fetch: key only in Authorization to chosen provider.
const req = buildExplainRequest(explainProvider('groq'), 'test-key', 'Ellos fueron al mercado.');
check(req.url === 'https://api.groq.com/openai/v1/chat/completions', 'groq endpoint');
check(req.options.headers.Authorization === 'Bearer test-key', 'user key in header');
check(JSON.parse(req.options.body).messages[1].content === 'Ellos fueron al mercado.', 'sentence in body');

let fetched = null;
const mockOk = (url, options) => { fetched = { url, options }; return Promise.resolve({ ok: true, json: () => Promise.resolve({ choices: [{ message: { content: 'They went to the market.' } }] }) }); };
const mockFail = () => Promise.resolve({ ok: false, status: 429, json: () => Promise.resolve({}) });
const mockNet = () => Promise.reject(new TypeError('Failed to fetch'));

Promise.all([
  fetchExplainCloud(explainProvider('groq'), 'test-key', 'Ellos fueron.', true, mockOk)
    .then(t => check(t === 'They went to the market.' && fetched.url.includes('groq.com'), 'mock cloud success')),
  fetchExplainCloud(explainProvider('gemini'), 'test-key', 'texto privado', true, mockOk)
    .then(() => check(false, 'private Tier B must reject'), e => check(/Tier A providers only/.test(e.message), 'private Tier B rejection message')),
  fetchExplainCloud(explainProvider('groq'), '', 'Ellos fueron.', true, mockOk)
    .then(() => check(false, 'empty key must reject'), e => check(/none is bundled/.test(e.message), 'empty key rejection')),
  fetchExplainCloud(explainProvider('cerebras'), 'test-key', 'Ellos fueron.', true, mockFail)
    .then(() => check(false, '429 must reject'), e => check(/429/.test(e.message) && /local explanation/.test(e.message), 'honest failure, local stands')),
  fetchExplainCloud(explainProvider('groq'), 'test-key', 'Ellos fueron.', true, mockNet)
    .then(() => check(false, 'network must reject'), e => check(/could not be reached/.test(e.message), 'network error wrapped friendly'))
]).then(() => {
  if (failures) { console.error(failures + ' failure(s)'); process.exit(1); }
  console.log('verify-explain-sentence: all checks pass');
});

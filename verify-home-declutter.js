// Home declutter regression: one next step, no zero tiles, small Ask,
// no backdrop-filter on in-flow cards (scroll ghosting).
const fs = require('fs');
const app = fs.readFileSync('app/app.js', 'utf8');
const ask = fs.readFileSync('app/screen-ask.js', 'utf8');
const css = fs.readFileSync('app/style.css', 'utf8');
const html = fs.readFileSync('app/index.html', 'utf8');
function need(cond, msg) { if (!cond) { console.error('FAIL', msg); process.exit(1); } }
need(app.includes("if (c.fresh) row.appendChild(loopTile('New words'"), 'zero New words tile hidden');
need(app.includes("if (c.practice) row.appendChild(loopTile('Practice'"), 'zero Practice tile hidden');
need(app.includes("if (c.gameWords) row.appendChild(loopTile('Games'"), 'zero Games tile hidden');
need(app.includes("'More ways to learn'"), 'secondary actions collapsed');
need(app.includes('if (stats.length)'), 'zero stats line hidden');
need(!app.includes("'Measured book · '"), 'plain Book label');
need(ask.includes("open.textContent = '?'"), 'small Ask button');
need(ask.includes('screen-ask-close'), 'Ask panel close button');
need(ask.includes('<summary>Voice may send audio to browser provider</summary>'), 'voice note collapsed');
need(!ask.includes('placeholder="Where is Stories?"'), 'plain placeholder');
need(css.includes('in-flow cards must not use backdrop-filter'), 'ghost fix documented');
need(/\.card[^{]*\{\s*-webkit-backdrop-filter: none; backdrop-filter: none;/.test(css), 'in-flow cards no backdrop-filter');
need(app.includes('c.hidden = !t0'), 'ensureChips hides zero points');
need(html.includes('id="points-chip" class="topchip" hidden'), 'static points chip hidden');
need(html.includes('id="streak-chip" class="topchip" hidden'), 'static streak chip hidden');
need(html.includes('home-extra'), 'whole-home extras collapsed');
need(ask.includes("ev.key === 'Escape'"), 'Escape closes Ask');
need(ask.includes('width:48px;height:48px'), 'Ask 48px');
need(ask.includes('Voice may send audio to browser provider'), 'voice disclosure visible in summary');
need(css.includes('#view-learn .roadmap'), 'roadmap no backdrop-filter');
need(app.includes("node.classList.remove('primary')"), 'one primary only');
console.log('home declutter OK');
// Round 2: tools off main flow, small Nota, roadmap volumes, ghost all views
const paved = fs.readFileSync('app/paved-paths.js', 'utf8');
const flow = fs.readFileSync('app/flow-listening.js', 'utf8');
const ai = fs.readFileSync('app/ai-control.js', 'utf8');
const vm=html.indexOf('id="view-more"'), ts=html.indexOf('id="tools-settings"'), vd=html.indexOf('id="view-drill"');
need(vm>-1 && ts>vm && ts<vd, 'Tools inside More view');
need(!/<details[^>]*id="tools-settings"[^>]*\bopen\b/.test(html), 'Tools collapsed by default');
for (const h of ['paved-paths-app','fresh-probe-app','ai-control-host','diplomat-host']) {
  const hi=html.indexOf('id="'+h+'"'); need(hi>ts && hi<vd, h+' inside Tools'); }
need(html.includes('id="paved-paths-app"'), 'paved host in Tools');

need(!paved.includes('insertBefore(box, doc.body.firstChild)'), 'paved never dominates body top');
need(ai.includes("getElementById('ai-control-host')"), 'AI switches in Tools');
need(flow.includes("left:12px;bottom:84px") && flow.includes('width:48px;height:48px'), 'small Nota FAB opposite Ask');
need(flow.includes("ev.key === 'Escape'"), 'Escape closes Nota');
need(app.includes('roadmap-volume') && app.includes("'Volume '"), 'roadmap collapsed by volume');
need(/\.card:not\(\.menu\):not\(#quick-note-panel\):not\(#screen-ask-panel\), \.roadmap[^{]*\{[^}]*backdrop-filter: none !important/.test(css), 'ghost rule real, fixed chrome excluded');
need(html.includes('Archive — past words'), 'WOTD archive collapsed');
console.log('declutter round2 OK');
const diplomat = fs.readFileSync('app/diplomat-drill.js', 'utf8');
need(diplomat.includes("getElementById('diplomat-host')"), 'diplomat/FSI off home into Tools');
need(diplomat.includes("'fsi-volume'"), 'FSI tracker collapsed by volume');
need(/VOLUMES\s*=\s*\[\s*\[1,\s*15\],\s*\[16,\s*30\],\s*\[31,\s*45\],\s*\[46,\s*55\]\s*\]/.test(diplomat), 'FSI volumes cover 55 units');
console.log('diplomat declutter OK');
need(flow.includes('quick-note-close') && flow.includes('max-height:min(60vh,520px)'), 'Nota close + panel cap');
need(flow.includes("aria-expanded"), 'Nota aria-expanded');
console.log('honest checks OK');
need(app.includes('function speakWordClear(word)'), 'WOTD clear listen helper');
need(app.includes('speakSeq([word, ex ? ex.es : word], voiceLang(), 0.9)'), 'WOTD speaks Spanish word + example, selected locale');
need(app.includes("speakWordClear(w.es)"), 'WOTD buttons use clear listen, not gloss');
console.log('wotd listen OK');

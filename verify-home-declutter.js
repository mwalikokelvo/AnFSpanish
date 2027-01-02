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
need(html.includes('id="tools-settings"'), 'Tools & settings collapsed');
need(html.includes('id="paved-paths-app"'), 'paved host in Tools');
need(html.indexOf('id="fresh-probe-app"') < html.indexOf('id="view-drill"'), 'fresh probe inside More, not main end');
need(!paved.includes('insertBefore(box, doc.body.firstChild)'), 'paved never dominates body top');
need(ai.includes("getElementById('ai-control-host')"), 'AI switches in Tools');
need(flow.includes("left:12px;bottom:84px") && flow.includes('width:48px;height:48px'), 'small Nota FAB opposite Ask');
need(flow.includes("ev.key === 'Escape'"), 'Escape closes Nota');
need(app.includes('roadmap-volume') && app.includes("'Volume '"), 'roadmap collapsed by volume');
need(css.includes('ghost fix covers every view'), 'ghost fix all views/landscape');
need(html.includes('Archive — past words'), 'WOTD archive collapsed');
console.log('declutter round2 OK');
const diplomat = fs.readFileSync('app/diplomat-drill.js', 'utf8');
need(diplomat.includes("getElementById('diplomat-host')"), 'diplomat/FSI off home into Tools');
need(diplomat.includes("'fsi-volume'"), 'FSI tracker collapsed by volume');
console.log('diplomat declutter OK');

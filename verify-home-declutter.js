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

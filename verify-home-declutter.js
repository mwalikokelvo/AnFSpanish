// Home declutter regression: one next step, no zero tiles, small Ask,
// no backdrop-filter on in-flow cards (scroll ghosting).
const fs = require('fs');
const app = fs.readFileSync('app/app.js', 'utf8');
const ask = fs.readFileSync('app/screen-ask.js', 'utf8');
const css = fs.readFileSync('app/style.css', 'utf8');
function need(cond, msg) { if (!cond) { console.error('FAIL', msg); process.exit(1); } }
need(app.includes("if (c.fresh) row.appendChild(loopTile('New words'"), 'zero New words tile hidden');
need(app.includes("if (c.practice) row.appendChild(loopTile('Practice'"), 'zero Practice tile hidden');
need(app.includes("if (c.gameWords) row.appendChild(loopTile('Games'"), 'zero Games tile hidden');
need(app.includes("'More ways to learn'"), 'secondary actions collapsed');
need(app.includes('if (stats.length)'), 'zero stats line hidden');
need(!app.includes("'Measured book · '"), 'plain Book label');
need(ask.includes("open.textContent = '?'"), 'small Ask button');
need(ask.includes('screen-ask-close'), 'Ask panel close button');
need(ask.includes('<summary>Voice note</summary>'), 'voice note collapsed');
need(!ask.includes('placeholder="Where is Stories?"'), 'plain placeholder');
need(css.includes('in-flow cards must not use backdrop-filter'), 'ghost fix documented');
need(/\.card[^{]*\{\s*-webkit-backdrop-filter: none; backdrop-filter: none;/.test(css), 'in-flow cards no backdrop-filter');
console.log('home declutter OK');

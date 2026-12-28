#!/usr/bin/env node
/* Always&Forever screenshot proof — the rendered half of the design gate.
 *
 * design-probe.js reads CSS/JS as text; it cannot see layout. This script
 * renders the real app in a real headless Chromium and fails on what text
 * checks miss: console errors / uncaught exceptions, horizontal overflow
 * (including at 320px), a blank or anchorless view, a missing nav, and a
 * screenshot too small to be a real screen. Screenshots are captures of
 * the app as served from this checkout — never mockups.
 *
 * Zero dependencies on purpose: Playwright would add a ~150MB browser
 * download for one script. This speaks Chrome DevTools Protocol over
 * Chrome's debugging pipe (null-terminated JSON on extra stdio fds), so it
 * needs no WebSocket and runs on CI's Node 20 as well as newer Node.
 *
 * Determinism: fresh temp profile, clock frozen before app scripts run,
 * reduced motion + animations off, fixed viewports, UTC, external DNS
 * blocked (the app is served from 127.0.0.1, so a stray external fetch
 * fails visibly instead of flaking), no personal data — an empty profile
 * and one seeded sample state in the app's own localStorage shapes.
 *
 * Honesty rules:
 *  - No browser found = loud SKIP, and a failure unless --allow-skip was
 *    passed (design-probe passes it so a machine without Chrome still
 *    gets the static checks; the skip is printed, never silent).
 *  - Every run first points the same checks at a deliberately broken
 *    page (blank, throwing, 2000px wide) and fails itself if they do not
 *    catch it. A gate that cannot fail is decoration.
 *  - Green here is not a device verdict. The user's phone still decides.
 *
 * Not wired into CI on purpose: workflow files are human-only in this
 * repo and Actions minutes are scarce (this takes minutes on a small machine).
 * Run it manually before merging UI work; to gate CI later, the user
 * can add `node tools/screenshot-proof.js . --allow-skip` plus an
 * upload-artifact step for tools/shots/ to ci.yml.
 *
 * Usage:
 *   node tools/screenshot-proof.js [repoRoot] [--out DIR] [--allow-skip]
 *   CHROME_BIN=/path/to/chrome node tools/screenshot-proof.js
 * Shots + report.json land in tools/shots/ (gitignored, gate-owned: old
 * PNGs there are removed each run so stale proof cannot pass for new).
 */
'use strict';
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');

const args = process.argv.slice(2);
const allowSkip = args.includes('--allow-skip');
const outArg = args.indexOf('--out');
const positional = args.filter((a, i) => !a.startsWith('--') && (outArg < 0 || i !== outArg + 1));
const root = path.resolve(positional[0] || path.join(__dirname, '..'));
const appDir = path.join(root, 'app');
const outDir = path.resolve(outArg >= 0 ? args[outArg + 1] : path.join(root, 'tools', 'shots'));
const FIXED = '2026-06-15'; // frozen "today" (see clock override below)

/* ---------------- browser discovery ---------------- */
function isExec(p) { try { fs.accessSync(p, fs.constants.X_OK); return fs.statSync(p).isFile(); } catch { return false; } }
function findChrome() {
  if (process.env.CHROME_BIN) return isExec(process.env.CHROME_BIN) ? process.env.CHROME_BIN : null;
  const names = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'chrome'];
  for (const dir of (process.env.PATH || '').split(path.delimiter)) {
    for (const n of names) { const p = path.join(dir, n); if (dir && isExec(p)) return p; }
  }
  const known = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'
  ];
  for (const p of known) if (isExec(p)) return p;
  /* A Chromium another tool already cached (never downloaded by us). */
  const cache = path.join(os.homedir(), '.cache', 'ms-playwright');
  try {
    for (const d of fs.readdirSync(cache).filter(d => d.startsWith('chromium')).sort().reverse()) {
      for (const rel of ['chrome-linux64/chrome', 'chrome-linux/chrome',
        'chrome-headless-shell-linux64/chrome-headless-shell',
        'chrome-mac/Chromium.app/Contents/MacOS/Chromium', 'chrome-win/chrome.exe']) {
        const p = path.join(cache, d, rel); if (isExec(p)) return p;
      }
    }
  } catch { /* no cache — fine */ }
  return null;
}

/* ---------------- localhost static server (app/ only) ---------------- */
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon' };
function serveApp() {
  const server = http.createServer((req, res) => {
    let url;
    try { url = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname); }
    catch { res.writeHead(400); return res.end(); }
    if (url === '/') url = '/index.html';
    const file = path.resolve(appDir, '.' + url);
    /* Traversal guard: the resolved file must stay inside app/. */
    if (file !== appDir && !file.startsWith(appDir + path.sep)) { res.writeHead(403); return res.end(); }
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404); return res.end('not found'); }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream',
        'Cache-Control': 'no-store' });
      res.end(data);
    });
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () =>
    resolve({ server, url: `http://127.0.0.1:${server.address().port}/` })));
}

/* ---------------- CDP over the debugging pipe ---------------- */
class CDP {
  constructor(child) {
    this.child = child; this.id = 0; this.pending = new Map(); this.listeners = [];
    this.buf = Buffer.alloc(0);
    child.stdio[4].on('data', chunk => {
      this.buf = Buffer.concat([this.buf, chunk]);
      let i;
      while ((i = this.buf.indexOf(0)) >= 0) {
        const raw = this.buf.slice(0, i).toString('utf8');
        this.buf = this.buf.slice(i + 1);
        if (!raw) continue;
        let msg; try { msg = JSON.parse(raw); } catch { continue; }
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve, reject } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          msg.error ? reject(new Error(msg.error.message || JSON.stringify(msg.error))) : resolve(msg.result || {});
        } else if (msg.method) this.listeners.forEach(fn => fn(msg));
      }
    });
  }
  send(method, params = {}, sessionId) {
    const id = ++this.id;
    const msg = { id, method, params };
    if (sessionId) msg.sessionId = sessionId;
    return new Promise((resolve, reject) => {
      const t = setTimeout(() => { this.pending.delete(id); reject(new Error(`CDP timeout: ${method}`)); }, 20000);
      this.pending.set(id, { resolve: v => { clearTimeout(t); resolve(v); },
                             reject: e => { clearTimeout(t); reject(e); } });
      this.child.stdio[3].write(JSON.stringify(msg) + '\0');
    });
  }
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* In-page inspection. Kept as one string so the self-test and the real
 * views go through exactly the same checks. */
const INSPECT = `(() => {
  const vis = el => { if (!el) return false;
    const s = getComputedStyle(el);
    return s.display !== 'none' && s.visibility !== 'hidden' &&
      el.getClientRects().length > 0 && el.getBoundingClientRect().height > 0; };
  const active = document.querySelector('.view.active');
  const vw = window.innerWidth;
  const docW = Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0);
  let offender = null;
  if (docW > vw + 1) {
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.right <= vw + 1) continue;
      let clipped = false;
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const o = getComputedStyle(p).overflowX;
        if (o === 'auto' || o === 'scroll' || o === 'hidden' || o === 'clip') { clipped = true; break; }
      }
      if (!clipped && (!offender || r.right > offender.right))
        offender = { right: Math.round(r.right),
          what: el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') +
            (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : '') };
    }
  }
  /* Bottom nav, rendered: document overflow cannot see labels spilling
     into the NEXT tab (the 320/390px Explore/Stories and WordsGrammar
     collisions this gate's first shots showed, all inside the viewport).
     A visible label or icon must stay inside its own button, every tab
     keeps an accessible name (aria-label or label text, even when the
     label is visually hidden icons-only), and height never drops under
     48px. Width is not asserted at 44: eight tabs need 352px, so at
     320px a 44px-wide row is physically impossible without hiding a
     section — all eight stay visible, 39.5px wide x 48px tall there. */
  const navIssues = [];
  for (const b of document.querySelectorAll('.navbtn')) {
    const r = b.getBoundingClientRect();
    const span = b.querySelector('span');
    const name = (b.getAttribute('aria-label') || (span && span.textContent) || '').trim();
    const what = name || b.getAttribute('data-view') || 'nav tab';
    if (!name) navIssues.push(what + ': no accessible name');
    if (r.height < 48) navIssues.push(what + ': target ' + Math.round(r.height) + 'px tall (<48)');
    if (r.left < -1 || r.right > vw + 1) navIssues.push(what + ': tab outside viewport');
    for (const el of [span, b.querySelector('svg')]) {
      if (!el) continue;
      const e = el.getBoundingClientRect();
      /* width <=2 is the visually-hidden label, not a visible spill. */
      if (e.width > 2 && (e.left < r.left - 1 || e.right > r.right + 1))
        navIssues.push(what + ': ' + (el === span ? 'label' : 'icon') + ' ' +
          Math.round(e.width) + 'px spills outside its ' + Math.round(r.width) + 'px tab');
    }
  }

  /* Thumb audit, rendered: every visible interactive element in the
     active view must present a >=48x48 hit area (house thumb test,
     user video Dec 28 2026: thumb pad ~7mm, 24px icon fails, Apple
     44pt, Material 48dp; 44 is a labelled floor only where 48 breaks
     the layout). Named exceptions, same as tools/check-thumb-test.js:
     tappable reading words (.story-word, padded inside line-height),
     crossword cells (.xw-table, >=30px density floor), inline
     .linklike inside a sentence (incl. inline links in a paragraph),
     the visually-hidden file input behind its real Import button,
     checkbox/radio inputs whose wrapping label is the >=48px target,
     and .replay-span timeline width (width encodes duration; its
     height must still be 48). Width is asserted too: a 48px-tall,
     20px-wide icon button is still a missed thumb. */
  const thumbIssues = [];
  {
    const scope = active || document.body;
    const sel = 'button, a[href], input, select, textarea, summary, [role="button"], [tabindex]:not([tabindex="-1"])';
    for (const el of scope.querySelectorAll(sel)) {
      if (el.closest('.bottomnav')) continue; /* nav: own checks + 320px width exception above */
      if (!vis(el)) continue;
      if (el.matches('.story-word, .xw-table td, .xw-table input, .linklike:not(.standalone), .imported-file, .bs-select-hidden')) continue;
      /* Inline link inside a sentence: WCAG inline exception, same as .linklike. */
      if (el.tagName === 'A' && el.closest('p') && getComputedStyle(el).display === 'inline') continue;
      if (el.type === 'hidden') continue;
      const r = el.getBoundingClientRect();
      if ((el.type === 'checkbox' || el.type === 'radio')) {
        const lab = el.closest('label');
        if (lab && lab.getBoundingClientRect().height >= 48) continue;
      }
      const minW = el.matches('.replay-span') ? 0 : 48;
      if (r.width < minW || r.height < 48) {
        const label = (el.getAttribute('aria-label') || el.textContent || el.tagName).trim().replace(/\\s+/g, ' ').slice(0, 36);
        const cls = typeof el.className === 'string' && el.className.trim()
          ? '.' + el.className.trim().split(/\\s+/).join('.') : '';
        thumbIssues.push(el.tagName.toLowerCase() + cls + ' "' + label + '" ' +
          Math.round(r.width) + 'x' + Math.round(r.height) + 'px (<48 thumb target)');
      }
    }
  }
  return {
    vw, docW, offender, navIssues, thumbIssues,
    nav: document.querySelectorAll('.navbtn').length,
    activeId: active ? active.id : null,
    activeVisible: vis(active),
    text: active ? (active.innerText || '').trim().length : 0,
    interactive: active ? [...active.querySelectorAll('button, a, input, select, summary, [tabindex]')].filter(vis).length : 0,
  };
})()`;

async function main() {
  const chrome = findChrome();
  if (!chrome) {
    console.error('screenshot proof: SKIP — no Chromium/Chrome found ' +
      '(set CHROME_BIN). Rendered layout was NOT checked.');
    process.exit(allowSkip ? 0 : 1);
  }
  if (!fs.existsSync(path.join(appDir, 'index.html'))) {
    console.error(`screenshot proof: no app/index.html under ${root}`); process.exit(1);
  }
  console.log(`screenshot proof: browser ${chrome}`);
  fs.mkdirSync(outDir, { recursive: true });
  for (const f of fs.readdirSync(outDir))
    if (/^(desktop|mobile|320px)-[a-z-]+\.png$/.test(f)) fs.unlinkSync(path.join(outDir, f));

  const { server, url } = await serveApp();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'anf-shots-'));
  const child = spawn(chrome, [
    '--headless', '--remote-debugging-pipe', `--user-data-dir=${profile}`,
    /* --no-sandbox: CI/container Chrome often cannot sandbox; the only
     * page loaded is this checkout on 127.0.0.1, external DNS blocked. */
    '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--disable-extensions',
    '--no-first-run', '--mute-audio', '--lang=en-US', '--force-color-profile=srgb',
    '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'
  ], { stdio: ['ignore', 'ignore', 'pipe', 'pipe', 'pipe'], env: { ...process.env, TZ: 'UTC' } });
  let chromeErr = '';
  child.stderr.on('data', d => { chromeErr = (chromeErr + d).slice(-2000); });
  const watchdog = setTimeout(() => { console.error('screenshot proof: watchdog — killing browser'); child.kill('SIGKILL'); }, 240000);

  const fails = [], shots = [], notes = [];
  let pageErrors = [];
  try {
    const cdp = new CDP(child);
    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
    const send = (m, p) => cdp.send(m, p, sessionId);
    cdp.listeners.push(msg => {
      if (msg.sessionId !== sessionId) return;
      if (msg.method === 'Runtime.exceptionThrown')
        pageErrors.push('exception: ' + (msg.params.exceptionDetails.exception?.description ||
          msg.params.exceptionDetails.text || 'unknown').split('\n')[0]);
      else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error')
        pageErrors.push('console.error: ' + msg.params.args.map(a => a.value ?? a.description ?? '').join(' ').slice(0, 300));
      else if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error' &&
               !String(msg.params.entry.url || '').includes('api.github.com/repos/mwalikokelvo/AnFSpanish/releases/latest'))
        pageErrors.push('log: ' + String(msg.params.entry.text || '').slice(0, 300) +
          (msg.params.entry.url ? ` (${msg.params.entry.url})` : ''));
    });
    await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    /* Freeze the clock before any app script: word-of-the-day, streaks and
     * "today" must not change the proof between runs. Timers still run. */
    await send('Page.addScriptToEvaluateOnNewDocument', { source: `(() => {
      const Real = Date, fixed = new Real('${FIXED}T12:00:00Z').getTime();
      function Frozen(...a) { return a.length ? new Real(...a) : new Real(fixed); }
      Frozen.now = () => fixed; Frozen.parse = Real.parse; Frozen.UTC = Real.UTC;
      Frozen.prototype = Real.prototype; window.Date = Frozen;
    })()` });

    const evaluate = async expr => {
      const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error('evaluate: ' +
        (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
      return r.result.value;
    };
    const waitFor = async (expr, what, ms = 8000) => {
      const end = Date.now() + ms;
      while (Date.now() < end) {
        try { if (await evaluate(expr)) return true; } catch { /* context swapped mid-navigation */ }
        await sleep(150);
      }
      notes.push(`timed out waiting for ${what}`); return false;
    };
    const navigate = async target => {
      /* Wait for the load EVENT, not readyState: readyState is still
       * 'complete' for the old page until navigation commits. */
      const loaded = new Promise((resolve, reject) => {
        const t = setTimeout(() => reject(new Error('load timeout: ' + target.slice(0, 80))), 30000);
        const fn = msg => {
          if (msg.sessionId === sessionId && msg.method === 'Page.loadEventFired') {
            clearTimeout(t);
            cdp.listeners.splice(cdp.listeners.indexOf(fn), 1);
            resolve();
          }
        };
        cdp.listeners.push(fn);
      });
      const r = await send('Page.navigate', { url: target });
      if (r.errorText) throw new Error('navigate: ' + r.errorText);
      await loaded;
      await evaluate(`document.fonts ? document.fonts.ready.then(() => true) : true`).catch(() => {});
      await evaluate(`(() => { const s = document.createElement('style');
        s.textContent = '*{animation:none!important;transition:none!important;scroll-behavior:auto!important;caret-color:transparent!important}';
        document.head && document.head.appendChild(s); return true; })()`).catch(() => {});
      await sleep(400);
    };
    const viewport = async (w, h, mobile) => {
      await send('Emulation.setDeviceMetricsOverride',
        { width: w, height: h, deviceScaleFactor: 1, mobile: !!mobile });
      await send('Emulation.setTouchEmulationEnabled', { enabled: !!mobile }).catch(() => {});
    };

    /* One check pass, shared by self-test and real views. */
    const check = async (label, { view = null, anchor = null, shot = null, scrollTo = null } = {}) => {
      const found = [];
      const info = await evaluate(INSPECT);
      if (info.nav !== 8) found.push(`nav has ${info.nav} .navbtn, expected 8`);
      for (const n of info.navIssues || []) found.push('bottom nav: ' + n);
      for (const n of info.thumbIssues || []) found.push('thumb: ' + n);
      if (!info.activeId || !info.activeVisible) found.push(`no visible active view (${info.activeId})`);
      if (view && info.activeId !== 'view-' + view) found.push(`active view is ${info.activeId}, expected view-${view}`);
      if (info.text < 80) found.push(`blank-ish view: ${info.text} visible text chars (<80)`);
      if (info.interactive < 3) found.push(`only ${info.interactive} visible interactive elements (<3)`);
      if (info.docW > info.vw + 1)
        found.push(`horizontal overflow: document ${info.docW}px > viewport ${info.vw}px` +
          (info.offender ? ` (widest: ${info.offender.what} to ${info.offender.right}px)` : ''));
      if (anchor) {
        const ok = await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(anchor)});
          if (!el) return false; const s = getComputedStyle(el);
          return s.display !== 'none' && s.visibility !== 'hidden' && el.getClientRects().length > 0; })()`);
        if (!ok) found.push(`anchor ${anchor} missing or hidden`);
      }
      for (const e of pageErrors) found.push(e);
      pageErrors = [];
      if (shot) {
        await evaluate(scrollTo
          ? `document.querySelector(${JSON.stringify(scrollTo)})?.scrollIntoView(); true`
          : 'window.scrollTo(0, 0); true');
        await sleep(120);
        const { data } = await send('Page.captureScreenshot', { format: 'png', fromSurface: true });
        const png = Buffer.from(data, 'base64');
        fs.writeFileSync(path.join(outDir, shot), png);
        shots.push({ file: shot, bytes: png.length, view: info.activeId, text: info.text });
        /* A blank 390x844 PNG is a few KB; a real screen is far larger.
         * DOM checks above are primary — this only catches a dead paint. */
        if (png.length < 8000) found.push(`screenshot ${shot} suspiciously small (${png.length} bytes)`);
      }
      found.forEach(f => fails.push(`${label}: ${f}`));
      return found;
    };

    /* ---- negative self-test: the gate must catch a broken page ---- */
    await viewport(390, 844, true);
    pageErrors = [];
    await navigate('data:text/html,' + encodeURIComponent(
      '<!doctype html><title>broken</title><div style="width:2000px;height:10px"></div>' +
      '<button style="width:20px;height:20px">x</button>' +
      '<script>console.error("self-test boom"); throw new Error("self-test throw");</script>'));
    const before = fails.length;
    const caught = await check('self-test', {});
    fails.length = before; // expected failures, not app failures
    const kinds = ['nav', 'overflow', 'self-test boom', 'thumb:'].filter(k => caught.some(c => c.includes(k)));
    if (kinds.length < 4)
      throw new Error(`self-test FAILED: broken page only caught [${caught.join(' | ')}] — gate cannot be trusted`);
    notes.push(`self-test: broken page caught (${caught.length} failures incl. nav, overflow, console error)`);

    /* ---- real app ---- */
    const VIEWS = [
      ['explore', '#search-input'], ['stories', '#story-list'], ['review', '#review-body'],
      ['selftalk', '#selftalk-prompt'],
      ['learn', '#levels'], ['vocab', '#vocab-list'], ['grammar', '#conj-input'], ['more', '#progress-backup-card']
    ];
    const openView = async view => {
      await evaluate(`document.querySelector('.navbtn[data-view=${JSON.stringify(view)}]').click(); true`);
      await waitFor(`document.querySelector('.view.active')?.id === ${JSON.stringify('view-' + view)} &&
        (document.querySelector('.view.active').innerText || '').trim().length > 80`, view);
      await sleep(300);
    };
    const freshLoad = async seed => {
      pageErrors = [];
      await navigate(url);
      await evaluate(seed
        ? `(() => { localStorage.clear();
            localStorage.setItem('anf-spanish-points', JSON.stringify({ total: 340, today: 25, date: '${FIXED}' }));
            localStorage.setItem('anf-spanish-lookups', JSON.stringify({ words: { casa: true, hablar: true, gracias: true, libro: true } }));
            localStorage.setItem('anf-spanish-voice', 'mx'); return true; })()`
        : 'localStorage.clear(); true');
      /* First-load errors are kept: a crash only on first run is still a crash. */
      await navigate(url);
      /* Dictionary data loads async; shots before initAfterLoad would
       * prove a half-built screen (and nav taps in that window are how
       * this gate first found the renderToday wordlists race). */
      const ready = await waitFor(
        `/^\\d+ words$/.test(document.querySelector('#vocab-count')?.textContent || '')`,
        'dictionary load', 30000);
      if (!ready) fails.push('app data never finished loading (#vocab-count)');
      await sleep(300);
    };
    const runViews = async (tag, { shots: takeShots, reader = true, only = null }) => {
      for (const [view, anchor] of VIEWS) {
        if (only && !only.includes(view)) continue;
        await openView(view);
        await check(`${tag} ${view}`, { view, anchor, shot: takeShots ? `${tag}-${view}.png` : null });
        if (view === 'review' && reader) {
          const opened = await evaluate(`(() => { const t = document.querySelector('[data-review-mode="cloze"]');
            if (!t) return false; t.click();
            const start = [...document.querySelectorAll('#review-body button')]
              .find(b => b.textContent.includes('Start cloze'));
            if (!start) return false; start.click(); return true; })()`);
          if (!opened) { fails.push(`${tag} cloze: no cloze tab/start`); }
          else {
            await sleep(300);
            await check(`${tag} cloze`, { view: 'review', anchor: '#review-body', scrollTo: '#review-body',
              shot: takeShots ? `${tag}-cloze.png` : null });
          }
        }
        if (view === 'stories' && reader) {
          const opened = await evaluate(`(() => { const c = document.querySelector('.story-card');
            if (!c) return false; c.click(); return true; })()`);
          if (!opened) { fails.push(`${tag} reader: no .story-card to open`); continue; }
          await waitFor(`(document.querySelector('#story-text')?.innerText || '').length > 100`, 'reader text');
          await sleep(250);
          await check(`${tag} reader`, { view: 'stories', anchor: '#story-text', scrollTo: '#story-reader',
            shot: takeShots ? `${tag}-reader.png` : null });
        }
      }
    };

    await viewport(1280, 800, false); await freshLoad(false);
    await runViews('desktop-empty', { shots: true });
    await viewport(390, 844, true); await freshLoad(false);
    await runViews('mobile-empty', { shots: true });
    await viewport(320, 640, true); await freshLoad(false);
    await openView('explore');
    await check('320px explore', { view: 'explore', anchor: '#search-input', shot: '320px-explore.png' });
    await runViews('320px', { shots: false, only: ['stories', 'review', 'learn', 'vocab', 'grammar', 'more'] });
    await viewport(390, 844, true); await freshLoad(true);
    await runViews('mobile-sample', { shots: true, reader: false, only: ['explore', 'stories', 'review'] });

    /* Private session: answering a cloze item must write no schedule
       (nothing new exportable); ordinary session must. Synthetic
       answers on a fresh profile only; existing state untouched. */
    const answerCloze = async privateSession => {
      await freshLoad(false);
      await openView('review');
      return evaluate(`(() => {
        if (${privateSession}) sessionStorage.setItem('anf-spanish-private-session', '1');
        else sessionStorage.removeItem('anf-spanish-private-session');
        const t = document.querySelector('[data-review-mode="cloze"]');
        if (!t) return 'no cloze tab'; t.click();
        const start = [...document.querySelectorAll('#review-body button')]
          .find(b => b.textContent.includes('Start cloze'));
        if (!start) return 'no start'; start.click();
        const input = document.querySelector('#review-body input[name="drill-answer"]');
        const checkBtn = [...document.querySelectorAll('#review-body button')]
          .find(b => b.textContent.trim() === 'Check');
        if (!input || !checkBtn) return 'no input/check';
        input.value = 'synthetic'; checkBtn.click();
        return localStorage.getItem('anf-spanish-cloze-srs');
      })()`);
    };
    const priv = await answerCloze(true);
    if (priv !== null) fails.push('private cloze: schedule written in private session: ' + priv);
    const ord = await answerCloze(false);
    if (!ord) fails.push('ordinary cloze: schedule not written (' + ord + ')');
    if (priv === null && ord) notes.push('private cloze: no schedule written; ordinary: schedule written');

    await cdp.send('Browser.close').catch(() => {});
  } finally {
    clearTimeout(watchdog);
    child.kill('SIGKILL');
    server.close();
    fs.rmSync(profile, { recursive: true, force: true });
  }

  fs.writeFileSync(path.join(outDir, 'report.json'),
    JSON.stringify({ browser: chrome, frozenDate: FIXED, shots, notes, fails }, null, 2) + '\n');
  notes.forEach(n => console.log('  note: ' + n));
  if (fails.length) {
    console.error(`screenshot proof: ${fails.length} failure(s) — shots in ${outDir}`);
    fails.forEach(f => console.error('  FAIL ' + f));
    if (chromeErr) console.error('  (browser stderr tail: ' + chromeErr.split('\n').filter(Boolean).slice(-2).join(' | ') + ')');
    process.exit(1);
  }
  console.log(`screenshot proof: pass (${shots.length} real screenshots in ${path.relative(root, outDir) || outDir}, ` +
    'desktop 1280 + mobile 390 + 320px overflow pass, empty + sample state, ' +
    'no console errors, no overflow, no blank view, nav labels inside their tabs). Device verdict still owed.');
}
main().catch(e => { console.error('screenshot proof: ' + (e.stack || e)); process.exit(1); });

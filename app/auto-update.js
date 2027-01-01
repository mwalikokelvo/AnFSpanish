/* Auto-update popup — checks GitHub Releases for a newer AnF Spanish.
   One unauthenticated GET of the public latest-release endpoint at launch,
   every 6 hours while the app stays open, and on close: the native shell
   intercepts the window close request and asks this module first (the
   popup's Remind me later / Skip version then completes the close;
   Download now stays open and downloads), and the web/PWA build checks
   when the app is backgrounded, presenting the popup on return. No
   telemetry, no account, nothing about the user or device is sent.
   Offline, rate-limited or malformed answers are silent and never block
   the app or trap the user in a close they asked for. A newer version
   shows one glass popup (Download now / Remind me later / Skip version);
   the reminder/skip choice persists in localStorage. More > About also
   has a manual "Check for updates" button the user physically clicks;
   it always answers honestly (up to date / newer / offline /
   rate-limited) and ignores skip/snooze.

   Download rule (user, Dec 28, 2026): one click and the download
   starts INSIDE the app — never rerouted to GitHub, HuggingFace, or
   a browser page. Native shell: the Rust download_update command
   streams to disk with Range resume + incremental SHA-256 (no size
   cap; the old 64 MiB in-webview verify cap sent every real
   364-443 MB asset to the browser). Web: app/inapp-download.js
   streams to OPFS with the same resume/verify. Progress, pause,
   resume, cancel and retry all live in the popup; size and licence
   are shown before the tap; a checksum mismatch deletes the file
   and installs nothing; no published checksum is labelled and the
   user chooses in-app. Activation hands the verified file to the
   OS installer, labelled as an OS step. Web/PWA updates reload
   in-app through the service worker. Never uninstall first, never
   auto-install. Original code. */
(function (root) {
  'use strict';

  /* The version this build carries. Kept in step with tauri.conf.json,
     Cargo.toml and package.json — scripts/check-version.py enforces all
     four, so a release can never ship checking against a stale number.
     In the native shell the reported app version wins when available. */
  var CURRENT_VERSION = '1.4.0';
  var RELEASES_URL =
    'https://api.github.com/repos/mwalikokelvo/AnFSpanish/releases/latest';
  var CHECK_EVERY_MS = 6 * 60 * 60 * 1000;
  var SNOOZE_MS = 24 * 60 * 60 * 1000;
  var STATE_KEY = 'anf-spanish-auto-update';

  /* ---------- pure logic (node-tested in tools/test-auto-update.js) ---------- */

  /* Parse "v1.2.3", "1.2.3-beta.1", "1.2" -> {core:[1,2,3], pre:[...]}
     or null when malformed. Build metadata (+...) is ignored. */
  function parseVersion(raw) {
    if (typeof raw !== 'string') return null;
    var m = /^\s*v?(\d+)(?:\.(\d+))?(?:\.(\d+))?(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?\s*$/
      .exec(raw);
    if (!m) return null;
    var pre = m[4] ? m[4].split('.') : [];
    if (pre.some(function (p) { return p === ''; })) return null;
    return {
      core: [Number(m[1]), Number(m[2] || 0), Number(m[3] || 0)],
      pre: pre,
      text: raw.trim().replace(/^v/i, '')
    };
  }

  /* Semver order: -1 / 0 / 1, or null when either side is malformed.
     A release outranks its prereleases (1.4.0 > 1.4.0-beta.1);
     prerelease identifiers compare numerically when numeric, numeric
     before alphanumeric, shorter list first when it is a prefix. */
  function compareVersions(a, b) {
    var va = parseVersion(a), vb = parseVersion(b);
    if (!va || !vb) return null;
    for (var i = 0; i < 3; i++) {
      if (va.core[i] !== vb.core[i]) return va.core[i] < vb.core[i] ? -1 : 1;
    }
    if (!va.pre.length && !vb.pre.length) return 0;
    if (!va.pre.length) return 1;
    if (!vb.pre.length) return -1;
    for (var j = 0; j < Math.max(va.pre.length, vb.pre.length); j++) {
      if (j >= va.pre.length) return -1;
      if (j >= vb.pre.length) return 1;
      var pa = va.pre[j], pb = vb.pre[j];
      if (pa === pb) continue;
      var na = /^\d+$/.test(pa), nb = /^\d+$/.test(pb);
      if (na && nb) return Number(pa) < Number(pb) ? -1 : 1;
      if (na) return -1;
      if (nb) return 1;
      return pa < pb ? -1 : 1;
    }
    return 0;
  }

  function isAsset(a) {
    return !!a && typeof a.name === 'string' && a.name !== '' &&
      typeof a.browser_download_url === 'string' &&
      /^https:\/\/github\.com\/mwalikokelvo\/AnFSpanish\/releases\/download\//
        .test(a.browser_download_url);
  }

  /* The one asset this platform installs, or null (web, or the release
     has no matching asset — there is no browser fallback). Only
     this repo's own release-download URLs are ever picked. */
  function pickAsset(assets, platform) {
    if (!Array.isArray(assets)) return null;
    var usable = assets.filter(isAsset);
    function first(re) {
      for (var i = 0; i < usable.length; i++) {
        if (re.test(usable[i].name)) return usable[i];
      }
      return null;
    }
    if (platform === 'android') return first(/android.*\.apk$/i) || first(/\.apk$/i);
    if (platform === 'windows') {
      return first(/windows-setup\.exe$/i) || first(/-setup\.exe$/i);
    }
    if (platform === 'linux') return first(/\.AppImage$/);
    if (platform === 'macos') return first(/\.dmg$/i);
    return null;
  }

  function platformFrom(userAgent, isNative) {
    if (!isNative) return 'web';
    var ua = String(userAgent || '');
    if (/Android/i.test(ua)) return 'android';
    if (/Windows/i.test(ua)) return 'windows';
    if (/Macintosh|Mac OS X/i.test(ua)) return 'macos';
    if (/Linux|X11/i.test(ua)) return 'linux';
    return 'web';
  }

  /* SHA256SUMS text -> { filename: hex }. Lines are "<hex>  <name>"
     (an optional "*" binary marker before the name is tolerated). */
  function parseChecksums(text) {
    var out = {};
    if (typeof text !== 'string') return out;
    text.split(/\r?\n/).forEach(function (line) {
      var m = /^([0-9a-fA-F]{64})\s+\*?(.+?)\s*$/.exec(line);
      if (m) out[m[2]] = m[1].toLowerCase();
    });
    return out;
  }

  /* 'match' | 'mismatch' | 'unknown' (no published sum for this file). */
  function checksumVerdict(sums, name, actualHex) {
    if (!sums || typeof actualHex !== 'string') return 'unknown';
    var expected = sums[name];
    if (!expected) return 'unknown';
    return expected === actualHex.toLowerCase() ? 'match' : 'mismatch';
  }

  /* Should the popup show? Pure decision over the fetched release and
     the persisted state. Anything malformed is a silent no. Once a
     version has been shown it does not pop again unless the user chose
     Later and the 24-hour snooze has run out; Skip silences that
     version only, so a still-newer release pops. */
  function decide(input) {
    var no = function (reason) { return { show: false, reason: reason }; };
    if (!input || typeof input !== 'object') return no('malformed');
    var release = input.release;
    if (!release || typeof release !== 'object') return no('malformed');
    var latest = parseVersion(release.tag_name);
    if (!latest) return no('malformed');
    var cmp = compareVersions(latest.text, input.current);
    if (cmp === null) return no('malformed');
    if (cmp <= 0) return no(cmp === 0 ? 'current' : 'older');
    /* A manual check is the user asking: skip/snooze/shown never
       silence it. */
    if (input.manual) return { show: true, reason: 'newer', version: latest.text };
    var state = (input.state && typeof input.state === 'object')
      ? input.state : {};
    var now = typeof input.now === 'number' ? input.now : Date.now();
    if (state.skippedVersion === latest.text) return no('skipped');
    var snoozed = state.snoozeVersion === latest.text &&
      typeof state.snoozeUntil === 'number' && state.snoozeUntil > now;
    if (snoozed) return no('snoozed');
    var snoozeExpired = state.snoozeVersion === latest.text &&
      typeof state.snoozeUntil === 'number' && state.snoozeUntil <= now;
    /* Shown-once suppresses for 24h only, never forever: if the app
       was killed with the popup up, the user never chose anything and
       must not lose the update notice permanently. Legacy state with
       no shownUntil counts as expired and re-shows once. */
    var shownFresh = state.shownVersion === latest.text &&
      typeof state.shownUntil === 'number' && state.shownUntil > now;
    if (shownFresh && !snoozeExpired) return no('already-shown');
    return { show: true, reason: 'newer', version: latest.text };
  }

  function formatSize(bytes) {
    if (typeof bytes !== 'number' || !(bytes > 0)) return '';
    if (bytes < 1024 * 1024) return Math.max(1, Math.round(bytes / 1024)) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(bytes >= 100 * 1024 * 1024 ? 0 : 1) + ' MB';
  }

  /* Release notes as safe plain text: bounded, never markup. The popup
     assigns this with textContent only. */
  function truncateNotes(body, limit) {
    if (typeof body !== 'string') return '';
    var text = body.replace(/\r\n/g, '\n').trim();
    var max = typeof limit === 'number' && limit > 0 ? limit : 600;
    if (text.length <= max) return text;
    return text.slice(0, max).replace(/\s+\S*$/, '') + '…';
  }

  /* Popup summary (owner screenshot Dec 31, 2026): the 1.3.0 popup
     showed raw markdown, Windows/Linux install instructions on an
     Android phone, and a wall of text. The popup now shows at most
     3 plain bullets for THIS platform only; size and install-over
     guidance are added by the card itself. Markdown is stripped,
     never rendered as markup and never shown raw. */
  var PLATFORM_WORDS = {
    android: /\b(android|apk)\b/i,
    windows: /\b(windows|setup\.exe|portable\.zip|smartscreen)\b/i,
    linux: /\b(linux|appimage|chmod)\b/i,
    macos: /\b(macos|mac os|iphone|ipad|ios|dmg)\b/i,
    web: /\b(web app|browser)\b/i
  };
  function stripMarkdown(text) {
    return String(text || '')
      .replace(/<!--[^]*?-->/g, ' ')
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/https?:\/\/\S+/g, ' ')
      .replace(/`([^`]*)`/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/__([^_]+)__/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .replace(/^\s{0,3}#{1,6}\s+/gm, '')
      .replace(/^\s*>\s?/gm, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function cleanBullet(raw, platform) {
    var text = stripMarkdown(raw);
    /* Cut verifier/internal tails: "Covered by verify-x.js in CI.
       Device UNVERIFIED." and friends never reach the user. */
    text = text.replace(/\s*Covered by\b[^]*$/i, '');
    text = text.replace(/\s*\b(?:verify|test)-[\w-]+\.(?:js|cjs|py)\b[^]*$/i, '');
    text = text.replace(/\s*\([^)]*\bchecks?\b[^)]*\)/gi, '');
    text = text.replace(/\s*[^.]*\bUNVERIFIED\b[^.]*\.?\s*$/i, '');
    text = text.replace(/\s+/g, ' ').trim();
    if (!text) return '';
    /* Platform-only: a bullet naming another platform (and not this
       one) is dropped, so Android never sees Windows/Linux steps. */
    var mine = PLATFORM_WORDS[platform];
    for (var name in PLATFORM_WORDS) {
      if (name !== platform && PLATFORM_WORDS[name].test(text) &&
          !(mine && mine.test(text))) return '';
    }
    /* Install/download instruction lines belong to the card's own
       size + install-over lines, not the bullets. */
    if (/^(android|windows|linux|iphone|ipad|macos)\s*:/i.test(text)) return '';
    if (/\b(install over|never uninstall|make it executable|run anyway|allow installs)\b/i.test(text) &&
        text.length < 160) return '';
    if (/^full changelog\b/i.test(text)) return '';
    return truncateNotes(text, 140);
  }
  function popupSummary(body, platform) {
    if (typeof body !== 'string' || !body.trim()) return [];
    var lines = body.replace(/\r\n/g, '\n').split('\n');
    /* Prefer the What's new section; otherwise every bullet outside
       Download/Install/Known-limits sections. */
    var section = '', inWhatsNew = false, sawWhatsNew = false;
    var whatsNew = [], other = [];
    lines.forEach(function (line) {
      var heading = /^#{1,3}\s+(.*)$/.exec(line);
      if (heading) {
        section = stripMarkdown(heading[1]).toLowerCase();
        inWhatsNew = /what'?s new/.test(section);
        if (inWhatsNew) sawWhatsNew = true;
        return;
      }
      var bullet = /^\s*[-*]\s+(.*)$/.exec(line);
      if (!bullet) return;
      if (inWhatsNew) whatsNew.push(bullet[1]);
      /* Old wall bodies put changelog bullets after the Install
         section with no new heading, so collect every other bullet
         and let cleanBullet drop platform/install/jargon lines. */
      else other.push(bullet[1]);
    });
    var source = sawWhatsNew ? whatsNew : other;
    var out = [];
    for (var i = 0; i < source.length && out.length < 3; i++) {
      var clean = cleanBullet(source[i], platform || 'web');
      if (clean && out.indexOf(clean) < 0) out.push(clean);
    }
    return out;
  }

  /* Honest failure verdict for a manual check. Only a network-level
     failure (fetch itself rejecting, e.g. TypeError) may be called
     'offline'. An HTTP answer (500 etc.) or an unreadable body is the
     update service failing, not the user being offline; a timeout is
     likewise not proof of being offline. 403/429 is rate-limiting. */
  function failureStatus(err) {
    if (!err || typeof err !== 'object') return 'error';
    if (err.status === 403 || err.status === 429) return 'rate-limited';
    if (err.kind === 'http' || err.kind === 'parse') return 'error';
    if (typeof err.status === 'number') return 'error';
    if (err.name === 'AbortError' || err.name === 'SyntaxError') return 'error';
    return 'offline';
  }

  var api = {
    CURRENT_VERSION: CURRENT_VERSION,
    RELEASES_URL: RELEASES_URL,
    CHECK_EVERY_MS: CHECK_EVERY_MS,
    SNOOZE_MS: SNOOZE_MS,
    parseVersion: parseVersion,
    compareVersions: compareVersions,
    pickAsset: pickAsset,
    platformFrom: platformFrom,
    parseChecksums: parseChecksums,
    checksumVerdict: checksumVerdict,
    decide: decide,
    failureStatus: failureStatus,
    formatSize: formatSize,
    truncateNotes: truncateNotes,
    stripMarkdown: stripMarkdown,
    popupSummary: popupSummary
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.AnFSpanishAutoUpdate = api;

  /* ---------- browser side (never runs under node) ---------- */
  if (typeof document === 'undefined' || typeof fetch === 'undefined') return;

  var popupOpen = false;

  function loadState() {
    try {
      var raw = root.localStorage && root.localStorage.getItem(STATE_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (e) { return {}; }
  }
  function saveState(state) {
    try {
      if (root.localStorage) {
        root.localStorage.setItem(STATE_KEY, JSON.stringify(state));
      }
    } catch (e) { /* private mode etc.: popup still works this launch */ }
  }

  function currentVersion() {
    var app = root.__TAURI__ && root.__TAURI__.app;
    if (app && app.getVersion) {
      return app.getVersion().then(function (v) {
        return parseVersion(v) ? v : CURRENT_VERSION;
      }).catch(function () { return CURRENT_VERSION; });
    }
    return Promise.resolve(CURRENT_VERSION);
  }

  function fetchJson(url) {
    var controller = typeof AbortController !== 'undefined'
      ? new AbortController() : null;
    var timer = controller
      ? setTimeout(function () { controller.abort(); }, 10000) : null;
    return fetch(url, {
      headers: { 'Accept': 'application/vnd.github+json' },
      keepalive: true,
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      if (timer) clearTimeout(timer);
      if (!res.ok) {
        var err = new Error('http ' + res.status);
        err.status = res.status;
        err.kind = 'http';
        throw err;
      }
      return res.json().catch(function (parseErr) {
        var err = new Error('unreadable answer');
        err.kind = 'parse';
        err.cause = parseErr;
        throw err;
      });
    }).catch(function (err) {
      if (timer) clearTimeout(timer);
      throw err;
    });
  }

  var pendingPopup = null; /* found while hidden; shown on return */
  var lastCheckAt = 0;
  var attachCloseIntent = null; /* open popup: adopt a close request */

  function check(manual, opts) {
    opts = opts || {};
    if (popupOpen) return Promise.resolve({ status: 'busy' });
    lastCheckAt = Date.now();
    return currentVersion().then(function (current) {
      return fetchJson(RELEASES_URL).then(function (release) {
        var verdict = decide({
          current: current, release: release,
          state: loadState(), now: Date.now(), manual: !!manual
        });
        if (verdict.show) {
          if (document.hidden && !opts.closeIntent) {
            /* Backgrounded/closing web build: hold the popup for the
               return instead of rendering into a hidden page. */
            pendingPopup = { release: release, version: verdict.version,
                             current: current };
          } else {
            showPopup(release, verdict.version, current, opts);
          }
          return { status: 'newer', version: verdict.version, current: current };
        }
        if (verdict.reason === 'current' || verdict.reason === 'older') {
          return { status: 'current', current: current };
        }
        if (verdict.reason === 'malformed') {
          return { status: 'error', current: current };
        }
        return { status: 'quiet', reason: verdict.reason, current: current };
      }).catch(function (err) {
        return { status: failureStatus(err), current: current };
      });
    }).catch(function () { return { status: 'error' }; });
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function showPopup(release, version, current, opts) {
    opts = opts || {};
    if (popupOpen || !document.body) return;
    popupOpen = true;
    pendingPopup = null; /* a shown popup supersedes a held one */
    attachCloseIntent = function () { opts.closeIntent = true; };
    var state = loadState();
    state.shownVersion = version;
    state.shownUntil = Date.now() + SNOOZE_MS;
    saveState(state);

    var isNative = !!root.__TAURI__;
    var platform = platformFrom(
      root.navigator && root.navigator.userAgent, isNative);
    var asset = pickAsset(release.assets, platform);
    var sumsAsset = Array.isArray(release.assets)
      ? release.assets.filter(function (a) {
          return isAsset(a) && a.name === 'SHA256SUMS';
        })[0] || null
      : null;

    var overlay = el('div', 'au-overlay');
    var card = el('section', 'au-card');
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-labelledby', 'au-title');

    card.appendChild(el('p', 'au-kicker', 'Update available'));
    var title = el('h2', 'au-title', 'AnF Spanish ' + version);
    title.id = 'au-title';
    card.appendChild(title);

    var meta = 'You have ' + current + '.';
    var when = release.published_at ? new Date(release.published_at) : null;
    if (when && !isNaN(when.getTime())) {
      meta += ' Released ' + when.toLocaleDateString(undefined, {
        year: 'numeric', month: 'long', day: 'numeric'
      }) + '.';
    }
    /* Size, licence and the large-download warning are shown BEFORE
       the tap, in this same card — shown, not a second gate. */
    if (asset && formatSize(asset.size)) {
      meta += ' Download: ' + formatSize(asset.size) +
        ', inside this app — no browser, no other site.';
      if (asset.size > 50 * 1024 * 1024) {
        meta += ' Large download — Wi-Fi recommended.';
      }
    }
    if (platform === 'web') {
      meta += ' Download now reloads the app in place — no other ' +
        'site, and your progress stays on this device.';
    }
    card.appendChild(el('p', 'au-meta', meta));

    /* At most 3 plain bullets for this platform; never raw markdown,
       never another platform's install steps, never a wall. */
    var bullets = popupSummary(release.body, platform);
    if (bullets.length) {
      var list = el('ul', 'au-notes');
      bullets.forEach(function (b) { list.appendChild(el('li', '', b)); });
      card.appendChild(list);
    }

    card.appendChild(el('p', 'au-meta',
      'Install it over the app you have — never uninstall first, ' +
      'or your progress on this device is deleted.'));

    var barWrap = el('div', 'au-progress');
    barWrap.setAttribute('role', 'progressbar');
    barWrap.setAttribute('aria-label', 'Update download progress');
    barWrap.setAttribute('aria-valuemin', '0');
    barWrap.setAttribute('aria-valuemax', '100');
    barWrap.setAttribute('aria-valuenow', '0');
    barWrap.hidden = true;
    var bar = el('div', 'au-progress-bar');
    barWrap.appendChild(bar);
    card.appendChild(barWrap);

    var status = el('p', 'au-status');
    status.setAttribute('role', 'status');
    card.appendChild(status);

    var actions = el('div', 'au-actions');
    var updateBtn = el('button', 'au-btn au-btn-primary', 'Download now');
    var pauseBtn = el('button', 'au-btn', 'Pause');
    var cancelBtn = el('button', 'au-btn', 'Cancel download');
    var laterBtn = el('button', 'au-btn', 'Remind me later');
    var skipBtn = el('button', 'au-btn au-btn-quiet', 'Skip version');
    pauseBtn.hidden = true; cancelBtn.hidden = true;
    [updateBtn, pauseBtn, cancelBtn, laterBtn, skipBtn].forEach(function (b) {
      b.type = 'button';
      actions.appendChild(b);
    });
    card.appendChild(actions);
    overlay.appendChild(card);
    document.body.appendChild(overlay);
    updateBtn.focus();

    var downloading = false;
    var webDownload = null;      /* AnFInAppDownload handle (web path) */
    var nativeUnlisten = null;   /* Tauri event unlisten */
    var downloadedPath = null;   /* native verified file path */
    var downloadedFile = null;   /* web verified File (OPFS/memory) */
    var unverifiedChoice = false;
    var nativeStarted = false;
    var pendingControl = null;

    function close() {
      popupOpen = false;
      attachCloseIntent = null;
      document.removeEventListener('keydown', onKey);
      if (nativeUnlisten) { nativeUnlisten(); nativeUnlisten = null; }
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }
    function finishCloseIntent() {
      if (!opts.closeIntent) return;
      opts.closeIntent = false;
      confirmNativeClose();
    }
    function later() {
      if (downloading) {
        /* Never trap the user in the modal: pause, keep the partial
           for resume, and close. */
        pauseBtn.click();
        status.textContent = 'Pausing — reopen the update to resume.';
        setTimeout(function () { close(); finishCloseIntent(); }, 350);
        return;
      }
      var s = loadState();
      s.snoozeVersion = version;
      s.snoozeUntil = Date.now() + SNOOZE_MS;
      saveState(s);
      close();
      finishCloseIntent();
    }
    function onKey(e) { if (e.key === 'Escape') later(); }
    document.addEventListener('keydown', onKey);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) later();
    });
    laterBtn.addEventListener('click', later);
    skipBtn.addEventListener('click', function () {
      if (downloading) return;
      var s = loadState();
      s.skippedVersion = version;
      saveState(s);
      close();
      finishCloseIntent();
    });

    function setDownloading(on) {
      downloading = on;
      pauseBtn.hidden = !on;
      cancelBtn.hidden = !on;
      laterBtn.disabled = on;
      skipBtn.disabled = on;
      updateBtn.disabled = on;
      barWrap.hidden = !on && !downloadedPath && !downloadedFile;
    }
    function showProgress(received, total, label) {
      barWrap.hidden = false;
      var pct = total ? Math.min(100, Math.floor(received * 100 / total)) : 0;
      bar.style.width = pct + '%';
      barWrap.setAttribute('aria-valuenow', String(pct));
      status.textContent = label + ': ' + formatSize(received) +
        (total ? ' of ' + formatSize(total) + ' (' + pct + '%)' : '') + '…';
    }

    function offerInstall(verified) {
      setDownloading(false);
      bar.style.width = '100%';
      barWrap.setAttribute('aria-valuenow', '100');
      status.textContent = (verified
        ? 'Downloaded in-app and checksum verified against SHA256SUMS. '
        : 'Downloaded in-app. This release published no checksum for ' +
          'it, so it cannot be checksum-verified. ') +
        'Tap Install — your device installer opens (that step belongs ' +
        'to the operating system). Install over the existing app.';
      updateBtn.disabled = false;
      updateBtn.textContent = verified ? 'Install update' : 'Install anyway';
      updateBtn.onclick = install;
    }
    function install() {
      if (opts.closeIntent) {
        /* Installing means stay open for the OS installer step. */
        opts.closeIntent = false;
        cancelNativeClose();
      }
      var core = root.__TAURI__ && root.__TAURI__.core;
      if (downloadedPath && core && core.invoke) {
        status.textContent = 'Opening the device installer…';
        core.invoke('install_downloaded_update', { path: downloadedPath })
          .then(function () {
            status.textContent = 'Installer opened. Install over the ' +
              'existing app — never uninstall first.';
          })
          .catch(function (err) {
            status.textContent = 'The installer could not be opened (' +
              String(err) + '). The verified download is kept in the ' +
              'app; tap Install to try again.';
          });
        return;
      }
      if (downloadedFile) {
        /* Web: hand the verified file to the browser's own save —
           still no external site; the bytes are already here. */
        var url = URL.createObjectURL(downloadedFile);
        var a = document.createElement('a');
        a.href = url; a.download = asset.name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
        status.textContent = 'Saved from inside the app. Open the ' +
          'saved file and install over the existing app.';
      }
    }

    function downloadFailed(err) {
      setDownloading(false);
      updateBtn.disabled = false;
      updateBtn.textContent = err && err.code === 'mismatch'
        ? 'Download again' : 'Retry download (resumes)';
      updateBtn.onclick = startDownload;
      status.textContent = String((err && err.message) || err) +
        ' Nothing was installed and you were not sent to any website.';
    }

    function nativeDownload(expectedSha) {
      var core = root.__TAURI__.core;
      var eventApi = root.__TAURI__.event;
      var listen = eventApi && eventApi.listen
        ? eventApi.listen('update-download', function (e) {
            var p = e.payload || {};
            if (p.state === 'downloading') {
              showProgress(p.received || 0, p.total || asset.size || 0,
                'Downloading in-app');
            } else if (p.state === 'verifying') {
              status.textContent = 'Verifying checksum…';
            }
          })
        : Promise.resolve(null);
      return listen.then(function (unlisten) {
        nativeUnlisten = unlisten;
        nativeStarted = true;
        var invokePromise = core.invoke('download_update', {
          url: asset.browser_download_url, name: asset.name,
          expectedSha256: expectedSha || null,
          expectedSize: asset.size || 0
        });
        if (pendingControl) {
          var action = pendingControl; pendingControl = null;
          core.invoke('download_update_control', { action: action })
            .catch(function () {});
        }
        return invokePromise;
      }).then(function (r) {
        nativeStarted = false;
        if (nativeUnlisten) { nativeUnlisten(); nativeUnlisten = null; }
        if (r.state === 'paused') {
          setDownloading(false);
          cancelBtn.hidden = false;
          updateBtn.disabled = false;
          updateBtn.textContent = 'Resume download';
          updateBtn.onclick = startDownload;
          status.textContent = 'Paused at ' + (formatSize(r.received) || '0 KB') +
            '. Resume continues from there, even after closing the app.';
          return;
        }
        if (r.state === 'cancelled') {
          setDownloading(false);
          updateBtn.disabled = false;
          updateBtn.textContent = 'Download now';
          updateBtn.onclick = startDownload;
          barWrap.hidden = true;
          status.textContent = 'Download cancelled; the partial file ' +
            'was deleted. Nothing was installed.';
          return;
        }
        downloadedPath = r.path;
        offerInstall(!!r.verified);
      });
    }

    function webDownloadStart(expectedSha) {
      var D = root.AnFInAppDownload;
      if (!D) throw new Error('In-app downloader unavailable in this build.');
      var storage = D.opfsAvailable()
        ? D.opfsStorage(asset.name) : D.memoryStorage();
      if (!D.opfsAvailable()) {
        status.textContent = 'This browser has no private file ' +
          'storage, so the download is held in memory while it ' +
          'verifies; a very large file may fail here.';
      }
      webDownload = D.createDownload({
        url: asset.browser_download_url, name: asset.name,
        size: asset.size || 0, expectedSha256: expectedSha,
        storage: storage,
        onProgress: function (p) {
          if (p.state === 'downloading') {
            showProgress(p.received, p.total, 'Downloading in-app');
          } else if (p.state === 'verifying') {
            status.textContent = 'Verifying checksum…';
          }
        }
      });
      return webDownload.start().then(function (r) {
        if (r.state === 'paused') {
          setDownloading(false);
          cancelBtn.hidden = false;
          updateBtn.disabled = false;
          updateBtn.textContent = 'Resume download';
          updateBtn.onclick = startDownload;
          status.textContent = 'Paused at ' + (formatSize(r.received) || '0 KB') +
            '. Resume continues from there.';
          return;
        }
        return storage.file().then(function (f) {
          downloadedFile = f;
          offerInstall(!!r.verified);
        });
      }).catch(function (err) {
        if (webDownload && webDownload.state === 'cancelled') {
          setDownloading(false);
          updateBtn.disabled = false;
          updateBtn.textContent = 'Download now';
          updateBtn.onclick = startDownload;
          barWrap.hidden = true;
          status.textContent = 'Download cancelled; the partial file ' +
            'was deleted. Nothing was installed.';
          return;
        }
        throw err;
      });
    }

    function startDownload() {
      if (opts.closeIntent) {
        /* Download now means stay open; the close is cancelled and
           the next close request checks again. */
        opts.closeIntent = false;
        cancelNativeClose();
      }
      if (platform === 'web') {
        /* Web/PWA: the new build arrives through the service worker;
           reload inside the app — never a release page. */
        status.textContent = 'Checking for the new build, then reloading…';
        var reload = function () { root.location.reload(); };
        if (root.navigator && navigator.serviceWorker &&
            navigator.serviceWorker.getRegistration) {
          navigator.serviceWorker.getRegistration().then(function (reg) {
            return reg ? reg.update() : null;
          }).then(reload, reload);
        } else reload();
        return;
      }
      if (!asset) {
        status.textContent = 'This release has no download for this ' +
          'device, so there is nothing to install here. You have not ' +
          'been sent to any website.';
        return;
      }
      setDownloading(true);
      status.textContent = 'Starting the download inside the app…';
      /* SHA256SUMS via the api.github.com asset endpoint: the
         browser_download_url redirects to a host with no CORS
         headers, so a webview fetch of it always fails and would
         falsely label every update "no checksum published". The API
         endpoint is CORS-enabled. Timeout so the modal never hangs. */
      var sumsPromise = sumsAsset && sumsAsset.id
        ? (function () {
            var c = typeof AbortController !== 'undefined'
              ? new AbortController() : null;
            var t = c ? setTimeout(function () { c.abort(); }, 15000) : null;
            return fetch('https://api.github.com/repos/mwalikokelvo/' +
              'AnFSpanish/releases/assets/' + sumsAsset.id, {
                headers: { 'Accept': 'application/octet-stream' },
                signal: c ? c.signal : undefined
              }).then(function (res) {
                if (t) clearTimeout(t);
                if (!res.ok) throw new Error('http ' + res.status);
                return res.text();
              }).then(function (text) {
                return parseChecksums(text)[asset.name] || null;
              }).catch(function () { return null; });
          })()
        : Promise.resolve(null);
      sumsPromise.then(function (expectedSha) {
        if (!expectedSha && !unverifiedChoice) {
          /* No published checksum: say so in-app and let the user
             choose here — never a browser reroute. */
          setDownloading(false);
          barWrap.hidden = true;
          status.textContent = 'This release published no SHA-256 ' +
            'checksum for ' + asset.name + ', so the download cannot ' +
            'be checksum-verified. It still downloads inside the app.';
          updateBtn.disabled = false;
          updateBtn.textContent = 'Download anyway (unverified)';
          updateBtn.onclick = function () {
            unverifiedChoice = true;
            startDownload();
          };
          return null;
        }
        return isNative && root.__TAURI__.core
          ? nativeDownload(expectedSha)
          : webDownloadStart(expectedSha);
      }).catch(downloadFailed);
    }
    updateBtn.onclick = startDownload;

    pauseBtn.addEventListener('click', function () {
      var core = root.__TAURI__ && root.__TAURI__.core;
      if (isNative && core && !nativeStarted) {
        pendingControl = 'pause';
      } else if (isNative && core) {
        core.invoke('download_update_control', { action: 'pause' })
          .catch(function () {});
      } else if (webDownload) {
        webDownload.pause();
      }
      status.textContent = 'Pausing…';
    });
    cancelBtn.addEventListener('click', function () {
      var core = root.__TAURI__ && root.__TAURI__.core;
      if (!downloading) {
        /* Paused: no run is active to observe the flag. Web deletes
           the partial here; native partial is deleted on next start
           only if the user cancels during a run, so say so honestly
           and offer resume-then-cancel. */
        if (webDownload) {
          webDownload.cancel().then(function () {
            cancelBtn.hidden = true;
            barWrap.hidden = true;
            updateBtn.textContent = 'Download now';
            updateBtn.onclick = startDownload;
            status.textContent = 'Download cancelled; the partial ' +
              'file was deleted. Nothing was installed.';
          });
        } else if (core && asset) {
          core.invoke('download_update_delete', { name: asset.name })
            .then(function () {
              cancelBtn.hidden = true;
              barWrap.hidden = true;
              updateBtn.textContent = 'Download now';
              updateBtn.onclick = startDownload;
              status.textContent = 'Download cancelled; the partial ' +
                'file was deleted. Nothing was installed.';
            }).catch(function (err) {
              status.textContent = 'Could not delete the partial: ' +
                String(err);
            });
        }
        return;
      }
      if (isNative && core && !nativeStarted) {
        pendingControl = 'cancel';
      } else if (isNative && core) {
        core.invoke('download_update_control', { action: 'cancel' })
          .catch(function () {});
      } else if (webDownload) {
        webDownload.cancel();
      }
      status.textContent = 'Cancelling…';
    });
  }

  function nativeInvoke(cmd) {
    var core = root.__TAURI__ && root.__TAURI__.core;
    if (core && core.invoke) return core.invoke(cmd).catch(function () {});
    return Promise.resolve();
  }
  function confirmNativeClose() { return nativeInvoke('confirm_close'); }
  function cancelNativeClose() { return nativeInvoke('cancel_close'); }

  /* Close check. Native: the shell intercepts CloseRequested, emits
     'update-close-check' and waits; this module acks at once (so the
     shell's no-answer timeout never yanks a popup the user is reading),
     then either shows the popup (Remind/Skip completes the close,
     Download now cancels it) or confirms the close immediately when
     there is nothing newer, the version is skipped/snoozed, or the
     check fails — a failed check never traps the user. A second close
     request while the popup is up is honoured by the shell directly.
     Web/PWA: no close can be intercepted honestly, so the check runs
     when the app is backgrounded (visibility hidden / pagehide,
     throttled against tab-switch spam) and the popup is presented on
     return if a newer release was found. */
  function wireCloseCheck() {
    var eventApi = root.__TAURI__ && root.__TAURI__.event;
    if (eventApi && eventApi.listen) {
      eventApi.listen('update-close-check', function () {
        nativeInvoke('close_check_ack');
        check(false, { closeIntent: true }).then(function (r) {
          if (r.status === 'busy') {
            /* Popup already open (e.g. from the start check): it
               adopts this close, so Remind/Skip completes it and
               Download now cancels it, exactly as a fresh popup. */
            if (attachCloseIntent) attachCloseIntent();
            else confirmNativeClose();
          } else if (r.status !== 'newer') {
            confirmNativeClose();
          }
        });
      }).catch(function () {});
    }
    function presentPending() {
      if (!pendingPopup || popupOpen || document.hidden) return;
      var p = pendingPopup; pendingPopup = null;
      /* Re-decide against the persisted choice: a version skipped or
         snoozed since the held check must not pop on return. */
      var verdict = decide({
        current: p.current, release: p.release,
        state: loadState(), now: Date.now(), manual: false
      });
      if (verdict.show) showPopup(p.release, verdict.version, p.current, {});
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (Date.now() - lastCheckAt > 60000) check(false, { source: 'hide' });
      } else {
        presentPending();
      }
    });
    root.addEventListener('pageshow', presentPending);
    root.addEventListener('pagehide', function () {
      /* Closing/backgrounding web build, throttled like the hide path
         so reloads cannot burn the unauthenticated rate limit;
         keepalive lets the request finish as the page goes away. A
         held popup presents on a bfcache return (pageshow above);
         after a real close the next launch's start check presents
         it — nothing is rendered into a page that is going away. */
      if (Date.now() - lastCheckAt > 60000) check(false, { source: 'close' });
    });
  }

  function wireManualCheck() {
    var btn = document.getElementById('update-check-btn');
    var out = document.getElementById('update-check-status');
    var ver = document.getElementById('update-check-version');
    if (ver) {
      currentVersion().then(function (v) {
        ver.textContent = 'You have AnF Spanish ' + v + '.';
      });
    }
    if (!btn || !out) return;
    btn.addEventListener('click', function () {
      btn.disabled = true;
      out.textContent = 'Checking for updates…';
      check(true).then(function (r) {
        btn.disabled = false;
        if (r.status === 'newer') {
          out.textContent = 'AnF Spanish ' + r.version +
            ' is available — see the update popup.';
        } else if (r.status === 'current') {
          out.textContent = 'You are up to date (' + r.current +
            ' is the latest release).';
        } else if (r.status === 'rate-limited') {
          out.textContent = 'GitHub is rate-limiting or refusing ' +
            'update checks right now. Try again in a while — ' +
            'nothing is broken.';
        } else if (r.status === 'busy') {
          out.textContent = 'An update popup is already open.';
        } else if (r.status === 'error') {
          out.textContent = 'Could not check — the update service ' +
            'failed or sent an answer the app could not read. ' +
            'You may still be online; try again later.';
        } else {
          out.textContent = 'Could not check — you appear to be ' +
            'offline. The app keeps working; try again when you ' +
            'are back online.';
        }
      });
    });
  }

  function start() {
    wireManualCheck();
    wireCloseCheck();
    setTimeout(function () { check(false); }, 2500);
    setInterval(function () { check(false); }, CHECK_EVERY_MS);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})(typeof window !== 'undefined' ? window : globalThis);

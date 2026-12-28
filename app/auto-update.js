/* Auto-update popup — checks GitHub Releases for a newer AnF Spanish.
   One unauthenticated GET of the public latest-release endpoint at launch
   and every 6 hours while the app stays open. No telemetry, no account,
   nothing about the user or device is sent. Offline, rate-limited or
   malformed answers are silent and never block the app. A newer version
   shows one glass popup (Update now / Later / Skip this version); the
   choice persists in localStorage. More > About also has a manual
   "Check for updates" that always answers honestly (up to date /
   newer / offline / rate-limited) and ignores skip/snooze. Updating
   only ever opens the official
   release download for the user to install over the existing app —
   never uninstall first, never auto-install. Original code. */
(function (root) {
  'use strict';

  /* The version this build carries. Kept in step with tauri.conf.json,
     Cargo.toml and package.json — scripts/check-version.py enforces all
     four, so a release can never ship checking against a stale number.
     In the native shell the reported app version wins when available. */
  var CURRENT_VERSION = '1.3.0';
  var RELEASES_URL =
    'https://api.github.com/repos/mwalikokelvo/AnFSpanish/releases/latest';
  var CHECK_EVERY_MS = 6 * 60 * 60 * 1000;
  var SNOOZE_MS = 24 * 60 * 60 * 1000;
  var STATE_KEY = 'anf-spanish-auto-update';
  /* In-webview download + SHA-256 needs the whole file in memory
     (crypto.subtle has no streaming). Above this size that risks the
     webview being killed, so the official download opens instead and
     the popup says the checksum could not be verified in-app. */
  var MAX_VERIFY_BYTES = 64 * 1024 * 1024;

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
     A release outranks its prereleases (1.3.0 > 1.3.0-beta.1);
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
     has no matching asset — the release page is the fallback). Only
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
    return null;
  }

  function platformFrom(userAgent, isNative) {
    if (!isNative) return 'web';
    var ua = String(userAgent || '');
    if (/Android/i.test(ua)) return 'android';
    if (/Windows/i.test(ua)) return 'windows';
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
    MAX_VERIFY_BYTES: MAX_VERIFY_BYTES,
    parseVersion: parseVersion,
    compareVersions: compareVersions,
    pickAsset: pickAsset,
    platformFrom: platformFrom,
    parseChecksums: parseChecksums,
    checksumVerdict: checksumVerdict,
    decide: decide,
    failureStatus: failureStatus,
    formatSize: formatSize,
    truncateNotes: truncateNotes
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

  /* Automatic checks stay silent on any failure. A manual check
     resolves an honest verdict for the About card to display:
     {status:'newer'|'current'|'offline'|'rate-limited'|'error',
      version, current}. */
  function check(manual) {
    if (popupOpen) return Promise.resolve({ status: 'busy' });
    return currentVersion().then(function (current) {
      return fetchJson(RELEASES_URL).then(function (release) {
        var verdict = decide({
          current: current, release: release,
          state: loadState(), now: Date.now(), manual: !!manual
        });
        if (verdict.show) {
          showPopup(release, verdict.version, current);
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

  function openExternal(url) {
    var opener = root.__TAURI__ && root.__TAURI__.opener;
    if (opener && opener.openUrl) return opener.openUrl(url);
    root.open(url, '_blank', 'noopener');
    return Promise.resolve();
  }

  function hexOf(buffer) {
    return Array.prototype.map.call(new Uint8Array(buffer), function (b) {
      return ('0' + b.toString(16)).slice(-2);
    }).join('');
  }

  /* Download the asset in-webview with truthful progress, hash it, and
     resolve the verdict. Only called at or under MAX_VERIFY_BYTES. */
  function downloadAndHash(asset, onProgress) {
    return fetch(asset.browser_download_url).then(function (res) {
      if (!res.ok) throw new Error('http ' + res.status);
      var total = Number(res.headers.get('content-length')) || asset.size || 0;
      if (!res.body || !res.body.getReader) {
        return res.arrayBuffer().then(function (buf) {
          onProgress(buf.byteLength, total || buf.byteLength);
          return buf;
        });
      }
      var reader = res.body.getReader();
      var chunks = [], received = 0;
      function pump() {
        return reader.read().then(function (step) {
          if (step.done) {
            var buf = new Uint8Array(received), offset = 0;
            chunks.forEach(function (c) { buf.set(c, offset); offset += c.length; });
            return buf.buffer;
          }
          chunks.push(step.value);
          received += step.value.length;
          onProgress(received, total);
          return pump();
        });
      }
      return pump();
    }).then(function (buffer) {
      return root.crypto.subtle.digest('SHA-256', buffer).then(hexOf);
    });
  }

  function showPopup(release, version, current) {
    if (popupOpen || !document.body) return;
    popupOpen = true;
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
    var releasePage = typeof release.html_url === 'string' &&
      /^https:\/\/github\.com\/mwalikokelvo\/AnFSpanish\//.test(release.html_url)
      ? release.html_url
      : 'https://github.com/mwalikokelvo/AnFSpanish/releases';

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
    var when = release.published_at
      ? new Date(release.published_at) : null;
    if (when && !isNaN(when.getTime())) {
      meta += ' Released ' + when.toLocaleDateString(undefined, {
        year: 'numeric', month: 'long', day: 'numeric'
      }) + '.';
    }
    if (asset && formatSize(asset.size)) {
      meta += ' Download: ' + formatSize(asset.size) + '.';
    }
    card.appendChild(el('p', 'au-meta', meta));

    var notes = truncateNotes(release.body, 600);
    if (notes) card.appendChild(el('p', 'au-notes', notes));

    card.appendChild(el('p', 'au-meta',
      'Install it over the app you have — never uninstall first, ' +
      'or your progress on this device is deleted.'));

    var status = el('p', 'au-status');
    status.setAttribute('role', 'status');
    card.appendChild(status);

    var actions = el('div', 'au-actions');
    var updateBtn = el('button', 'au-btn au-btn-primary', 'Update now');
    var laterBtn = el('button', 'au-btn', 'Later');
    var skipBtn = el('button', 'au-btn au-btn-quiet', 'Skip this version');
    [updateBtn, laterBtn, skipBtn].forEach(function (b) {
      b.type = 'button';
      actions.appendChild(b);
    });
    card.appendChild(actions);
    overlay.appendChild(card);
    document.body.appendChild(overlay);
    updateBtn.focus();

    function close() {
      popupOpen = false;
      document.removeEventListener('keydown', onKey);
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }
    function later() {
      if (updateBtn.disabled) return; /* download/verify in flight */
      var s = loadState();
      s.snoozeVersion = version;
      s.snoozeUntil = Date.now() + SNOOZE_MS;
      saveState(s);
      close();
    }
    function onKey(e) { if (e.key === 'Escape') later(); }
    document.addEventListener('keydown', onKey);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) later();
    });
    laterBtn.addEventListener('click', later);
    skipBtn.addEventListener('click', function () {
      var s = loadState();
      s.skippedVersion = version;
      saveState(s);
      close();
    });

    function setBusy(busy) {
      updateBtn.disabled = busy;
      laterBtn.disabled = busy;
      skipBtn.disabled = busy;
    }
    function openDownload(note) {
      status.textContent = note;
      return openExternal(asset.browser_download_url).then(function () {
        status.textContent = note +
          ' When the download finishes, open it and install over ' +
          'the existing app.';
        setBusy(false);
      }).catch(function () {
        status.textContent = 'Could not open the download. ' +
          'The release page has it: ' + releasePage;
        setBusy(false);
      });
    }

    updateBtn.addEventListener('click', function () {
      /* Web/PWA: there is no installer asset — the new build arrives by
         reloading, and the release page carries the notes. */
      if (platform === 'web' || !asset) {
        status.textContent = platform === 'web'
          ? 'Opening the release page. On the web, reload the app to ' +
            'pick up the new version.'
          : 'No download for this device in this release — opening ' +
            'the release page.';
        openExternal(releasePage).catch(function () {
          status.textContent = 'Could not open the release page: ' +
            releasePage;
        });
        if (platform === 'web' && !document.getElementById('au-reload')) {
          var reloadBtn = el('button', 'au-btn', 'Reload app now');
          reloadBtn.id = 'au-reload';
          reloadBtn.type = 'button';
          reloadBtn.addEventListener('click', function () {
            root.location.reload();
          });
          actions.appendChild(reloadBtn);
        }
        return;
      }

      setBusy(true);
      if (!sumsAsset) {
        openDownload('No SHA256SUMS was published with this release, ' +
          'so the download cannot be checksum-verified here. Opening ' +
          'the official download.');
        return;
      }
      if (typeof asset.size === 'number' && asset.size > MAX_VERIFY_BYTES) {
        openDownload('This download (' + formatSize(asset.size) + ') is ' +
          'too large to checksum-verify inside the app without risking ' +
          'it being closed for memory. Opening the official download; ' +
          'SHA256SUMS is on the release page.');
        return;
      }
      if (!root.crypto || !root.crypto.subtle) {
        openDownload('This webview cannot compute SHA-256, so the ' +
          'download cannot be verified here. Opening the official ' +
          'download.');
        return;
      }

      status.textContent = 'Checking the published checksum…';
      fetch(sumsAsset.browser_download_url).then(function (res) {
        if (!res.ok) throw new Error('http ' + res.status);
        return res.text();
      }).then(function (sumsText) {
        var sums = parseChecksums(sumsText);
        if (!sums[asset.name]) {
          return openDownload('SHA256SUMS has no entry for ' + asset.name +
            ', so it cannot be verified here. Opening the official ' +
            'download.');
        }
        status.textContent = 'Downloading to verify its checksum…';
        return downloadAndHash(asset, function (received, total) {
          status.textContent = total
            ? 'Downloading to verify: ' + formatSize(received) + ' of ' +
              formatSize(total) + ' (' +
              Math.min(100, Math.floor(received * 100 / total)) + '%)…'
            : 'Downloading to verify: ' + formatSize(received) + '…';
        }).then(function (actualHex) {
          if (checksumVerdict(sums, asset.name, actualHex) === 'mismatch') {
            /* Blocked: nothing opens, nothing installs. */
            status.textContent = 'Checksum mismatch — this download does ' +
              'not match the published SHA256SUMS, so it was not opened. ' +
              'Try again later, or use the release page.';
            setBusy(false);
            return null;
          }
          return openDownload('Checksum verified against SHA256SUMS. ' +
            'Opening the official download (it downloads again in your ' +
            'browser — the app cannot hand the verified copy to the ' +
            'installer).');
        });
      }).catch(function () {
        openDownload('Could not verify the checksum inside the app ' +
          '(network or browser limit). Opening the official download; ' +
          'SHA256SUMS is on the release page.');
      });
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
    /* Launch check, off the critical path; then every 6 hours. */
    setTimeout(function () { check(false); }, 2500);
    setInterval(function () { check(false); }, CHECK_EVERY_MS);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})(typeof window !== 'undefined' ? window : globalThis);

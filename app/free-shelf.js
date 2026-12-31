/* Free Shelf — legit-only catalogue of free Spanish/learning resources.
   Original one-line descriptions, official sites only. Nothing here is
   copied from any aggregator. External sites are labelled as leaving
   the app; in-app download is offered only for public-domain / CC /
   open-source direct files, and fails honestly (with a labelled
   external fallback) when the browser blocks the fetch. Personal
   bookmarks live in localStorage on this device only: they are the
   user's own links, not shipped with the app and not vetted.
   The catalogue itself lives in free-shelf-data.js and is loaded
   lazily on first open of the Free Shelf, so it never bloats app
   start; the single-file build embeds it as inert JSON parsed only
   on first open. Core logic is DOM-free and unit-tested by
   verify-free-shelf.js. */
(function (root) {
  'use strict';

  var CHECKED = '2026-12-30';
  var STALE_DAYS = 45;
  var BOOKMARK_KEY = 'anf-spanish-free-shelf-bookmarks-v1';
  var MAX_BOOKMARKS = 500;

  var CATEGORIES = ['spanish', 'learning', 'books', 'audiobooks',
    'movies-tv-legit', 'music', 'tools', 'ai', 'games', 'privacy', 'dev'];
  var LICENCES = ['PD', 'CC', 'open-source', 'free-tier', 'freemium',
    'library-card', 'ad-supported'];
  var COSTS = ['free', 'freemium', 'ads', 'account'];
  /* In-app download only where the licence allows redistribution. */
  var DOWNLOAD_LICENCES = { 'PD': 1, 'CC': 1, 'open-source': 1 };

  var PAGE_SIZE = 50;

  /* Banned piracy / shadow-library / cracked-software markers. This
     list ships in the app and is enforced at runtime: catalogue
     entries matching it are dropped on load, and personal bookmarks
     matching it are refused. Legit-only is a runtime rule here, not
     only a test. */
  var BANNED_MARKERS = ['thepiratebay', 'piratebay', '1337x', 'z-lib',
    'zlibrary', 'annas-archive', 'annasarchive', 'sci-hub', 'scihub',
    'libgen', 'fmhy', 'fitgirl', 'skidrow', 'oceanofgames', 'putlocker',
    'flixtor', 'soap2day', 'torrentgalaxy', 'rarbg', 'yts.', 'eztv',
    '123movies', 'fmovies', 'hdtoday', 'vumoo', 'keygen', 'warez',
    'nyaa', 'kickasstorrents', 'limetorrents', 'magnet:', 'torrent'];

  function isBanned(text) {
    var hay = String(text || '').toLowerCase();
    return BANNED_MARKERS.some(function (b) { return hay.indexOf(b) !== -1; });
  }

  /* Accent-fold: 'elejandria' finds 'Elejandría', 'diccionario' finds
     'Diccionario', 'espanol' finds 'español'. */
  function fold(text) {
    return String(text || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  /* Raw rows: [id, name, url, category, licence, cost, account,
     download, blurb, lang]. Banned rows are dropped, never shown. */
  function buildCatalogue(raw) {
    var dropped = 0;
    var list = (raw || []).filter(function (r) {
      var banned = isBanned(r[1] + ' ' + r[2] + ' ' + (r[7] || ''));
      if (banned) dropped++;
      return !banned;
    }).map(function (r) {
      var download = r[7] || '';
      return {
        id: r[0], name: r[1], url: r[2], category: r[3], licence: r[4],
        cost: r[5], account: !!r[6],
        downloadAllowed: download !== '',
        downloadUrl: (download && download !== 'site') ? download : '',
        blurb: r[8], lang: r[9] || 'multi', checked: CHECKED
      };
    });
    list.droppedBanned = dropped;
    return list;
  }

  var CATALOGUE = [];
  var cataloguePromise = null;

  function setCatalogue(raw) {
    CATALOGUE = buildCatalogue(raw);
    if (typeof api !== 'undefined' && api) api.CATALOGUE = CATALOGUE;
    return CATALOGUE;
  }

  /* Lazy catalogue load. Order: already-loaded global (Node tests /
     harness), inert JSON embedded by the single-file build, then a
     dynamic script load of free-shelf-data.js (precached by the
     service worker, so this also works offline after first visit).
     Resolves the catalogue; rejects honestly if none of that works. */
  function loadCatalogue() {
    if (CATALOGUE.length) return Promise.resolve(CATALOGUE);
    if (cataloguePromise) return cataloguePromise;
    cataloguePromise = new Promise(function (resolve, reject) {
      if (root.AnFFreeShelfData) {
        resolve(setCatalogue(root.AnFFreeShelfData)); return;
      }
      if (typeof document !== 'undefined') {
        var embedded = document.getElementById('free-shelf-data-json');
        if (embedded) {
          try {
            resolve(setCatalogue(JSON.parse(embedded.textContent)));
            return;
          } catch (e) { /* fall through to script load */ }
        }
        var s = document.createElement('script');
        s.src = 'free-shelf-data.js';
        s.onload = function () {
          if (root.AnFFreeShelfData) {
            resolve(setCatalogue(root.AnFFreeShelfData));
          } else {
            cataloguePromise = null;
            reject(new Error('catalogue data missing'));
          }
        };
        s.onerror = function () {
          cataloguePromise = null;
          reject(new Error('catalogue data failed to load'));
        };
        document.head.appendChild(s);
        return;
      }
      reject(new Error('no catalogue source'));
    });
    return cataloguePromise;
  }

  /* Node (verifier): load the data file synchronously. Browsers skip
     this branch entirely — data stays unloaded until first open. */
  if (typeof module !== 'undefined' && typeof require === 'function' &&
      typeof document === 'undefined') {
    try {
      require('./free-shelf-data.js');
      if (root.AnFFreeShelfData) setCatalogue(root.AnFFreeShelfData);
    } catch (e) { /* verifier asserts a non-empty catalogue */ }
  }

  function isStale(entry, now) {
    var t = Date.parse(entry.checked + 'T00:00:00Z');
    if (isNaN(t)) return true;
    var ref = (now instanceof Date) ? now.getTime() : (now || Date.now());
    return (ref - t) > STALE_DAYS * 24 * 60 * 60 * 1000;
  }

  function filterCatalogue(list, opts) {
    opts = opts || {};
    var q = fold(String(opts.query || '').trim());
    var out = list.filter(function (e) {
      if (opts.category && e.category !== opts.category) return false;
      if (opts.licence && e.licence !== opts.licence) return false;
      if (opts.cost && e.cost !== opts.cost) return false;
      if (opts.downloadOnly && !e.downloadAllowed) return false;
      if (opts.lang && e.lang !== opts.lang) return false;
      if (q) {
        var hay = fold(e.name + ' ' + e.blurb + ' ' + e.category + ' ' +
          e.licence + ' ' + (e.lang || '') + ' ' + e.url);
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    var sort = opts.sort || 'name';
    out.sort(function (a, b) {
      if (sort === 'category') {
        return a.category.localeCompare(b.category) ||
          a.name.localeCompare(b.name);
      }
      if (sort === 'checked') return b.checked.localeCompare(a.checked) ||
        a.name.localeCompare(b.name);
      return a.name.localeCompare(b.name);
    });
    return out;
  }

  /* Pagination: page is 1-based and clamped; the UI renders at most
     PAGE_SIZE cards however large the catalogue grows. */
  function paginate(list, page, pageSize) {
    var size = pageSize || PAGE_SIZE;
    var pages = Math.max(1, Math.ceil(list.length / size));
    var p = Math.min(Math.max(1, page || 1), pages);
    return {
      page: p, pages: pages, total: list.length, pageSize: size,
      rows: list.slice((p - 1) * size, p * size)
    };
  }

  /* Honest link status. A CORS-readable response gives a real status.
     An opaque no-cors response proves nothing about the page, so it is
     'unknown' — never dressed up as reachable. Only a failed network
     attempt in both modes counts as 'unreachable'. */
  function classifyProbe(corsResult, noCorsResult) {
    if (corsResult && typeof corsResult.status === 'number') {
      return (corsResult.status >= 200 && corsResult.status < 400)
        ? 'reachable' : 'unreachable';
    }
    if (noCorsResult && noCorsResult.type === 'opaque') return 'unknown';
    return 'unreachable';
  }

  function probeLink(url, fetchFn, timeoutMs) {
    var doFetch = fetchFn || (typeof fetch !== 'undefined' ? fetch : null);
    if (!doFetch) return Promise.resolve('unknown');
    function attempt(mode) {
      var opts = { method: 'HEAD', mode: mode, redirect: 'follow' };
      var timer = null;
      if (typeof AbortController !== 'undefined') {
        var ctl = new AbortController();
        opts.signal = ctl.signal;
        timer = setTimeout(function () { ctl.abort(); }, timeoutMs || 8000);
      }
      return doFetch(url, opts).then(function (res) {
        if (timer) clearTimeout(timer);
        return res;
      }, function (err) {
        if (timer) clearTimeout(timer);
        throw err;
      });
    }
    return attempt('cors').then(function (res) {
      return classifyProbe(res, null);
    }, function () {
      return attempt('no-cors').then(function (res) {
        return classifyProbe(null, res);
      }, function () { return classifyProbe(null, null); });
    });
  }

  /* One-click in-app download for PD/CC/open-source direct files.
     Resolves {ok:true, bytes} after saving via a blob URL, or
     {ok:false, reason} so the UI can offer the labelled external
     link instead of pretending. */
  function downloadInApp(entry, fetchFn, saveFn) {
    if (!entry || !entry.downloadUrl) {
      return Promise.resolve({ ok: false, reason: 'no-direct-file' });
    }
    if (!DOWNLOAD_LICENCES[entry.licence]) {
      return Promise.resolve({ ok: false, reason: 'licence' });
    }
    var doFetch = fetchFn || (typeof fetch !== 'undefined' ? fetch : null);
    if (!doFetch) return Promise.resolve({ ok: false, reason: 'no-fetch' });
    return doFetch(entry.downloadUrl).then(function (res) {
      if (!res || !res.ok) {
        return { ok: false, reason: 'http-' + (res ? res.status : 'none') };
      }
      return res.blob().then(function (blob) {
        var name = entry.downloadUrl.split('/').pop() || (entry.id + '.bin');
        if (saveFn) { saveFn(blob, name); }
        else if (typeof document !== 'undefined' &&
                 typeof URL !== 'undefined' && URL.createObjectURL) {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = name;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        } else {
          return { ok: false, reason: 'no-save-route' };
        }
        return { ok: true, bytes: blob.size, filename: name };
      });
    }, function () { return { ok: false, reason: 'network-or-cors' }; });
  }

  /* ---- personal bookmarks: local only, never shipped, not vetted ---- */
  function cleanBookmark(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var name = String(raw.name || '').trim().slice(0, 120);
    var url = String(raw.url || '').trim();
    var u;
    try { u = new URL(url); } catch (e) { return null; }
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    if (isBanned(name + ' ' + url)) return null;
    if (!name) name = u.hostname;
    return { name: name, url: u.toString() };
  }

  function parseBookmarks(json) {
    var data;
    try { data = JSON.parse(String(json || '')); } catch (e) { return null; }
    var list = Array.isArray(data) ? data
      : (data && Array.isArray(data.bookmarks) ? data.bookmarks : null);
    if (!list) return null;
    var seen = {}, out = [];
    list.forEach(function (raw) {
      var b = cleanBookmark(raw);
      if (b && !seen[b.url] && out.length < MAX_BOOKMARKS) {
        seen[b.url] = 1; out.push(b);
      }
    });
    return out;
  }

  function exportBookmarks(list) {
    return JSON.stringify({
      app: 'anf-spanish-free-shelf', version: 1,
      note: 'Your own links, stored on your device only. Not shipped with the app, not vetted.',
      bookmarks: (list || []).map(cleanBookmark).filter(Boolean)
    }, null, 2);
  }

  function loadBookmarks(storage) {
    try {
      var raw = storage && storage.getItem(BOOKMARK_KEY);
      return raw ? (parseBookmarks(raw) || []) : [];
    } catch (e) { return []; }
  }
  function saveBookmarks(storage, list) {
    try {
      if (storage) storage.setItem(BOOKMARK_KEY, exportBookmarks(list));
      return true;
    } catch (e) { return false; }
  }

  var api = {
    CATALOGUE: CATALOGUE, CATEGORIES: CATEGORIES, LICENCES: LICENCES,
    COSTS: COSTS, DOWNLOAD_LICENCES: DOWNLOAD_LICENCES,
    STALE_DAYS: STALE_DAYS, BOOKMARK_KEY: BOOKMARK_KEY,
    MAX_BOOKMARKS: MAX_BOOKMARKS, PAGE_SIZE: PAGE_SIZE,
    BANNED_MARKERS: BANNED_MARKERS, isBanned: isBanned, fold: fold,
    buildCatalogue: buildCatalogue, setCatalogue: setCatalogue,
    loadCatalogue: loadCatalogue, paginate: paginate, isStale: isStale,
    filterCatalogue: filterCatalogue, classifyProbe: classifyProbe,
    probeLink: probeLink, downloadInApp: downloadInApp,
    cleanBookmark: cleanBookmark, parseBookmarks: parseBookmarks,
    exportBookmarks: exportBookmarks, loadBookmarks: loadBookmarks,
    saveBookmarks: saveBookmarks
  };
  if (typeof module !== 'undefined') module.exports = api;
  root.AnFFreeShelf = api;

  /* ================= UI (browser only) ================= */
  if (typeof document === 'undefined') return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function storage() {
    try { return root.localStorage || null; } catch (e) { return null; }
  }
  var COST_LABEL = { free: 'Free', freemium: 'Freemium', ads: 'Free with ads',
    account: 'Free account' };

  function mount() {
    var host = document.getElementById('free-shelf-root');
    if (!host || host.getAttribute('data-mounted')) return;
    host.setAttribute('data-mounted', '1');
    var bookmarks = loadBookmarks(storage());
    var state = { query: '', category: '', licence: '', cost: '',
      sort: 'name', downloadOnly: false, page: 1 };
    var loadState = CATALOGUE.length ? 'ready' : 'loading';

    host.appendChild(el('p', 'muted small',
      'Legit free resources only — official sites, honest licence and ' +
      'cost labels, checked ' + CHECKED + '. External links leave the app. ' +
      'In-app download appears only where the licence allows it. ' +
      'Search ignores accents: elejandria finds Elejandría.'));

    var controls = el('div', 'fs-controls');
    var search = el('input', 'fs-search');
    search.type = 'search';
    search.placeholder = 'Search the shelf…';
    search.setAttribute('aria-label', 'Search the Free Shelf');
    controls.appendChild(search);

    function select(label, values, key) {
      var wrap = el('label', 'fs-field');
      wrap.appendChild(el('span', 'muted small', label));
      var s = el('select');
      var any = el('option', '', 'All'); any.value = ''; s.appendChild(any);
      values.forEach(function (v) {
        var o = el('option', '', v); o.value = v; s.appendChild(o);
      });
      s.addEventListener('change', function () {
        state[key] = s.value; state.page = 1; render();
      });
      wrap.appendChild(s);
      return wrap;
    }
    controls.appendChild(select('Category', CATEGORIES, 'category'));
    controls.appendChild(select('Licence', LICENCES, 'licence'));
    controls.appendChild(select('Cost', COSTS, 'cost'));
    var sortWrap = el('label', 'fs-field');
    sortWrap.appendChild(el('span', 'muted small', 'Sort'));
    var sortSel = el('select');
    [['name', 'Name'], ['category', 'Category'], ['checked', 'Recently checked']]
      .forEach(function (p) {
        var o = el('option', '', p[1]); o.value = p[0]; sortSel.appendChild(o);
      });
    sortSel.addEventListener('change', function () {
      state.sort = sortSel.value; state.page = 1; render();
    });
    sortWrap.appendChild(sortSel);
    controls.appendChild(sortWrap);
    var dlWrap = el('label', 'fs-field fs-check');
    var dlBox = el('input'); dlBox.type = 'checkbox';
    dlBox.addEventListener('change', function () {
      state.downloadOnly = dlBox.checked; state.page = 1; render();
    });
    dlWrap.appendChild(dlBox);
    dlWrap.appendChild(el('span', 'small', 'Download allowed only'));
    controls.appendChild(dlWrap);
    host.appendChild(controls);
    search.addEventListener('input', function () {
      state.query = search.value; state.page = 1; render();
    });

    var count = el('p', 'muted small'); count.setAttribute('role', 'status');
    host.appendChild(count);
    var list = el('div', 'fs-list');
    host.appendChild(list);
    var pager = el('div', 'fs-actions fs-pager');
    var prevBtn = el('button', 'btn small', '← Previous');
    prevBtn.type = 'button';
    var pageInfo = el('span', 'muted small');
    pageInfo.setAttribute('role', 'status');
    var nextBtn = el('button', 'btn small', 'Next →');
    nextBtn.type = 'button';
    prevBtn.addEventListener('click', function () {
      state.page -= 1; render();
    });
    nextBtn.addEventListener('click', function () {
      state.page += 1; render();
    });
    pager.appendChild(prevBtn);
    pager.appendChild(pageInfo);
    pager.appendChild(nextBtn);
    host.appendChild(pager);

    function badge(text, cls) { return el('span', 'fs-badge ' + (cls || ''), text); }

    function render() {
      if (loadState === 'loading') {
        count.textContent = 'Loading the catalogue…';
        list.textContent = '';
        pager.hidden = true;
        return;
      }
      if (loadState === 'error') {
        count.textContent = 'The catalogue could not be loaded. ' +
          'Check your connection and try again.';
        list.textContent = '';
        var retry = el('button', 'btn small primary', 'Retry loading');
        retry.type = 'button';
        retry.addEventListener('click', function () {
          loadState = 'loading'; render();
          loadCatalogue().then(function () {
            loadState = 'ready'; render();
          }, function () { loadState = 'error'; render(); });
        });
        list.appendChild(retry);
        pager.hidden = true;
        return;
      }
      var filtered = filterCatalogue(CATALOGUE, state);
      var page = paginate(filtered, state.page, PAGE_SIZE);
      state.page = page.page;
      count.textContent = filtered.length + ' of ' + CATALOGUE.length +
        ' resources shown.';
      pageInfo.textContent = 'Page ' + page.page + ' of ' + page.pages +
        ' (' + page.rows.length + ' cards)';
      prevBtn.disabled = page.page <= 1;
      nextBtn.disabled = page.page >= page.pages;
      pager.hidden = page.pages <= 1;
      list.textContent = '';
      page.rows.forEach(function (e) {
        var card = el('article', 'card fs-card');
        var head = el('div', 'fs-head');
        head.appendChild(el('h3', 'fs-name', e.name));
        if (isStale(e)) head.appendChild(badge('Stale — recheck due', 'fs-stale'));
        card.appendChild(head);
        card.appendChild(el('p', 'small', e.blurb));
        var badges = el('p', 'fs-badges');
        badges.appendChild(badge(e.category));
        if (e.lang === 'es') badges.appendChild(badge('Spanish', 'fs-es'));
        badges.appendChild(badge(e.licence));
        badges.appendChild(badge(COST_LABEL[e.cost] || e.cost));
        badges.appendChild(badge(e.account ? 'Account needed' : 'No account'));
        badges.appendChild(badge('Checked ' + e.checked));
        card.appendChild(badges);

        var detail = el('div', 'fs-detail'); detail.hidden = true;
        detail.appendChild(el('p', 'muted small',
          'Official site: ' + e.url + ' · Licence: ' + e.licence +
          ' · Cost: ' + (COST_LABEL[e.cost] || e.cost) +
          (e.account ? ' · account needed' : ' · no account needed') +
          (e.downloadAllowed
            ? (e.downloadUrl
              ? ' · direct file download allowed by licence'
              : ' · downloads allowed by licence, on the official site')
            : ' · no download offered here')));
        card.appendChild(detail);

        var actions = el('div', 'fs-actions');
        var open = el('a', 'btn small', 'Open official site ↗ leaves app');
        open.href = e.url; open.target = '_blank'; open.rel = 'noopener';
        actions.appendChild(open);

        if (e.downloadUrl) {
          var dl = el('button', 'btn small primary', 'Download in app');
          dl.type = 'button';
          var dlStatus = el('span', 'muted small');
          dlStatus.setAttribute('role', 'status');
          dl.addEventListener('click', function () {
            dl.disabled = true;
            dlStatus.textContent = 'Downloading…';
            downloadInApp(e).then(function (r) {
              dl.disabled = false;
              if (r.ok) {
                dlStatus.textContent = 'Saved ' + r.filename +
                  ' (' + r.bytes + ' bytes).';
              } else {
                dlStatus.textContent = 'In-app download blocked (' +
                  r.reason + '). ';
                var ext = el('a', '', 'Get the file from the official site ↗ leaves app');
                ext.href = e.downloadUrl; ext.target = '_blank';
                ext.rel = 'noopener';
                dlStatus.appendChild(ext);
              }
            });
          });
          actions.appendChild(dl);
          actions.appendChild(dlStatus);
        } else if (e.downloadAllowed) {
          actions.appendChild(badge('Downloads on official site ↗', 'fs-dl'));
        }

        var detBtn = el('button', 'btn small', 'Details');
        detBtn.type = 'button';
        detBtn.addEventListener('click', function () {
          detail.hidden = !detail.hidden;
        });
        actions.appendChild(detBtn);

        var checkBtn = el('button', 'btn small', 'Check link');
        checkBtn.type = 'button';
        var checkStatus = el('span', 'muted small');
        checkStatus.setAttribute('role', 'status');
        checkBtn.addEventListener('click', function () {
          checkBtn.disabled = true;
          checkStatus.textContent = 'Checking…';
          probeLink(e.url).then(function (s) {
            checkBtn.disabled = false;
            checkStatus.textContent = s === 'reachable'
              ? 'Reachable (server answered).'
              : s === 'unreachable'
                ? 'Unreachable right now.'
                : 'Unknown — the site blocks browser checks (CORS); ' +
                  'that does not mean the link is dead.';
          });
        });
        actions.appendChild(checkBtn);
        actions.appendChild(checkStatus);
        card.appendChild(actions);
        list.appendChild(card);
      });
      if (!filtered.length) {
        list.appendChild(el('p', 'muted',
          'Nothing matches those filters. Loosen one and try again.'));
      }
    }
    render();
    if (loadState === 'loading') {
      loadCatalogue().then(function () {
        loadState = 'ready'; render();
      }, function () {
        loadState = 'error'; render();
      });
    }

    /* ---- personal bookmarks ---- */
    var bmCard = el('div', 'card fs-bookmarks');
    bmCard.appendChild(el('h3', '', 'Your bookmarks'));
    bmCard.appendChild(el('p', 'muted small',
      'Your links, not shipped, not vetted — stored on this device only. ' +
      'Export a JSON file to move them; import merges without duplicates.'));
    var bmList = el('div', 'fs-bm-list');
    bmCard.appendChild(bmList);
    var bmStatus = el('p', 'muted small');
    bmStatus.setAttribute('role', 'status');

    function renderBookmarks() {
      bmList.textContent = '';
      if (!bookmarks.length) {
        bmList.appendChild(el('p', 'muted small', 'No bookmarks yet.'));
      }
      bookmarks.forEach(function (b, i) {
        var row = el('div', 'fs-bm-row');
        var a = el('a', '', b.name + ' ↗ leaves app');
        a.href = b.url; a.target = '_blank'; a.rel = 'noopener';
        row.appendChild(a);
        row.appendChild(el('span', 'muted small', ' ' + b.url + ' '));
        var del = el('button', 'btn small', 'Delete');
        del.type = 'button';
        del.addEventListener('click', function () {
          bookmarks.splice(i, 1);
          saveBookmarks(storage(), bookmarks);
          renderBookmarks();
          bmStatus.textContent = 'Deleted.';
        });
        row.appendChild(del);
        bmList.appendChild(row);
      });
    }
    renderBookmarks();

    var nameIn = el('input'); nameIn.placeholder = 'Name';
    nameIn.setAttribute('aria-label', 'Bookmark name');
    var urlIn = el('input'); urlIn.placeholder = 'https://…';
    urlIn.setAttribute('aria-label', 'Bookmark URL');
    var addBtn = el('button', 'btn small primary', 'Add bookmark');
    addBtn.type = 'button';
    addBtn.addEventListener('click', function () {
      var b = cleanBookmark({ name: nameIn.value, url: urlIn.value });
      if (!b) {
        bmStatus.textContent = isBanned(nameIn.value + ' ' + urlIn.value)
          ? 'That link matches the banned piracy list and was refused.'
          : 'That URL is not a valid http(s) link.';
        return;
      }
      if (bookmarks.some(function (x) { return x.url === b.url; })) {
        bmStatus.textContent = 'Already bookmarked.';
        return;
      }
      if (bookmarks.length >= MAX_BOOKMARKS) {
        bmStatus.textContent = 'Bookmark limit (' + MAX_BOOKMARKS + ') reached.';
        return;
      }
      bookmarks.push(b);
      saveBookmarks(storage(), bookmarks);
      nameIn.value = ''; urlIn.value = '';
      renderBookmarks();
      bmStatus.textContent = 'Saved on this device.';
    });
    var addRow = el('div', 'fs-actions');
    addRow.appendChild(nameIn); addRow.appendChild(urlIn);
    addRow.appendChild(addBtn);
    bmCard.appendChild(addRow);

    var exportBtn = el('button', 'btn small', 'Export bookmarks (JSON)');
    exportBtn.type = 'button';
    exportBtn.addEventListener('click', function () {
      var blob = new Blob([exportBookmarks(bookmarks)],
        { type: 'application/json' });
      var a = el('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'free-shelf-bookmarks.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      bmStatus.textContent = 'Exported ' + bookmarks.length + ' bookmark(s).';
    });
    var importBtn = el('button', 'btn small', 'Import bookmarks (JSON)');
    importBtn.type = 'button';
    var fileIn = el('input'); fileIn.type = 'file';
    fileIn.accept = '.json,application/json'; fileIn.hidden = true;
    importBtn.addEventListener('click', function () { fileIn.click(); });
    fileIn.addEventListener('change', function () {
      var f = fileIn.files && fileIn.files[0];
      if (!f) return;
      f.text().then(function (text) {
        var incoming = parseBookmarks(text);
        if (!incoming) {
          bmStatus.textContent = 'Import failed: not a bookmarks JSON file.';
          return;
        }
        var added = 0;
        incoming.forEach(function (b) {
          if (bookmarks.length < MAX_BOOKMARKS &&
              !bookmarks.some(function (x) { return x.url === b.url; })) {
            bookmarks.push(b); added++;
          }
        });
        saveBookmarks(storage(), bookmarks);
        renderBookmarks();
        bmStatus.textContent = 'Imported ' + added + ' new bookmark(s); ' +
          (incoming.length - added) + ' duplicate/over-limit skipped.';
      }, function () {
        bmStatus.textContent = 'Import failed: could not read that file.';
      });
      fileIn.value = '';
    });
    var ioRow = el('div', 'fs-actions');
    ioRow.appendChild(exportBtn); ioRow.appendChild(importBtn);
    ioRow.appendChild(fileIn);
    bmCard.appendChild(ioRow);
    bmCard.appendChild(bmStatus);
    host.appendChild(bmCard);
  }

  /* Lazy mount: build the shelf (and load its catalogue data) only
     when the Free Shelf view first opens, never at app start. A page
     without the app view shell (test harness) mounts immediately. */
  function armLazyMount() {
    var view = document.getElementById('view-freeshelf');
    if (!view) { mount(); return; }
    if (view.classList.contains('active')) { mount(); return; }
    var obs = new MutationObserver(function () {
      if (view.classList.contains('active')) { obs.disconnect(); mount(); }
    });
    obs.observe(view, { attributes: true, attributeFilter: ['class'] });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', armLazyMount);
  } else { armLazyMount(); }
  api.mount = mount;
})(typeof window !== 'undefined' ? window : globalThis);

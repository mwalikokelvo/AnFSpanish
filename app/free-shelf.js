/* Free Shelf — legit-only catalogue of free Spanish/learning resources.
   Original one-line descriptions, official sites only. Nothing here is
   copied from any aggregator. External sites are labelled as leaving
   the app; in-app download is offered only for public-domain / CC /
   open-source direct files, and fails honestly (with a labelled
   external fallback) when the browser blocks the fetch. Personal
   bookmarks live in localStorage on this device only: they are the
   user's own links, not shipped with the app and not vetted.
   Core logic is DOM-free and unit-tested by verify-free-shelf.js. */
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

  /* id, name, url, category, licence, cost, account, download, blurb
     download: '' = none, 'site' = licence allows it but the file lives
     on the official site (labelled external), otherwise a stable
     direct file URL fetched in-app on one click. */
  var RAW = [
    /* ---- Spanish: reference (RAE / Cervantes / academies) ---- */
    ['rae-dle', 'RAE — Diccionario de la lengua española', 'https://dle.rae.es/', 'spanish', 'free-tier', 'free', false, '', 'The academy dictionary: definitions, etymology and full conjugation tables.'],
    ['rae-dpd', 'RAE — Diccionario panhispánico de dudas', 'https://www.rae.es/dpd/', 'spanish', 'free-tier', 'free', false, '', 'Settles usage doubts: leísmo, dequeísmo, accents, punctuation and more.'],
    ['fundeu', 'FundéuRAE', 'https://www.fundeu.es/', 'spanish', 'free-tier', 'free', false, '', 'Daily notes on correct modern Spanish, aimed at writers and journalists.'],
    ['asale', 'ASALE — Asociación de Academias', 'https://www.asale.org/', 'spanish', 'free-tier', 'free', false, '', 'The 23 Spanish-language academies and their shared reference works.'],
    ['cervantes', 'Instituto Cervantes', 'https://www.cervantes.es/', 'spanish', 'free-tier', 'free', false, '', 'Spain’s language institute: DELE exams, courses and cultural programme.'],
    ['cvc', 'Centro Virtual Cervantes', 'https://cvc.cervantes.es/', 'spanish', 'free-tier', 'free', false, '', 'Free Cervantes teaching materials, forums, games and reference pages.'],
    ['cervantes-virtual', 'Biblioteca Virtual Miguel de Cervantes', 'https://www.cervantesvirtual.com/', 'books', 'free-tier', 'free', false, '', 'Huge free library of Spanish and Latin American classics in full text.'],
    ['bne', 'Biblioteca Nacional de España — Biblioteca Digital', 'https://bdh.bne.es/', 'books', 'free-tier', 'free', false, '', 'Digitised manuscripts, books and press from Spain’s national library.'],
    /* ---- Spanish: dictionaries & translation ---- */
    ['spanishdict', 'SpanishDict', 'https://www.spanishdict.com/', 'spanish', 'freemium', 'freemium', false, '', 'Dictionary, conjugator, translator and lessons with audio; free tier has ads.'],
    ['wordreference', 'WordReference', 'https://www.wordreference.com/', 'spanish', 'ad-supported', 'ads', false, '', 'Dictionary plus forums where natives untangle tricky phrases.'],
    ['linguee', 'Linguee', 'https://www.linguee.com/', 'spanish', 'ad-supported', 'ads', false, '', 'Real translated sentences showing words in context, both directions.'],
    ['reverso-context', 'Reverso Context', 'https://context.reverso.net/', 'spanish', 'freemium', 'freemium', false, '', 'Context examples and conjugation from aligned real-world texts.'],
    ['deepl', 'DeepL Translator', 'https://www.deepl.com/translator', 'spanish', 'freemium', 'freemium', false, '', 'Machine translation that handles nuance well; free tier has limits.'],
    ['wiktionary-es', 'Wikcionario (Spanish Wiktionary)', 'https://es.wiktionary.org/', 'spanish', 'CC', 'free', false, 'site', 'Open dictionary with conjugations, etymologies and regional senses.'],
    ['forvo', 'Forvo', 'https://forvo.com/', 'spanish', 'freemium', 'freemium', false, '', 'Words pronounced by native speakers from many countries.'],
    ['tatoeba', 'Tatoeba', 'https://tatoeba.org/', 'spanish', 'CC', 'free', false, 'site', 'Open sentence bank with translations and audio; CC downloads on site (large files).'],
    ['kaikki', 'Kaikki.org', 'https://kaikki.org/', 'spanish', 'CC', 'free', false, 'site', 'Machine-readable Wiktionary extracts, including full Spanish data.'],
    ['freedict', 'FreeDict Spanish–English', 'https://freedict.org/', 'spanish', 'open-source', 'free', false, 'site', 'Free bilingual dictionary data you can download and reuse.'],
    /* ---- Spanish: courses & practice ---- */
    ['language-transfer', 'Language Transfer — Complete Spanish', 'https://www.languagetransfer.org/complete-spanish', 'spanish', 'free-tier', 'free', false, '', 'Free audio course that builds Spanish from thinking, not memorising.'],
    ['fsi-spanish', 'FSI Spanish (public domain)', 'https://www.livelingua.com/fsi-spanish-course.php', 'spanish', 'PD', 'free', false, 'site', 'US Foreign Service Institute course: audio drills, free to reuse.'],
    ['dreaming-spanish', 'Dreaming Spanish', 'https://www.dreamingspanish.com/', 'spanish', 'freemium', 'freemium', true, '', 'Comprehensible-input videos graded by level; a free tier is included.'],
    ['conjuguemos', 'Conjuguemos', 'https://conjuguemos.com/', 'spanish', 'freemium', 'freemium', false, '', 'Conjugation and vocabulary drills with printable worksheets.'],
    ['studyspanish', 'StudySpanish', 'https://studyspanish.com/', 'spanish', 'ad-supported', 'ads', false, '', 'Grammar tutorials, verb drills and pronunciation practice.'],
    ['lawless-spanish', 'Lawless Spanish', 'https://www.lawlessspanish.com/', 'spanish', 'freemium', 'freemium', false, '', 'Clear grammar explanations with quizzes and listening practice.'],
    ['duolingo', 'Duolingo', 'https://www.duolingo.com/', 'spanish', 'freemium', 'freemium', true, '', 'Gamified daily lessons; free tier carries ads and limits.'],
    ['memrise', 'Memrise', 'https://www.memrise.com/', 'spanish', 'freemium', 'freemium', true, '', 'Vocabulary with native-speaker video clips and spaced repetition.'],
    ['clozemaster', 'Clozemaster', 'https://www.clozemaster.com/', 'spanish', 'freemium', 'freemium', true, '', 'Fill-the-gap sentences ranked by word frequency.'],
    ['readlang', 'Readlang', 'https://readlang.com/', 'spanish', 'freemium', 'freemium', true, '', 'Read real texts with tap-to-translate and flashcard export.'],
    ['lute', 'Lute (reading software)', 'https://luteorg.github.io/lute-manual/', 'tools', 'open-source', 'free', false, 'site', 'Open-source read-and-learn tool you run on your own computer.'],
    ['anki', 'Anki', 'https://apps.ankiweb.net/', 'tools', 'open-source', 'free', false, 'site', 'Spaced-repetition flashcards; desktop and Android are free.'],
    /* ---- Spanish: reading, news, listening ---- */
    ['gutenberg-es', 'Project Gutenberg — Spanish', 'https://www.gutenberg.org/browse/languages/es', 'books', 'PD', 'free', false, 'https://www.gutenberg.org/cache/epub/2000/pg2000.txt', 'Public-domain Spanish ebooks; one click fetches Don Quijote (2.2 MB txt).'],
    ['wikisource-es', 'Wikisource en español', 'https://es.wikisource.org/', 'books', 'CC', 'free', false, 'site', 'Free source texts: classics, documents and poetry, proofread openly.'],
    ['wikilibros', 'Wikilibros', 'https://es.wikibooks.org/', 'books', 'CC', 'free', false, 'site', 'Open textbooks in Spanish, including language courses.'],
    ['wikipedia-es', 'Wikipedia en español', 'https://es.wikipedia.org/', 'learning', 'CC', 'free', false, 'site', 'Read any topic in Spanish; full database dumps are downloadable.'],
    ['bbc-mundo', 'BBC News Mundo', 'https://www.bbc.com/mundo', 'spanish', 'free-tier', 'free', false, '', 'World news written in clear, standard Spanish.'],
    ['dw-espanol', 'DW en español', 'https://www.dw.com/es/', 'spanish', 'free-tier', 'free', false, '', 'German international broadcaster’s Spanish news and learning pages.'],
    ['france24-es', 'France 24 en español', 'https://www.france24.com/es/', 'spanish', 'free-tier', 'free', false, '', 'Live news channel and articles in Spanish, free to watch.'],
    ['euronews-es', 'Euronews en español', 'https://es.euronews.com/', 'spanish', 'ad-supported', 'ads', false, '', 'European news in Spanish with short video reports.'],
    ['voa-espanol', 'Voz de América', 'https://www.vozdeamerica.com/', 'spanish', 'free-tier', 'free', false, '', 'US-funded Spanish news service; material is broadly reusable.'],
    ['coffee-break', 'Coffee Break Spanish', 'https://coffeebreaklanguages.com/coffeebreakspanish/', 'spanish', 'freemium', 'freemium', false, '', 'Friendly podcast lessons from beginner to advanced.'],
    ['notes-in-spanish', 'Notes in Spanish', 'https://www.notesinspanish.com/', 'spanish', 'freemium', 'freemium', false, '', 'Conversational podcasts at every level, Madrid-based.'],
    /* ---- Books & audiobooks (legit) ---- */
    ['standard-ebooks', 'Standard Ebooks', 'https://standardebooks.org/', 'books', 'PD', 'free', false, 'site', 'Carefully typeset public-domain ebooks, free in every format.'],
    ['open-library', 'Open Library', 'https://openlibrary.org/', 'books', 'library-card', 'free', true, '', 'Borrow scanned books with a free account, library-style.'],
    ['internet-archive', 'Internet Archive', 'https://archive.org/', 'books', 'free-tier', 'free', false, '', 'Books, audio and film; check each item’s own licence before reuse.'],
    ['europeana', 'Europeana', 'https://www.europeana.eu/', 'books', 'free-tier', 'free', false, '', 'Europe’s digital heritage: books, art and recordings; rights vary per item.'],
    ['wikimedia-commons', 'Wikimedia Commons', 'https://commons.wikimedia.org/', 'learning', 'CC', 'free', false, 'site', 'Free images, audio and video with clear per-file licences.'],
    ['librivox', 'LibriVox', 'https://librivox.org/', 'audiobooks', 'PD', 'free', false, 'site', 'Volunteer-read public-domain audiobooks, including Spanish titles.'],
    ['libby', 'Libby (library ebooks & audio)', 'https://libbyapp.com/', 'audiobooks', 'library-card', 'free', true, '', 'Borrow ebooks and audiobooks free with a public library card.'],
    ['hoopla', 'Hoopla Digital', 'https://www.hoopladigital.com/', 'audiobooks', 'library-card', 'free', true, '', 'Library-card streaming of books, audio, film and music.'],
    ['kanopy', 'Kanopy', 'https://www.kanopy.com/', 'movies-tv-legit', 'library-card', 'free', true, '', 'Library-card film streaming, strong in world cinema.'],
    /* ---- Learning (general) ---- */
    ['khan-es', 'Khan Academy en español', 'https://es.khanacademy.org/', 'learning', 'free-tier', 'free', false, '', 'Free courses in Spanish: maths, science, history and more.'],
    ['mit-ocw', 'MIT OpenCourseWare', 'https://ocw.mit.edu/', 'learning', 'CC', 'free', false, 'site', 'Full MIT course materials under Creative Commons licences.'],
    ['openstax', 'OpenStax', 'https://openstax.org/', 'learning', 'CC', 'free', false, 'site', 'Peer-reviewed open textbooks, downloadable as PDF.'],
    ['coursera', 'Coursera', 'https://www.coursera.org/', 'learning', 'freemium', 'freemium', true, '', 'University courses; auditing many of them is free.'],
    ['edx', 'edX', 'https://www.edx.org/', 'learning', 'freemium', 'freemium', true, '', 'University courses with a free audit track on most.'],
    /* ---- Movies / TV / music (legit) ---- */
    ['rtve-play', 'RTVE Play', 'https://www.rtve.es/play/', 'movies-tv-legit', 'free-tier', 'free', false, '', 'Spain’s public broadcaster: series, film and live TV in Spanish.'],
    ['pluto-tv', 'Pluto TV', 'https://pluto.tv/', 'movies-tv-legit', 'ad-supported', 'ads', false, '', 'Free ad-supported channels and on-demand film.'],
    ['tubi', 'Tubi', 'https://tubitv.com/', 'movies-tv-legit', 'ad-supported', 'ads', false, '', 'Free ad-supported films and shows, no account required.'],
    ['radio-garden', 'Radio Garden', 'https://radio.garden/', 'music', 'free-tier', 'free', false, '', 'Spin the globe and hear live radio, including Spanish stations.'],
    ['spotify', 'Spotify', 'https://open.spotify.com/', 'music', 'freemium', 'freemium', true, '', 'Music and Spanish podcasts; free tier has ads and shuffle limits.'],
    ['soundcloud', 'SoundCloud', 'https://soundcloud.com/', 'music', 'freemium', 'freemium', false, '', 'Independent music and spoken audio, much of it free to hear.'],
    /* ---- Tools, privacy, AI, dev, games ---- */
    ['fdroid', 'F-Droid', 'https://f-droid.org/', 'tools', 'open-source', 'free', false, 'https://f-droid.org/F-Droid.apk', 'Catalogue of free/open-source Android apps; one click fetches the APK (12.8 MB).'],
    ['vlc', 'VLC media player', 'https://www.videolan.org/vlc/', 'tools', 'open-source', 'free', false, 'site', 'Plays nearly any audio/video file, including downloaded lessons.'],
    ['libreoffice', 'LibreOffice', 'https://www.libreoffice.org/', 'tools', 'open-source', 'free', false, 'site', 'Free office suite with strong Spanish dictionaries built in.'],
    ['firefox', 'Firefox', 'https://www.mozilla.org/firefox/', 'privacy', 'open-source', 'free', false, 'site', 'Open-source browser with tracking protection on by default.'],
    ['signal', 'Signal', 'https://signal.org/', 'privacy', 'open-source', 'free', false, 'site', 'End-to-end encrypted messaging and calls, open source.'],
    ['proton-mail', 'Proton Mail', 'https://proton.me/mail', 'privacy', 'freemium', 'freemium', true, '', 'Encrypted email with a usable free tier.'],
    ['bitwarden', 'Bitwarden', 'https://bitwarden.com/', 'privacy', 'open-source', 'freemium', true, '', 'Open-source password manager; core vault is free.'],
    ['ublock', 'uBlock Origin', 'https://github.com/gorhill/uBlock', 'privacy', 'open-source', 'free', false, 'site', 'Efficient open-source content blocker for browsers.'],
    ['ollama', 'Ollama', 'https://ollama.com/', 'ai', 'open-source', 'free', false, 'site', 'Run open language models locally on your own machine.'],
    /* c2c-allow C2C-ES-001: catalogue link to the official site, labelled leaves-app; not a download reroute — in-app downloads use downloadInApp above. Reviewer sign-off requested in PR. */
    ['huggingface', 'Hugging Face', 'https://huggingface.co/', 'ai', 'freemium', 'freemium', false, '', 'Open models and datasets, including Spanish language models.'],
    ['whisper', 'OpenAI Whisper (open source)', 'https://github.com/openai/whisper', 'ai', 'open-source', 'free', false, 'site', 'Speech recognition that transcribes Spanish audio offline.'],
    ['mdn', 'MDN Web Docs', 'https://developer.mozilla.org/', 'dev', 'CC', 'free', false, 'site', 'The reference for HTML, CSS and JavaScript, openly licensed.'],
    ['freecodecamp', 'freeCodeCamp', 'https://www.freecodecamp.org/', 'dev', 'CC', 'free', true, '', 'Free coding curriculum with certificates, in Spanish too.'],
    ['github', 'GitHub', 'https://github.com/', 'dev', 'freemium', 'freemium', true, '', 'Host code and collaborate; public repositories are free.'],
    ['itch', 'itch.io', 'https://itch.io/', 'games', 'freemium', 'freemium', false, '', 'Indie games, many free or pay-what-you-want, some in Spanish.'],
    ['epic-games', 'Epic Games Store — free games', 'https://store.epicgames.com/en-US/free-games', 'games', 'free-tier', 'account', true, '', 'Rotating free games claimed with a free account.']
  ];

  var CATALOGUE = RAW.map(function (r) {
    var download = r[7] || '';
    return {
      id: r[0], name: r[1], url: r[2], category: r[3], licence: r[4],
      cost: r[5], account: !!r[6],
      downloadAllowed: download !== '',
      downloadUrl: (download && download !== 'site') ? download : '',
      blurb: r[8], checked: CHECKED
    };
  });

  function isStale(entry, now) {
    var t = Date.parse(entry.checked + 'T00:00:00Z');
    if (isNaN(t)) return true;
    var ref = (now instanceof Date) ? now.getTime() : (now || Date.now());
    return (ref - t) > STALE_DAYS * 24 * 60 * 60 * 1000;
  }

  function filterCatalogue(list, opts) {
    opts = opts || {};
    var q = String(opts.query || '').trim().toLowerCase();
    var out = list.filter(function (e) {
      if (opts.category && e.category !== opts.category) return false;
      if (opts.licence && e.licence !== opts.licence) return false;
      if (opts.cost && e.cost !== opts.cost) return false;
      if (opts.downloadOnly && !e.downloadAllowed) return false;
      if (q) {
        var hay = (e.name + ' ' + e.blurb + ' ' + e.category + ' ' +
          e.licence).toLowerCase();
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
    MAX_BOOKMARKS: MAX_BOOKMARKS, isStale: isStale,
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
      sort: 'name', downloadOnly: false };

    host.appendChild(el('p', 'muted small',
      'Legit free resources only — official sites, honest licence and ' +
      'cost labels, checked ' + CHECKED + '. External links leave the app. ' +
      'In-app download appears only where the licence allows it.'));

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
        state[key] = s.value; render();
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
      state.sort = sortSel.value; render();
    });
    sortWrap.appendChild(sortSel);
    controls.appendChild(sortWrap);
    var dlWrap = el('label', 'fs-field fs-check');
    var dlBox = el('input'); dlBox.type = 'checkbox';
    dlBox.addEventListener('change', function () {
      state.downloadOnly = dlBox.checked; render();
    });
    dlWrap.appendChild(dlBox);
    dlWrap.appendChild(el('span', 'small', 'Download allowed only'));
    controls.appendChild(dlWrap);
    host.appendChild(controls);
    search.addEventListener('input', function () {
      state.query = search.value; render();
    });

    var count = el('p', 'muted small'); count.setAttribute('role', 'status');
    host.appendChild(count);
    var list = el('div', 'fs-list');
    host.appendChild(list);

    function badge(text, cls) { return el('span', 'fs-badge ' + (cls || ''), text); }

    function render() {
      var rows = filterCatalogue(CATALOGUE, state);
      count.textContent = rows.length + ' of ' + CATALOGUE.length +
        ' resources shown.';
      list.textContent = '';
      rows.forEach(function (e) {
        var card = el('article', 'card fs-card');
        var head = el('div', 'fs-head');
        head.appendChild(el('h3', 'fs-name', e.name));
        if (isStale(e)) head.appendChild(badge('Stale — recheck due', 'fs-stale'));
        card.appendChild(head);
        card.appendChild(el('p', 'small', e.blurb));
        var badges = el('p', 'fs-badges');
        badges.appendChild(badge(e.category));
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
      if (!rows.length) {
        list.appendChild(el('p', 'muted',
          'Nothing matches those filters. Loosen one and try again.'));
      }
    }
    render();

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
        bmStatus.textContent = 'That URL is not a valid http(s) link.';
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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else { mount(); }
  api.mount = mount;
})(typeof window !== 'undefined' ? window : globalThis);

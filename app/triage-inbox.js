/* Review & reading inbox — three honest piles, local only.
   Pattern adapted (original code and wording): sort what is already
   on this device into Needs you / Worth a look / Low priority, each
   item with a one-line summary and the reason it landed there.
   Nothing here deletes, archives, grades or reschedules anything;
   the only action offered is opening Review or a story, and even
   that asks for an explicit confirm first. Rules are plain counts
   from the real stores — due dates, lapses, story progress — never
   a model, never a network call. */
(function (root) {
  'use strict';
  var DAY = 86400000, CAP = 5;

  function days(n) { return n === 1 ? '1 day' : n + ' days'; }

  /* fsrs: {key:{lemma,en,state,stability,due,reps,lapses}}
     reading: [{id,title,pct,at}] pct 0..100, only stories started or
     finished are passed in; unstarted stories are Next to Read's job.
     extra (optional): {streaks:{attend,retrieval,lastRetrieval},
     today:'YYYY-MM-DD', yesterday:'YYYY-MM-DD'} for the commitment
     watcher. Pure and read-only: nothing is stored or sent. */
  function classify(fsrs, reading, now, extra) {
    now = typeof now === 'number' ? now : Date.now();
    var piles = { needs: [], worth: [], low: [] };
    Object.keys(fsrs || {}).forEach(function (k) {
      var n = fsrs[k];
      if (!n || typeof n !== 'object') return;
      var title = n.lemma || k;
      var gloss = n.en ? ' — ' + n.en : '';
      var due = (typeof n.due === 'number' && isFinite(n.due)) ? n.due : now;
      if (n.reps > 0 && due <= now) {
        var over = Math.floor((now - due) / DAY);
        piles.needs.push({ id: 'word:' + k, wordKey: k, kind: 'practice', title: title,
          summary: (over >= 7 ? 'Forgotten review — practice due' : 'Practice due') + gloss,
          why: (over >= 7 ? 'Forgotten for ' + days(over) + ' — a short round now beats a perfect round later'
            : over >= 1 ? 'Due ' + days(over) + ' ago' : 'Due now') +
            (n.lapses ? ' · missed ' + n.lapses + (n.lapses === 1 ? ' time' : ' times') : ''),
          sort: (now - due) + (n.lapses || 0) * DAY });
      } else if (!n.reps) {
        piles.worth.push({ id: 'word:' + k, wordKey: k, kind: 'learn', title: title,
          summary: 'New word waiting' + gloss,
          why: 'Saved but never practised yet', sort: -(n.added || 0) });
      } else if (due <= now + DAY) {
        piles.worth.push({ id: 'word:' + k, wordKey: k, kind: 'practice', title: title,
          summary: 'Practice coming due' + gloss,
          why: 'Due within a day — a look now is early, not late', sort: due });
      } else {
        piles.low.push({ id: 'word:' + k, wordKey: k, kind: 'practice', title: title,
          summary: (n.state === 'review' && n.stability >= 3 ? 'Solid for now' : 'Resting') + gloss,
          why: 'Next due in about ' + days(Math.max(1, Math.round((due - now) / DAY))),
          sort: due });
      }
    });
    (reading || []).forEach(function (r) {
      if (!r || !r.title) return;
      var staleDays = (typeof r.at === 'number' && r.at > 0) ? Math.floor((now - r.at) / DAY) : null;
      if (r.pct > 0 && r.pct < 100 && staleDays !== null && staleDays >= 14) {
        piles.needs.push({ id: 'story:' + r.id, kind: 'read', title: r.title,
          summary: 'Stale lesson — ' + r.pct + '% through, gone quiet',
          why: 'Last opened ' + days(staleDays) + ' ago — five minutes reopens the thread',
          sort: staleDays * DAY, storyId: r.id });
      } else if (r.pct > 0 && r.pct < 100) {
        piles.worth.push({ id: 'story:' + r.id, kind: 'read', title: r.title,
          summary: 'Reading in progress — ' + r.pct + '% through',
          why: 'Started and not finished; finishing beats starting another',
          sort: -r.pct, storyId: r.id });
      } else if (r.pct >= 100) {
        piles.low.push({ id: 'story:' + r.id, kind: 'read', title: r.title,
          summary: 'Finished',
          why: 'Done — a re-read is a choice, never a chore', sort: 0, storyId: r.id });
      }
    });
    var st = extra && extra.streaks;
    var dueWord = piles.needs.find(function (item) {
      var node = fsrs && fsrs[item.wordKey];
      return item.wordKey && node && node.reps > 0 && typeof node.due === 'number' && isFinite(node.due) && node.due <= now;
    });
    if (st && extra.today && extra.yesterday && st.retrieval >= 2 && st.lastRetrieval !== extra.today) {
      if (st.lastRetrieval === extra.yesterday) {
        piles.needs.push({ id: 'streak:retrieval', kind: 'info',
          title: 'Keep your ' + st.retrieval + '-day retrieval streak',
          summary: 'Commitment watcher: no finished review yet today',
          why: dueWord ? 'A review is due; open Review when ready.' : 'No review is due right now. Keep the normal schedule; nothing is owed.',
          sort: 30 * DAY });
      } else if (st.lastRetrieval) {
        piles.worth.push({ id: 'streak:retrieval', kind: 'info',
          title: 'Restart your retrieval streak',
          summary: 'Commitment watcher: last finished review ' + st.lastRetrieval,
          why: dueWord ? 'The chain paused; a review is due if you choose to restart — no catching up owed.' : 'No review is due right now. Restart when a review is ready; no catching up owed.',
          sort: 0 });
      }
    }
    ['needs', 'worth', 'low'].forEach(function (p) {
      piles[p].sort(function (a, b) { return p === 'needs' ? b.sort - a.sort : a.sort - b.sort; });
    });
    return { needs: piles.needs, worth: piles.worth, low: piles.low,
      counts: { needs: piles.needs.length, worth: piles.worth.length, low: piles.low.length } };
  }

  /* Draft-and-approve: a plain progress note the user can edit and
     copy. It is never sent anywhere by the app. */
  function progressDraft(fsrs, reading, now, extra) {
    var piles = classify(fsrs, reading, now, extra);
    var top = piles.needs.slice(0, 3).map(function (i) { return i.title + ' — ' + i.summary.toLowerCase(); });
    return 'My Spanish follow-ups: ' + piles.counts.needs + ' needing me, ' +
      piles.counts.worth + ' worth a look, ' + piles.counts.low + ' resting.' +
      (top.length ? ' First up: ' + top.join('; ') + '.' : ' Nothing is overdue or stale.') +
      ' (Draft only — edit before sharing; the app sends nothing.)';
  }

  var PILES = [
    ['needs', 'Needs you', 'Forgotten reviews, stale lessons, a streak to keep. The kind move is a short practice, not a marathon.'],
    ['worth', 'Worth a look', 'New words and unfinished reading, when you have a minute.'],
    ['low', 'Low priority', 'Resting or finished. Nothing here needs you today.']
  ];
  var ACTION = { practice: 'Open practice', learn: 'Open new words', read: 'Open story' };

  var mounts = new WeakMap(), drafts = new WeakMap();
  function reset(host) {
    if (!host) return;
    drafts.delete(host);
    var old = mounts.get(host);
    if (old) old.dispose();
    mounts.delete(host);
    host.innerHTML = '';
  }
  /* deps: {el, visible, allowed, privacyGeneration, onAction(item)}. */
  function mount(host, data, deps) {
    if (!host || !deps || !deps.el) return;
    var el = deps.el, old = mounts.get(host), generation = {};
    if (old) old.dispose();
    mounts.set(host, generation);
    var armed = null, clearDraft = function () {}, observer;
    var ancestors = [];
    for (var n = host; n; n = n.parentElement) ancestors.push(n);
    function retired(records) {
      return records.some(function (r) {
        return Array.from(r.removedNodes).some(function (node) { return ancestors.indexOf(node) !== -1; });
      });
    }
    if (root.MutationObserver) {
      observer = new root.MutationObserver(function (records) { if (retired(records)) reset(host); });
      ancestors.slice(1).forEach(function (node) { observer.observe(node, { childList: true }); });
    }
    var session = privacyGeneration();
    var draft = drafts.get(host);
    if (!allowed() || session === null || (draft && draft.session !== session)) { drafts.delete(host); draft = null; }
    function current(row) {
      if (observer && retired(observer.takeRecords())) { reset(host); return false; }
      return mounts.get(host) === generation && host.isConnected && row.isConnected &&
        host.contains(row) && !row.closest('[hidden],[inert],[aria-hidden="true"]') && row.getClientRects().length &&
        !['hidden','collapse'].includes(getComputedStyle(row).visibility) &&
        (!row.checkVisibility || row.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})) &&
        deps.visible && deps.visible();
    }
    function disarm() {
      if (!armed) return;
      armed.confirm.hidden = true; armed.action.hidden = false; armed = null;
    }
    function allowed() { return deps.allowed && deps.allowed(); }
    function privacyGeneration() { return deps.privacyGeneration ? deps.privacyGeneration() : null; }
    function privacyChanged() {
      disarm();
      drafts.delete(host); draft = null; clearDraft();
      host.querySelectorAll('.triage-row-status').forEach(function (n) { n.textContent = ''; n.hidden = true; });
      if (status) status.textContent = allowed() ? '' : 'Private session — inbox actions that save progress are unavailable.';
    }
    generation.dispose = function () {
      disarm(); clearDraft(); if (observer) observer.disconnect();
      if (root.removeEventListener) { root.removeEventListener('storage', storageChanged); root.removeEventListener('pagehide', storageChanged); }
      if (root.removeEventListener) root.removeEventListener('anf-private-session-change', privacyChanged);
    };
    function storageChanged(event) {
      if (event.type === 'storage' && event.key && !event.key.startsWith('anf-spanish-')) return;
      reset(host);
    }
    if (root.addEventListener) {
      root.addEventListener('anf-private-session-change', privacyChanged);
      root.addEventListener('storage', storageChanged); root.addEventListener('pagehide', storageChanged);
    }
    host.innerHTML = '';
    var piles = classify(data && data.fsrs, data && data.reading, data && data.now, data && data.extra);
    host.appendChild(el('h3', null, 'Your inbox, sorted'));
    host.appendChild(el('p', 'muted small',
      'Sorted on this device from your own due dates and reading progress. ' +
      'Nothing is deleted or archived here, and nothing opens until you confirm.'));
    var status = el('p', 'muted small', allowed() ? '' : 'Private session — inbox actions that save progress are unavailable.');
    status.setAttribute('role','status'); host.appendChild(status);
    var total = piles.counts.needs + piles.counts.worth + piles.counts.low;
    if (!total) {
      host.appendChild(el('p', 'muted small',
        'Empty inbox: no saved words and no started stories yet. Read a story and tap a word to save it.'));
      if (!draft) return piles;
    }
    PILES.forEach(function (spec) {
      var key = spec[0], items = piles[key];
      var box = el('div', 'triage-pile triage-' + key);
      box.appendChild(el('h4', null, spec[1] + ' (' + items.length + ')'));
      box.appendChild(el('p', 'muted small', spec[2]));
      if (!items.length) box.appendChild(el('p', 'muted small', 'Nothing here right now.'));
      items.slice(0, CAP).forEach(function (item) {
        var row = el('div', 'triage-item');
        row.appendChild(el('strong', null, item.title));
        row.appendChild(el('p', 'small', item.summary));
        row.appendChild(el('p', 'muted small', 'Why here: ' + item.why));
        if (item.kind === 'info') { box.appendChild(row); return; }
        var rowStatus = el('p', 'muted small triage-row-status'); rowStatus.hidden = true;
        function report(message) { status.textContent = message; rowStatus.textContent = message; rowStatus.hidden = !message; }
        var act = el('button', 'btn small', ACTION[item.kind] || 'Open');
        act.type = 'button';
        var confirmRow = el('div', 'triage-confirm');
        confirmRow.hidden = true;
        confirmRow.appendChild(el('span', 'small',
          'Confirm: ' + (ACTION[item.kind] || 'Open').toLowerCase() + ' for “' + item.title +
          '”? Nothing is deleted or archived. '));
        var yes = el('button', 'btn primary small', 'Confirm');
        yes.type = 'button';
        var no = el('button', 'btn small', 'Cancel');
        no.type = 'button';
        act.addEventListener('click', function () {
          if (!current(act)) return;
          disarm();
          if (!allowed()) { privacyChanged(); report('Private session — this action cannot open or save.'); return; }
          armed = { row: row, confirm: confirmRow, action: act, privacy: privacyGeneration() };
          report(''); act.hidden = true; confirmRow.hidden = false; yes.focus();
        });
        no.addEventListener('click', function () {
          if (!current(no) || !armed || armed.row !== row) return;
          disarm(); act.focus();
        });
        yes.addEventListener('click', function () {
          if (!current(yes) || !armed || armed.row !== row) return;
          var samePrivacy = armed.privacy === privacyGeneration();
          disarm(); // consume the one armed confirmation before any action
          if (!allowed() || !samePrivacy) { privacyChanged(); report('Private session changed — choose again in normal mode.'); return; }
          var result = deps.onAction ? deps.onAction(item) : null;
          if (result && !result.ok) report(result.message);
        });
        confirmRow.appendChild(yes); confirmRow.appendChild(no);
        row.appendChild(act); row.appendChild(confirmRow); row.appendChild(rowStatus);
        box.appendChild(row);
      });
      if (items.length > CAP) {
        box.appendChild(el('p', 'muted small',
          '…and ' + (items.length - CAP) + ' more in this pile — shown short on purpose, none removed.'));
      }
      host.appendChild(box);
    });
    var draftBtn = el('button', 'btn small', 'Draft a progress note');
    draftBtn.type = 'button';
    var draftBox = el('div', 'triage-draft');
    draftBox.hidden = !draft;
    draftBtn.disabled = !allowed() || session === null;
    if (draft) draftBtn.textContent = 'Replace draft with current summary';
    var draftText = el('textarea', 'triage-draft-text');
    draftText.value = draft ? draft.text : '';
    clearDraft = function () { draftText.value = ''; draftBox.hidden = true; draftBtn.textContent = 'Draft a progress note'; draftBtn.disabled = !allowed() || privacyGeneration() === null; };
    draftText.rows = 4;
    draftText.setAttribute('aria-label', 'Progress note draft — edit, then copy');
    var copyBtn = el('button', 'btn primary small', 'Copy draft');
    copyBtn.type = 'button';
    var draftNote = el('p', 'muted small', 'Draft only: edit it, copy it, share it yourself. The app never sends it.');
    function activeDraft(control) {
      return current(control) && allowed() && privacyGeneration() !== null &&
        (!draft || draft.session === privacyGeneration());
    }
    draftBtn.addEventListener('click', function () {
      if (!activeDraft(draftBtn)) return;
      var fresh = deps.snapshot && deps.snapshot();
      if (!fresh || !activeDraft(draftBtn)) return;
      draft = { session: privacyGeneration(), text: progressDraft(fresh.fsrs, fresh.reading, fresh.now, fresh.extra) };
      drafts.set(host, draft);
      draftText.value = draft.text;
      draftBtn.textContent = 'Replace draft with current summary';
      draftBox.hidden = false; draftText.focus();
    });
    draftText.addEventListener('input', function () {
      if (activeDraft(draftText) && draft && drafts.get(host) === draft) draft.text = draftText.value;
    });
    copyBtn.addEventListener('click', function () {
      if (!activeDraft(copyBtn) || !draft || drafts.get(host) !== draft) return;
      var invoked = draft;
      function stillCurrent() { return activeDraft(copyBtn) && draft === invoked && drafts.get(host) === invoked; }
      function blocked() { if (stillCurrent()) { draftText.select(); draftNote.textContent = 'Copy was blocked — the draft is selected, copy it manually. Nothing was sent.'; } }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          Promise.resolve(navigator.clipboard.writeText(draftText.value)).then(function () {
            if (stillCurrent()) draftNote.textContent = 'Copied. Paste it wherever you choose — nothing was sent.';
          }, blocked);
        } else blocked();
      } catch (e) { blocked(); }
    });
    draftBox.appendChild(draftText); draftBox.appendChild(copyBtn); draftBox.appendChild(draftNote);
    host.appendChild(draftBtn); host.appendChild(draftBox);
    return piles;
  }

  var api = { classify: classify, mount: mount, reset: reset, progressDraft: progressDraft, CAP: CAP };
  root.ANF_TRIAGE = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

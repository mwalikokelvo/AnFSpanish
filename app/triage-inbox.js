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
    if (st && extra.today && extra.yesterday && st.retrieval >= 2 && st.lastRetrieval !== extra.today) {
      if (st.lastRetrieval === extra.yesterday) {
        piles.needs.push({ id: 'streak:retrieval', kind: 'practice',
          title: 'Keep your ' + st.retrieval + '-day retrieval streak',
          summary: 'Commitment watcher: no finished review yet today',
          why: 'You finished a review yesterday and the day before — one short round today keeps the chain',
          sort: 30 * DAY });
      } else if (st.lastRetrieval) {
        piles.worth.push({ id: 'streak:retrieval', kind: 'practice',
          title: 'Restart your retrieval streak',
          summary: 'Commitment watcher: last finished review ' + st.lastRetrieval,
          why: 'The chain paused; a short round today starts it again — no catching up owed',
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

  var mounts = new WeakMap();
  /* deps: {el, visible, allowed, privacyGeneration, onAction(item)}. */
  function mount(host, data, deps) {
    if (!host || !deps || !deps.el) return;
    var el = deps.el, old = mounts.get(host), generation = {};
    if (old) old.dispose();
    mounts.set(host, generation);
    var armed = null;
    function current(row) {
      return mounts.get(host) === generation && host.isConnected && row.isConnected &&
        host.contains(row) && !host.hidden && row.getClientRects().length &&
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
      host.querySelectorAll('.triage-row-status').forEach(function (n) { n.textContent = ''; n.hidden = true; });
      if (status) status.textContent = allowed() ? '' : 'Private session — inbox actions that save progress are unavailable.';
    }
    generation.dispose = function () {
      disarm();
      if (root.removeEventListener) root.removeEventListener('anf-private-session-change', privacyChanged);
    };
    if (root.addEventListener) root.addEventListener('anf-private-session-change', privacyChanged);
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
      return piles;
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
          if (!current(row) || act.hidden || !act.getClientRects().length) return;
          disarm();
          if (!allowed()) { privacyChanged(); report('Private session — this action cannot open or save.'); return; }
          armed = { row: row, confirm: confirmRow, action: act, privacy: privacyGeneration() };
          report(''); act.hidden = true; confirmRow.hidden = false; yes.focus();
        });
        no.addEventListener('click', function () {
          if (!current(row) || !armed || armed.row !== row) return;
          disarm(); act.focus();
        });
        yes.addEventListener('click', function () {
          if (!current(row) || !armed || armed.row !== row || confirmRow.hidden || yes.hidden || !yes.getClientRects().length) return;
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
    draftBox.hidden = true;
    var draftText = el('textarea', 'triage-draft-text');
    draftText.rows = 4;
    draftText.setAttribute('aria-label', 'Progress note draft — edit, then copy');
    var copyBtn = el('button', 'btn primary small', 'Copy draft');
    copyBtn.type = 'button';
    var draftNote = el('p', 'muted small', 'Draft only: edit it, copy it, share it yourself. The app never sends it.');
    draftBtn.addEventListener('click', function () {
      draftText.value = progressDraft(data && data.fsrs, data && data.reading, data && data.now, data && data.extra);
      draftBox.hidden = false; draftText.focus();
    });
    copyBtn.addEventListener('click', function () {
      function blocked() { draftText.select(); draftNote.textContent = 'Copy was blocked — the draft is selected, copy it manually. Nothing was sent.'; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(draftText.value).then(function () {
          draftNote.textContent = 'Copied. Paste it wherever you choose — nothing was sent.';
        }, blocked);
      } else blocked();
    });
    draftBox.appendChild(draftText); draftBox.appendChild(copyBtn); draftBox.appendChild(draftNote);
    host.appendChild(draftBtn); host.appendChild(draftBox);
    return piles;
  }

  var api = { classify: classify, mount: mount, progressDraft: progressDraft, CAP: CAP };
  root.ANF_TRIAGE = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

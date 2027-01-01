/* Optional listening links. Why/level are our editorial guidance, not a placement score.
   Only a normal link activation leaves the app; no player runs here. */
(function (root) {
  'use strict';
  var KEY = 'anf-spanish-listening-ladder-rung';
  var episodes = [
    { level: 'A1', maker: 'Coffee Break Spanish', title: 'First greetings',
      region: 'Guided Spanish with English support',
      why: 'Hear one short exchange, then try saying the greeting and reply on your own.',
      url: 'https://coffeebreaklanguages.com/2008/10/lesson-01-coffee-break-spanish/' },
    { level: 'A2', maker: 'Dreaming Spanish', title: 'Free time in Spain and Mexico',
      region: 'Spain and Mexico',
      why: 'Follow a slow conversation about familiar routines. Listen for what each host does on a day off.',
      url: 'https://podcast.dreamingspanish.com/2404122/episodes/16145471-spain-vs-mexico-how-do-people-spend-their-free-time' },
    { level: 'B1', maker: 'Easy Spanish', title: 'The corner shop',
      region: 'Includes a host from Mexico',
      why: 'Track one anecdote in a natural conversation about everyday shopping.',
      url: 'https://www.easyspanish.fm/133r' },
    { level: 'B2', maker: 'Coffee Break Spanish · En Marcha', title: 'At a Málaga market',
      region: 'Recorded in Málaga, Spain',
      why: 'Listen through quicker local exchanges and see which food words you can pick out from context.',
      url: 'https://coffeebreaklanguages.com/2019/03/cbs-em-1-04-de-compras-en-el-mercado-de-atarazanas/' },
    { level: 'C1', maker: 'Radio Ambulante', title: 'Three stories from Argentina',
      region: 'Argentina · documentary storytelling',
      why: 'Follow shifts between narrators and speakers, then retell why one person acted as they did.',
      url: 'https://radioambulante.org/audio/antologia-argentina' }
  ].map(Object.freeze);
  Object.freeze(episodes);

  function rung(level) {
    var index = episodes.findIndex(function (episode) { return episode.level === level; });
    return Math.max(0, index);
  }

  function nudge(level, answer) {
    var step = answer === 'easy' ? 1 : answer === 'hard' ? -1 : 0;
    return episodes[Math.max(0, Math.min(episodes.length - 1, rung(level) + step))].level;
  }

  function mount(card) {
    var level = 'A1';
    try { level = episodes[rung(root.localStorage.getItem(KEY))].level; } catch (_) { /* session only */ }
    var guide = card.querySelector('[data-ladder-guide]');
    var title = card.querySelector('[data-ladder-title]');
    var region = card.querySelector('[data-ladder-region]');
    var why = card.querySelector('[data-ladder-why]');
    var link = card.querySelector('[data-ladder-link]');
    var hard = card.querySelector('[data-ladder-hard]');
    var easy = card.querySelector('[data-ladder-easy]');
    function render() {
      var episode = episodes[rung(level)];
      guide.textContent = level + ' · Editorial suggestion, not a placement';
      title.textContent = episode.title + ' · ' + episode.maker;
      region.textContent = episode.region;
      why.textContent = episode.why;
      link.href = episode.url;
      hard.setAttribute('aria-disabled', String(level === 'A1'));
      easy.setAttribute('aria-disabled', String(level === 'C1'));
    }
    function move(answer) {
      var next = nudge(level, answer);
      if (next === level) return;
      level = next;
      try {
        if (root.AnFSpanishSafe && root.AnFSpanishSafe.shouldPersist()) root.localStorage.setItem(KEY, level);
      } catch (_) { /* storage disabled; keep the rung for this page */ }
      render();
    }
    link.addEventListener('click', function (event) {
      var url = episodes[rung(level)].url;
      if (!event.isTrusted || link.href !== url) { event.preventDefault(); return; }
      if (!root.__TAURI__) return; // ordinary browser link, without a referrer
      event.preventDefault();
      var open = root.__TAURI__.opener;
      function unavailable() {
        if (episodes[rung(level)].url === url) guide.textContent = level + ' · Could not open the episode. Try again.';
      }
      if (!open || !open.openUrl) { unavailable(); return; }
      open.openUrl(url).catch(unavailable);
    });
    hard.addEventListener('click', function () { move('hard'); });
    easy.addEventListener('click', function () { move('easy'); });
    render();
  }

  if (typeof module !== 'undefined') module.exports = { episodes: episodes, nudge: nudge };
  if (root.document) {
    var card = root.document.getElementById('listening-ladder');
    if (card) mount(card);
  }
})(typeof window !== 'undefined' ? window : globalThis);

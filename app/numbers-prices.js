/* Numbers and prices: hear a price, pick the figure.
   Original items throughout. Number words follow RAE/ASALE spelling
   (dieciseis with accent, veinti- compounds as one word, cien before a
   noun and ciento inside 101-199, quinientos/setecientos/novecientos).
   Self-mounting like pattern-drills.js: no app.js dependency, device
   voice only, and every item also works silently with Show the words. */
(function (root) {
  'use strict';
  var ONES = ['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve',
    'diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve',
    'veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
  var TENS = {30:'treinta',40:'cuarenta',50:'cincuenta',60:'sesenta',70:'setenta',80:'ochenta',90:'noventa'};
  var HUNDREDS = {100:'cien',200:'doscientos',300:'trescientos',400:'cuatrocientos',500:'quinientos',
    600:'seiscientos',700:'setecientos',800:'ochocientos',900:'novecientos'};
  function numberWords(n) {
    n = Math.floor(Number(n));
    if (!isFinite(n) || n < 0 || n > 999) return '';
    if (n < 30) return ONES[n];
    if (n < 100) { var t = Math.floor(n / 10) * 10, r = n % 10;
      return r ? TENS[t] + ' y ' + ONES[r] : TENS[t]; }
    var h = Math.floor(n / 100) * 100, rest = n % 100;
    if (!rest) return HUNDREDS[h];
    return (h === 100 ? 'ciento' : HUNDREDS[h]) + ' ' + numberWords(rest);
  }
  /* One euro exactly is "un euro"; cents ride after "con". */
  function priceWords(euros, cents) {
    var head = euros === 1 ? 'un euro' : numberWords(euros) + ' euros';
    return cents ? head + ' con ' + numberWords(cents) : head;
  }
  var ITEMS = [
    { thing: 'un café', euros: 2, cents: 50 },
    { thing: 'un billete de tren', euros: 16, cents: 0 },
    { thing: 'una entrada de cine', euros: 9, cents: 75 },
    { thing: 'un libro', euros: 23, cents: 0 },
    { thing: 'una camisa', euros: 35, cents: 99 },
    { thing: 'la compra de la semana', euros: 87, cents: 40 },
    { thing: 'un curso en línea', euros: 120, cents: 0 },
    { thing: 'una bicicleta usada', euros: 215, cents: 0 },
    { thing: 'el alquiler de un mes', euros: 650, cents: 0 },
    { thing: 'un ordenador portátil', euros: 899, cents: 0 }
  ];
  function figure(item) {
    return item.cents ? item.euros + ',' + String(item.cents).padStart(2, '0') + ' €'
                      : item.euros + ' €';
  }
  /* Two near misses: cents dropped or euros nudged, never equal. */
  function choicesFor(i) {
    var item = ITEMS[i], right = figure(item);
    var wrong1 = figure({ euros: item.euros + (item.euros < 50 ? 10 : 100), cents: item.cents });
    var wrong2 = item.cents ? figure({ euros: item.euros, cents: 0 })
                            : figure({ euros: Math.max(1, item.euros - 1), cents: 50 });
    var all = [right, wrong1, wrong2];
    var shift = i % 3;
    return all.slice(shift).concat(all.slice(0, shift));
  }
  var api = { ITEMS: ITEMS, numberWords: numberWords, priceWords: priceWords,
              figure: figure, choicesFor: choicesFor };
  root.ANF_NUMBERS_PRICES = api;
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;
  function el(tag, cls, text) { var n = document.createElement(tag);
    if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function btn(label, fn, cls) { var b = el('button', cls || 'btn small', label);
    b.type = 'button'; b.addEventListener('click', fn); return b; }
  function speak(text) {
    try { var u = new SpeechSynthesisUtterance(text); u.lang = 'es-ES'; u.rate = 0.85;
      root.speechSynthesis.cancel(); root.speechSynthesis.speak(u); } catch (e) { /* silent is fine */ }
  }
  function mount() {
    var host = document.getElementById('view-grammar');
    if (!host || document.getElementById('numbers-prices')) return;
    var card = el('section', 'card'); card.id = 'numbers-prices';
    card.setAttribute('aria-label', 'Numbers and prices');
    card.appendChild(el('p', 'kicker', 'Numbers and prices'));
    card.appendChild(el('h3', null, 'Hear the price, pick the figure'));
    card.appendChild(el('p', 'muted small',
      'Prices are the numbers you meet every day. Listen first; the words are there when you want them.'));
    var body = el('div'); card.appendChild(body); host.appendChild(card);
    var index = 0, score = 0;
    function render() {
      body.replaceChildren();
      if (index >= ITEMS.length) {
        body.appendChild(el('p', null, 'Done: ' + score + ' of ' + ITEMS.length + ' first try.'));
        body.appendChild(btn('Again', function () { index = 0; score = 0; render(); }, 'btn primary'));
        return;
      }
      var item = ITEMS[index], words = priceWords(item.euros, item.cents);
      var sentence = '¿Cuánto cuesta ' + item.thing + '? Cuesta ' + words + '.';
      body.appendChild(el('p', 'muted small', 'Price ' + (index + 1) + ' of ' + ITEMS.length));
      body.appendChild(btn('▶ Listen', function () { speak(sentence); }, 'btn primary'));
      var shown = el('p', null, sentence); shown.hidden = true; body.appendChild(shown);
      body.appendChild(btn('Show the words', function () { shown.hidden = !shown.hidden; }));
      var status = el('p', 'muted small', ''); body.appendChild(status);
      var tried = false;
      choicesFor(index).forEach(function (choice) {
        body.appendChild(btn(choice, function () {
          if (choice === figure(item)) {
            if (!tried) score++;
            status.textContent = 'Eso es: ' + words + ' — ' + figure(item) + '.';
            shown.hidden = false;
            body.appendChild(btn('Next price', function () { index++; render(); }, 'btn primary'));
          } else { tried = true; status.textContent = 'Casi. Listen again — which part changed?'; }
        }));
      });
    }
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);

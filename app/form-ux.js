/* Mobile form UX — shared rules, one place.
   Audit (Dec 27): placeholder-only fields scattered across static HTML
   and JS-rendered cards, email/password/number inputs outside the
   16px rule, 18px radio dots, a native required-bubble on the only
   real form element, and no date-of-birth field anywhere. This module is
   the smallest shared fix for the label/error half (style.css holds
   the size/segmented/pinned-Save half):
   - Any text-entry control whose only name is its placeholder gets a
     persistent visible <label> above it, inserted once, that typing
     never removes. Controls already wrapped in / pointed at by a
     visible label are left alone. Inline sentence blanks (cloze,
     crossword cells) have no placeholder and keep their prompt.
   - inlineError() puts a plain message directly under the box and
     wires aria-invalid / aria-describedby; no alert, no bubble.
   - Date of birth, if one is ever added, is a number-pad mask with
     an age echo — never a calendar. maskDob/ageEcho are the tested
     pattern and [data-dob-mask] inputs are wired automatically;
     tools/check-form-ux.js fails any date-type or unmasked DOB field.
   Pure helpers are exported for verify-form-ux.js. No network, no
   storage, nothing seeded. */
(function (root) {
  'use strict';

  var LABEL_OVERRIDES = {
    'search-input': 'Search Spanish or English',
    'vocab-filter': 'Filter this list',
    'conj-input': 'Verb to conjugate',
    'selftalk-input': 'Your answer in Spanish',
    'es-journal': 'Tu diario de hoy',
    'es-chat-in': 'Tu mensaje en español',
    'es-corr-search': 'Search saved corrections',
    'journal-input': 'Tu entrada de hoy',
    'describe-it-input': 'Tu descripción en español',
    'explain-input': 'Tu explicación en palabras simples'
  };
  var SPANISH_PLACEHOLDER = /^(Escribe|Pega|Hola|Mi frase|por ejemplo|En palabras|¿)/;
  var SKIP_TYPES = { checkbox: 1, radio: 1, file: 1, hidden: 1, range: 1, button: 1, submit: 1, image: 1 };

  function cleanLabel(text) {
    return String(text || '')
      .replace(/^(e\.g\.|Try:)\s*/i, '')
      .replace(/[….\s]+$/, '')
      .trim();
  }

  /* The persistent label for a placeholder-only control: a Spanish
     placeholder stays Spanish (plain words where the UI is Spanish),
     otherwise the aria-label the author already wrote is shown. */
  function labelTextFor(id, ariaLabel, placeholder) {
    if (id && LABEL_OVERRIDES[id]) return LABEL_OVERRIDES[id];
    if (placeholder && SPANISH_PLACEHOLDER.test(placeholder)) return cleanLabel(placeholder);
    return cleanLabel(ariaLabel) || cleanLabel(placeholder);
  }

  function needsLabel(tag, type, placeholder, maxLength) {
    if (tag !== 'input' && tag !== 'textarea' && tag !== 'select') return false;
    if (type && SKIP_TYPES[type]) return false;
    if (!placeholder) return false;
    if (maxLength === 1) return false; /* crossword / single-letter cell */
    return true;
  }

  /* ---- date of birth: number-pad mask + age echo, never a calendar ---- */
  function maskDob(value) {
    var digits = String(value || '').replace(/\D/g, '').slice(0, 8);
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return digits.slice(0, 2) + '/' + digits.slice(2);
    return digits.slice(0, 2) + '/' + digits.slice(2, 4) + '/' + digits.slice(4);
  }

  function ageEcho(value, today) {
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(value || '').trim());
    if (!m) return { ok: false, error: 'Escribe la fecha así: 04/05/1990.' };
    var day = +m[1], month = +m[2], year = +m[3];
    var dob = new Date(year, month - 1, day);
    var now = today ? new Date(today.getFullYear(), today.getMonth(), today.getDate()) : new Date();
    if (dob.getFullYear() !== year || dob.getMonth() !== month - 1 || dob.getDate() !== day ||
        year < 1900 || dob > now) {
      return { ok: false, error: 'Esa fecha no es válida. Revísala, por favor.' };
    }
    var age = now.getFullYear() - year;
    if (now.getMonth() < month - 1 || (now.getMonth() === month - 1 && now.getDate() < day)) age--;
    return { ok: true, age: age, text: age + (age === 1 ? ' año' : ' años') };
  }

  var api = { labelTextFor: labelTextFor, needsLabel: needsLabel, maskDob: maskDob, ageEcho: ageEcho };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.AnFFormUx = api;
  if (typeof document === 'undefined') return;

  var counter = 0;

  function hasVisibleLabel(el) {
    if (el.closest('label')) return true;
    if (el.id && document.querySelector('label[for="' + CSS.escape(el.id) + '"]')) return true;
    return false;
  }

  function addLabel(el) {
    if (el.dataset.formLabelled || el.closest('.xw-table')) return;
    if (!needsLabel(el.tagName.toLowerCase(), (el.getAttribute('type') || '').toLowerCase(),
                    el.getAttribute('placeholder'), el.maxLength)) return;
    if (hasVisibleLabel(el)) { el.dataset.formLabelled = 'existing'; return; }
    var text = labelTextFor(el.id, el.getAttribute('aria-label'), el.getAttribute('placeholder'));
    if (!text || !el.parentNode) return;
    if (!el.id) el.id = 'form-ux-field-' + (++counter);
    var label = document.createElement('label');
    label.className = 'form-label';
    label.htmlFor = el.id;
    label.textContent = text;
    el.parentNode.insertBefore(label, el);
    el.dataset.formLabelled = 'added';
  }

  /* Plain error directly under the box. Returns the error element. */
  function inlineError(el, message) {
    var id = (el.id || ('form-ux-field-' + (++counter))) + '-error';
    if (!el.id) el.id = id.replace(/-error$/, '');
    var err = document.getElementById(id);
    if (!err) {
      err = document.createElement('p');
      err.id = id;
      err.className = 'form-error';
      err.setAttribute('role', 'alert');
      el.parentNode.insertBefore(err, el.nextSibling);
    }
    err.textContent = message;
    err.hidden = !message;
    if (message) {
      el.setAttribute('aria-invalid', 'true');
      var described = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
      if (described.indexOf(id) === -1) described.push(id);
      el.setAttribute('aria-describedby', described.join(' '));
    } else {
      el.removeAttribute('aria-invalid');
    }
    return err;
  }
  api.inlineError = inlineError;
  api.clearError = function (el) { return inlineError(el, ''); };

  function wireDob(el) {
    if (el.dataset.dobWired) return;
    el.dataset.dobWired = '1';
    el.setAttribute('inputmode', 'numeric');
    el.setAttribute('autocomplete', 'bday');
    el.addEventListener('input', function () {
      el.value = maskDob(el.value);
      var echo = el.parentNode && el.parentNode.querySelector('[data-dob-age]');
      if (echo) {
        var r = ageEcho(el.value);
        echo.textContent = el.value.length === 10 ? (r.ok ? r.text : r.error) : '';
      }
    });
  }

  function enhance(scope) {
    var rootEl = scope && scope.querySelectorAll ? scope : document;
    rootEl.querySelectorAll('input, textarea, select').forEach(addLabel);
    rootEl.querySelectorAll('[data-dob-mask]').forEach(wireDob);
    /* Pinned thumb-bottom Save on mobile (CSS): the real form's
       submit and the named long-form saves, not every one-tap save. */
    rootEl.querySelectorAll(
      'form [type="submit"], #selftalk-save, #gap-save, [data-es-journal-save]'
    ).forEach(function (btn) { btn.classList.add('form-save'); });
  }
  api.enhance = enhance;

  function start() {
    enhance(document);
    var queued = false;
    new MutationObserver(function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; enhance(document); });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['placeholder'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})(typeof window !== 'undefined' ? window : globalThis);

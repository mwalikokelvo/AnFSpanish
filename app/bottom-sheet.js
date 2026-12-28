/* Bottom sheet + bottom menu (original Always&Forever code, no library).
 *
 * Pattern, not novelty: a modal sheet that slides up from the bottom
 * for a short, focused choice — the shape people already know from
 * the platform guidelines (Apple HIG "Sheets" / "Menus", Material 3
 * "Bottom sheets" / "Menus") — instead of a centre popup or a native
 * dropdown that opens wherever it likes. Fewer, grouped choices:
 * decision time grows with the number of options (Hick 1952,
 * Hyman 1953), so menus here stay short and grouped.
 *
 * Honest platform limits: this is the web/PWA layer. It cannot own
 * the iOS native edge-swipe or Android system gesture. What it does
 * do: opening a sheet pushes one history entry, so the browser /
 * Android back gesture (and an installed PWA's back) closes the sheet
 * instead of leaving the app; there is always a visible Cerrar
 * button, Escape, scrim tap and drag-down. Native-shell swipe
 * behaviour is UNVERIFIED until tested on a device.
 *
 * No tracking, no network, house font via style.css tokens.
 */
(function () {
  'use strict';

  var ICONS = {
    // Original simple strokes drawn for this app; no icon library.
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  var openState = null; // one sheet at a time (HIG: one sheet from main UI)
  var pendingPops = 0;  // popstates we caused by closing manually; the
                        // first popstate after a manual close is ours,
                        // even if a new sheet already reopened
  window.addEventListener('popstate', function () {
    if (pendingPops > 0) { pendingPops -= 1; return; }
    closeSheet(true);
  });

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function focusables(root) {
    return Array.prototype.slice.call(
      root.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter(function (n) { return !n.disabled && n.offsetParent !== null; });
  }

  function closeSheet(fromPopState) {
    if (!openState) return;
    var state = openState;
    openState = null;
    document.removeEventListener('keydown', state.onKey, true);
    if (state.scrim.parentNode) state.scrim.parentNode.removeChild(state.scrim);
    document.body.classList.remove('bs-open');
    if (state.returnFocus && document.contains(state.returnFocus)) state.returnFocus.focus();
    if (!fromPopState && state.pushedHistory) {
      // Remove the entry we pushed so back does not need two presses.
      // The popstate this fires finds no open sheet and is ignored.
      pendingPops += 1;
      try { window.history.back(); } catch (e) { pendingPops -= 1; }
    }
    if (typeof state.onClose === 'function') state.onClose();
  }

  /* openSheet({ title, body (Node), onClose, history }) -> close fn.
     body is a DOM node built by the caller; this file never injects
     caller-supplied HTML strings. */
  function openSheet(opts) {
    opts = opts || {};
    if (openState) closeSheet(false);

    var scrim = el('div', 'bs-scrim');
    var sheet = el('section', 'bs-sheet');
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-label', opts.title || 'Opciones');

    var head = el('div', 'bs-head');
    var grabber = el('div', 'bs-grabber');
    grabber.setAttribute('aria-hidden', 'true');
    var title = el('h2', 'bs-title', opts.title || '');
    var closeBtn = el('button', 'bs-close');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Cerrar');
    closeBtn.innerHTML = ICONS.close;
    closeBtn.addEventListener('click', function () { closeSheet(false); });
    head.appendChild(grabber);
    head.appendChild(title);
    head.appendChild(closeBtn);

    var body = el('div', 'bs-body');
    if (opts.body) body.appendChild(opts.body);
    sheet.appendChild(head);
    sheet.appendChild(body);
    scrim.appendChild(sheet);

    scrim.addEventListener('pointerdown', function (ev) {
      if (ev.target === scrim) closeSheet(false);
    });

    // Drag the header down to dismiss (threshold, then snap back).
    var dragY = null;
    head.addEventListener('pointerdown', function (ev) {
      if (ev.target === closeBtn || closeBtn.contains(ev.target)) return;
      dragY = ev.clientY;
      head.setPointerCapture(ev.pointerId);
    });
    head.addEventListener('pointermove', function (ev) {
      if (dragY === null) return;
      var dy = Math.max(0, ev.clientY - dragY);
      sheet.style.transform = 'translateY(' + dy + 'px)';
    });
    function endDrag(ev) {
      if (dragY === null) return;
      var dy = ev.clientY - dragY;
      dragY = null;
      sheet.style.transform = '';
      if (dy > 80) closeSheet(false);
    }
    head.addEventListener('pointerup', endDrag);
    head.addEventListener('pointercancel', endDrag);

    var state = {
      scrim: scrim,
      sheet: sheet,
      onClose: opts.onClose,
      returnFocus: document.activeElement,
      pushedHistory: false,
      onKey: function (ev) {
        if (ev.key === 'Escape') { ev.preventDefault(); closeSheet(false); return; }
        if (ev.key !== 'Tab') return;
        var items = focusables(sheet);
        if (!items.length) return;
        var first = items[0], last = items[items.length - 1];
        if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
        else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
      }
    };
    openState = state;
    document.addEventListener('keydown', state.onKey, true);
    document.body.appendChild(scrim);
    document.body.classList.add('bs-open');

    if (opts.history !== false && window.history && window.history.pushState) {
      try {
        window.history.pushState({ anfBottomSheet: true }, '');
        state.pushedHistory = true;
      } catch (e) { state.pushedHistory = false; }
    }

    var items = focusables(sheet);
    // Land on the selected menu item when there is one, else Cerrar.
    var selected = sheet.querySelector('.bs-option[aria-checked="true"]');
    (selected || items[0] || closeBtn).focus();
    return function () { closeSheet(false); };
  }

  /* openMenu({ title, options: [{value, label, hint}], value, onSelect })
     A bottom menu: one grouped list, current choice checked. */
  function openMenu(opts) {
    var list = el('div', 'bs-menu');
    list.setAttribute('role', 'listbox');
    list.setAttribute('aria-label', opts.title || 'Opciones');
    (opts.options || []).forEach(function (opt) {
      var btn = el('button', 'bs-option');
      btn.type = 'button';
      btn.setAttribute('role', 'option');
      var isSel = String(opt.value) === String(opts.value);
      btn.setAttribute('aria-checked', isSel ? 'true' : 'false');
      if (isSel) btn.classList.add('bs-option-selected');
      var text = el('span', 'bs-option-text');
      text.appendChild(el('span', 'bs-option-label', opt.label));
      if (opt.hint) text.appendChild(el('span', 'bs-option-hint', opt.hint));
      btn.appendChild(text);
      if (isSel) {
        var mark = el('span', 'bs-option-check');
        mark.innerHTML = ICONS.check;
        mark.setAttribute('aria-hidden', 'true');
        btn.appendChild(mark);
      }
      btn.addEventListener('click', function () {
        closeSheet(false);
        if (typeof opts.onSelect === 'function') opts.onSelect(opt.value);
      });
      list.appendChild(btn);
    });
    return openSheet({ title: opts.title, body: list, onClose: opts.onClose });
  }

  /* Progressive enhancement for real <select> dropdowns: the select
     stays in the DOM as the source of truth (existing code keeps
     reading .value and listening for change); a 48px button showing
     the current choice opens the bottom menu instead. If this file
     fails to load, the plain select still works. */
  function enhanceSelect(select) {
    if (!select || select.dataset.bsEnhanced) return null;
    select.dataset.bsEnhanced = '1';

    var btn = el('button', 'bs-select-btn');
    btn.type = 'button';
    btn.setAttribute('aria-haspopup', 'dialog');
    var labelSpan = el('span', 'bs-select-label');
    var chev = el('span', 'bs-select-chev');
    chev.innerHTML = ICONS.chevron;
    chev.setAttribute('aria-hidden', 'true');
    btn.appendChild(labelSpan);
    btn.appendChild(chev);

    function currentLabel() {
      var opt = select.options[select.selectedIndex];
      return opt ? opt.textContent.trim() : '';
    }
    function sync() {
      labelSpan.textContent = currentLabel();
      var title = select.dataset.menuTitle || select.getAttribute('aria-label') || 'Opciones';
      btn.setAttribute('aria-label', title + ': ' + currentLabel());
    }
    sync();
    select.addEventListener('change', sync);

    btn.addEventListener('click', function () {
      var options = Array.prototype.map.call(select.options, function (o) {
        return { value: o.value, label: o.textContent.trim() };
      });
      openMenu({
        title: select.dataset.menuTitle || select.getAttribute('aria-label') || 'Opciones',
        options: options,
        value: select.value,
        onSelect: function (value) {
          if (select.value !== String(value)) {
            select.value = String(value);
            select.dispatchEvent(new Event('input', { bubbles: true }));
            select.dispatchEvent(new Event('change', { bubbles: true }));
          }
          sync();
        }
      });
    });

    select.parentNode.insertBefore(btn, select.nextSibling);
    select.classList.add('bs-select-hidden');
    select.setAttribute('aria-hidden', 'true');
    select.tabIndex = -1;
    return btn;
  }

  function enhanceAll(root) {
    var scope = root || document;
    var selects = scope.querySelectorAll('select[data-bottom-menu]');
    Array.prototype.forEach.call(selects, enhanceSelect);
    return selects.length;
  }

  window.AnFBottomSheet = {
    openSheet: openSheet,
    openMenu: openMenu,
    close: function () { closeSheet(false); },
    isOpen: function () { return !!openState; },
    enhanceSelect: enhanceSelect,
    enhanceAll: enhanceAll,
    icons: ICONS
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { enhanceAll(); });
  } else {
    enhanceAll();
  }
})();

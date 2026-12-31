# Bottom sheet, bottom menu, grouped list, consistency budget

Original Always&Forever implementation. No icon library, no copied
design, no tracking, house font and tokens unchanged.

## Why (claim-check)

- **Hick's law is real, and narrower than the posters.** W. E. Hick,
  "On the rate of gain of information", *Quarterly Journal of
  Experimental Psychology* 4(1), 1952, DOI 10.1080/17470215208416600;
  Ray Hyman, "Stimulus information as a determinant of reaction
  time", *Journal of Experimental Psychology* 45(3), 1953,
  DOI 10.1037/h0056940. Choice reaction time grows with the
  *logarithm* of the number of equally likely alternatives
  (RT = a + b·log2(n+1)), so early additions cost most and grouping /
  labelling / defaults change the task from choosing to finding. It
  argues for grouped, labelled, short choice sets — not for removing
  features or showing one button. It also says nothing by itself
  about login/checkout; "use proven patterns there" is Jakob's-law /
  convention reasoning, which we follow anyway: nothing familiar was
  reinvented in this slice.
- **Sheets/menus/nav are platform patterns, not fashion.** Apple HIG:
  a sheet presents a simple task to complete before returning to the
  parent view, one sheet at a time, with a clear Cancel/Close path —
  https://developer.apple.com/design/human-interface-guidelines/sheets ;
  menus reveal familiar commands/options, important items first,
  related items grouped —
  https://developer.apple.com/design/human-interface-guidelines/menus .
  Material 3: modal bottom sheets block the app behind a scrim and
  suit a focused menu —
  https://m3.material.io/components/bottom-sheets/guidelines ;
  navigation bars hold **three to five** destinations —
  https://m3.material.io/components/navigation-bar/guidelines ;
  menu targets 48×48dp or larger, Escape / outside tap / system back
  exits a menu — https://m3.material.io/components/menus/accessibility .
- **"Premium icon library" / comment-funnel prompts: rejected.**
  Icons here are original inline SVG strokes in the app's existing
  style; nothing was bought or copied, and no funnel was followed.

## What shipped in this slice

1. `app/bottom-sheet.js` — reusable `AnFBottomSheet.openSheet` /
   `openMenu`: modal bottom sheet (scrim, grabber, Cerrar button,
   Escape, scrim tap, drag-down to dismiss, focus lands on the
   selected item and returns on close, Tab is trapped). Opening
   pushes one history entry so browser/Android back closes the sheet
   instead of leaving the app.
2. Applied to real dropdowns: `#loop-n` (Repeticiones),
   `#loop-speed` (Velocidad), `#loop-pitch` (Tono), `#drill-length`
   (Longitud) now open a bottom menu. The `<select>` stays in the DOM
   as the source of truth — existing code reading `.value` and
   listening for `change` is untouched, and with JS off the plain
   select still works.
3. Grouped list: the More menu's 12 undifferentiated rows are now
   one card under three headings — Hablar · Speak (4),
   Aprender · Learn (4), Practicar · Practice (4). Same destinations,
   same order, choose a group then an item.
4. Consistency + Hick checker: `node tools/consistency-check.js
   --budget tools/consistency-budget.json` counts distinct radii,
   raw colours, button styles, bottom-nav choices, busiest screen,
   and longest ungrouped menu run; exits 1 over budget. The budget
   is a ratchet at the measured values — lower it as things improve.
   Measured before → after: radii 17 → 15 (exact-value 10px/12px
   tokenised to `--radius-btn`/`--radius`), colours 117 → 117 (new
   CSS added none), button styles 13 → 13, nav choices 8 → 8,
   busiest screen 51 → 51, longest ungrouped menu 12 → 4.

## Named debt / UNVERIFIED

- Bottom nav still has **8 destinations**, above the 3–5 guideline.
  Cutting destinations is a product decision for the user, not a
  silent restyle; the checker budget pins it at 8 so it cannot grow.
- `view-more` still exposes 51 interactive elements in total
  (backup/sync cards included); its menu is grouped, the rest is not
  yet. `view-listen` (43) is next.
- **Edge-swipe back is UNVERIFIED on device.** Web/PWA code cannot
  own the iOS native edge gesture; this slice hooks history/back and
  always shows Cerrar. Native-shell swipe, real-device drag, and
  screen-reader behaviour need a device pass before anyone claims
  them.
- Colours: 117 distinct raw literals remain (many are one-off tints
  in older feature CSS). The ratchet stops growth; a token sweep is
  its own reviewed change.

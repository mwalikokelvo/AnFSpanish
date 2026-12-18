# Home-screen widget (Android) — and the shared snapshot contract

Streak, words due, today. Real on-device data, honest when stale, original
Always&Forever look (the app's own Spanish-red card, light and dark). Private
sideloaded app, ad-free, no account, no permission, nothing leaves the phone.

**Status: built, not released, UNVERIFIED on a real device.** CI proves the
snapshot rules (wired through the existing `tools/test-safe-links.js` entry
CI already runs — workflow files are human-only and were not edited; manual:
`node tools/test-widget-snapshot.js`) and that the Android project compiles
with the widget in it when a native path triggers it. Honest gap: a future
change touching ONLY `android-widget/**` or `app/widget-snapshot.js` will
not trigger the native workflow until a human adds those paths.
It does not prove the widget reads the file the app wrote on a Samsung, how
One UI sizes it, or next-morning staleness. The user's phone is the verdict.

## How it works

The real data lives in WebView `localStorage`, which native code cannot read
in any supported way — and must not scrape. So the app writes a small,
deliberate **snapshot** and the widget reads only that. This is the one place
that decides what may appear on a home screen.

1. `app/widget-snapshot.js` — pure builder + render-time rules (tested in
   `tools/test-widget-snapshot.js`). Counts, dates and FSRS due **epochs**
   only: no word lists, no dictionary or imported-book text, nothing personal.
2. `app/app.js` — in the Android native shell only, sends the snapshot on
   startup and (debounced, flushed when the app hides) after any store that
   feeds it changes: streaks, review deck (including a vocabulary restore,
   which writes localStorage directly), today steps, points, challenge.
   Web/PWA and desktop are no-ops. A private session writes nothing.
3. `write_widget_snapshot` (`src-tauri/src/lib.rs`) — Android only
   (`#[cfg(target_os = "android")]`; off Android an honest no-op, because
   desktop `data_dir()` is the bare shared user data dir with no bundle
   identifier and there is no desktop widget), one fixed file,
   `widget-snapshot.json` in Tauri `data_dir()`, size-capped (512 KB),
   prefix-checked, atomic temp+rename. No network, nothing read back. No
   capability entry: Tauri v2 allows app-registered commands to the app's own
   window by default; the allowlist gates plugin commands.
4. `android-widget/` — classic `AppWidgetProvider` + RemoteViews in plain
   Java (no Glance/Compose dependency for a text widget), copied into the
   generated Android project by `scripts/patch-android.py` (idempotent, fails
   loudly if the namespace or manifest anchors move). It reads
   `Context.getDataDir()/widget-snapshot.json` — the same dir Tauri's
   `data_dir()` returns on Android, per Tauri's source; still UNVERIFIED on
   device. Tap opens the app (the web app has no deep-link routing, so no
   "tap opens Review" promise).

## Honesty rules (the point of the design)

Android refreshes a widget at most every ~30 minutes
(`updatePeriodMillis=1800000`, the system floor), may delay it further for
battery, plus on placement and reboot. There is no instant push from Rust,
and no scheduled 7am pull that guarantees a 7am display. So lag must never
become a lie:

- **Due epochs, not a due count** — the widget recounts "due now" at render,
  so words keep becoming due while the app stays closed.
- **Date-scoped numbers only from a snapshot dated today.** Yesterday's
  steps/points/challenge never pose as today's; a stale snapshot says
  "No update today yet".
- **Streak by its real last date**: today = alive, yesterday = "at risk
  today", older = no current streak. A dead streak is never shown alive.
  Attendance and retrieval are both shown, each with its own state.
- **Fresh install / corrupt / oversized snapshot**: "Open AnF Spanish once",
  never zeros dressed as data, never a crash.
- **Footer always**: "Updated <time>" (with the date when it is not today).
- Sizes: 4×2 by default, resizable both ways down to 230×180dp. The
  Updated footer sits outside a weighted content area, so wrapped or
  large OS text ellipsizes the middle lines instead of ever clipping the
  freshness footer (large-text appearance still device-UNVERIFIED); dark/light
  from the app tokens; state is in the words, never colour alone. No
  configuration picker and no permission prompt — there is nothing to grant,
  because the data is already the app's own, on this phone.

Deliberately not here: calendar, mail, weather, meetings, spending, trip
countdowns, habit entry, editable widget data, lock-screen content. This app
has no real on-device source for them, and invented data on a home screen is
worse than no widget. Counts, not word lists, also means a glance over the
shoulder learns nothing private.

## Shared contract for AnF / AnFBooks (reuse, do not copy blindly)

Envelope v1: `{version, app, generatedAt, date, …app fields}`, version first,
written atomically to app-private storage, size-capped, read by a widget that
validates version/app/date and otherwise shows its empty state. Keep the
rules above: epochs over counts where time passes on its own, date-scoped
fields gated on the snapshot date, Updated footer, honest empty state.

What does **not** travel automatically is the privacy call. Spanish progress
is plaintext and non-sensitive. AnF's drafts/calendar and Books' library are
deliberately encrypted, and Books' notification shows no title on purpose —
a snapshot there copies data out of that protection and needs the user's
explicit word (counts-only is the safe shape), plus lock behaviour. Their
bridges also differ (hand-written Java shells can broadcast an instant widget
update; Books' build has no generated `R` class yet). One contract, per-app
slices, no copies built before they are wanted.

## Device check still owed (user's Samsung)

Place and resize it; dark and light; tap opens the app; fresh-install empty
state; do a review, wait for a system refresh, confirm due/streak move; next
morning confirm yesterday's steps are gone and the streak says at risk.
Until then: UNVERIFIED, and no release claim.

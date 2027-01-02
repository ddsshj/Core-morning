# Coin Counter

작은 시작도 +1 코인으로 세는 ADHD 카운터 as a standalone offline-ready web app (PWA).

Live: https://ddsshj.github.io/Core-morning/token-coins/

## What it does
- **Hero**: **Today** (coins tapped today, logical day rolls over at 5:00 AM local) and **Total** (every coin, never reset). No deductions, no broken streaks.
- **Action coins** (5 crisp +1 cards): Started despite resistance (Initiation) · Switched straight to next task (Transition) · Stopped TV·Reels·YouTube (Inhibitory control) · Resumed after a break (Recovery) · Started late anyway (Recovery).
- **Recommitment coin**: the warm “I came back” card — returning after a hard stretch or a detour counts, and adds to Today & Total.
- **More skills** (collapsible): Cognitive flexibility · Time management · Consistency. Together with the five above and the daily recognition coin, all 8 skills are earnable.
- **Coin ceremony**: every tap raises a metallic enamel coin (tap to flip: front = type, skill, lifetime coin number; back = engraved date + one of 8 rotating phrases). Soft Web Audio clink, short vibration (where supported), 5-second Undo inside the sheet and in the toast after closing.
- **Medallion Cabinet**: 9 cumulative-day medallions (1 · 7 · 14 · 30 · 60 · 90 · 180 · 270 · 365 days) — earned by cumulative days, never taken away by a missed day. Tap an earned medallion to flip it, write a short reflection (`coin_note_<id>`), **Share card** (PNG drawn on canvas, no network) or **Copy text**.
- **Daily Meeting** (collapsible, optional): three 2-minute prompts saved per day (`coin_meeting_YYYY-MM-DD`) with an optional one-a-day “Collect recognition coin”.
- **Reset all** opens an in-page confirmation: resetting counts keeps past days and earned medallions; a second explicit step can erase everything. Either way there is a 5-second Undo.
- **House rules** (collapsible card at the very top of the app, above the Today/Total hero; 7 principles: coins never taken away, missed days never erase progress, no monetary value, no loot boxes, rest and meals are free, returning is an achievement, honesty > count). **Sound on/off** toggle in the footer.
- **Private GitHub Sync** (PWA only): the header `Sync` pill (dot: gray = not set up · green = synced · amber = syncing · red = error) pushes every `coin_*` key in one tap to the **private** repo `ddsshj/Coin-counter-sync` → `coin-counter-state.json`, so personal counts and Daily Meeting notes never go to this public repo. The gear button opens the Sync sheet: fine-grained token (stored only in this iPhone's `localStorage`), 3-step setup guide, `Save & Sync Now`, `Sync Now`, `Pull from Cloud` (in-page two-step confirm), `Forget token`. Payload: `{ schema_version: 1, app, updated_at, today_key, tz, data: { coin_* } }` — never `sync_*` keys or the token; UTF-8 safe Base64; 404 → create, 200 → update with `sha`, 409 → re-fetch `sha` and retry once.

## Storage keys
- Counts: `coin_start`, `coin_switch`, `coin_stop`, `coin_resume`, `coin_late`, `coin_recommit`, `coin_flex`, `coin_time`, `coin_consistency`, `coin_daily` (plain integer strings).
- Per-day: `coin_day_YYYY-MM-DD` (all coins that logical day), plus `coin_day_index` (list of days seen).
- Milestones: `coin_earned_milestones` (JSON `{ "<id>": { "date": "YYYY-MM-DD" } }`), reflections `coin_note_<milestoneId>`.
- Daily Meeting: `coin_meeting_YYYY-MM-DD` (JSON `{ r1, r2, r3, claimed }`).
- Preference: `coin_sound` (`"1"`/`"0"`, default on; never included in sync payloads).
- Sync settings (device only, never exported, never touched by Reset): `sync_gh_token`, `sync_repo`, `sync_branch`, `sync_path`, `sync_last_synced`, `sync_last_result`, `sync_last_error`.
- Nothing is written on page load; saved values are only added on taps.

## Add to Home Screen (iPhone)
1. Open the live URL in **Safari**.
2. Tap **Share** → **Add to Home Screen** → **Add**.

## Re-deploy
If the page changes, bump `CACHE_NAME` in `sw.js` (currently `token-coins-v8`, next `token-coins-v9`) and the `?v=` query on icons.
This service worker only clears and looks up its own `token-coins-` cache. Cross-origin requests (including `api.github.com`) are never intercepted or cached; navigations are network-first so a new `index.html` lands on the next reload, offline falls back to the cached shell.

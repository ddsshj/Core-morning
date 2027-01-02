# 러닝 복귀

6개월 24주 러닝 복귀 버튼 as a standalone offline-ready web app (PWA, resets automatically at 5:00 AM KST each day).

Live: https://ddsshj.github.io/Core-morning/running-comeback/

## What it does
- 6 Phase × 4 weeks × 3 runs = 72 rounds, goal date 2027-06-19.
- Phase 1 (W1~4) RunDay walking order: 2회차 → 3회차 → 5회차 → 6회차/4회차.
- Today's buttons: minimum / target / bonus, knee check, Plan B / Plan C, recent log. One-tap Plan B alternative **🐕 페퍼랑 산책했어요 (플랜 B)**: logs today's completion with method `페퍼산책` (advances Day, counts in the weekly number, Undo supported) and saves via the existing `rc_log_*` / `rc_done_date` keys.
- "진행 상황 복사하기" copies the current Phase / Week / Day summary to the clipboard (standalone replacement for the Pickle chat link).
- **Private GitHub Sync** (PWA only): the sticky header `Sync` pill (dot: gray = not set up · green = synced · amber = syncing · red = error) pushes every `rc_*` key in one tap to the **private** repo `ddsshj/Coin-counter-sync` → `running-comeback-state.json`, so personal progress and logs never go to this public repo. The gear button opens the Sync sheet: fine-grained token (stored only in this iPhone's `localStorage`), 3-step setup guide (the same `Coin Counter` token works for Coin Counter too), `Save & Sync Now`, `Sync Now`, `Pull from Cloud` (in-page two-step confirm), `Forget token`. Payload: `{ schema_version: 1, app, updated_at, today_key, tz, data: { rc_* } }` — never `sync_*` keys or the token; UTF-8 safe Base64; 404 → create, 200 → update with `sha`, 409 → re-fetch `sha` and retry once.

## Storage keys
- Progress: `rc_step`, `rc_day`, `rc_total_done`, `rc_last_done`, `rc_done_date`, `rc_log_seq`, `rc_undo`, `rc_today_date`, `rc_half`, `rc_half_count`.
- Today's checks: `rc_b1`…`rc_b4`, `rc_planc_1`, `rc_planc_2`.
- Log entries: `rc_log_<i>` (0…`rc_log_seq`-1).
- Weekly numbers: `rc_weight_YYYY-Www`, `rc_longest_val`, `rc_longest_unit`.
- Sync settings (device only, never exported, never touched by Reset): `sync_gh_token`, `sync_repo`, `sync_branch`, `sync_path`, `sync_last_synced`, `sync_last_result`, `sync_last_error`.
- Nothing is written on page load; saved values are only added on taps.

## Add to Home Screen (iPhone)
1. Open the live URL in **Safari**.
2. Tap **Share** → **Add to Home Screen** → **Add**.

## Re-deploy
If the page changes, bump `CACHE_NAME` in `sw.js` (currently `running-comeback-v5`, next `running-comeback-v6`) and the `?v=` query on icons.
This service worker only clears and looks up its own `running-comeback-` cache. Cross-origin requests (including `api.github.com`) are never intercepted or cached; navigations are network-first so a new `index.html` lands on the next reload, offline falls back to the cached shell.

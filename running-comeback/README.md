# 러닝 복귀

6개월 24주 러닝 복귀 버튼 as a standalone offline-ready web app (PWA, resets automatically at 2:00 AM KST each day).

Live: https://ddsshj.github.io/Core-morning/running-comeback/

## What it does
- 6 Phase × 4 weeks × 3 runs = 72 rounds, goal date 2027-06-19.
- Phase 1 (W1~4) RunDay walking order: 2회차 → 3회차 → 5회차 → 6회차/4회차.
- Today's buttons: minimum / target / bonus, knee check, Plan B / Plan C, recent log.
- "진행 상황 복사하기" copies the current Phase / Week / Day summary to the clipboard (standalone replacement for the Pickle chat link).

## Add to Home Screen (iPhone)
1. Open the live URL in **Safari**.
2. Tap **Share** → **Add to Home Screen** → **Add**.

## Re-deploy
If the page changes, bump `CACHE_NAME` in `sw.js` (currently `running-comeback-v2`, next `running-comeback-v3`) and the `?v=` query on icons.
This service worker only clears and looks up its own `running-comeback-` cache.

# Coin Counter

작은 시작도 +1 코인으로 세는 7일 ADHD 실험 카운터 as a standalone offline-ready web app (PWA).

Live: https://ddsshj.github.io/Core-morning/token-coins/

## What it does
- Five +1 buttons: Started despite resistance / Switched straight to next task / Stopped TV·Reels·YouTube / Resumed after a break / Started late anyway.
- Total coins at the top, no deductions, no broken streaks.
- Undo on every tap, two-tap Reset all.
- "Copy my total" copies the current total and counts to the clipboard (standalone replacement for the Pickle chat link).

## Add to Home Screen (iPhone)
1. Open the live URL in **Safari**.
2. Tap **Share** → **Add to Home Screen** → **Add**.

## Re-deploy
If the page changes, bump `CACHE_NAME` in `sw.js` (currently `token-coins-v3`, next `token-coins-v4`) and the `?v=` query on icons.
This service worker only clears and looks up its own `token-coins-` cache.

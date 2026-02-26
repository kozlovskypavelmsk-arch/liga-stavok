# Objective
Fix Telegram Mini App scrolling so vertical scroll stays inside the app and doesn't drag the entire Telegram WebView down. Horizontal scroll in card sections should continue working normally.

# Tasks

### T001: Add Telegram disableVerticalSwipes and lock body scroll
- **Blocked By**: []
- **Details**:
  - In `client/src/App.tsx`: call `tg.disableVerticalSwipes()` (with try-catch for older versions) to prevent Telegram's pull-to-close gesture
  - In `client/src/index.css`: add `html, body { overflow: hidden; height: 100%; position: fixed; width: 100%; }` to completely prevent body-level scrolling
  - In `client/src/components/layout/MobileLayout.tsx`: change the main content container from `min-h-[100dvh]` to `h-[100dvh]` with `overflow-y-auto` and `overscroll-behavior-y: contain` so scrolling is contained within the app's own container
  - Add `-webkit-overflow-scrolling: touch` for smooth iOS scrolling
  - Files: `client/src/App.tsx`, `client/src/index.css`, `client/src/components/layout/MobileLayout.tsx`
  - Acceptance: Vertical scroll works smoothly inside the app but doesn't drag the Telegram window down; horizontal scroll on card sections continues to work normally

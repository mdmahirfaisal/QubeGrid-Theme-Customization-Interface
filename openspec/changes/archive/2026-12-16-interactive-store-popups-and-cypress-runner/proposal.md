## Why

1. Storefront preview header icons (`Cart`, `Search`, `Account`) and navigation links felt static when clicked; users expect a sleek interactive mini-cart popup, quick search/account popovers, and smooth anchor scrolling when clicking storefront links.
2. In the `Auto Test` tab, evaluators should see **real DOM interactions** (clicking buttons, toggling switches, selecting dropdown options, opening popovers) at an adjustable playback speed (`Very Fast` to `Very Slow`), with the ability to run either **all tests** or **any single test** Cypress-style.

## What Changes

- Upgrade `PreviewLink.tsx` to smoothly scroll to matching `#anchor` sections inside `[data-testid="storefront-root"]` while preventing navigation away from `/customize`.
- Add section anchor IDs (`new-arrivals`, `collections`, `featured`, `journal`, `guarantees`, `craft`, `reviews`, `top`) across storefront sections.
- Add `CartPopover.tsx`, `SearchPopover.tsx`, and `AccountPopover.tsx` under `src/screens/storefront/components/` wired to live `CartItem[]` preview state in `StorefrontScreen.tsx` and `StoreHeader.tsx` (with quantity +/-, remove, subtotal, and Add-to-Cart sync).
- Upgrade `useLiveTestRunner.ts` + split DOM interaction helpers (`src/screens/customize/hooks/domTestHelpers.ts` and `liveTestScenarios.ts`) to genuinely drive left-panel and storefront DOM controls, support single-test playback (`runSingle(id)`), and support a configurable step delay (`200ms`–`2500ms` slider + `Very Fast` to `Very Slow` presets).
- Upgrade `AutoTestTab.tsx` and `LiveTestHud.tsx` with speed selector + per-test Run buttons + live step highlight.
- Expand Playwright E2E tests to cover Cart/Search/Account popups, smooth nav scrolling, single-test runner button, and speed picker.

## Capabilities

### New Capabilities
- `interactive-store-popups`: Live Mini-Cart popup with item management, Search quick-filter popup, Account preview popup, and smooth `#anchor` scrolling via `PreviewLink`.

### Modified Capabilities
- `live-ui-test-runner`: Adds real DOM clicking/typing automation, per-test Play button, and configurable speed slider (`Very Fast` to `Very Slow`).
- `automated-testing`: Verifies storefront popups, anchor scrolling, and single-test / speed controls in Playwright E2E.

## Impact

- Updates `PreviewLink.tsx`, `StoreHeader.tsx`, `StorefrontScreen.tsx`, storefront section `id` attributes, `AutoTestTab.tsx`, `LiveTestHud.tsx`, `useLiveTestRunner.ts`, `e2e/*`, and `README.md`.
- Adds `CartPopover.tsx`, `SearchPopover.tsx`, `AccountPopover.tsx`, `domTestHelpers.ts`, and `liveTestScenarios.ts`.

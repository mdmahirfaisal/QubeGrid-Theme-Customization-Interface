## 1. Interactive Storefront Popups & Smooth Nav Scroll

- [x] 1.1 Update `PreviewLink.tsx` with smooth `#anchor` scrolling inside `storefront-root` and add section `id` anchors across storefront sections.
- [x] 1.2 Create `CartPopover.tsx`, `SearchPopover.tsx`, and `AccountPopover.tsx` under `src/screens/storefront/components/`.
- [x] 1.3 Wire `CartItem[]` state and header popups into `StorefrontScreen.tsx` and `StoreHeader.tsx`.

## 2. Cypress-Style Real-DOM Live Test Runner

- [x] 2.1 Create `src/screens/customize/hooks/domTestHelpers.ts` and `liveTestScenariosPart1.ts` / `Part2.ts` with real DOM clicks/typing/selects across every tab and control.
- [x] 2.2 Upgrade `useLiveTestRunner.ts` to support `delayMs` speed control, `runSingle(id)`, `startAll()`, and snapshot restoration.
- [x] 2.3 Upgrade `AutoTestTab.tsx`, `LiveTestHud.tsx`, and `CustomizeScreen.tsx` with speed range slider + presets and per-test Run buttons.

## 3. E2E Tests, Documentation, and Merge

- [x] 3.1 Update/add Playwright E2E assertions for Cart/Search/Account popups, smooth nav scroll, single-test run, and speed picker.
- [x] 3.2 Update `README.md`, validate OpenSpec, run `lint`, `tsc`, `test:unit`, `build`, and `test:e2e`, and merge to `main`.

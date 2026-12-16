## 1. Cursors, Active Toggles, Transitions, and Mobile Responsiveness

- [x] 1.1 Add `@layer base` `cursor: pointer` rules for interactive controls in `src/app/globals.css`.
- [x] 1.2 Upgrade `DeviceToggle.tsx` and `MobileViewSwitcher.tsx` with distinct `motion` `layoutId` active pill styles, and refine `DeviceFrame.tsx` spring transitions and narrow-viewport sizing.
- [x] 1.3 Redesign `TopBar.tsx`, `PanelTabs.tsx`, `PreviewPane.tsx`, and `CustomizeScreen.tsx` (`h-dvh`) for zero mobile overflow or overlap.

## 2. In-Browser Live UI Test Runner (HR Demo & Self-Test)

- [x] 2.1 Add `"tests"` to `CustomizerTabId` in `src/types/theme-config.ts` and place `Auto Test` tab left of `General` in `PanelTabs.tsx`.
- [x] 2.2 Create `src/screens/customize/hooks/useLiveTestRunner.ts` with 14 real-DOM assertion steps covering every tab, section, device mode, and undo/redo + restoration.
- [x] 2.3 Create `TestConfirmDialog.tsx`, `LiveTestHud.tsx`, and `AutoTestTab.tsx`, and wire into `CustomizeScreen.tsx`.

## 3. Expanded Playwright E2E Coverage & README Guide

- [x] 3.1 Expand `e2e/` specs (`general`, `header`, `hero`, `featured-products`, `device-and-preview`, `layout-and-sections`) to cover every control and mobile `390x844` responsiveness, plus add `e2e/live-ui-runner.spec.ts`.
- [x] 3.2 Add `test:e2e:headed` and `test:e2e:report` scripts in `package.json` and update `README.md` with browser-view E2E testing instructions and slow-filesystem explanation.
- [x] 3.3 Validate OpenSpec and run `lint`, `tsc --noEmit`, `test:unit`, `build`, and `test:e2e`.

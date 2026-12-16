## Why

Reviewing the deployed UI and developer workflow highlighted four concrete polish gaps:
1. Interactive buttons/links lacked `cursor: pointer` under Tailwind CSS v4 defaults.
2. The `Desktop` / `Mobile` and `Edit` / `Preview` switchers lacked strong active styling and fluid spring transitions.
3. On narrow mobile screens (`< 640px` / `< 1024px`), `TopBar`, `PanelTabs`, and `DeviceFrame` caused horizontal crowding/overflow.
4. Reviewers (such as HR evaluators) visiting the live Vercel URL cannot run local Playwright CLI commands, so an in-browser **Auto Test** tab + confirmation modal + live visual test runner lets them watch every component tested automatically in real time, complemented by expanded headed Playwright specs and a clear `README.md` testing guide.

## What Changes

- Add global `@layer base` pointer cursor rules in `src/app/globals.css` for all enabled interactive controls and links.
- Upgrade `DeviceToggle.tsx` and `MobileViewSwitcher.tsx` with animated `motion` `layoutId` active pills and refine `DeviceFrame.tsx` spring resize transitions (`max-w-[390px]` on narrow screens).
- Redesign `TopBar.tsx`, `PanelTabs.tsx`, `PreviewPane.tsx`, and `CustomizeScreen.tsx` (`h-dvh`) to eliminate mobile overflow/overlap across `375px`–`1024px` viewports.
- Add `AutoTestTab` (placed to the left of `General`), `useLiveTestRunner.ts`, `TestConfirmDialog.tsx`, and `LiveTestHud.tsx` to execute 14 sequential real-DOM UI verification steps across every tab, control, preview mode, and state lifecycle, then restore the user's pre-test theme snapshot.
- Expand Playwright E2E specs (`e2e/*.spec.ts`) to cover every control (popover color swatches, font select, radius, button style, nav move up/down, slider, mobile viewport overflow, live UI runner) and add `test:e2e:headed` + `test:e2e:report` scripts and `README.md` guide.

## Capabilities

### New Capabilities
- `live-ui-test-runner`: In-browser interactive self-test tab (`Auto Test` left of `General`), confirmation `AlertDialog`, step-by-step live DOM & store verification across all tabs/components, and clean snapshot restoration.

### Modified Capabilities
- `dashboard-shell`: Responsive two-row mobile `TopBar`, scrollable/fitting `PanelTabs`, `h-dvh` viewport sizing, unmistakable active `DeviceToggle`/`MobileViewSwitcher` styling, and smooth spring `DeviceFrame` resize transitions.
- `automated-testing`: Expanded Playwright specs covering every component + mobile viewport layout checks + `live-ui-runner.spec.ts` + headed/report scripts.

## Impact

- Updates `src/app/globals.css`, `src/types/theme-config.ts`, `src/screens/customize/*`, `package.json`, `e2e/*`, and `README.md`.
- Adds `src/screens/customize/panel/tabs/AutoTestTab.tsx`, `src/screens/customize/hooks/useLiveTestRunner.ts`, `src/screens/customize/components/TestConfirmDialog.tsx`, `src/screens/customize/components/LiveTestHud.tsx`, and `e2e/live-ui-runner.spec.ts`.

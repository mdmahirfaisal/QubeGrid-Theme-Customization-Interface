## Why

1. Running the `Layout: Section toggle & newsletter signup` live test a second time failed with `Input not found: input[aria-label="Email address for newsletter"]` because `NewsletterSection` stayed in its local `subscribed` state without a reset option, and `LayoutTab` lacked real DOM move controls alongside `@dnd-kit/sortable` for deterministic visual/keyboard testing across every control in all tabs.
2. `README.md` was overly verbose and its top preview image was not clickable to open the live Vercel deployment in a new tab.

## What Changes

- Add a `"Try another email"` reset button in `NewsletterSection.tsx` so repeat submissions and automated re-runs always work deterministically.
- Add accessible `ArrowUp` / `ArrowDown` reorder buttons alongside `@dnd-kit/sortable` drag handles in `LayoutTab.tsx` so both pointer drag-and-drop and click/keyboard automation work cleanly.
- Expand `liveTestScenariosPart1.ts` & `liveTestScenariosPart2.ts` so every tab (`General`, `Header`, `Hero`, `Products`, `Footer`, `Layout`) exercises all inputs, selects, sliders, toggles, popups, and real DOM reorder buttons (zero hidden background `dispatch` shortcuts in `layout-reorder`).
- Rewrite `README.md` into a crisp, professional showcase with a clickable `target="_blank"` top preview image linked to `https://qubegrid-theme-customization.vercel.app/customize` and a clean Mermaid architecture diagram.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `live-ui-test-runner`: Exercises all Layout extended section toggles/headings and real DOM reorder buttons, plus resilient Newsletter re-testing.
- `premium-sections`: `NewsletterSection` supports resetting back to the email input state after submission.

## Impact

- Updates `NewsletterSection.tsx`, `LayoutTab.tsx`, `useLiveTestRunner.ts`, `liveTestScenariosPart1.ts`, `liveTestScenariosPart2.ts`, `e2e/live-ui-runner.spec.ts`, and `README.md`.

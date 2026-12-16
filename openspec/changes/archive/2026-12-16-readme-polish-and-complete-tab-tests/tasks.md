## 1. Newsletter & Layout Tab Controls

- [x] 1.1 Add reset button (`Use another email`) to `src/screens/storefront/sections/NewsletterSection.tsx`.
- [x] 1.2 Add accessible `Move up` / `Move down` buttons alongside `@dnd-kit/sortable` drag handles in `src/screens/customize/panel/tabs/LayoutTab.tsx`.

## 2. Complete Real-DOM Coverage Across All Tabs

- [x] 2.1 Update `liveTestScenariosPart1.ts`, `liveTestScenariosPart2.ts`, and `useLiveTestRunner.ts` so every tab (including `Layout` extended section toggles, heading inputs, and real DOM reorder buttons, plus `Products` slider & `Footer` description/URLs) executes via real DOM interactions.

## 3. Clean Professional README & Verification

- [x] 3.1 Rewrite `README.md` cleanly with clickable `target="_blank"` preview image linked to `https://qubegrid-theme-customization.vercel.app/customize` and a crisp Mermaid architecture diagram.
- [x] 3.2 Validate OpenSpec, run `lint`, `tsc`, `test:unit`, `build`, and `test:e2e`, and merge cleanly to `main`.

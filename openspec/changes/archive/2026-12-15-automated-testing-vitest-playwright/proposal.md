## Why

Automated tests are critical to prove every requirement, tab, live preview behavior, persistence workflow, responsive container-query reflow, and accessibility guarantee works reliably without regressions.

## What Changes

- Configure `vitest.config.ts` and add unit tests under `src/__tests__/` covering `themeConfigReducer` (coalescing, structural sharing, undo/redo, presets, `{ draft, saved }` hydration, discard, reset), `selectors`, `deepEqual`, `safeHref`, `readableTextOn`, and `themeConfigSchema`.
- Configure `playwright.config.ts` following official Playwright best practices (`webServer` targeting built Next.js production server, isolated fresh browser contexts, trace on first retry, accessible locators, Page Object Model).
- Create `e2e/pages/CustomizerPage.ts` and focused per-feature specs under `e2e/`:
  - `general.spec.ts`
  - `header.spec.ts`
  - `hero.spec.ts`
  - `featured-products.spec.ts`
  - `footer.spec.ts`
  - `layout-and-sections.spec.ts`
  - `device-and-preview.spec.ts`
  - `history-and-persistence.spec.ts`
  - `accessibility.spec.ts` (`@axe-core/playwright`)
- Add npm scripts (`test:unit`, `test:e2e`, `test:e2e:ui`) in `package.json` and a GitHub Actions CI workflow (`.github/workflows/ci.yml`).

## Capabilities

### New Capabilities
- `automated-testing`: Vitest unit suite for pure store/utilities and Playwright E2E + Axe accessibility suite covering every customizer tab, preview mode, and state lifecycle.

### Modified Capabilities
- None.

## Impact

- Adds `vitest.config.ts`, `playwright.config.ts`, `src/__tests__/*`, `e2e/*`, and `.github/workflows/ci.yml`.
- Updates `package.json` scripts and `eslint.config.mjs` (if ignoring `playwright-report/` / `test-results/`).


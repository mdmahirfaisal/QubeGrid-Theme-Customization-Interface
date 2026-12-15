## Context

Tests must follow official Playwright and Vitest best practices: deterministic, isolated, free of arbitrary `waitForTimeout` sleeps, and driven by user-visible accessible locators (`getByRole`, `getByLabel`, `getByPlaceholder`, `getByTestId` for structural scopes like `storefront-root`).

## Goals / Non-Goals

**Goals:**
- Keep each E2E spec small, fast, and independent (every Playwright test gets a clean `localStorage` context automatically).
- Verify actual rendered DOM & CSS variables (`--sf-primary`, `--sf-secondary`, `--sf-scale`, `data-sf-color-mode`), not just form input values.
- Use `next start` (after `npm run build`) in `playwright.config.ts` `webServer` so production hydration, routing (`/` -> `/customize`), and static assets are tested accurately.

**Non-Goals:**
- Testing third-party external CDN URLs over the live internet in E2E (all default assets are local in `public/`).

## Decisions

- **Page Object Model (`CustomizerPage`)**: Encapsulates tab switching, device mode toggling, Save/Discard/Undo/Redo actions, and scoped storefront root locators so specs read cleanly and stay maintainable.
- **Single port `3100` for Playwright `webServer`**: Avoids colliding with any developer `localhost:3000` server.
- **`tsconfig.json` / `vitest.config.ts` path alias**: Resolve `@/*` to `./src/*` in Vitest so unit tests use identical imports.


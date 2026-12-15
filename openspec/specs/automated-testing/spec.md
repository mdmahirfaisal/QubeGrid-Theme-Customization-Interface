# automated-testing Specification

## Purpose
TBD - created by archiving change automated-testing-vitest-playwright. Update Purpose after archive.
## Requirements
### Requirement: Vitest Unit Tests for Store and Pure Utilities
The project SHALL provide automated Vitest unit tests verifying `themeConfigReducer`, `selectIsDirty`, `selectVisibleFeaturedProducts`, `deepEqual`, `safeHref`, `readableTextOn`, and `themeConfigSchema`.

#### Scenario: Running npm run test:unit passes all pure logic suites
- **WHEN** `npm run test:unit` executes
- **THEN** all reducer history, coalescing, hydration, validation, and utility assertions pass.

### Requirement: Playwright E2E and Accessibility Suite Across All Tabs and Features
The project SHALL provide Playwright E2E tests using a Page Object Model covering General, Header, Hero, Featured Products, Footer, Layout/Extra Sections, Desktop/Mobile preview, History/Persistence, and `@axe-core/playwright` accessibility checks.

#### Scenario: E2E suite verifies end-to-end customization and persistence
- **WHEN** `npm run test:e2e` executes against the Next.js server
- **THEN** every tab, live preview update, responsive reflow, link safety, undo/redo, discard-after-reload, and accessibility check passes without console/page errors.


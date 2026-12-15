## 1. Vitest Unit Test Suite

- [x] 1.1 Create `vitest.config.mts` and unit test files under `src/__tests__/` (`reducer.test.ts`, `utils.test.ts`).

## 2. Playwright E2E and Axe Suite

- [x] 2.1 Create `playwright.config.ts` and `e2e/pages/CustomizerPage.ts`.
- [x] 2.2 Create per-feature Playwright specs under `e2e/` (`general.spec.ts`, `header.spec.ts`, `hero.spec.ts`, `featured-products.spec.ts`, `footer.spec.ts`, `layout-and-sections.spec.ts`, `device-and-preview.spec.ts`, `history-and-persistence.spec.ts`, `accessibility.spec.ts`).
- [x] 2.3 Add test scripts to `package.json`, ignore Playwright artifacts in `.gitignore` & `eslint.config.mjs`, and add `.github/workflows/ci.yml`.
- [x] 2.4 Validate OpenSpec and execute `npm run test:unit` and `npm run test:e2e`.

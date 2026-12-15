## 1. Types and Mock Data

- [x] 1.1 Create `src/types/theme-config.ts`, `src/types/product.ts`, and `src/types/form-schema.ts`.
- [x] 1.2 Create `src/data/products.ts` (12 products), `src/data/fonts.ts` (6 Google fonts), and `src/data/social-platforms.ts` (6 platforms).

## 2. Utilities and Validation

- [x] 2.1 Create `src/lib/equal.ts` (`deepEqual`), `src/lib/safe-url.ts` (`safeHref`, `isValidUrlInput`), `src/lib/color.ts` (`readableTextOn`, `isValidHex`), and `src/lib/image.ts` (canvas downscaler).
- [x] 2.2 Create `src/lib/validation.ts` with Zod schemas typed as `z.ZodType<ThemeConfig>`.

## 3. Theme Config Store

- [x] 3.1 Create `src/store/theme-config/defaults.ts` and `src/store/theme-config/actions.ts`.
- [x] 3.2 Create `src/store/theme-config/reducer.ts` with history cap, 600ms coalescing, structural sharing, and `{ draft, saved }` hydration.
- [x] 3.3 Create `src/store/theme-config/persistence.ts`, `src/store/theme-config/selectors.ts`, `src/store/theme-config/ThemeConfigProvider.tsx`, and `src/store/theme-config/hooks.ts`.
- [x] 3.4 Verify store behavior and `npx tsc --noEmit` / `npm run build`.

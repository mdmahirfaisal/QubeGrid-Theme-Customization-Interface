## 1. Local Studio Assets and Product Data

- [x] 1.1 Update `src/data/products.ts` to reference `/products/*` assets and fix `ProductCard.tsx` badge & button/radius tokens.
- [x] 1.2 Create `src/data/presets.ts` with 4 curated storefront presets.

## 2. Storefront Tokens, Types, and Reducer

- [x] 2.1 Extend `GeneralSettings` in `src/types/theme-config.ts`, `src/lib/validation.ts`, and `src/store/theme-config/defaults.ts`.
- [x] 2.2 Add `APPLY_PRESET` to `src/store/theme-config/actions.ts`, `reducer.ts`, and `hooks.ts`.
- [x] 2.3 Add `--color-sf-bg`, `--color-sf-fg`, `--color-sf-surface`, `--color-sf-surface-alt`, `--color-sf-muted-fg`, and `--color-sf-border` in `src/app/globals.css`.

## 3. Storefront Surfaces and General Tab Controls

- [x] 3.1 Update `StorefrontScreen.tsx` and storefront sections (`StoreHeader`, `HeroSection`, `FeaturedProducts`, `StoreFooter`, `MobileNav`, `StoreLogo`, `ProductCard`) to consume `--sf-*` tokens, `--sf-scale`, `--sf-radius`, and `buttonStyle`.
- [x] 3.2 Create `src/components/form/fields/PresetPicker.tsx` and update `general.schema.ts` + `GeneralTab.tsx`.
- [x] 3.3 Validate OpenSpec and verify `npm run build`.

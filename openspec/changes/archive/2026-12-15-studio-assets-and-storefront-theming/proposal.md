## Why

Random `picsum.photos` images broke visual coherence on the storefront, and flat white backgrounds made the store feel generic. Replacing product/hero defaults with cohesive studio photography and adding independent storefront light/dark `colorMode`, typography scale, border radius, button style, and curated 1-click theme presets transforms the preview into a boutique-grade theme editor.

## What Changes

- Replace `picsum.photos` product & hero URLs in `src/data/products.ts` and `src/store/theme-config/defaults.ts` with local studio assets under `public/products/` and `public/hero/`.
- Add `colorMode` (`light` | `dark`), `fontScale` (`sm` | `md` | `lg`), `borderRadius` (`sharp` | `rounded` | `pill`), and `buttonStyle` (`solid` | `outline` | `pill`) to `GeneralSettings` and `ThemeConfig`.
- Add `THEME_PRESETS` (`src/data/presets.ts`) and `APPLY_PRESET` action in the theme reducer for single-step undoable preset application.
- Scope `--sf-bg`, `--sf-fg`, `--sf-surface`, `--sf-surface-alt`, `--sf-muted-fg`, `--sf-border`, `--sf-scale`, and `--sf-radius` CSS variables on `StorefrontScreen` and map them in `src/app/globals.css`, eliminating hardcoded `bg-white`/`bg-neutral-*` and avoiding `dark:` leakage from the dashboard.
- Add `PresetSelector` and style controls to `GeneralTab` (`general.schema.ts`).

## Capabilities

### New Capabilities
- `storefront-theming`: Cohesive local studio assets, storefront-scoped light/dark tokens, accurate `fontScale` sizing, radius/button tokens, and 1-click theme presets.

### Modified Capabilities
- `theme-config-store`: Extends `GeneralSettings`, adds `APPLY_PRESET` reducer action, and updates Zod validation schema defaults.
- `storefront-live-preview`: Storefront surfaces consume `--sf-*` surface/foreground/scale/radius tokens instead of hardcoded white/neutral backgrounds.

## Impact

- Updates `src/data/products.ts`, `src/types/theme-config.ts`, `src/lib/validation.ts`, `src/store/theme-config/*`, `src/app/globals.css`, `src/screens/storefront/*`, and `src/screens/customize/panel/*`.
- Adds `src/data/presets.ts` and `src/components/form/fields/PresetPicker.tsx`.


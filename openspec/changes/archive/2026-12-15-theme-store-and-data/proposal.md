## Why

QubeGrid requires a deterministic, strongly-typed client-side state layer and realistic mock storefront catalog before building the dashboard and live preview UI. Isolating types, defaults, validation, utilities, and the history-aware reducer ensures instant live updates, undo/redo, dirty detection, and safe `localStorage` persistence without coupling business logic to JSX components.

## What Changes

- Define TypeScript interfaces for `ThemeConfig`, section slices, `NavItem`, `SocialLink`, `Product`, and `FieldSchema` under `src/types/`.
- Add mock data for 12 e-commerce products, 6 Google Font presets, and 6 social platforms under `src/data/`.
- Implement pure helpers under `src/lib/`: `deepEqual`, `safeHref`, `readableTextOn` + hex color normalization, `z.ZodType<ThemeConfig>` schemas, and image downscaling helper.
- Implement `src/store/theme-config/` with `defaults.ts`, pure `reducer.ts` (capped 50-step undo/redo history, 600ms edit coalescing, structural sharing, `{ draft, saved }` hydration), `actions.ts`, `selectors.ts`, `persistence.ts`, `ThemeConfigProvider.tsx`, and typed hooks.

## Capabilities

### New Capabilities
- `theme-config-store`: Pure `useReducer` + dual-context state management with undo/redo, edit coalescing, structural sharing, `localStorage` draft/saved persistence, and Zod schema validation.
- `storefront-catalog-data`: Typed mock dataset of 12 products, 6 font definitions, and 6 social platforms with deterministic URLs and realistic storefront defaults.

### Modified Capabilities
- None.

## Impact

- Creates files under `src/types/`, `src/data/`, `src/lib/`, and `src/store/theme-config/`.
- No changes to existing routes or UI components yet.

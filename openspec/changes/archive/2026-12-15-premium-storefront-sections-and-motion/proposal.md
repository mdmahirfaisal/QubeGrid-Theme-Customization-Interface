## Why

With only Hero and Featured Products, the storefront preview looks sparse compared to a modern flagship e-commerce homepage. Expanding the storefront with a Hero Carousel, Trust/USP Bar, Collections Grid, Testimonials, Animated Promo/Stats (`@number-flow/react`), and Newsletter — all toggleable, customizable, and reorderable via the Layout tab — creates an authentic boutique storefront experience while preserving the 5 core requirement tabs intact.

## What Changes

- Extend `HeroSettings` with `mode` (`single` | `carousel`), `autoplay`, and `slides: HeroSlide[]` (preserving original Hero fields for slide 1 and single mode).
- Add 5 new `ThemeConfig` slices and `SectionId` entries: `uspBar`, `collections`, `testimonials`, `promoStats`, and `newsletter`.
- Build storefront sections under `src/screens/storefront/sections/`:
  - Upgrade `HeroSection.tsx` with `embla-carousel-react` carousel mode (prev/next controls, dot indicators, optional autoplay).
  - Add `UspBarSection.tsx`, `CollectionsSection.tsx`, `TestimonialsSection.tsx`, `PromoStatsSection.tsx` (with `<NumberFlow />` counters), and `NewsletterSection.tsx`.
- Wrap `CustomizeScreen` with `<MotionConfig reducedMotion="user">` (`motion/react`).
- Extend `HeroTab.tsx` with single/carousel controls and extend `LayoutTab.tsx` with section visibility switches and quick settings for the new sections alongside `@dnd-kit/sortable` reordering.

## Capabilities

### New Capabilities
- `premium-sections`: Hero Carousel (`embla-carousel-react`), Trust/USP Bar, Collections Grid, Testimonials, Promo/Stats with `@number-flow/react`, Newsletter signup, and `MotionConfig` reduced-motion support.

### Modified Capabilities
- `theme-config-store`: Extends `HeroSettings`, `SectionId`, `SectionKey`, `ThemeConfig`, defaults, and Zod schema with backward-compatible `.default(...)` values.
- `storefront-live-preview`: Renders all 7 body sections in `sectionOrder` with alternating surface rhythm and container-responsive grids.

## Impact

- Updates `src/types/theme-config.ts`, `src/lib/validation.ts`, `src/store/theme-config/defaults.ts`, `src/screens/storefront/StorefrontScreen.tsx`, `HeroSection.tsx`, `HeroTab.tsx`, `LayoutTab.tsx`, and `CustomizeScreen.tsx`.
- Adds 5 section components under `src/screens/storefront/sections/` and `src/screens/customize/panel/tabs/SectionExtrasAccordion.tsx`.


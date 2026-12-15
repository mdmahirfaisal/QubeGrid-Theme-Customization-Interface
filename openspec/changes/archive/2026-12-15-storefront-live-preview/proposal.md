## Why

The core deliverable of QubeGrid is a realistic, high-craft e-commerce storefront preview that updates instantaneously as users tweak colors, fonts, copy, links, images, and product selections, while reflowing authentically between Desktop and Mobile container widths.

## What Changes

- Build `src/screens/storefront/components/`: `PreviewLink.tsx` (`preventDefault` + `safeHref`), `StoreLogo.tsx` (image with `onError` fallback to store name text), `MobileNav.tsx` (container-responsive hamburger menu), `ProductCard.tsx`, and `SocialIcon.tsx` (`react-icons`).
- Build `src/screens/storefront/sections/`: `AnnouncementBar.tsx`, `StoreHeader.tsx`, `HeroSection.tsx`, `FeaturedProducts.tsx`, and `StoreFooter.tsx` wrapped in `React.memo` and styled exclusively with `--sf-*` CSS tokens and `@container` variants.
- Build `src/screens/storefront/StorefrontScreen.tsx` composing sections dynamically using `sectionOrder` and scoped CSS variables (`--sf-primary`, `--sf-secondary`, `--sf-primary-fg`, `--sf-secondary-fg`, `fontFamily`).
- Wire `StorefrontScreen` into `CustomizeScreen`.

## Capabilities

### New Capabilities
- `storefront-live-preview`: Same-DOM storefront preview with scoped CSS variables, contrast-safe foreground tokens, Tailwind container queries, safe non-navigating links, and slice-memoized sections.

### Modified Capabilities
- None.

## Impact

- Adds `src/screens/storefront/*`.
- Updates `src/screens/customize/CustomizeScreen.tsx`.

## 1. Types, Schema, and Defaults

- [x] 1.1 Extend `src/types/theme-config.ts` with `HeroSlide`, extended `HeroSettings`, and settings for `uspBar`, `collections`, `testimonials`, `promoStats`, `newsletter`, and expanded `SectionId`.
- [x] 1.2 Update `src/lib/validation.ts` and `src/store/theme-config/defaults.ts` with realistic defaults and backward-compatible Zod defaults.

## 2. Storefront Sections and Motion

- [x] 2.1 Upgrade `src/screens/storefront/sections/HeroSection.tsx` with `embla-carousel-react` carousel support.
- [x] 2.2 Create `UspBarSection.tsx`, `CollectionsSection.tsx`, `TestimonialsSection.tsx`, `PromoStatsSection.tsx` (`@number-flow/react`), and `NewsletterSection.tsx` under `src/screens/storefront/sections/`.
- [x] 2.3 Wire all 7 sections into `StorefrontScreen.tsx` and wrap `CustomizeScreen.tsx` in `<MotionConfig reducedMotion="user">`.

## 3. Customizer Controls

- [x] 3.1 Update `src/screens/customize/panel/schemas/hero.schema.ts` and `HeroTab.tsx` for carousel mode and extra slides.
- [x] 3.2 Create `src/screens/customize/panel/tabs/SectionExtrasEditor.tsx` and update `LayoutTab.tsx` for 7-section DnD reordering and extra section settings.
- [x] 3.3 Validate OpenSpec and run `npm run build`.

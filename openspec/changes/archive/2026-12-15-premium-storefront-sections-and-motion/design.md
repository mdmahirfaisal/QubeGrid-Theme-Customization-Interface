## Context

The five primary tabs (`General`, `Header`, `Hero`, `Products`, `Footer`) match the assessment checklist 1-to-1. Adding new sections should not overwhelm those tabs, while every new section still needs full visibility toggles, reordering, and live customization.

## Goals / Non-Goals

**Goals:**
- Keep Hero's original 6 controls (`enabled`, `heading`, `subheading`, `backgroundImageUrl`, `buttonText`, `buttonUrl`) working seamlessly as both Single mode and Slide 1 of Carousel mode.
- Alternate surface backgrounds (`bg-sf-bg`, `bg-sf-surface`) across sections so the storefront feels layered and editorial in both light and dark storefront modes.
- Keep `LayoutTab` clean and below ~200 lines by splitting extra section editors into `SectionExtrasEditor.tsx`.
- Ensure all scroll/hover animations respect `MotionConfig reducedMotion="user"` and never trap sections at `opacity: 0` inside nested `overflow-y-auto` scroll containers.

**Non-Goals:**
- Persistent backend newsletter submissions or real payment processing.

## Decisions

- **Hero Slide 1 synchronization**: When `mode === 'single'`, `HeroSection` renders `hero.heading`, `subheading`, `backgroundImageUrl`, `buttonText`, `buttonUrl`. When `mode === 'carousel'`, slide 1 mirrors those live fields and `hero.slides` stores extra slides (e.g., slide 2 `/hero/hero-workspace.jpg`).
- **Embla Carousel**: Uses `embla-carousel-react` for reliable touch/click navigation without hydration issues. Autoplay respects `hero.autoplay` and pauses on hover/focus.
- **Zod `.default(...)` on new slices**: Guarantees any previously saved `localStorage` config seamlessly hydrates with defaults for `uspBar`, `collections`, `testimonials`, `promoStats`, and `newsletter`.


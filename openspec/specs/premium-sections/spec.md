# premium-sections Specification

## Purpose
TBD - created by archiving change premium-storefront-sections-and-motion. Update Purpose after archive.
## Requirements
### Requirement: Hero Single and Carousel Modes
`HeroSection` SHALL support `single` and `carousel` modes via `embla-carousel-react`, preserving original Hero fields as slide 1 while allowing navigation across additional slides.

#### Scenario: Switching Hero mode to carousel shows slide controls
- **WHEN** `hero.mode` is set to `"carousel"`
- **THEN** `HeroSection` renders slide navigation buttons and dot indicators allowing switching to slide 2.

### Requirement: Additional Storefront Sections and Animated Counters
`StorefrontScreen` SHALL render `uspBar`, `collections`, `testimonials`, `promoStats` (using `@number-flow/react`), and `newsletter` in `sectionOrder`, returning `null` when any section is disabled.

#### Scenario: Disabling a bonus section removes it from preview
- **WHEN** `testimonials.enabled` or `newsletter.enabled` is toggled off in `LayoutTab`
- **THEN** that section disappears immediately from the live preview.

### Requirement: Drag-and-Drop Reordering Across All Body Sections
`LayoutTab` SHALL support reordering all 7 body sections via `@dnd-kit/sortable` and expose toggle/edit controls for the extended storefront sections.

#### Scenario: Reordering Collections above Featured Products updates preview order
- **WHEN** `collections` is moved above `featuredProducts` in `sectionOrder`
- **THEN** `CollectionsSection` renders before `FeaturedProducts` in `StorefrontScreen`.


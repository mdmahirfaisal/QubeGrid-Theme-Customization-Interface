# bonus-dnd-and-upload Specification

## Purpose
TBD - created by archiving change bonus-dnd-and-image-upload. Update Purpose after archive.
## Requirements
### Requirement: Local Image Upload Preview with Downscaling
`ImageField` SHALL allow selecting a local image file (`accept="image/*"`), downscale it on an HTML5 canvas to at most 1600px JPEG (`0.8` quality), update the field value with the resulting data URL, and display an immediate preview.

#### Scenario: User uploads a local image for Hero background or Logo
- **WHEN** the user picks an image file via the Upload button in `ImageField`
- **THEN** the image is downscaled client-side and rendered immediately in both the thumbnail and live storefront preview.

### Requirement: Drag-and-Drop Storefront Section Reordering
`LayoutTab` SHALL allow reordering storefront body sections (`hero`, `featuredProducts`) using `@dnd-kit/sortable` inside a post-hydration `DndContext` with stable `id="sections-dnd"`, updating `sectionOrder` live in the preview.

#### Scenario: Reordering Hero and Featured Products updates StorefrontScreen order
- **WHEN** the user drags `Featured Products` above `Hero Section` in `LayoutTab`
- **THEN** `reorderSections` updates `sectionOrder` and `StorefrontScreen` immediately renders `FeaturedProducts` before `HeroSection`.


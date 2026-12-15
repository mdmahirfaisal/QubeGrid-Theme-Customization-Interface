# storefront-theming Specification

## Purpose
TBD - created by archiving change studio-assets-and-storefront-theming. Update Purpose after archive.
## Requirements
### Requirement: Independent Storefront Color Mode and Style Tokens
`GeneralSettings` SHALL support `colorMode` (`light` | `dark`), `fontScale` (`sm` | `md` | `lg`), `borderRadius` (`sharp` | `rounded` | `pill`), and `buttonStyle` (`solid` | `outline` | `pill`), rendered exclusively through CSS variables scoped to `StorefrontScreen`.

#### Scenario: Switching storefront to dark mode leaves dashboard theme unchanged
- **WHEN** the user toggles storefront color mode to `dark` in General settings
- **THEN** `StorefrontScreen` renders dark surfaces (`--sf-bg`, `--sf-surface`) and light text (`--sf-fg`) while the dashboard chrome theme does not change.

#### Scenario: Changing font scale visibly scales storefront text
- **WHEN** `general.fontScale` changes from `md` to `lg`
- **THEN** `--sf-scale` updates and storefront headings and body text scale proportionally.

### Requirement: One-Click Curated Theme Presets
`GeneralTab` SHALL expose curated theme presets that atomically update palette, font, color mode, and style settings in a single undoable history entry.

#### Scenario: Applying a preset can be undone in one step
- **WHEN** the user selects a preset and then triggers Undo
- **THEN** all preset-modified `general` settings revert together.

### Requirement: Local Studio Product and Hero Photography
All 12 mock products in `src/data/products.ts` and default hero backgrounds SHALL reference cohesive local assets under `/products/` and `/hero/`.

#### Scenario: Default storefront loads local product assets
- **WHEN** `/customize` renders with defaults
- **THEN** featured product cards and the hero banner load deterministic local images from `/products/*` and `/hero/*`.


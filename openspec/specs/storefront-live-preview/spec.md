# storefront-live-preview Specification

## Purpose
TBD - created by archiving change storefront-live-preview. Update Purpose after archive.
## Requirements
### Requirement: Scoped Dynamic CSS Variables and Contrast Safety
`StorefrontScreen` SHALL compute `--sf-primary`, `--sf-secondary`, `--sf-primary-fg`, `--sf-secondary-fg`, and `fontFamily` on its `@container` root element so storefront sections recolor immediately with >= 4.5:1 text contrast without affecting the dashboard chrome.

#### Scenario: Changing primary and secondary colors updates storefront tokens
- **WHEN** `general.primaryColor` or `general.secondaryColor` changes
- **THEN** the announcement bar, hero CTA, product buttons, and accents update immediately with readable foreground contrast.

### Requirement: Container-Query Reflow for Desktop and Mobile Modes
Storefront sections SHALL use container queries (`@md:`, `@lg:`, `@xl:`, `@3xl:`) and avoid `md:`/`lg:`, `vh`, or `position: fixed` so switching to `390px` mobile mode collapses navigation into `MobileNav`, centers hero content, and adjusts grid columns.

#### Scenario: Mobile preview triggers responsive reflow
- **WHEN** `DeviceFrame` switches to `mobile` (`390px`)
- **THEN** desktop nav links collapse into the hamburger menu and featured products collapse to a single-column grid.

### Requirement: Section Visibility, Ordering, and Safe Preview Links
Disabled `hero` or `featuredProducts` sections and hidden announcement bars SHALL return `null`, visible sections SHALL render in `sectionOrder`, and all storefront links SHALL use `PreviewLink` with `safeHref()` and `preventDefault()`.

#### Scenario: Disabled hero section disappears immediately
- **WHEN** `hero.enabled` is set to `false`
- **THEN** `HeroSection` is not rendered in the preview.


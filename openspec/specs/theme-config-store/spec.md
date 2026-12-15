# theme-config-store Specification

## Purpose
TBD - created by archiving change theme-store-and-data. Update Purpose after archive.
## Requirements
### Requirement: Typed Theme Configuration and Mock Data
The system SHALL define strict TypeScript interfaces for `ThemeConfig` (covering `general`, `header`, `hero`, `featuredProducts`, `footer`, and `sectionOrder`), `Product`, and `FieldSchema`, paired with 12 mock products, 6 font options, and 6 social platform definitions.

#### Scenario: Default configuration provides a complete storefront
- **WHEN** `DEFAULT_THEME_CONFIG` is loaded
- **THEN** all five customizable sections have valid, realistic copy, deterministic product/hero image URLs, valid hex colors, and 4 preselected product IDs.

### Requirement: History-Aware Pure Reducer with Coalescing
The store reducer SHALL manage `past` (max 50 entries), `present`, `future`, and `saved` snapshots using structural sharing, coalescing rapid updates sharing the same `coalesceKey` within 600ms.

#### Scenario: Rapid typing coalesces into one undo step
- **WHEN** `UPDATE_SECTION` is dispatched multiple times within 600ms with the same `coalesceKey`
- **THEN** `present` updates immediately while `past` records only the snapshot prior to the burst.

#### Scenario: Undo and Redo navigate history cleanly
- **WHEN** `UNDO` is dispatched after a change
- **THEN** `present` reverts to the previous `past` snapshot and the undone state is pushed onto `future`, and `REDO` reverses that transition.

#### Scenario: Structural sharing preserves unmodified slices
- **WHEN** `UPDATE_SECTION` modifies `hero`
- **THEN** `present.hero` is a new object reference while `present.general`, `present.header`, `present.featuredProducts`, and `present.footer` retain their previous references.

### Requirement: Draft and Saved Persistence with Deep Dirty Check
The store SHALL hydrate `{ draft, saved }` from `localStorage` inside `useEffect`, auto-save drafts (debounced 500ms), support `SAVE` and `DISCARD`, and compute `isDirty` via `deepEqual(present, saved)`.

#### Scenario: Reload preserves unsaved draft and saved baseline
- **WHEN** a user edits a setting, reloads the page, and `HYDRATE` runs
- **THEN** `present` reflects `draft`, `saved` reflects the last saved config, `isDirty` evaluates to `true`, and `DISCARD` restores `present` to `saved`.

### Requirement: Contrast and Safe URL Utilities
The system SHALL provide `readableTextOn(hex)` for >= 4.5:1 contrast foreground colors and `safeHref(url)` allowing only `http:`, `https:`, `mailto:`, `tel:`, `/`, and `#`.

#### Scenario: Unsafe protocol is sanitized
- **WHEN** `safeHref("javascript:alert(1)")` is called
- **THEN** it returns `"#"`.


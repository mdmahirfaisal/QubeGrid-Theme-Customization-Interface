# customizer-forms Specification

## Purpose
TBD - created by archiving change customizer-tabs-and-dynamic-form. Update Purpose after archive.
## Requirements
### Requirement: Reusable DynamicForm and Field Primitives
The system SHALL provide a schema-driven `DynamicForm` component mapping `FieldSchema` definitions (`text`, `textarea`, `url`, `color`, `select`, `switch`, `slider`, `image`, `custom`) through `FieldShell` with inline validation hints and `coalesceKey` support.

#### Scenario: Changing a schema field updates the store immediately
- **WHEN** a user edits `storeName`, `primaryColor`, or `heading` via `DynamicForm`
- **THEN** `updateSection` dispatches with the field's `coalesceKey` and the live preview updates without page refresh.

### Requirement: Five Section Customization Tabs
The customizer panel SHALL provide full interactive controls for General (store name, primary color, secondary color, font selection), Header (logo URL, nav items add/edit/remove/reorder up to 6, announcement bar toggle and text), Hero Section (enable switch, heading, subheading, background image URL, button text, button URL), Featured Products (enable switch, heading, display count slider bounded by selected count, searchable product picker from 12 products), and Footer (description, 6 social media platform URLs + toggles, copyright text).

#### Scenario: Display count slider respects selected product count
- **WHEN** 4 products are selected and the user views the Featured Products slider
- **THEN** the slider maximum is 4, a helper line shows the visible-of-selected count, and selecting more products raises the limit up to 8.


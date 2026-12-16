# complete-tab-tests-and-docs Specification

## Purpose
TBD - created by archiving change readme-polish-and-complete-tab-tests. Update Purpose after archive.
## Requirements
### Requirement: Repeatable Newsletter Reset and Accessible Layout Reorder Controls
`NewsletterSection` SHALL allow returning from the subscribed confirmation state back to the email form, and `LayoutTab` SHALL expose accessible up/down reorder buttons alongside `@dnd-kit/sortable` drag handles.

#### Scenario: Running newsletter signup test twice succeeds reliably
- **WHEN** `layout-extras` executes after a previous newsletter submission
- **THEN** the runner resets the preview newsletter state, enters an email, submits, and verifies confirmation.

#### Scenario: Live runner reorders Layout sections via real DOM controls
- **WHEN** `layout-reorder` runs in the `Auto Test` suite
- **THEN** it clicks the real DOM reorder control in `LayoutTab` and verifies the updated section order in `StorefrontScreen`.


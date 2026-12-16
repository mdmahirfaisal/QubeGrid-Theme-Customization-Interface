# ui-polish-and-live-runner Specification

## Purpose
TBD - created by archiving change ui-polish-responsive-and-live-runner. Update Purpose after archive.
## Requirements
### Requirement: Pointer Cursor and Active Toggle Indicators
All enabled interactive buttons, links, tabs, switches, radios, and checkboxes SHALL display `cursor: pointer`, and `DeviceToggle` / `MobileViewSwitcher` SHALL display a distinct active tab style with smooth animated transitions.

#### Scenario: Switching Desktop and Mobile modes updates active toggle and animates smoothly
- **WHEN** the user selects `Mobile` in `DeviceToggle`
- **THEN** the `Mobile` toggle displays the active indicator style and `DeviceFrame` smoothly animates to `390px` width.

### Requirement: Mobile-Responsive Dashboard Without Overflow
On mobile and tablet viewports (`< 1024px`), `CustomizeScreen`, `TopBar`, `PanelTabs`, and `PreviewPane` SHALL adapt cleanly without horizontal overflow (`scrollWidth <= innerWidth`) or overlapping controls.

#### Scenario: Dashboard renders cleanly on a 390x844 mobile viewport
- **WHEN** `/customize` is viewed at `390x844`
- **THEN** `TopBar`, `PanelTabs`, and `PreviewPane` remain within the viewport width without clipping or overlapping controls.

### Requirement: In-Browser Live UI Test Runner Tab
`PanelTabs` SHALL include an `Auto Test` tab to the left of `General` with a button that opens a confirmation modal; upon confirmation, the runner SHALL sequentially exercise and assert every tab and major storefront feature visually in the browser and restore the prior theme upon completion.

#### Scenario: Confirming Live UI Test Runner executes all checks and restores state
- **WHEN** the user opens the `Auto Test` tab, clicks `Run Live UI Tests`, and confirms in the modal
- **THEN** the runner visibly steps through tabs, device modes, and DOM assertions, reports pass results in the live HUD, and restores the pre-test storefront state.


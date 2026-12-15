# dashboard-shell Specification

## Purpose
TBD - created by archiving change dashboard-shell. Update Purpose after archive.
## Requirements
### Requirement: Thin App Router Entry and Global Providers
The application SHALL redirect `/` to `/customize`, render `CustomizeScreen` at `/customize`, and provide global Google Font CSS variables, `ThemeProvider`, `TooltipProvider`, `ThemeConfigProvider`, and `Toaster` in `RootLayout`.

#### Scenario: Root path redirects to customizer
- **WHEN** a user navigates to `/`
- **THEN** Next.js redirects to `/customize`.

### Requirement: Two-Pane Dashboard Layout and Hydration Safety
`CustomizeScreen` SHALL render a fixed-height two-pane workspace on `>= 1024px` (400–420px left panel, flexible right preview pane) and an `Edit / Preview` switcher below `1024px`, displaying a hydration skeleton until `useHydrated()` is true.

#### Scenario: Dashboard adapts on tablet and narrow screens
- **WHEN** the viewport is narrower than `1024px`
- **THEN** the user can switch seamlessly between the customization panel and the live preview using the `Edit / Preview` control.

### Requirement: Desktop and Mobile Preview Frame with Theme Isolation
The right preview pane SHALL provide a Desktop/Mobile toggle that smoothly animates `DeviceFrame` width (`100%` vs `390px`), renders desktop browser chrome or mobile phone bezel, and isolates dashboard `next-themes` dark mode from the storefront surface.

#### Scenario: Switching dashboard dark mode leaves storefront theme untouched
- **WHEN** the user toggles dashboard dark mode via `ThemeToggle`
- **THEN** the dashboard chrome switches between light and dark while the storefront preview retains its configured `--sf-*` theme colors.


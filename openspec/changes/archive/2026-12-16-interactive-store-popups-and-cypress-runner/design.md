## Context

Radix/shadcn `<Popover>` renders inside a portal under `<body>`. Inside the storefront preview, `CartPopover`, `SearchPopover`, and `AccountPopover` should match the storefront's configured `--sf-*` light/dark styling rather than leaking dashboard dark-mode colors. Passing scoped theme style/tokens or rendering a crisp `--sf-*` styled popover panel keeps light/dark storefront popups visually consistent.

## Goals / Non-Goals

**Goals:**
- Support full Cart state (`CartItem[]`) in `StorefrontScreen` so clicking `Add to cart` adds/increments items and opening `CartPopover` lets users adjust quantity, remove items, or clear the bag.
- Smoothly scroll `#anchor` links (`scrollIntoView({ behavior: "smooth", block: "start" })`) within the preview container without changing `window.location`.
- Drive real DOM inputs, buttons, switches, and Radix `<Select>` / `<Popover>` controls in the `Auto Test` runner using clean, modular helpers (`domTestHelpers.ts`, `liveTestScenarios.ts`) keeping every file <= 200 lines.
- Provide both speed presets (`Very Fast`, `Fast`, `Normal`, `Slow`, `Very Slow`) and a continuous range slider (`200ms`–`2500ms`), plus per-test Play buttons.

**Non-Goals:**
- Real checkout processing or external URL navigation.

## Decisions

- **Scoped Popover Styling**: Pass `themeStyle` (or `data-sf-color-mode` + CSS variables) onto the `<PopoverContent>` wrapper in `CartPopover`, `SearchPopover`, and `AccountPopover` so portal content inherits `--sf-bg`, `--sf-fg`, `--sf-surface`, `--sf-border`, `--sf-primary`, and `--sf-secondary`!
- **Real React-friendly DOM value setters**: Use `Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set` + dispatching `input`/`change` events in `domTestHelpers.ts` so controlled React inputs respond authentically during live automated playback, and visibly scroll & highlight each clicked button/input!

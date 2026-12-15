## Why

The customizer needs a clean, Shopify-meets-Linear two-pane shell with thin Next.js App Router pages, `next-themes` dashboard dark mode isolated from the storefront preview, Google Fonts loaded as CSS variables, and responsive Desktop/Mobile preview framing.

## What Changes

- Configure `src/app/layout.tsx` with all 6 Google Fonts as CSS variables, `ThemeProvider` (`next-themes`), `ThemeConfigProvider`, `TooltipProvider`, `Toaster` (`sonner`), and `suppressHydrationWarning`.
- Add `@theme inline` `--color-sf-*` tokens and subtle dotted preview background utility in `src/app/globals.css`.
- Update `src/app/page.tsx` to redirect to `/customize`, add `src/app/customize/page.tsx`, and add `src/app/not-found.tsx`.
- Create common components (`ThemeProvider`, `ThemeToggle`, `SectionCard`, `EmptyState`).
- Create `src/screens/customize/` shell (`CustomizeScreen`, `TopBar`, `PanelTabs`, `CustomizerPanel`, `PreviewPane`, `PreviewToolbar`, `DeviceToggle`, `DeviceFrame`, `BrowserChrome`, `MobileViewSwitcher`, `hooks/usePreviewDevice.ts`, and hydration skeleton).

## Capabilities

### New Capabilities
- `dashboard-shell`: Two-pane customization layout (`>= 1024px` split view, `< 1024px` Edit/Preview switcher), dashboard light/dark theme toggle, and animated Desktop/Mobile preview frame.

### Modified Capabilities
- None.

## Impact

- Updates `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`.
- Adds `src/app/customize/page.tsx`, `src/app/not-found.tsx`, `src/components/common/*`, and `src/screens/customize/*`.

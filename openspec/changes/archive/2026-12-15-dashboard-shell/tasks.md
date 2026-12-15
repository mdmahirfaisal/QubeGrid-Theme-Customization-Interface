## 1. App Router, Fonts, and Global Styles

- [x] 1.1 Update `src/app/globals.css` with `@theme inline` `--color-sf-*` tokens and dotted canvas utility.
- [x] 1.2 Create `src/components/common/ThemeProvider.tsx`, `ThemeToggle.tsx`, `SectionCard.tsx`, and `EmptyState.tsx`.
- [x] 1.3 Update `src/app/layout.tsx` (6 fonts, `ThemeProvider`, `TooltipProvider`, `ThemeConfigProvider`, `Toaster`, `suppressHydrationWarning`), `src/app/page.tsx` (`redirect('/customize')`), `src/app/customize/page.tsx`, and `src/app/not-found.tsx`.

## 2. Dashboard Shell Components

- [x] 2.1 Create `src/screens/customize/hooks/usePreviewDevice.ts`, `components/DeviceToggle.tsx`, and `components/MobileViewSwitcher.tsx`.
- [x] 2.2 Create `src/screens/customize/components/TopBar.tsx` and `src/screens/customize/components/CustomizeSkeleton.tsx`.
- [x] 2.3 Create `src/screens/customize/panel/PanelTabs.tsx` and `src/screens/customize/panel/CustomizerPanel.tsx`.
- [x] 2.4 Create `src/screens/customize/preview/BrowserChrome.tsx`, `DeviceFrame.tsx`, `PreviewToolbar.tsx`, and `PreviewPane.tsx`.
- [x] 2.5 Create `src/screens/customize/CustomizeScreen.tsx` and verify `npm run build`.

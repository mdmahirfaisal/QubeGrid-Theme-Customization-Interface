## Context

Vercel serverless deployments cannot invoke local `npx playwright test` CLI binaries. Therefore, providing both (1) a comprehensive local Playwright + Vitest suite with headed browser instructions AND (2) a zero-backend, in-browser **Live UI Test Runner** gives both engineers and non-technical HR reviewers full visibility into every component.

## Goals / Non-Goals

**Goals:**
- Ensure zero horizontal overflow (`scrollWidth <= innerWidth`) on mobile (`390px`), tablet (`768px`), and desktop (`1280px+`) viewports.
- Guarantee every enabled button, switch, tab, radio, checkbox, and anchor displays `cursor: pointer`.
- Keep `DeviceToggle` and `MobileViewSwitcher` active states high-contrast and animated with `motion` `layoutId`.
- Make the in-browser Live UI Test Runner safely snapshot `ThemeConfig` before running, switch tabs/devices visually, assert real DOM attributes/text/CSS variables, and restore the pre-test snapshot when finished or aborted.

**Non-Goals:**
- Spawning Playwright CLI from Next.js API routes (unsupported on serverless hosts like Vercel).

## Decisions

- **In-browser Live Runner snapshots `present` + `saved` cleanly**: Restores `present` (or `DISCARD` if clean) without polluting user `localStorage` saved data, and keeps `activeTab` defaulting to `"general"` on initial page load so existing assessment expectations remain intact.
- **Responsive Mobile TopBar**: Uses a two-tier layout below `lg` (`< 1024px`) so Logo + Undo/Save/Theme sit cleanly on row 1 and `Edit / Preview` + `Desktop / Mobile` sit cleanly on row 2 without squeezing or overlapping.

## Context

The dashboard chrome uses Tailwind CSS v4 + shadcn/ui with `next-themes` (`attribute="class"`), while the storefront preview inside `DeviceFrame` must remain strictly governed by the user's `--sf-*` CSS variables and always render with a clean light storefront surface regardless of dashboard dark mode.

## Goals / Non-Goals

**Goals:**
- Keep `src/app/page.tsx` and `src/app/customize/page.tsx` as Server Components; put `'use client'` only on providers and screen/interactive components.
- Render a skeleton while `useHydrated()` is false so `localStorage` data never causes hydration mismatch.
- Mount-guard `ThemeToggle` to prevent `next-themes` SSR/client icon mismatch.
- Smoothly animate `DeviceFrame` width between `100%` (Desktop) and `390px` (Mobile) using `motion/react`.

**Non-Goals:**
- Implementing the storefront section bodies or the form field editors (covered by `storefront-live-preview` and `customizer-tabs-and-dynamic-form`).

## Decisions

- **Fonts on `<html>`**: Exposing `--font-inter`, `--font-poppins`, `--font-playfair`, `--font-dm-sans`, `--font-space-grotesk`, and `--font-lora` on `<html>` ensures both `StorefrontScreen` and portal-rendered shadcn `<SelectContent>` options can preview each font natively.
- **Responsive `< 1024px` Switcher**: Uses a segmented `Edit / Preview` toggle in the top bar on viewports below `lg` so tablet/mobile users can still customize and inspect the storefront cleanly.

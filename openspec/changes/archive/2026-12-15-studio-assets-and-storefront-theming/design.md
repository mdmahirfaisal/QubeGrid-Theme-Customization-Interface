## Context

Dashboard dark mode uses `next-themes` (`<html class="dark">`). If the storefront preview used Tailwind's `dark:` variant, toggling dashboard theme would corrupt the storefront preview. Likewise, setting `font-size` on a wrapper `<div>` does not scale Tailwind `rem` classes.

## Goals / Non-Goals

**Goals:**
- Keep storefront `colorMode` (`light` | `dark`) 100% isolated from `next-themes` via CSS variables scoped to `StorefrontScreen` (`--sf-bg`, `--sf-fg`, `--sf-surface`, `--sf-surface-alt`, `--sf-muted-fg`, `--sf-border`).
- Scale storefront typography reliably via `--sf-scale` (`0.92`, `1`, `1.08`) applied through `calc(<size> * var(--sf-scale))` classes rather than `rem`-ignoring root `font-size`.
- Preserve `readableTextOn` contrast safety even in storefront dark mode.
- Keep Zod validation backward-friendly by applying `.default(...)` on new `GeneralSettings` fields so existing `localStorage` data upgrades smoothly.

**Non-Goals:**
- Changing dashboard `next-themes` behavior or migrating off `useReducer`.

## Decisions

- **Tokenized Storefront Surfaces**: Map `--color-sf-bg`, `--color-sf-fg`, `--color-sf-surface`, `--color-sf-surface-alt`, `--color-sf-muted-fg`, and `--color-sf-border` in `@theme inline` (`globals.css`) so storefront components use semantic utilities (`bg-sf-bg`, `text-sf-fg`, `bg-sf-surface`, `border-sf-border`) with zero `dark:` classes.
- **`APPLY_PRESET` single reducer action**: Applies preset `general` + palette updates in one atomic history entry so a single Undo reverts the entire preset.


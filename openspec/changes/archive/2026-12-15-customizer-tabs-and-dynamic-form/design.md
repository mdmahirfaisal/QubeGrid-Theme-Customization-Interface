## Context

Five tabs share common input patterns (text, textarea, URL, color, font select, toggle switch, image URL, slider) plus three domain-specific compound editors (`NavItemsField`, `ProductPicker`, `SocialLinksField`).

## Goals / Non-Goals

**Goals:**
- Build `DynamicForm` directly alongside the tabs (no double-work refactor later).
- Keep each field component under ~150 lines with consistent `FieldShell` layout, helper text, and inline Zod hint messages.
- Bind every field to `useSectionConfig(key)` and `useThemeActions().updateSection(...)` with a unique `coalesceKey` for text/color/slider inputs so undo coalesces cleanly.
- Support `custom` field entries in `FieldSchema` so complex controls compose naturally inside section cards.

**Non-Goals:**
- Local file upload inside `ImageField` (added in `bonus-dnd-and-image-upload` as a clean enhancement).
- Drag-and-drop section reordering (`LayoutTab`, added in `bonus-dnd-and-image-upload`).

## Decisions

- **Slider cap tied to `selectedProductIds.length`**: `FeaturedProductsTab` sets `max = Math.max(1, selectedCount)`, renders `value = Math.min(displayCount, max)`, disables the slider when `selectedCount <= 1` (preventing Radix `min === max` division-by-zero), and displays `"Showing X of Y selected"`.
- **Font select previews**: Each `<SelectItem>` styles its label with `fontFamily: option.cssVariable` inherited from `<html>`.
- **Color picker**: Uses a popover containing `<input type="color">`, a synchronized hex text input, and curated swatches.

## Risks / Trade-offs

- Typing an invalid partial hex color (e.g. `#4f`) in the text input should still show the inline hint without crashing `readableTextOn` (handled by `normalizeHex` fallback in `StorefrontScreen`).

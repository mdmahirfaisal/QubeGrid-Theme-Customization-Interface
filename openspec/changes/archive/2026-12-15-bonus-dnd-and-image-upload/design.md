## Context

`localStorage` has an ~5 MB limit per origin, and Next.js SSR can produce aria-ID hydration mismatches with `@dnd-kit` if `DndContext` lacks a stable `id` or renders prior to client hydration.

## Goals / Non-Goals

**Goals:**
- Downscale uploaded images to max 1600px JPEG (0.8 quality) via `downscaleImageFile` before storing the data URL in state.
- Render `DndContext` with `id="sections-dnd"` only after `useHydrated()` is true.
- Keep `Header` pinned at top and `Footer` pinned at bottom while allowing `Hero` and `Featured Products` to reorder freely via pointer or keyboard drag-and-drop.

**Non-Goals:**
- Uploading images to a remote server or cloud bucket.

## Decisions

- **Show `data:image/...` status badge instead of raw base64 string cluttering the URL input**: When an uploaded data URL is present, `ImageField` keeps the text input clean or clearly indicates `"Uploaded local image"` while still allowing clearing or pasting a URL.
- **Accessible `@dnd-kit` sensors**: Configure `PointerSensor` (activation distance 4px) and `KeyboardSensor` (`sortableKeyboardCoordinates`) for both mouse and keyboard reordering.


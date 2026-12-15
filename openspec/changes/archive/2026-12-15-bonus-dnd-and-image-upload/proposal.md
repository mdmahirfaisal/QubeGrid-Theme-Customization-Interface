## Why

Completing the remaining bonus challenges elevates QubeGrid from a strong theme customizer into a full-featured visual storefront builder: users can upload local images (downscaled client-side without any upload API) and drag-and-drop reorder storefront body sections via a dedicated Layout tab.

## What Changes

- Enhance `src/components/form/fields/ImageField.tsx` with an `"Upload"` button backed by `<input type="file" accept="image/*">` and `downscaleImageFile()` (`src/lib/image.ts`), providing instant preview and safe storage size.
- Create `src/screens/customize/panel/tabs/LayoutTab.tsx` using `@dnd-kit/core` and `@dnd-kit/sortable` (`DndContext` with stable `id="sections-dnd"` rendered only when hydrated) to reorder `sectionOrder` (`hero`, `featuredProducts`) while showing Header and Footer as fixed anchors.
- Enable `showLayoutTab` in `CustomizeScreen.tsx` and render `LayoutTab`.

## Capabilities

### New Capabilities
- `bonus-dnd-and-upload`: Client-side image file upload preview with canvas JPEG downscaling and drag-and-drop section reordering via `@dnd-kit/sortable`.

### Modified Capabilities
- None.

## Impact

- Updates `src/components/form/fields/ImageField.tsx` and `src/screens/customize/CustomizeScreen.tsx`.
- Adds `src/screens/customize/panel/tabs/LayoutTab.tsx`.


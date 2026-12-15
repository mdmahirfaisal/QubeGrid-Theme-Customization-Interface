## Context

The underlying `useReducer` store already manages `past`, `present`, `future`, `saved`, `SAVE`, `DISCARD`, and `RESET_DEFAULTS`. This feature exposes those capabilities in the dashboard UI with safe keyboard and browser ergonomics.

## Goals / Non-Goals

**Goals:**
- Prevent global `Ctrl/Cmd+Z` / `Ctrl/Cmd+Shift+Z` from hijacking native browser text undo when focus is inside text inputs, textareas, selects, or `contentEditable` elements.
- Support `Ctrl/Cmd+S` shortcut for quick saving (preventing browser save-page dialog).
- Require explicit `AlertDialog` confirmation before discarding unsaved edits or resetting to default theme settings.
- Show an `"Unsaved changes"` badge whenever `useIsDirty()` is true.

**Non-Goals:**
- Server-side revision history.

## Decisions

- **Input-safe shortcut filter**: Checks `target instanceof HTMLElement` and skips `INPUT`, `TEXTAREA`, `SELECT`, and `isContentEditable` for undo/redo while still permitting `Ctrl/Cmd+S` to save safely.
- **Reusable confirmation dialogs**: Separate concise components (`DiscardChangesDialog`, `ResetDefaultsDialog`) keep `CustomizeScreen` uncluttered.

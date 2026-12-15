## Why

Users need reliable state safeguards while customizing: undo/redo toolbar buttons with standard keyboard shortcuts, explicit Save and Discard actions with an unsaved-changes indicator, confirmation dialogs before destructive discards or resets, and a browser `beforeunload` warning when closing with unsaved edits.

## What Changes

- Create `src/screens/customize/hooks/useKeyboardShortcuts.ts` (`Ctrl/Cmd+Z`, `Ctrl/Cmd+Shift+Z`, `Ctrl/Cmd+Y`, ignoring targets inside `INPUT`, `TEXTAREA`, `SELECT`, or `contentEditable`) and `src/screens/customize/hooks/useUnsavedChangesGuard.ts` (`beforeunload` listener when dirty).
- Create `src/screens/customize/components/UndoRedoControls.tsx`, `SaveDiscardBar.tsx`, `DiscardChangesDialog.tsx`, and `ResetDefaultsDialog.tsx`.
- Wire these controls and hooks into `CustomizeScreen.tsx` and `TopBar.tsx`.

## Capabilities

### New Capabilities
- `history-and-guards`: Undo/Redo toolbar controls and input-safe shortcuts, explicit Save/Discard persistence bar, unsaved indicator badge, AlertDialog confirmations, and `beforeunload` guard.

### Modified Capabilities
- None.

## Impact

- Adds hooks and components under `src/screens/customize/hooks/` and `src/screens/customize/components/`.
- Updates `src/screens/customize/CustomizeScreen.tsx`.

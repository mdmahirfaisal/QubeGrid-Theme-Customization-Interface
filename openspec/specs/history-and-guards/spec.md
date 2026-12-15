# history-and-guards Specification

## Purpose
TBD - created by archiving change history-persistence-and-guards. Update Purpose after archive.
## Requirements
### Requirement: Undo and Redo Controls with Input-Safe Shortcuts
The top bar SHALL render Undo and Redo buttons with keyboard shortcut tooltips, and global `Ctrl/Cmd+Z` / `Ctrl/Cmd+Shift+Z` shortcuts SHALL undo/redo theme changes while ignoring events originating inside `INPUT`, `TEXTAREA`, `SELECT`, or `contentEditable` elements.

#### Scenario: Native text undo works inside inputs
- **WHEN** focus is inside a text input and the user presses `Ctrl+Z`
- **THEN** the global theme undo handler ignores the event so native browser text undo operates normally.

### Requirement: Save, Discard, Reset Confirmations, and Unload Guard
The dashboard SHALL display an unsaved badge when `isDirty` is true, persist changes on Save, open an `AlertDialog` before Discard or Reset to defaults, and attach a `beforeunload` guard while unsaved changes exist.

#### Scenario: Discard restores last saved config after reload
- **WHEN** a user edits a setting, reloads the page, and confirms Discard in `DiscardChangesDialog`
- **THEN** `present` reverts to `saved`, the draft key is cleared, and the unsaved badge disappears.


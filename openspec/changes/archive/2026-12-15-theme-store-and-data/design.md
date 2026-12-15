## Context

The technical assessment requires React Hooks state management without external state libraries (e.g. Redux/Zustand), instant live preview without page refresh, and local browser persistence. Undo/redo, dirty state detection, and discard-to-saved confirmation are core interactive workflows.

## Goals / Non-Goals

**Goals:**
- Keep `ThemeConfig` in a single pure reducer wrapped in `HistoryState` (`past`, `present`, `future`, `saved`, `hydrated`).
- Coalesce rapid successive edits with the same `coalesceKey` within 600ms so typing or dragging a color picker creates a single undo entry.
- Preserve unchanged section object references (structural sharing) so `React.memo` storefront sections do not re-render unnecessarily.
- Split state and dispatch into two React contexts (`ThemeConfigStateContext`, `ThemeConfigDispatchContext`).
- Hydrate both `draft` and `saved` snapshots from `localStorage` inside `useEffect` (never during render).

**Non-Goals:**
- Backend API calls or server persistence.
- Storing derived values (such as filtered/sliced product arrays) inside reducer state.

## Decisions

- **Dual Contexts (`State` + `Dispatch`)**: Components that only dispatch actions do not subscribe to `present` updates and avoid re-rendering on every keystroke.
- **`HYDRATE` Payload `{ draft: ThemeConfig | null; saved: ThemeConfig }`**: Allows `Discard` and `useIsDirty()` to compare `present` against the real persisted `saved` snapshot even after a full browser reload with an unsaved draft.
- **`deepEqual` instead of `JSON.stringify`**: Zod parsing may reorder object keys compared to in-memory defaults; recursive deep equality prevents false-positive `"Unsaved changes"` states.
- **`RESET_DEFAULTS` preserves `saved` and pushes `present` to `past`**: Users can undo an accidental reset or discard back to their saved configuration.
- **`z.ZodType<ThemeConfig>` annotation**: Binds the runtime Zod validator directly to the TypeScript interface so they cannot drift apart.

## Risks / Trade-offs

- `localStorage` has ~5 MB quota: persistence helpers catch `QuotaExceededError` and return a structured error flag so the UI can toast without crashing.

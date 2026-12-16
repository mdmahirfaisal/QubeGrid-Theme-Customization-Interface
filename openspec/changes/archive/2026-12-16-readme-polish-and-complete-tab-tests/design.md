## Context

A repeatable live test runner must be idempotent even if the user runs a single test multiple times in the same browser session without reloading.

## Goals / Non-Goals

**Goals:**
- Allow `NewsletterSection` to return from its `"subscribed"` confirmation back to the email input via a clean button, and make `layout-extras` handle already-subscribed states cleanly.
- Expose real DOM section reorder buttons (`Move <Section> up` / `Move <Section> down`) alongside `@dnd-kit/sortable` handles in `LayoutTab.tsx` so automated browser playback visually clicks real controls.
- Keep `README.md` concise, well-formatted, and visually clean with a clickable `target="_blank"` preview banner linking to the Vercel demo.

**Non-Goals:**
- Any backend APIs or database storage.

## Decisions

- **Accessible Move Up/Down alongside DnD**: Matches `NavItemsField` UX and satisfies WCAG keyboard-operable alternatives to pointer dragging while keeping `@dnd-kit/sortable` intact.
- **Linked HTML `<a><img></a>` in README**: Standard GitHub-supported markup that provides `target="_blank" rel="noopener noreferrer"` when viewed as rendered HTML/Markdown.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# QubeGrid Theme Customizer — Workspace Engineering Rules

## 1. Architecture & Tech Stack
- **Framework**: Next.js 16 (App Router, `src/` directory), React 19, TypeScript (`strict: true`, never use `any`).
- **Styling**: Tailwind CSS v4 (`@theme inline` in `src/app/globals.css`) + `shadcn/ui` (`radix-nova`, Neutral base, CSS variables).
- **State**: `useReducer` + two Contexts (`ThemeConfigStateContext`, `ThemeConfigDispatchContext`) with `past`/`present`/`future`/`saved` history (max 50), 600ms coalescing, and structural sharing.
- **Persistence**: `localStorage` keys `qubegrid:theme-config:v1:draft` (debounced 500ms) and `qubegrid:theme-config:v1:saved`. Hydrate only inside `useEffect` (never during render).
- **Validation**: `zod` schemas in `src/lib/validation.ts` typed as `z.ZodType<ThemeConfig>`.
- **Icons & Motion**: `lucide-react` for dashboard UI, `react-icons` for brand social logos, `motion/react` for animations, `@dnd-kit/*` for sortable section layout.
- **Dark Mode**: `next-themes` (`attribute="class"`, `defaultTheme="system"`, `enableSystem`) for dashboard chrome only. Storefront preview colors are controlled solely by user `--sf-*` CSS variables.

## 2. Screen-Based Folder Structure
- `src/app/`: Thin App Router files (`layout.tsx`, `page.tsx` redirect to `/customize`, `customize/page.tsx`, `globals.css`, `not-found.tsx`). Keep `page.tsx` as Server Components.
- `src/screens/customize/`: Dashboard shell, `panel/` (tabs + schemas), `preview/` (`PreviewPane`, `DeviceToggle`, `DeviceFrame`, `BrowserChrome`), `components/` (`TopBar`, `UndoRedoControls`, `SaveDiscardBar`, dialogs, mobile switcher), `hooks/`.
- `src/screens/storefront/`: `StorefrontScreen`, `sections/` (`AnnouncementBar`, `StoreHeader`, `HeroSection`, `FeaturedProducts`, `StoreFooter`), `components/` (`PreviewLink`, `ProductCard`, `MobileNav`, `SocialIcon`, `StoreLogo`).
- `src/components/`: `ui/` (shadcn), `form/` (`DynamicForm`, `FieldShell`, `fields/`), `common/` (`ThemeProvider`, `ThemeToggle`, `SectionCard`, `EmptyState`).
- `src/store/theme-config/`: `defaults.ts`, `reducer.ts`, `actions.ts`, `selectors.ts`, `persistence.ts`, `ThemeConfigProvider.tsx`, `hooks.ts`.
- `src/data/`, `src/lib/`, `src/types/`.

## 3. Coding Best Practices & Pitfalls
1. **File size limit**: One component per file; keep files clean and modular (aim for <= 150–200 lines; avoid exceeding 200–300 lines). Split by responsibility.
2. **Container queries in preview**: Use `@container` on `StorefrontScreen` root and `@md:`/`@lg:`/`@3xl:` inside storefront sections—never viewport `md:`/`lg:`, `vh`, or `position: fixed`.
3. **Preview links**: All storefront links must use `PreviewLink` (`preventDefault()` + `safeHref()` blocking `javascript:` URLs).
4. **Images**: Use plain `<img>` with `onError` fallback in storefront for arbitrary user URLs/data URLs.
5. **Memoization & structural sharing**: Reducer updates only the modified slice reference; storefront sections use `React.memo` receiving only required slices as props.
6. **Dirty check**: Use recursive `deepEqual` in `src/lib/equal.ts` (never `JSON.stringify`).
7. **Shortcuts**: Global `Ctrl/Cmd+Z` and `Ctrl/Cmd+Shift+Z` must ignore targets inside `INPUT`, `TEXTAREA`, `SELECT`, or `contentEditable`.
8. **Hydration**: `<html>` requires `suppressHydrationWarning`; `ThemeToggle` and `DndContext` (with stable `id`) render only after mount/hydration.
9. **No derived state in store**: Compute displayed products (`selectedProductIds` sliced to `min(displayCount, selectedCount)`) at render time.
10. **OpenSpec workflow**: Maintain feature proposals, specs, designs, and tasks under `openspec/` before implementing changes.

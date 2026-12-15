# QubeGrid — Theme Customization Interface

An interactive e-commerce storefront theme customization dashboard built with Next.js App Router, React, TypeScript, Tailwind CSS v4, and shadcn/ui. Edit brand colors, typography, header navigation, hero content, curated featured products, footer details, and section layout with an instant live preview in Desktop and Mobile modes.

## Features

### Core Requirements

- **Two-Pane Customization Dashboard**: Fixed-height split workspace (`>= 1024px`) with a tabbed customization panel on the left and a live storefront preview on the right, plus an `Edit / Preview` switcher on smaller viewports.
- **5 Customization Sections**:
  - **General**: Store name, primary & secondary colors (with WCAG luminance contrast helper), and 6 Google Font presets.
  - **Header**: Logo URL (with wordmark fallback), add/edit/remove/reorder up to 6 navigation links, and announcement bar toggle & copy.
  - **Hero Section**: Enable/disable toggle, heading, subheading, background image URL, CTA button text & URL.
  - **Featured Products**: Enable/disable toggle, section heading, display count slider bounded to selected items, and searchable picker across 12 mock products.
  - **Footer**: Store description, 6 social media platforms with individual enable switches & URLs, and copyright text.
- **Instant Live Preview**:
  - Desktop (`100%`) and Mobile (`390px`) modes powered by Tailwind v4 `@container` queries.
  - Scoped CSS variables (`--sf-primary`, `--sf-secondary`, `--sf-primary-fg`, `--sf-secondary-fg`) isolated to the storefront preview root.
  - Safe inert `PreviewLink` rendering (`preventDefault()` + `safeHref()` sanitization).
- **Dashboard Dark Mode**: Powered by `next-themes` for the dashboard chrome without altering the storefront preview's configured theme.

### Bonus Challenges Implemented

- **Undo / Redo History**: 50-step pure history stack with 600 ms edit coalescing and input-safe `Ctrl/Cmd+Z` & `Ctrl/Cmd+Shift+Z` shortcuts.
- **Drag-and-Drop Section Reordering**: `Layout` tab powered by `@dnd-kit/sortable` to reorder Hero and Featured Products live.
- **Local Image Upload Preview**: Client-side file picker using HTML5 `<canvas>` downscaling (max 1600 px JPEG at 0.8 quality) with `localStorage` quota error handling.
- **Schema-Driven Dynamic Form Renderer**: `DynamicForm` component rendering reusable field primitives with inline Zod hints.
- **Smooth Preview Transitions**: Animated device frame width and tab transitions using `motion/react`.
- **Discard & Reset Confirmation Dialogs + Unload Guard**: shadcn `AlertDialog` confirmations, `Unsaved changes` badge, and `beforeunload` browser guard.

## Tech Stack

- **Framework**: `next@16.5.1` (App Router, `src/` directory)
- **UI & Language**: `react@19.3.1`, TypeScript (`strict: true`)
- **Styling**: `tailwindcss@4.3.3`, `shadcn/ui` (`radix-nova`), `next-themes`
- **Validation, Animation, DnD & Icons**: `zod`, `motion`, `@dnd-kit/core`, `@dnd-kit/sortable`, `lucide-react`, `react-icons`, `sonner`

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (automatically redirects to `/customize`).

### Verification Commands

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Folder Structure

```text
src/
├─ app/                       # Thin Next.js App Router entrypoints (layout, redirect, /customize)
├─ screens/
│  ├─ customize/              # Dashboard shell, top bar, panel tabs, schemas, preview frame, hooks
│  └─ storefront/             # Live storefront preview, memoized sections, PreviewLink, cards
├─ components/
│  ├─ ui/                     # shadcn/ui primitives
│  ├─ form/                   # DynamicForm, FieldShell, and reusable/custom field inputs
│  └─ common/                 # ThemeProvider, ThemeToggle, SectionCard, EmptyState
├─ store/theme-config/        # useReducer store, dual contexts, history, coalescing, persistence
├─ data/                      # Mock products (12), font presets (6), social platforms (6)
├─ lib/                       # deepEqual, safeHref, color contrast, image downscaler, Zod schemas
└─ types/                     # ThemeConfig, Product, and FieldSchema TypeScript interfaces
```

## Architecture & State Management

The codebase is organized by screen: `src/screens/customize/` owns the editor dashboard while `src/screens/storefront/` owns the rendered e-commerce store. Next.js `app/` route files remain thin server wrappers.

All customization state lives in a single typed `ThemeConfig` object managed by a pure `useReducer` (`src/store/theme-config/reducer.ts`) and exposed via split React contexts (`ThemeConfigStateContext` and `ThemeConfigDispatchContext`) so dispatch-only controls avoid unnecessary re-renders. The reducer wraps `present` inside a `past / present / future / saved` history structure with 600 ms coalescing for rapid typing/color picking and structural sharing across untouched slices.

Draft and saved snapshots persist separately under `qubegrid:theme-config:v1:draft` and `qubegrid:theme-config:v1:saved` in `localStorage`, hydrated strictly in a `useEffect` and validated against `z.ZodType<ThemeConfig>`. Dirty state is computed with recursive `deepEqual` rather than `JSON.stringify`.

The storefront preview renders in the same DOM using CSS variables scoped to `StorefrontScreen` and Tailwind v4 container queries (`@container`, `@md:`, `@lg:`, `@3xl:`), ensuring authentic layout reflow in Mobile (`390px`) mode while remaining decoupled from dashboard dark mode.

## OpenSpec Project Context

Feature specifications, design decisions, and task histories live under `openspec/specs/` and `openspec/changes/archive/` to preserve full architectural context for future updates.

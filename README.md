# QubeGrid — Theme Customization Interface

![QubeGrid Theme Customizer Preview](https://qubegrid-theme-customization.vercel.app/qubegrid-preview.jpg)

**Live Demo:** [https://qubegrid-theme-customization.vercel.app/customize](https://qubegrid-theme-customization.vercel.app/customize)

An interactive e-commerce storefront theme customization dashboard built with **Next.js App Router**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **shadcn/ui**. Edit brand identity, colors, independent storefront light/dark mode, typography scale, header navigation, Hero carousel, curated featured products, trust/collections/testimonials/metrics sections, footer links, and drag-and-drop section order with instant Desktop and Mobile live previews.

---

## Features

### Core Assessment Requirements
- **Two-Pane Customization Dashboard**: Fixed-height split workspace on desktop (`>= 1024px`) with a `Edit / Preview` switcher on tablet and mobile viewports.
- **Five Primary Customization Tabs**:
  - **General**: Store name, primary & secondary colors (with WCAG contrast auto-foreground), 6 Google Font presets, independent Storefront Light/Dark color mode, typography scale (`S`/`M`/`L`), corner radius, button style, and 1-click **Theme Presets**.
  - **Header**: Logo URL (with wordmark fallback), add/edit/remove/reorder up to 6 navigation links, and announcement bar toggle & copy.
  - **Hero Section**: Single banner or Embla multi-slide **Hero Carousel** with autoplay, heading, subheading, background image URL, CTA button text & URL, and enable/disable toggle.
  - **Featured Products**: Enable/disable toggle, section heading, display count slider bounded to selected items, searchable picker across 12 studio-photographed mock products, and live interactive cart counter (`@number-flow/react`).
  - **Footer**: Store description, 6 social channels with per-platform toggles & URLs, and copyright text.
- **Instant Live Preview**:
  - **Desktop (`100%`)** and **Mobile (`390px`)** frames powered by Tailwind v4 `@container` queries (`@md:`, `@lg:`, `@3xl:`).
  - Scoped CSS variables (`--sf-primary`, `--sf-secondary`, `--sf-bg`, `--sf-fg`, `--sf-surface`, `--sf-scale`, `--sf-radius`) isolated from dashboard `next-themes` dark mode.
  - Safe inert `PreviewLink` rendering (`preventDefault()` + `safeHref()` URL sanitization).

### Bonus & Flagship Storefront Enhancements
- **Undo / Redo History**: 50-step pure history stack with 600 ms edit coalescing and input-safe `Ctrl/Cmd+Z` & `Ctrl/Cmd+Shift+Z` shortcuts.
- **Drag-and-Drop Layout Tab**: Reorder 7 storefront body sections (`Hero Showcase`, `Trust / USP Bar`, `Collections Grid`, `Featured Products`, `Studio Metrics`, `Testimonials`, `Newsletter Signup`) using `@dnd-kit/sortable`.
- **Local Image Upload Preview**: Client-side file picker using HTML5 `<canvas>` downscaling (max 1600 px JPEG at `0.8` quality) with `localStorage` quota protection.
- **Schema-Driven Dynamic Form Renderer**: `DynamicForm` mapping typed `FieldSchema` definitions through `FieldShell` with inline Zod hints.
- **Smooth Motion & NumberFlow**: Animated device frame transitions, `MotionConfig reducedMotion="user"`, and `@number-flow/react` numeric counters.
- **Confirmation Dialogs & Unload Guard**: `AlertDialog` confirmations before Discard or Reset to defaults, `Unsaved changes` badge, and `beforeunload` warning.
- **Automated Test Suite & CI**: Vitest unit tests, Playwright Page Object Model E2E specs across every tab and workflow, `@axe-core/playwright` WCAG audit, and GitHub Actions CI.

---

## Architecture & Component Flow

```mermaid
flowchart TB
  App["src/app (Thin Server Routes: /, /customize)"] --> Providers["RootLayout (next-themes + ThemeConfigProvider + Toaster)"]
  Providers --> Customize["CustomizeScreen (MotionConfig reducedMotion=user)"]

  subgraph Dashboard["screens/customize"]
    TopBar["TopBar (DeviceToggle, Undo/Redo, Save/Discard, ThemeToggle)"]
    Panel["CustomizerPanel (DynamicForm + 6 Tabs + Layout DnD)"]
    Frame["PreviewPane + DeviceFrame (100% Desktop / 390px Mobile)"]
  end

  subgraph Store["store/theme-config"]
    Reducer["Pure useReducer (past / present / future / saved + 600ms coalesce)"]
    Storage["localStorage (:draft + :saved) + zod validation"]
  end

  subgraph Storefront["screens/storefront (@container + --sf-* tokens)"]
    Header["AnnouncementBar + StoreHeader + MobileNav"]
    Body["Hero Carousel -> USP -> Collections -> Products -> Stats -> Testimonials -> Newsletter"]
    Footer["StoreFooter + SocialIcons"]
  end

  Customize --> TopBar
  Customize --> Panel
  Customize --> Frame
  Frame --> Storefront
  Panel -->|"dispatch"| Reducer
  Reducer -->|"present slice"| Storefront
  Reducer <-->|"useEffect hydrate & 500ms draft"| Storage
```

### State & History Lifecycle

```mermaid
flowchart LR
  Mount["Client Mount (useEffect)"] -->|"HYDRATE {draft, saved}"| Present["present = draft ?? saved"]
  Edit["Field / Preset / DnD Edit"] -->|"<= 600ms same coalesceKey"| Replace["Update present in-place (structural sharing)"]
  Edit -->|"> 600ms or discrete action"| Push["Push snapshot to past[] (max 50)"]
  Replace --> Debounce["500ms debounced :draft write"]
  Push --> Debounce
  Save["Save (Ctrl/Cmd+S)"] -->|"Write :saved + :draft"| Clean["saved = present (isDirty = false)"]
  Discard["Discard (AlertDialog)"] -->|"Clear :draft"| Revert["present = saved"]
```

---

## Tech Stack

- **Framework**: `next@16.5.1` (App Router, `src/` directory)
- **UI & Language**: `react@19.3.1`, TypeScript (`strict: true`)
- **Styling**: `tailwindcss@4.3.3`, `shadcn/ui` (`radix-nova`), `next-themes`
- **State & Validation**: React `useReducer` + dual Contexts, `zod`
- **Animation, Carousel, DnD & Icons**: `motion`, `@number-flow/react`, `embla-carousel-react`, `@dnd-kit/core`, `@dnd-kit/sortable`, `lucide-react`, `react-icons`, `sonner`
- **Testing & Quality**: `vitest`, `@playwright/test`, `@axe-core/playwright`, `eslint`

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (automatically redirects to `/customize`).

### Verification & Test Commands

```bash
npm run lint         # ESLint check
npx tsc --noEmit     # Strict TypeScript check
npm run test:unit    # Vitest unit tests (reducer, history, deepEqual, safeHref, contrast, zod)
npm run build        # Production Next.js build
npm run test:e2e     # Playwright E2E + Axe WCAG accessibility suite
```

---

## Folder Structure

```text
qubegrid-theme-customizer/
├─ .github/workflows/ci.yml   # Lint, typecheck, unit tests, build, and Playwright CI
├─ e2e/                       # Page Object Model + per-feature Playwright & Axe specs
├─ openspec/                  # OpenSpec living specs & archived feature proposals/tasks
├─ public/
│  ├─ hero/                   # Studio hero photography
│  ├─ products/               # 12 cohesive studio product assets
│  └─ qubegrid-preview.jpg    # Dashboard preview screenshot
└─ src/
   ├─ __tests__/              # Vitest unit tests for reducer & utilities
   ├─ app/                    # Thin Next.js App Router entrypoints (/, /customize, layout)
   ├─ components/
   │  ├─ ui/                  # shadcn/ui primitives
   │  ├─ form/                # DynamicForm, FieldShell, PresetPicker, reusable/complex fields
   │  └─ common/              # ThemeProvider, ThemeToggle, SectionCard, EmptyState
   ├─ screens/
   │  ├─ customize/           # Dashboard top bar, tabbed panel, schemas, preview frame, hooks
   │  └─ storefront/          # Scoped @container storefront sections, PreviewLink, theme-tokens
   ├─ store/theme-config/     # Pure reducer, dual Contexts, actions, selectors, persistence
   ├─ data/                   # Mock products (12), fonts (6), social platforms (6), presets (4)
   ├─ lib/                    # deepEqual, safeHref, readableTextOn, downscaleImageFile, Zod
   └─ types/                  # ThemeConfig, Product, and FieldSchema TypeScript interfaces
```

---

## Engineering Decisions & Trade-Offs

- **Pure `useReducer` + Dual Contexts over External State Libraries**: Satisfies the *"React Hooks for state management"* requirement directly while splitting `State` and `Dispatch` contexts so dispatch-only controls avoid re-rendering on keystrokes.
- **Container Queries (`@container`) over Viewport Breakpoints**: Ensures Mobile (`390px`) preview mode triggers genuine layout reflow (`MobileNav`, 1-column grid) independent of the outer browser window.
- **Independent Storefront `colorMode` Tokens**: Keeps dashboard `next-themes` (`dark:` class) isolated from the storefront preview so storefront Dark Mode works deterministically and participates in Undo/Redo and Save/Discard.
- **`--sf-scale` Calculated Typography over Root `font-size`**: Tailwind `rem` classes ignore wrapper `font-size`, so storefront headings and copy scale reliably via `calc(<size> * var(--sf-scale))`.
- **Recursive `deepEqual` over `JSON.stringify`**: Avoids false `"Unsaved changes"` states when Zod-validated objects differ in key order.

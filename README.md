# QubeGrid — Theme Customization Interface

<p align="center">
  <a href="https://qubegrid-theme-customization.vercel.app/customize" target="_blank" rel="noopener noreferrer">
    <img src="https://qubegrid-theme-customization.vercel.app/qubegrid-preview.png" alt="QubeGrid Theme Customizer Live Preview — Click to open live app" width="100%" />
  </a>
</p>

<p align="center">
  <a href="https://qubegrid-theme-customization.vercel.app/customize" target="_blank" rel="noopener noreferrer"><strong>Open Live Demo ↗</strong></a>
  &nbsp;·&nbsp;
  <strong>Next.js 16</strong>
  &nbsp;·&nbsp;
  <strong>React 19 + TypeScript</strong>
  &nbsp;·&nbsp;
  <strong>Tailwind CSS v4</strong>
  &nbsp;·&nbsp;
  <strong>Playwright + Vitest</strong>
</p>

An interactive e-commerce storefront theme builder with instant Desktop/Mobile live preview, isolated storefront light/dark theming, schema-driven forms, drag-and-drop section layout, and a built-in Cypress-style in-browser automated UI test runner.

---

## Architecture Diagram

```mermaid
flowchart LR
  subgraph Left["Customization Panel (440px)"]
    Tabs["Auto Test | General | Header | Hero | Products | Footer | Layout"]
    Form["DynamicForm + Pickers + DnD Reorder"]
    Runner["Cypress-Style DOM Runner (16 Scenarios)"]
  end

  subgraph Store["Pure React Hooks Store"]
    Reducer["useReducer (past / present / future / saved)"]
    Persist["localStorage (:draft + :saved) + zod"]
  end

  subgraph Right["Live Storefront Preview (@container + --sf-* Tokens)"]
    Header["Announcement + Header (Cart / Search / Account Popups + Smooth Scroll)"]
    Sections["Hero Carousel · USP · Collections · Products · Stats · Testimonials · Newsletter"]
    Footer["Footer + Social Icons"]
  end

  Tabs --> Form
  Tabs --> Runner
  Form -->|"600ms coalesce + structural sharing"| Reducer
  Runner -->|"real DOM clicks & assertions"| Left
  Reducer <-->|"useEffect hydrate & 500ms draft"| Persist
  Reducer -->|"scoped CSS vars"| Header
  Reducer -->|"sectionOrder"| Sections
  Reducer --> Footer
```

---

## Key Features

| Area                   | Implemented Capabilities                                                                                                                                                                                                                                                            |
| :--------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Core Customizer**    | Split editor & live preview (`>= 1024px`) + zero-overflow mobile `Edit / Preview` switcher (`< 1024px`). Tabs for **General**, **Header**, **Hero**, **Products**, **Footer**.                                                                                                      |
| **Storefront Theming** | Scoped `--sf-*` CSS tokens (`primary`, `secondary`, WCAG contrast auto-foreground, independent Light/Dark `colorMode`, `fontScale`, `borderRadius`, `buttonStyle`, 6 Google Fonts, 4 one-click **Presets**).                                                                        |
| **Storefront Preview** | **Hero Carousel** (`embla-carousel-react`), **Trust/USP Bar**, **Collections Grid**, **Featured Products** (12 studio-lit items), **Studio Metrics** (`@number-flow/react`), **Testimonials**, **Newsletter**, plus **Cart/Search/Account Popups** and smooth `#anchor` nav scroll. |
| **Bonus Engineering**  | 50-step **Undo/Redo** (`Ctrl/Cmd+Z` input-safe), **Save/Discard/Reset** `AlertDialog`s + `beforeunload` guard, **Canvas Image Upload** (<= 1600 px JPEG), **DynamicForm**, and **@dnd-kit** section reordering.                                                                     |
| **In-UI Auto Test**    | Built-in **Auto Test** tab with confirmation modal, playback speed slider (`200ms–2400ms`), individual `Run` buttons, and `Run All 16 UI Tests` with automatic state restoration.                                                                                                   |

---

## Tech Stack

- **Core**: `next@16.5.1` (App Router), `react@19.3.1`, `typescript` (`strict: true`)
- **UI & Motion**: `tailwindcss@4.3.3`, `shadcn/ui` (`radix-nova`), `next-themes`, `motion`, `@number-flow/react`, `embla-carousel-react`, `@dnd-kit/sortable`, `lucide-react`, `react-icons`, `sonner`
- **Validation & Testing**: `zod`, `vitest`, `@playwright/test`, `@axe-core/playwright`

---

## Getting Started & Testing

```bash
npm install
npm run dev             # Local dev server at http://localhost:3000 -> /customize
```

| Command                                             | Purpose                                                                     |
| :-------------------------------------------------- | :-------------------------------------------------------------------------- |
| `npm run test:unit`                                 | Run Vitest unit tests (`reducer`, `deepEqual`, `safeHref`, contrast, `zod`) |
| `npm run test:e2e`                                  | Run all 11 Playwright E2E + `@axe-core/playwright` accessibility specs      |
| `npm run test:e2e:headed`                           | Watch Playwright drive a visible Chromium browser step-by-step              |
| `npm run test:e2e:ui`                               | Open Playwright's interactive time-travel UI runner                         |
| `npm run test:e2e:report`                           | Open the generated HTML E2E report                                          |
| `npm run lint && npx tsc --noEmit && npm run build` | Lint, strict TypeScript check, and production build                         |

> **Dev Note**: On Windows secondary drives or Defender-scanned folders, Turbopack may log a `.next/dev` filesystem benchmark notice. This only affects local dev startup timing (not Vercel builds); excluding `.next` in Defender or using a local SSD avoids it.

---

## Folder Structure

```text
src/
├─ app/                  # Thin App Router entrypoints (layout, redirect /, /customize)
├─ screens/
│  ├─ customize/         # TopBar, PanelTabs, tabs/, schemas/, preview/, hooks/, LiveTestHud
│  └─ storefront/        # StorefrontScreen, sections/, Cart/Search/Account popups, PreviewLink
├─ components/           # ui/ (shadcn), form/ (DynamicForm + fields), common/
├─ store/theme-config/   # useReducer, dual Contexts, history coalescing, localStorage persistence
├─ data/                 # Mock products (12), fonts (6), social platforms (6), presets (4)
├─ lib/                  # deepEqual, safeHref, readableTextOn, downscaleImageFile, zod schemas
└─ types/                # ThemeConfig, Product, and FieldSchema interfaces
```

---

## State & Preview Design

- **State Management**: A single typed `ThemeConfig` lives in a pure `useReducer` (`past / present / future / saved`) exposed through split `State` and `Dispatch` contexts so dispatch-only controls do not re-render on keystrokes. Typing and color-picker drags coalesce within `600 ms`, while `deepEqual` prevents key-order false dirty states across `localStorage` (`:draft` and `:saved`).
- **Live Preview Isolation**: `StorefrontScreen` renders in the same DOM using `@container` queries (`@md:`, `@lg:`, `@3xl:`) for genuine `390px` mobile reflow and scoped `--sf-*` CSS tokens isolated from dashboard `next-themes` dark mode.

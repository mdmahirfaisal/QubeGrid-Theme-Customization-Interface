## Context

Inside the customizer preview pane, viewport media queries (`md:`, `lg:`) react to the user's browser window instead of `DeviceFrame`. Likewise, `next/image` cannot whitelist arbitrary user URLs, and raw `<a>` links inside the preview would navigate away from `/customize`.

## Goals / Non-Goals

**Goals:**
- Scope `--sf-primary`, `--sf-secondary`, `--sf-primary-fg`, `--sf-secondary-fg`, and selected `fontFamily` on the `@container` root of `StorefrontScreen`.
- Use Tailwind v4 container query variants (`@md:`, `@lg:`, `@3xl:`) so `390px` Mobile mode reflows navigation to a hamburger menu, centers hero copy, and collapses the product grid cleanly to 1 column while Desktop reaches up to 4 columns on standard laptops (`@3xl:grid-cols-4`).
- Wrap every storefront section in `React.memo` receiving only its required slice props.
- Prevent navigation on all preview links via `PreviewLink` + `safeHref()`, and use plain `<img>` with graceful `onError` fallbacks.

**Non-Goals:**
- Real checkout, cart persistence, or navigation away from `/customize`.

## Decisions

- **`@3xl:grid-cols-4` (`768px`) for 4-column desktop grid**: Ensures 4 columns appear comfortably inside the desktop preview pane on 1280px+ laptops without crowding mobile (`1` col) or medium (`@md:grid-cols-2`, `@xl:grid-cols-3`).
- **`PreviewLink` component**: Renders a real `<a>` tag with `safeHref(href)`, `title` showing target URL, and `onClick={(e) => e.preventDefault()}` so keyboard focus/accessibility remains real while never leaving `/customize`.
- **Relative `StoreHeader` + absolute `MobileNav` dropdown**: Avoids `position: fixed` and `vh` units inside the preview container.

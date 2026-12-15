## Why

Users need intuitive, instantly responsive controls for all five required storefront sections (General, Header, Hero Section, Featured Products, Footer), backed by reusable form primitives and a schema-driven `DynamicForm` renderer to avoid duplicating label, helper, and inline validation boilerplate across tabs.

## What Changes

- Create `src/components/form/FieldShell.tsx` and `src/components/form/DynamicForm.tsx`.
- Create reusable field primitives under `src/components/form/fields/`: `TextField.tsx`, `TextareaField.tsx`, `UrlField.tsx`, `ColorField.tsx`, `SelectField.tsx`, `SwitchField.tsx`, `SliderField.tsx`, `ImageField.tsx`.
- Create dedicated interactive pickers/lists under `src/components/form/fields/`: `NavItemsField.tsx`, `ProductPicker.tsx`, and `SocialLinksField.tsx`.
- Create section schemas under `src/screens/customize/panel/schemas/` and tab components under `src/screens/customize/panel/tabs/` (`GeneralTab`, `HeaderTab`, `HeroTab`, `FeaturedProductsTab`, `FooterTab`).
- Wire all five tabs into `CustomizeScreen.tsx`.

## Capabilities

### New Capabilities
- `customizer-forms`: Schema-driven `DynamicForm` renderer with reusable field components, inline Zod validation hints, color popover with presets, live font preview options, nav list editor, searchable product picker, and 6-platform social link toggles.

### Modified Capabilities
- None.

## Impact

- Adds `src/components/form/*` and `src/screens/customize/panel/schemas/*` and `tabs/*`.
- Updates `src/screens/customize/CustomizeScreen.tsx`.

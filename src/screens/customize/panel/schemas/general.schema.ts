import { FONT_OPTIONS } from "@/data/fonts";
import { validateHexHint } from "@/lib/validation";
import type { FieldSchema } from "@/types/form-schema";

export const GENERAL_IDENTITY_FIELDS: FieldSchema<"general">[] = [
  {
    type: "text",
    name: "storeName",
    section: "general",
    label: "Store name",
    placeholder: "Kanso Studio",
    maxLength: 60,
    coalesce: true,
    helperText: "Shown in the header fallback, browser bar, and footer.",
    validate: (val) =>
      typeof val === "string" && !val.trim()
        ? "Store name is required"
        : undefined,
  },
  {
    type: "select",
    name: "font",
    section: "general",
    label: "Storefront typography",
    helperText: "Applied dynamically across the live storefront preview.",
    options: FONT_OPTIONS.map((font) => ({
      label: `${font.label} — ${font.category}`,
      value: font.key,
      fontCssVar: font.cssVariable,
    })),
  },
];

export const GENERAL_COLOR_FIELDS: FieldSchema<"general">[] = [
  {
    type: "select",
    name: "colorMode",
    section: "general",
    label: "Storefront color mode",
    helperText: "Switches storefront surface between Light and Dark themes.",
    options: [
      { label: "Light storefront", value: "light" },
      { label: "Dark storefront", value: "dark" },
    ],
  },
  {
    type: "color",
    name: "primaryColor",
    section: "general",
    label: "Primary color",
    coalesce: true,
    helperText: "Used for announcement bar and primary product buttons.",
    validate: validateHexHint,
  },
  {
    type: "color",
    name: "secondaryColor",
    section: "general",
    label: "Secondary accent",
    coalesce: true,
    helperText: "Used for hero CTA buttons, badges, and hover accents.",
    validate: validateHexHint,
  },
];

export const GENERAL_STYLE_FIELDS: FieldSchema<"general">[] = [
  {
    type: "select",
    name: "fontScale",
    section: "general",
    label: "Typography scale",
    options: [
      { label: "Compact (Small)", value: "sm" },
      { label: "Balanced (Medium)", value: "md" },
      { label: "Editorial (Large)", value: "lg" },
    ],
  },
  {
    type: "select",
    name: "borderRadius",
    section: "general",
    label: "Corner radius",
    options: [
      { label: "Sharp architectural", value: "sharp" },
      { label: "Soft rounded", value: "rounded" },
      { label: "Smooth pill", value: "pill" },
    ],
  },
  {
    type: "select",
    name: "buttonStyle",
    section: "general",
    label: "Button style",
    options: [
      { label: "Solid fill", value: "solid" },
      { label: "Outline border", value: "outline" },
      { label: "Rounded pill", value: "pill" },
    ],
  },
];

import { validateUrlHint } from "@/lib/validation";
import type { FieldSchema } from "@/types/form-schema";

export const HERO_VISIBILITY_FIELDS: FieldSchema<"hero">[] = [
  {
    type: "switch",
    name: "enabled",
    section: "hero",
    label: "Enable hero section",
    helperText: "When disabled, the hero banner disappears from preview.",
  },
  {
    type: "select",
    name: "mode",
    section: "hero",
    label: "Hero display mode",
    options: [
      { label: "Carousel (Multi-slide)", value: "carousel" },
      { label: "Single banner", value: "single" },
    ],
  },
  {
    type: "switch",
    name: "autoplay",
    section: "hero",
    label: "Autoplay slides",
    helperText: "Cycles automatically between slides when Carousel is active.",
  },
];

export const HERO_CONTENT_FIELDS: FieldSchema<"hero">[] = [
  {
    type: "text",
    name: "heading",
    section: "hero",
    label: "Heading",
    placeholder: "Objects crafted for calmer everyday rituals",
    maxLength: 120,
    coalesce: true,
  },
  {
    type: "textarea",
    name: "subheading",
    section: "hero",
    label: "Subheading",
    placeholder: "Describe your brand or seasonal collection...",
    rows: 3,
    maxLength: 260,
    coalesce: true,
  },
  {
    type: "image",
    name: "backgroundImageUrl",
    section: "hero",
    label: "Background image URL",
    placeholder: "/hero/hero-living.jpg",
    coalesce: true,
    validate: validateUrlHint,
  },
  {
    type: "text",
    name: "buttonText",
    section: "hero",
    label: "Button text",
    placeholder: "Shop Collection",
    maxLength: 40,
    coalesce: true,
  },
  {
    type: "url",
    name: "buttonUrl",
    section: "hero",
    label: "Button URL",
    placeholder: "#featured",
    coalesce: true,
    validate: validateUrlHint,
  },
];

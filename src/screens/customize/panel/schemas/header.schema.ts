import { validateUrlHint } from "@/lib/validation";
import type { FieldSchema } from "@/types/form-schema";

export const HEADER_BRAND_FIELDS: FieldSchema<"header">[] = [
  {
    type: "image",
    name: "logoUrl",
    section: "header",
    label: "Logo URL",
    placeholder: "https://example.com/logo.svg",
    coalesce: true,
    helperText: "Leave empty to display your store name wordmark.",
    validate: validateUrlHint,
  },
];

export const HEADER_ANNOUNCEMENT_FIELDS: FieldSchema<"header">[] = [
  {
    type: "switch",
    name: "showAnnouncementBar",
    section: "header",
    label: "Show announcement bar",
    helperText: "Displays a promotional banner above the store header.",
  },
  {
    type: "text",
    name: "announcementText",
    section: "header",
    label: "Announcement copy",
    placeholder: "Free express shipping on orders over $75",
    maxLength: 120,
    coalesce: true,
  },
];


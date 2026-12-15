import type { FieldSchema } from "@/types/form-schema";

export const FOOTER_COPY_FIELDS: FieldSchema<"footer">[] = [
  {
    type: "textarea",
    name: "description",
    section: "footer",
    label: "Brand description",
    placeholder: "Tell shoppers what your store stands for...",
    rows: 3,
    maxLength: 280,
    coalesce: true,
  },
  {
    type: "text",
    name: "copyrightText",
    section: "footer",
    label: "Copyright text",
    placeholder: "© 2026 Kanso Studio. All rights reserved.",
    maxLength: 120,
    coalesce: true,
  },
];


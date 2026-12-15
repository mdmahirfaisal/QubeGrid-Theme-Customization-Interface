import type { FieldSchema } from "@/types/form-schema";

export const FEATURED_VISIBILITY_FIELDS: FieldSchema<"featuredProducts">[] = [
  {
    type: "switch",
    name: "enabled",
    section: "featuredProducts",
    label: "Enable featured products",
    helperText: "Hide or show the curated product grid in preview.",
  },
];

export function buildFeaturedDisplayFields(
  displayCount: number,
  selectedCount: number
): FieldSchema<"featuredProducts">[] {
  const maxAllowed = Math.max(1, Math.min(8, selectedCount));
  const shownCount = Math.min(displayCount, selectedCount);

  const helperText =
    selectedCount === 0
      ? "Select products below to display them in the storefront."
      : selectedCount === 1
        ? "Showing 1 of 1 selected. Select more products below to display up to 8."
        : `Showing ${shownCount} of ${selectedCount} selected.`;

  return [
    {
      type: "text",
      name: "heading",
      section: "featuredProducts",
      label: "Section heading",
      placeholder: "Featured Objects",
      maxLength: 100,
      coalesce: true,
    },
    {
      type: "slider",
      name: "displayCount",
      section: "featuredProducts",
      label: "Products to display",
      min: 1,
      max: maxAllowed,
      step: 1,
      coalesce: true,
      helperText,
    },
  ];
}


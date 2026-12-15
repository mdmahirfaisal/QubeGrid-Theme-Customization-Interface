import type { FontKey } from "@/types/theme-config";

export interface FontOption {
  key: FontKey;
  label: string;
  category: string;
  cssVariable: string;
}

export const FONT_OPTIONS: FontOption[] = [
  {
    key: "inter",
    label: "Inter",
    category: "Clean Sans",
    cssVariable: "var(--font-inter)",
  },
  {
    key: "poppins",
    label: "Poppins",
    category: "Geometric Sans",
    cssVariable: "var(--font-poppins)",
  },
  {
    key: "dm-sans",
    label: "DM Sans",
    category: "Modern Sans",
    cssVariable: "var(--font-dm-sans)",
  },
  {
    key: "space-grotesk",
    label: "Space Grotesk",
    category: "Tech Display",
    cssVariable: "var(--font-space-grotesk)",
  },
  {
    key: "playfair",
    label: "Playfair Display",
    category: "Editorial Serif",
    cssVariable: "var(--font-playfair)",
  },
  {
    key: "lora",
    label: "Lora",
    category: "Warm Serif",
    cssVariable: "var(--font-lora)",
  },
];


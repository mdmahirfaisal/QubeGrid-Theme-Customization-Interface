import type { GeneralSettings } from "@/types/theme-config";

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  general: Partial<GeneralSettings>;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "kanso-light",
    name: "Kanso Warm",
    description: "Minimalist charcoal & indigo",
    general: {
      primaryColor: "#18181b",
      secondaryColor: "#4f46e5",
      font: "inter",
      colorMode: "light",
      fontScale: "md",
      borderRadius: "rounded",
      buttonStyle: "solid",
    },
  },
  {
    id: "midnight-atelier",
    name: "Midnight",
    description: "Editorial dark storefront",
    general: {
      primaryColor: "#f4f4f5",
      secondaryColor: "#d97706",
      font: "playfair",
      colorMode: "dark",
      fontScale: "md",
      borderRadius: "rounded",
      buttonStyle: "solid",
    },
  },
  {
    id: "warm-terracotta",
    name: "Terracotta",
    description: "Craft artisan & serif",
    general: {
      primaryColor: "#7c2d12",
      secondaryColor: "#c2410c",
      font: "lora",
      colorMode: "light",
      fontScale: "md",
      borderRadius: "pill",
      buttonStyle: "pill",
    },
  },
  {
    id: "botanical-sage",
    name: "Botanical",
    description: "Forest green & clean sans",
    general: {
      primaryColor: "#14532d",
      secondaryColor: "#0f766e",
      font: "dm-sans",
      colorMode: "light",
      fontScale: "md",
      borderRadius: "sharp",
      buttonStyle: "outline",
    },
  },
];


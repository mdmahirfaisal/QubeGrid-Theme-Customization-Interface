import type { CSSProperties } from "react";
import { normalizeHex, readableTextOn } from "@/lib/color";
import type {
  BorderRadiusStyle,
  ButtonStyle,
  FontScale,
  GeneralSettings,
} from "@/types/theme-config";

const SCALE_MAP: Record<FontScale, number> = {
  sm: 0.92,
  md: 1,
  lg: 1.09,
};

const RADIUS_MAP: Record<BorderRadiusStyle, string> = {
  sharp: "0.25rem",
  rounded: "0.75rem",
  pill: "1.25rem",
};

export function buildStorefrontStyle(general: GeneralSettings): CSSProperties {
  const primary = normalizeHex(general.primaryColor, "#18181b");
  const secondary = normalizeHex(general.secondaryColor, "#4f46e5");
  const isDark = general.colorMode === "dark";

  return {
    "--sf-primary": primary,
    "--sf-secondary": secondary,
    "--sf-primary-fg": readableTextOn(primary),
    "--sf-secondary-fg": readableTextOn(secondary),
    "--sf-bg": isDark ? "#0d0e11" : "#ffffff",
    "--sf-fg": isDark ? "#f4f4f5" : "#171717",
    "--sf-surface": isDark ? "#15171c" : "#fafaf9",
    "--sf-surface-alt": isDark ? "#1d2027" : "#f5f5f4",
    "--sf-muted-fg": isDark ? "#a1a1aa" : "#52525b",
    "--sf-border": isDark ? "#27272a" : "#e5e5e5",
    "--sf-scale": String(SCALE_MAP[general.fontScale] ?? 1),
    "--sf-radius": RADIUS_MAP[general.borderRadius] ?? "0.75rem",
    fontFamily: `var(--font-${general.font}), sans-serif`,
  } as CSSProperties;
}

export function getPrimaryButtonClasses(style: ButtonStyle): string {
  switch (style) {
    case "outline":
      return "rounded-[var(--sf-radius)] border-2 border-sf-primary bg-transparent text-sf-fg hover:bg-sf-primary hover:text-sf-primary-fg";
    case "pill":
      return "rounded-full bg-sf-primary text-sf-primary-fg hover:opacity-90";
    case "solid":
    default:
      return "rounded-[var(--sf-radius)] bg-sf-primary text-sf-primary-fg hover:opacity-90";
  }
}

export function getSecondaryCtaClasses(style: ButtonStyle): string {
  switch (style) {
    case "outline":
      return "rounded-[var(--sf-radius)] border-2 border-white bg-neutral-950/35 text-white backdrop-blur-xs hover:bg-sf-secondary hover:border-sf-secondary hover:text-sf-secondary-fg";
    case "pill":
      return "rounded-full bg-sf-secondary text-sf-secondary-fg hover:opacity-95";
    case "solid":
    default:
      return "rounded-[var(--sf-radius)] bg-sf-secondary text-sf-secondary-fg hover:opacity-95";
  }
}


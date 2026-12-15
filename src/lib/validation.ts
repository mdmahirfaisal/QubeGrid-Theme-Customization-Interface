import { z } from "zod";
import { isValidHex } from "@/lib/color";
import { isValidUrlInput } from "@/lib/safe-url";
import type { ThemeConfig } from "@/types/theme-config";

const hexColorSchema = z
  .string()
  .refine((v) => isValidHex(v), "Enter a valid hex color (e.g. #4f46e5)");

const optionalUrlSchema = z
  .string()
  .refine(
    (v) => isValidUrlInput(v, true),
    "Enter a valid http(s) URL, /, or #"
  );

const navItemSchema = z.object({
  id: z.string().min(1),
  label: z.string().max(40),
  href: optionalUrlSchema,
});

const socialLinkSchema = z.object({
  platform: z.enum([
    "facebook",
    "instagram",
    "x",
    "youtube",
    "linkedin",
    "tiktok",
  ]),
  url: optionalUrlSchema,
  enabled: z.boolean(),
});

export const themeConfigSchema: z.ZodType<ThemeConfig> = z.object({
  version: z.literal(1),
  general: z.object({
    storeName: z.string().min(1, "Store name is required").max(60),
    primaryColor: hexColorSchema,
    secondaryColor: hexColorSchema,
    font: z.enum([
      "inter",
      "poppins",
      "playfair",
      "dm-sans",
      "space-grotesk",
      "lora",
    ]),
    colorMode: z.enum(["light", "dark"]).default("light"),
    fontScale: z.enum(["sm", "md", "lg"]).default("md"),
    borderRadius: z.enum(["sharp", "rounded", "pill"]).default("rounded"),
    buttonStyle: z.enum(["solid", "outline", "pill"]).default("solid"),
  }),
  header: z.object({
    logoUrl: optionalUrlSchema,
    navItems: z.array(navItemSchema).max(6),
    showAnnouncementBar: z.boolean(),
    announcementText: z.string().max(120),
  }),
  hero: z.object({
    enabled: z.boolean(),
    heading: z.string().max(120),
    subheading: z.string().max(260),
    backgroundImageUrl: optionalUrlSchema,
    buttonText: z.string().max(40),
    buttonUrl: optionalUrlSchema,
  }),
  featuredProducts: z.object({
    enabled: z.boolean(),
    heading: z.string().max(100),
    displayCount: z.number().int().min(1).max(8),
    selectedProductIds: z.array(z.string()),
  }),
  footer: z.object({
    description: z.string().max(280),
    socialLinks: z.array(socialLinkSchema),
    copyrightText: z.string().max(120),
  }),
  sectionOrder: z.array(z.enum(["hero", "featuredProducts"])).min(2),
});

export function validateHexHint(value: unknown): string | undefined {
  if (typeof value !== "string" || !isValidHex(value)) {
    return "Use a valid hex code like #4f46e5";
  }
  return undefined;
}

export function validateUrlHint(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  if (!isValidUrlInput(value, true)) {
    return "Enter a valid http(s) URL, relative /path, or #";
  }
  return undefined;
}


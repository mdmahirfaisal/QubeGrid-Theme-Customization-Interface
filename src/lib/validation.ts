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

const heroSlideSchema = z.object({
  id: z.string().min(1),
  heading: z.string().max(120),
  subheading: z.string().max(260),
  backgroundImageUrl: optionalUrlSchema,
  buttonText: z.string().max(40),
  buttonUrl: optionalUrlSchema,
});

const sectionIdEnum = z.enum([
  "hero",
  "uspBar",
  "collections",
  "featuredProducts",
  "promoStats",
  "testimonials",
  "newsletter",
]);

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
    colorMode: z.enum(["light", "dark"]),
    fontScale: z.enum(["sm", "md", "lg"]),
    borderRadius: z.enum(["sharp", "rounded", "pill"]),
    buttonStyle: z.enum(["solid", "outline", "pill"]),
  }),
  header: z.object({
    logoUrl: optionalUrlSchema,
    navItems: z.array(navItemSchema).max(6),
    showAnnouncementBar: z.boolean(),
    announcementText: z.string().max(120),
  }),
  hero: z.object({
    enabled: z.boolean(),
    mode: z.enum(["single", "carousel"]),
    autoplay: z.boolean(),
    heading: z.string().max(120),
    subheading: z.string().max(260),
    backgroundImageUrl: optionalUrlSchema,
    buttonText: z.string().max(40),
    buttonUrl: optionalUrlSchema,
    extraSlides: z.array(heroSlideSchema).max(4),
  }),
  uspBar: z.object({
    enabled: z.boolean(),
    items: z.array(
      z.object({
        id: z.string().min(1),
        title: z.string().max(60),
        description: z.string().max(100),
      })
    ),
  }),
  collections: z.object({
    enabled: z.boolean(),
    heading: z.string().max(80),
    items: z.array(
      z.object({
        id: z.string().min(1),
        title: z.string().max(60),
        subtitle: z.string().max(80),
        imageUrl: optionalUrlSchema,
        href: optionalUrlSchema,
      })
    ),
  }),
  featuredProducts: z.object({
    enabled: z.boolean(),
    heading: z.string().max(100),
    displayCount: z.number().int().min(1).max(8),
    selectedProductIds: z.array(z.string()),
  }),
  promoStats: z.object({
    enabled: z.boolean(),
    badge: z.string().max(50),
    heading: z.string().max(120),
    subheading: z.string().max(240),
    stats: z.array(
      z.object({
        id: z.string().min(1),
        value: z.number(),
        suffix: z.string().max(10),
        label: z.string().max(40),
      })
    ),
  }),
  testimonials: z.object({
    enabled: z.boolean(),
    heading: z.string().max(80),
    items: z.array(
      z.object({
        id: z.string().min(1),
        author: z.string().max(60),
        role: z.string().max(60),
        quote: z.string().max(260),
        rating: z.number().min(1).max(5),
      })
    ),
  }),
  newsletter: z.object({
    enabled: z.boolean(),
    heading: z.string().max(100),
    subheading: z.string().max(200),
    buttonText: z.string().max(30),
  }),
  footer: z.object({
    description: z.string().max(280),
    socialLinks: z.array(socialLinkSchema),
    copyrightText: z.string().max(120),
  }),
  sectionOrder: z.array(sectionIdEnum).min(2),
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

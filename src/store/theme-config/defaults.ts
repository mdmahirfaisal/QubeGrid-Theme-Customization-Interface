import type { ThemeConfig } from "@/types/theme-config";

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  version: 1,
  general: {
    storeName: "Kanso Studio",
    primaryColor: "#18181b",
    secondaryColor: "#4f46e5",
    font: "inter",
    colorMode: "light",
    fontScale: "md",
    borderRadius: "rounded",
    buttonStyle: "solid",
  },
  header: {
    logoUrl: "",
    navItems: [
      { id: "nav-1", label: "New Arrivals", href: "#new-arrivals" },
      { id: "nav-2", label: "Featured", href: "#featured" },
      { id: "nav-3", label: "Home Office", href: "#office" },
      { id: "nav-4", label: "Journal", href: "#journal" },
    ],
    showAnnouncementBar: true,
    announcementText: "Free express shipping on orders over $75 — Winter Collection",
  },
  hero: {
    enabled: true,
    heading: "Objects crafted for calmer everyday rituals",
    subheading:
      "Thoughtfully proportioned ceramics, textiles, and desk essentials designed to bring warmth and clarity to modern spaces.",
    backgroundImageUrl: "/hero/hero-living.jpg",
    buttonText: "Shop Collection",
    buttonUrl: "#featured",
  },
  featuredProducts: {
    enabled: true,
    heading: "Featured Objects",
    displayCount: 4,
    selectedProductIds: ["prod-1", "prod-2", "prod-3", "prod-4", "prod-6", "prod-7"],
  },
  footer: {
    description:
      "Independent design studio curating tactile everyday goods in small seasonal batches.",
    socialLinks: [
      {
        platform: "instagram",
        url: "https://instagram.com/kansostudio",
        enabled: true,
      },
      {
        platform: "facebook",
        url: "https://facebook.com/kansostudio",
        enabled: true,
      },
      { platform: "x", url: "https://x.com/kansostudio", enabled: true },
      {
        platform: "youtube",
        url: "https://youtube.com/@kansostudio",
        enabled: false,
      },
      {
        platform: "linkedin",
        url: "https://linkedin.com/company/kansostudio",
        enabled: false,
      },
      {
        platform: "tiktok",
        url: "https://tiktok.com/@kansostudio",
        enabled: false,
      },
    ],
    copyrightText: "© 2026 Kanso Studio. All rights reserved.",
  },
  sectionOrder: ["hero", "featuredProducts"],
};


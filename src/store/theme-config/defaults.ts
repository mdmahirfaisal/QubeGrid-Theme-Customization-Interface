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
      { id: "nav-2", label: "Collections", href: "#collections" },
      { id: "nav-3", label: "Featured", href: "#featured" },
      { id: "nav-4", label: "Journal", href: "#journal" },
    ],
    showAnnouncementBar: true,
    announcementText:
      "Free express shipping on orders over $75 — Winter Collection",
  },
  hero: {
    enabled: true,
    mode: "carousel",
    autoplay: true,
    heading: "Objects crafted for calmer everyday rituals",
    subheading:
      "Thoughtfully proportioned ceramics, textiles, and desk essentials designed to bring warmth and clarity to modern spaces.",
    backgroundImageUrl: "/hero/hero-living.jpg",
    buttonText: "Shop Collection",
    buttonUrl: "#featured",
    extraSlides: [
      {
        id: "slide-2",
        heading: "Warm studio essentials for focused workspaces",
        subheading:
          "Hand-finished brass lighting, solid walnut docks, and tactile desk tools built to age gracefully.",
        backgroundImageUrl: "/hero/hero-workspace.jpg",
        buttonText: "Explore Workspace",
        buttonUrl: "#collections",
      },
    ],
  },
  uspBar: {
    enabled: true,
    items: [
      {
        id: "usp-1",
        title: "Free Express Shipping",
        description: "On all orders over $75",
      },
      {
        id: "usp-2",
        title: "30-Day Home Trial",
        description: "Hassle-free returns & exchanges",
      },
      {
        id: "usp-3",
        title: "Small-Batch Craft",
        description: "Responsibly sourced materials",
      },
      {
        id: "usp-4",
        title: "Secure Checkout",
        description: "Encrypted payment protection",
      },
    ],
  },
  collections: {
    enabled: true,
    heading: "Curated Collections",
    items: [
      {
        id: "col-1",
        title: "Morning Kitchen",
        subtitle: "Ceramics & glassware",
        imageUrl: "/products/ceramic-pourover.jpg",
        href: "#kitchen",
      },
      {
        id: "col-2",
        title: "Home Office",
        subtitle: "Brass & walnut tools",
        imageUrl: "/products/brass-desk-lamp.jpg",
        href: "#office",
      },
      {
        id: "col-3",
        title: "Soft Living",
        subtitle: "Linen & concrete accents",
        imageUrl: "/products/linen-throw.jpg",
        href: "#living",
      },
      {
        id: "col-4",
        title: "Carry & Knitwear",
        subtitle: "Everyday travel goods",
        imageUrl: "/products/canvas-weekender.jpg",
        href: "#carry",
      },
    ],
  },
  featuredProducts: {
    enabled: true,
    heading: "Featured Objects",
    displayCount: 4,
    selectedProductIds: [
      "prod-1",
      "prod-2",
      "prod-3",
      "prod-4",
      "prod-6",
      "prod-7",
    ],
  },
  promoStats: {
    enabled: true,
    badge: "Studio Craftsmanship",
    heading: "Designed to live with, built to last decades",
    subheading:
      "Every piece is prototyped in small runs with independent ceramicists, woodworkers, and textile mills.",
    stats: [
      { id: "stat-1", value: 14800, suffix: "+", label: "Homes Styled" },
      { id: "stat-2", value: 98, suffix: "%", label: "Five-Star Reviews" },
      { id: "stat-3", value: 48, suffix: "h", label: "Studio Dispatch" },
    ],
  },
  testimonials: {
    enabled: true,
    heading: "What Customers Say",
    items: [
      {
        id: "test-1",
        author: "Elena Vance",
        role: "Interior Architect",
        quote:
          "The ceramic pour-over and brass lamp transformed our studio kitchen—every detail feels intentional and tactile.",
        rating: 5,
      },
      {
        id: "test-2",
        author: "Marcus Chen",
        role: "Product Designer",
        quote:
          "Packaging, finish quality, and fast delivery are unmatched. Easily my favorite store for thoughtful desk pieces.",
        rating: 5,
      },
      {
        id: "test-3",
        author: "Nadia Al-Mansoor",
        role: "Creative Director",
        quote:
          "The organic linen throw and stoneware espresso cups look like gallery pieces while feeling warm and lived-in.",
        rating: 5,
      },
    ],
  },
  newsletter: {
    enabled: true,
    heading: "Join the seasonal journal",
    subheading:
      "Early access to numbered ceramic drops, studio essays, and private member editions.",
    buttonText: "Subscribe",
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
  sectionOrder: [
    "hero",
    "uspBar",
    "collections",
    "featuredProducts",
    "promoStats",
    "testimonials",
    "newsletter",
  ],
};

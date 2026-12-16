export type SectionId =
  | "hero"
  | "uspBar"
  | "collections"
  | "featuredProducts"
  | "promoStats"
  | "testimonials"
  | "newsletter";

export type DeviceMode = "desktop" | "mobile";
export type FontKey =
  | "inter"
  | "poppins"
  | "playfair"
  | "dm-sans"
  | "space-grotesk"
  | "lora";
export type SocialPlatform =
  | "facebook"
  | "instagram"
  | "x"
  | "youtube"
  | "linkedin"
  | "tiktok";
export type StoreColorMode = "light" | "dark";
export type FontScale = "sm" | "md" | "lg";
export type BorderRadiusStyle = "sharp" | "rounded" | "pill";
export type ButtonStyle = "solid" | "outline" | "pill";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  platform: SocialPlatform;
  url: string;
  enabled: boolean;
}

export interface GeneralSettings {
  storeName: string;
  primaryColor: string;
  secondaryColor: string;
  font: FontKey;
  colorMode: StoreColorMode;
  fontScale: FontScale;
  borderRadius: BorderRadiusStyle;
  buttonStyle: ButtonStyle;
}

export interface HeaderSettings {
  logoUrl: string;
  navItems: NavItem[];
  showAnnouncementBar: boolean;
  announcementText: string;
}

export interface HeroSlide {
  id: string;
  heading: string;
  subheading: string;
  backgroundImageUrl: string;
  buttonText: string;
  buttonUrl: string;
}

export interface HeroSettings {
  enabled: boolean;
  mode: "single" | "carousel";
  autoplay: boolean;
  heading: string;
  subheading: string;
  backgroundImageUrl: string;
  buttonText: string;
  buttonUrl: string;
  extraSlides: HeroSlide[];
}

export interface FeaturedProductsSettings {
  enabled: boolean;
  heading: string;
  displayCount: number;
  selectedProductIds: string[];
}

export interface UspItem {
  id: string;
  title: string;
  description: string;
}

export interface UspBarSettings {
  enabled: boolean;
  items: UspItem[];
}

export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  href: string;
}

export interface CollectionsSettings {
  enabled: boolean;
  heading: string;
  items: CollectionItem[];
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  quote: string;
  rating: number;
}

export interface TestimonialsSettings {
  enabled: boolean;
  heading: string;
  items: TestimonialItem[];
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface PromoStatsSettings {
  enabled: boolean;
  badge: string;
  heading: string;
  subheading: string;
  stats: StatItem[];
}

export interface NewsletterSettings {
  enabled: boolean;
  heading: string;
  subheading: string;
  buttonText: string;
}

export interface FooterSettings {
  description: string;
  socialLinks: SocialLink[];
  copyrightText: string;
}

export interface ThemeConfig {
  version: 1;
  general: GeneralSettings;
  header: HeaderSettings;
  hero: HeroSettings;
  uspBar: UspBarSettings;
  collections: CollectionsSettings;
  featuredProducts: FeaturedProductsSettings;
  promoStats: PromoStatsSettings;
  testimonials: TestimonialsSettings;
  newsletter: NewsletterSettings;
  footer: FooterSettings;
  sectionOrder: SectionId[];
}

export type SectionKey = Exclude<keyof ThemeConfig, "version" | "sectionOrder">;
export type CustomizerTabId =
  | "tests"
  | "general"
  | "header"
  | "hero"
  | "featuredProducts"
  | "footer"
  | "layout";

export type SectionId = "hero" | "featuredProducts";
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

export interface HeroSettings {
  enabled: boolean;
  heading: string;
  subheading: string;
  backgroundImageUrl: string;
  buttonText: string;
  buttonUrl: string;
}

export interface FeaturedProductsSettings {
  enabled: boolean;
  heading: string;
  displayCount: number;
  selectedProductIds: string[];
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
  featuredProducts: FeaturedProductsSettings;
  footer: FooterSettings;
  sectionOrder: SectionId[];
}

export type SectionKey = Exclude<keyof ThemeConfig, "version" | "sectionOrder">;
export type CustomizerTabId = SectionKey | "layout";


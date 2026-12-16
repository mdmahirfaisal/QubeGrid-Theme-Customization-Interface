import type { CustomizerTabId } from "@/types/theme-config";

export type LiveTestStatus = "pending" | "running" | "passed" | "failed";

export interface LiveTestStep {
  id: string;
  label: string;
  tab: CustomizerTabId;
  status: LiveTestStatus;
  detail?: string;
  durationMs?: number;
}

export interface SpeedPreset {
  id: string;
  label: string;
  delayMs: number;
}

export const SPEED_PRESETS: SpeedPreset[] = [
  { id: "very-fast", label: "Very Fast", delayMs: 250 },
  { id: "fast", label: "Fast", delayMs: 500 },
  { id: "normal", label: "Normal", delayMs: 900 },
  { id: "slow", label: "Slow", delayMs: 1400 },
  { id: "very-slow", label: "Very Slow", delayMs: 2200 },
];

export const INITIAL_LIVE_TEST_STEPS: Omit<LiveTestStep, "status">[] = [
  { id: "general-presets", label: "General: Click Theme Presets", tab: "general" },
  { id: "general-identity", label: "General: Store name & typography select", tab: "general" },
  { id: "general-colors", label: "General: Color popover swatches & hex", tab: "general" },
  { id: "general-style", label: "General: Dark mode, scale, radius & buttons", tab: "general" },
  { id: "header-brand", label: "Header: Logo URL fallback & announcement", tab: "header" },
  { id: "header-nav", label: "Header: Add, reorder & remove nav item", tab: "header" },
  { id: "hero-carousel", label: "Hero: Slide buttons, mode & enable switch", tab: "hero" },
  { id: "hero-content", label: "Hero: Edit heading, CTA text & live preview", tab: "hero" },
  { id: "products-picker", label: "Products: Heading, search & checkbox picker", tab: "featuredProducts" },
  { id: "products-cart-popup", label: "Products: Add to cart & Cart popup qty", tab: "featuredProducts" },
  { id: "store-popups-nav", label: "Storefront: Search, Account & smooth nav scroll", tab: "general" },
  { id: "footer-socials", label: "Footer: Copyright & social channel toggles", tab: "footer" },
  { id: "layout-extras", label: "Layout: Section toggle & newsletter signup", tab: "layout" },
  { id: "layout-reorder", label: "Layout: Reorder storefront body sections", tab: "layout" },
  { id: "preview-mobile", label: "Preview: Mobile 390px toggle & hamburger menu", tab: "layout" },
  { id: "history-undo", label: "History: Toolbar Undo / Redo buttons", tab: "tests" },
];

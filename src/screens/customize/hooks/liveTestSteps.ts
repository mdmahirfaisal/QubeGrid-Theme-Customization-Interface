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

export const INITIAL_LIVE_TEST_STEPS: Omit<LiveTestStep, "status">[] = [
  { id: "general-name", label: "General: Store name live sync", tab: "general" },
  { id: "general-colors", label: "General: Scoped --sf-* CSS color tokens", tab: "general" },
  { id: "general-dark-scale", label: "General: Storefront dark mode & font scale", tab: "general" },
  { id: "general-preset", label: "General: One-click theme preset", tab: "general" },
  { id: "header-announce", label: "Header: Announcement bar copy & toggle", tab: "header" },
  { id: "header-nav", label: "Header: Add & remove navigation link", tab: "header" },
  { id: "hero-carousel", label: "Hero: Carousel slide switch & visibility", tab: "hero" },
  { id: "products-grid", label: "Products: Heading & display count slice", tab: "featuredProducts" },
  { id: "products-cart", label: "Products: Add to cart NumberFlow counter", tab: "featuredProducts" },
  { id: "footer-social", label: "Footer: Copyright & social toggle", tab: "footer" },
  { id: "layout-reorder", label: "Layout: Section toggle & live reordering", tab: "layout" },
  { id: "preview-mobile", label: "Preview: Mobile 390px container reflow", tab: "layout" },
  { id: "preview-links", label: "Preview: Inert PreviewLink safety guard", tab: "general" },
  { id: "history-restore", label: "History: Undo/Redo & snapshot restore", tab: "tests" },
];


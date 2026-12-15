"use client";

import {
  Footprints,
  LayoutGrid,
  LayoutPanelTop,
  Palette,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import type { ComponentType } from "react";
import { cn } from "@/lib/utils";
import type { CustomizerTabId } from "@/types/theme-config";

export interface PanelTabItem {
  id: CustomizerTabId;
  label: string;
  icon: ComponentType<{ className?: string }>;
}

export const BASE_PANEL_TABS: PanelTabItem[] = [
  { id: "general", label: "General", icon: Palette },
  { id: "header", label: "Header", icon: LayoutPanelTop },
  { id: "hero", label: "Hero", icon: Sparkles },
  { id: "featuredProducts", label: "Products", icon: ShoppingBag },
  { id: "footer", label: "Footer", icon: Footprints },
];

export const LAYOUT_PANEL_TAB: PanelTabItem = {
  id: "layout",
  label: "Layout",
  icon: LayoutGrid,
};

interface PanelTabsProps {
  activeTab: CustomizerTabId;
  onSelect: (tab: CustomizerTabId) => void;
  showLayoutTab?: boolean;
}

export function PanelTabs({
  activeTab,
  onSelect,
  showLayoutTab = false,
}: PanelTabsProps) {
  const tabs = showLayoutTab
    ? [...BASE_PANEL_TABS, LAYOUT_PANEL_TAB]
    : BASE_PANEL_TABS;

  return (
    <nav
      aria-label="Theme customization sections"
      className={cn(
        "grid gap-1 border-b border-border bg-muted/30 p-2",
        showLayoutTab ? "grid-cols-6" : "grid-cols-5"
      )}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelect(tab.id)}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex flex-col items-center justify-center gap-1 rounded-md px-1.5 py-2 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isActive
                ? "bg-background text-foreground shadow-xs ring-1 ring-border"
                : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="truncate">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}


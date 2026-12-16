"use client";

import {
  FlaskConical,
  Footprints,
  LayoutGrid,
  LayoutPanelTop,
  Palette,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import type { ComponentType } from "react";
import { cn } from "@/lib/utils";
import type { CustomizerTabId } from "@/types/theme-config";

export interface PanelTabItem {
  id: CustomizerTabId;
  label: string;
  icon: ComponentType<{ className?: string }>;
}

export const AUTO_TEST_TAB: PanelTabItem = {
  id: "tests",
  label: "Auto Test",
  icon: FlaskConical,
};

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
  const tabs: PanelTabItem[] = [
    AUTO_TEST_TAB,
    ...BASE_PANEL_TABS,
    ...(showLayoutTab ? [LAYOUT_PANEL_TAB] : []),
  ];

  return (
    <nav
      aria-label="Theme customization sections"
      className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-border bg-muted/30 p-1.5"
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
              "relative flex min-w-[56px] flex-1 flex-col items-center justify-center gap-1 rounded-md px-1.5 py-2 text-[10px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-[11px]",
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
            )}
          >
            {isActive ? (
              <motion.span
                layoutId="panel-tab-indicator"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-md bg-background shadow-xs ring-1 ring-border"
              />
            ) : null}
            <Icon
              className={cn(
                "relative z-10 h-4 w-4 shrink-0",
                tab.id === "tests" && isActive && "text-indigo-600 dark:text-indigo-400"
              )}
            />
            <span className="relative z-10 truncate">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

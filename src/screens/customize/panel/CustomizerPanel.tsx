"use client";

import { RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import type { CustomizerTabId } from "@/types/theme-config";
import { PanelTabs } from "./PanelTabs";

interface CustomizerPanelProps {
  activeTab: CustomizerTabId;
  onTabChange: (tab: CustomizerTabId) => void;
  showLayoutTab?: boolean;
  onResetClick?: () => void;
  renderTabContent: (tab: CustomizerTabId) => ReactNode;
}

export function CustomizerPanel({
  activeTab,
  onTabChange,
  showLayoutTab = false,
  onResetClick,
  renderTabContent,
}: CustomizerPanelProps) {
  return (
    <aside className="flex h-full min-h-0 w-full flex-col border-r border-border bg-background lg:w-[440px] lg:shrink-0">
      <PanelTabs
        activeTab={activeTab}
        onSelect={onTabChange}
        showLayoutTab={showLayoutTab}
      />

      <div className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="space-y-4"
          >
            {renderTabContent(activeTab)}
          </motion.div>
        </AnimatePresence>
      </div>

      <footer className="flex shrink-0 items-center justify-between gap-2 border-t border-border bg-muted/20 px-3 py-2.5 sm:px-4">
        <span className="truncate text-[11px] text-muted-foreground">
          Draft auto-saved locally
        </span>
        {onResetClick ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onResetClick}
            className="h-7 shrink-0 gap-1.5 px-2.5 text-xs text-muted-foreground hover:text-destructive"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to defaults
          </Button>
        ) : null}
      </footer>
    </aside>
  );
}

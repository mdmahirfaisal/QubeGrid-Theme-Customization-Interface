"use client";

import { Eye, SlidersHorizontal } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { MobilePaneView } from "../hooks/usePreviewDevice";

interface MobileViewSwitcherProps {
  view: MobilePaneView;
  onChange: (view: MobilePaneView) => void;
}

const VIEWS: { id: MobilePaneView; label: string; aria: string }[] = [
  { id: "edit", label: "Edit", aria: "Edit panel" },
  { id: "preview", label: "Preview", aria: "Live preview" },
];

export function MobileViewSwitcher({
  view,
  onChange,
}: MobileViewSwitcherProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Switch editor or preview"
      className="inline-flex items-center rounded-lg border border-border bg-muted/70 p-0.5 lg:hidden"
    >
      {VIEWS.map((item) => {
        const isActive = view === item.id;
        const Icon = item.id === "edit" ? SlidersHorizontal : Eye;

        return (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={item.aria}
            onClick={() => onChange(item.id)}
            className={cn(
              "relative inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isActive
                ? "text-foreground"
                : "text-foreground/75 hover:text-foreground"
            )}
          >
            {isActive ? (
              <motion.span
                layoutId="mobile-view-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-md bg-background shadow-xs ring-1 ring-border"
              />
            ) : null}
            <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
            <span className="relative z-10">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

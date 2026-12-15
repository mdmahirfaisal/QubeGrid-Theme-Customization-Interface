"use client";

import { Eye, SlidersHorizontal } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { MobilePaneView } from "../hooks/usePreviewDevice";

interface MobileViewSwitcherProps {
  view: MobilePaneView;
  onChange: (view: MobilePaneView) => void;
}

export function MobileViewSwitcher({
  view,
  onChange,
}: MobileViewSwitcherProps) {
  return (
    <ToggleGroup
      type="single"
      value={view}
      onValueChange={(next) => {
        if (next === "edit" || next === "preview") {
          onChange(next);
        }
      }}
      className="rounded-lg border border-border bg-muted/60 p-0.5 lg:hidden"
      aria-label="Switch editor or preview"
    >
      <ToggleGroupItem
        value="edit"
        aria-label="Edit panel"
        className="h-7 gap-1.5 rounded-md px-2.5 text-xs data-[state=on]:bg-background data-[state=on]:shadow-xs"
      >
        <SlidersHorizontal className="h-3.5 w-3.5" />
        <span>Edit</span>
      </ToggleGroupItem>
      <ToggleGroupItem
        value="preview"
        aria-label="Live preview"
        className="h-7 gap-1.5 rounded-md px-2.5 text-xs data-[state=on]:bg-background data-[state=on]:shadow-xs"
      >
        <Eye className="h-3.5 w-3.5" />
        <span>Preview</span>
      </ToggleGroupItem>
    </ToggleGroup>
  );
}


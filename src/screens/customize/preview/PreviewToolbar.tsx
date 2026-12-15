"use client";

import { Monitor, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { DeviceMode } from "@/types/theme-config";

interface PreviewToolbarProps {
  device: DeviceMode;
}

export function PreviewToolbar({ device }: PreviewToolbarProps) {
  const isMobile = device === "mobile";

  return (
    <div className="flex shrink-0 items-center justify-between border-b border-border/70 bg-background/80 px-4 py-2 text-xs backdrop-blur-xs">
      <div className="flex items-center gap-2 text-muted-foreground">
        {isMobile ? (
          <Smartphone className="h-3.5 w-3.5" />
        ) : (
          <Monitor className="h-3.5 w-3.5" />
        )}
        <span className="font-medium text-foreground">
          {isMobile ? "Mobile Preview" : "Desktop Preview"}
        </span>
        <span className="text-muted-foreground/80">
          {isMobile ? "390px viewport" : "Fluid 100% width"}
        </span>
      </div>

      <Badge variant="outline" className="gap-1.5 font-normal">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        Live Sync
      </Badge>
    </div>
  );
}


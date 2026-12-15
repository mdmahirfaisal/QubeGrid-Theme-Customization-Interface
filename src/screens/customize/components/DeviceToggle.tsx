"use client";

import { Monitor, Smartphone } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { DeviceMode } from "@/types/theme-config";

interface DeviceToggleProps {
  device: DeviceMode;
  onChange: (device: DeviceMode) => void;
}

export function DeviceToggle({ device, onChange }: DeviceToggleProps) {
  return (
    <ToggleGroup
      type="single"
      value={device}
      onValueChange={(value) => {
        if (value === "desktop" || value === "mobile") {
          onChange(value);
        }
      }}
      className="rounded-lg border border-border bg-muted/60 p-0.5"
      aria-label="Preview device mode"
    >
      <Tooltip>
        <TooltipTrigger asChild>
          <ToggleGroupItem
            value="desktop"
            aria-label="Desktop preview"
            className="h-7 gap-1.5 rounded-md px-2.5 text-xs data-[state=on]:bg-background data-[state=on]:shadow-xs"
          >
            <Monitor className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Desktop</span>
          </ToggleGroupItem>
        </TooltipTrigger>
        <TooltipContent>Desktop preview (full width)</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <ToggleGroupItem
            value="mobile"
            aria-label="Mobile preview"
            className="h-7 gap-1.5 rounded-md px-2.5 text-xs data-[state=on]:bg-background data-[state=on]:shadow-xs"
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Mobile</span>
          </ToggleGroupItem>
        </TooltipTrigger>
        <TooltipContent>Mobile preview (390px)</TooltipContent>
      </Tooltip>
    </ToggleGroup>
  );
}


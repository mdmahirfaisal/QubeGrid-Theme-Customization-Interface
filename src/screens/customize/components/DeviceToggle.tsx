"use client";

import { Monitor, Smartphone } from "lucide-react";
import { motion } from "motion/react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import type { DeviceMode } from "@/types/theme-config";

interface DeviceToggleProps {
  device: DeviceMode;
  onChange: (device: DeviceMode) => void;
}

const MODES: { id: DeviceMode; label: string; aria: string; hint: string }[] = [
  {
    id: "desktop",
    label: "Desktop",
    aria: "Desktop preview",
    hint: "Desktop preview (full width)",
  },
  {
    id: "mobile",
    label: "Mobile",
    aria: "Mobile preview",
    hint: "Mobile preview (390px)",
  },
];

export function DeviceToggle({ device, onChange }: DeviceToggleProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Preview device mode"
      className="inline-flex items-center rounded-lg border border-border bg-muted/70 p-0.5"
    >
      {MODES.map((item) => {
        const isActive = device === item.id;
        const Icon = item.id === "desktop" ? Monitor : Smartphone;

        return (
          <Tooltip key={item.id}>
            <TooltipTrigger asChild>
              <button
                type="button"
                role="radio"
                aria-checked={isActive}
                aria-label={item.aria}
                onClick={() => onChange(item.id)}
                className={cn(
                  "relative inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "text-white"
                    : "text-foreground/75 hover:text-foreground"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="device-toggle-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-indigo-600 shadow-xs"
                  />
                ) : null}
                <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                <span className="relative z-10">{item.label}</span>
              </button>
            </TooltipTrigger>
            <TooltipContent>{item.hint}</TooltipContent>
          </Tooltip>
        );
      })}
    </div>
  );
}

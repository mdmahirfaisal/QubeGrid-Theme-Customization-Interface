"use client";

import { Check, Moon, Sun } from "lucide-react";
import { THEME_PRESETS, type ThemePreset } from "@/data/presets";
import { cn } from "@/lib/utils";
import type { GeneralSettings } from "@/types/theme-config";

interface PresetPickerProps {
  currentGeneral: GeneralSettings;
  onSelect: (preset: ThemePreset) => void;
}

export function PresetPicker({ currentGeneral, onSelect }: PresetPickerProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {THEME_PRESETS.map((preset) => {
        const isActive =
          currentGeneral.primaryColor.toLowerCase() ===
            preset.general.primaryColor?.toLowerCase() &&
          currentGeneral.secondaryColor.toLowerCase() ===
            preset.general.secondaryColor?.toLowerCase() &&
          currentGeneral.colorMode === preset.general.colorMode &&
          currentGeneral.font === preset.general.font;

        return (
          <button
            key={preset.id}
            type="button"
            onClick={() => onSelect(preset)}
            className={cn(
              "group flex flex-col items-start gap-1.5 rounded-lg border p-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isActive
                ? "border-indigo-500 bg-indigo-500/8"
                : "border-border hover:bg-muted/60"
            )}
          >
            <div className="flex w-full items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/15"
                  style={{ backgroundColor: preset.general.primaryColor }}
                />
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/15"
                  style={{ backgroundColor: preset.general.secondaryColor }}
                />
                {preset.general.colorMode === "dark" ? (
                  <Moon className="ml-0.5 h-3 w-3 text-muted-foreground" />
                ) : (
                  <Sun className="ml-0.5 h-3 w-3 text-muted-foreground" />
                )}
              </div>
              {isActive ? (
                <Check className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              ) : null}
            </div>

            <div>
              <p className="text-xs font-medium leading-tight text-foreground">
                {preset.name}
              </p>
              <p className="text-[11px] text-foreground/75">
                {preset.description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}


"use client";

import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { normalizeHex } from "@/lib/color";
import { FieldShell } from "../FieldShell";

const DEFAULT_SWATCHES = [
  "#18181b",
  "#4f46e5",
  "#0f766e",
  "#be123c",
  "#b45309",
  "#1d4ed8",
  "#0369a1",
  "#4338ca",
];

interface ColorFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  presets?: string[];
  helperText?: string;
  error?: string;
}

export function ColorField({
  id,
  label,
  value,
  onChange,
  presets = DEFAULT_SWATCHES,
  helperText,
  error,
}: ColorFieldProps) {
  const safeColor = normalizeHex(value, "#18181b");

  return (
    <FieldShell id={id} label={label} helperText={helperText} error={error}>
      <div className="flex items-center gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label={`Pick ${label}`}
              className="h-9 w-11 shrink-0 rounded-md border border-input shadow-xs transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{ backgroundColor: safeColor }}
            />
          </PopoverTrigger>
          <PopoverContent align="start" className="w-60 space-y-3 p-3">
            <div className="flex items-center gap-2">
              <input
                type="color"
                aria-label={`${label} native color picker`}
                value={safeColor}
                onChange={(e) => onChange(e.target.value)}
                className="h-9 w-10 cursor-pointer rounded border border-border bg-transparent p-0.5"
              />
              <Input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="#4f46e5"
                className="h-9 font-mono text-xs"
              />
            </div>

            <div className="grid grid-cols-8 gap-1.5">
              {presets.map((swatch) => (
                <button
                  key={swatch}
                  type="button"
                  aria-label={`Select preset ${swatch}`}
                  onClick={() => onChange(swatch)}
                  className="h-6 w-6 rounded-md border border-black/15 transition-transform hover:scale-110"
                  style={{ backgroundColor: swatch }}
                />
              ))}
            </div>
          </PopoverContent>
        </Popover>

        <Input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#4f46e5"
          aria-invalid={Boolean(error)}
          className="h-9 font-mono text-xs"
        />
      </div>
    </FieldShell>
  );
}


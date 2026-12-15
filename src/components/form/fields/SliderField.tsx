"use client";

import { Slider } from "@/components/ui/slider";
import { FieldShell } from "../FieldShell";

interface SliderFieldProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  helperText?: string;
}

export function SliderField({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  helperText,
}: SliderFieldProps) {
  const safeMax = Math.max(min, max);
  const clampedValue = Math.min(Math.max(value, min), safeMax);
  const isDisabled = safeMax <= min;

  return (
    <FieldShell id={id} label={label} helperText={helperText}>
      <div className="flex items-center gap-3 pt-1">
        <Slider
          id={id}
          value={[clampedValue]}
          min={min}
          max={safeMax}
          step={step}
          disabled={isDisabled}
          onValueChange={(vals) => {
            if (typeof vals[0] === "number") {
              onChange(vals[0]);
            }
          }}
          className="flex-1"
        />
        <span className="w-8 text-right font-mono text-xs font-medium text-muted-foreground">
          {clampedValue}
        </span>
      </div>
    </FieldShell>
  );
}


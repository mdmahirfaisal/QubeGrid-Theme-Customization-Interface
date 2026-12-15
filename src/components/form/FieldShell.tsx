"use client";

import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FieldShellProps {
  id: string;
  label: string;
  helperText?: string;
  error?: string;
  horizontal?: boolean;
  children: ReactNode;
}

export function FieldShell({
  id,
  label,
  helperText,
  error,
  horizontal = false,
  children,
}: FieldShellProps) {
  return (
    <div className="space-y-1.5">
      <div
        className={cn(
          horizontal
            ? "flex items-center justify-between gap-3"
            : "space-y-1.5"
        )}
      >
        <Label
          htmlFor={id}
          className="text-xs font-medium text-foreground/90"
        >
          {label}
        </Label>
        {children}
      </div>

      {error ? (
        <p className="text-[11px] font-medium text-destructive">{error}</p>
      ) : helperText ? (
        <p className="text-[11px] text-muted-foreground">{helperText}</p>
      ) : null}
    </div>
  );
}


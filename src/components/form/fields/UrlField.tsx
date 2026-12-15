"use client";

import { Link2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { FieldShell } from "../FieldShell";

interface UrlFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  error?: string;
}

export function UrlField({
  id,
  label,
  value,
  onChange,
  placeholder = "https://example.com or #section",
  helperText,
  error,
}: UrlFieldProps) {
  return (
    <FieldShell id={id} label={label} helperText={helperText} error={error}>
      <div className="relative">
        <Link2 className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          id={id}
          type="text"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          className="h-9 pl-8 text-sm font-mono text-xs"
        />
      </div>
    </FieldShell>
  );
}


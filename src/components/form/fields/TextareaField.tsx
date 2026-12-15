"use client";

import { Textarea } from "@/components/ui/textarea";
import { FieldShell } from "../FieldShell";

interface TextareaFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  error?: string;
  rows?: number;
  maxLength?: number;
}

export function TextareaField({
  id,
  label,
  value,
  onChange,
  placeholder,
  helperText,
  error,
  rows = 3,
  maxLength,
}: TextareaFieldProps) {
  return (
    <FieldShell id={id} label={label} helperText={helperText} error={error}>
      <Textarea
        id={id}
        value={value}
        rows={rows}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        className="resize-none text-sm"
      />
    </FieldShell>
  );
}


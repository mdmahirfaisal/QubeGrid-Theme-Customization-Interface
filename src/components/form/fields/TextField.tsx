"use client";

import { Input } from "@/components/ui/input";
import { FieldShell } from "../FieldShell";

interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  error?: string;
  maxLength?: number;
}

export function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  helperText,
  error,
  maxLength,
}: TextFieldProps) {
  return (
    <FieldShell id={id} label={label} helperText={helperText} error={error}>
      <Input
        id={id}
        type="text"
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        className="h-9 text-sm"
      />
    </FieldShell>
  );
}


"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { SelectOption } from "@/types/form-schema";
import { FieldShell } from "../FieldShell";

interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  helperText?: string;
  error?: string;
}

export function SelectField({
  id,
  label,
  value,
  options,
  onChange,
  helperText,
  error,
}: SelectFieldProps) {
  return (
    <FieldShell id={id} label={label} helperText={helperText} error={error}>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="h-9 w-full text-sm">
          <SelectValue placeholder="Choose an option" />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem
              key={opt.value}
              value={opt.value}
              style={
                opt.fontCssVar
                  ? { fontFamily: `${opt.fontCssVar}, sans-serif` }
                  : undefined
              }
            >
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FieldShell>
  );
}


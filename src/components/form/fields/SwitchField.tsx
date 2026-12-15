"use client";

import { Switch } from "@/components/ui/switch";
import { FieldShell } from "../FieldShell";

interface SwitchFieldProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  helperText?: string;
}

export function SwitchField({
  id,
  label,
  checked,
  onChange,
  helperText,
}: SwitchFieldProps) {
  return (
    <FieldShell id={id} label={label} helperText={helperText} horizontal>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </FieldShell>
  );
}


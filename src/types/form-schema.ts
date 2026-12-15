import type { ReactNode } from "react";
import type { SectionKey } from "./theme-config";

export interface SelectOption {
  label: string;
  value: string;
  fontCssVar?: string;
}

export interface BaseFieldSchema<TKey extends SectionKey = SectionKey> {
  name: string;
  label: string;
  helperText?: string;
  placeholder?: string;
  section: TKey;
  coalesce?: boolean;
  validate?: (value: unknown) => string | undefined;
}

export interface TextFieldSchema<TKey extends SectionKey = SectionKey>
  extends BaseFieldSchema<TKey> {
  type: "text" | "textarea" | "url" | "image";
  maxLength?: number;
  rows?: number;
}

export interface ColorFieldSchema<TKey extends SectionKey = SectionKey>
  extends BaseFieldSchema<TKey> {
  type: "color";
  presets?: string[];
}

export interface SelectFieldSchema<TKey extends SectionKey = SectionKey>
  extends BaseFieldSchema<TKey> {
  type: "select";
  options: SelectOption[];
}

export interface SwitchFieldSchema<TKey extends SectionKey = SectionKey>
  extends BaseFieldSchema<TKey> {
  type: "switch";
}

export interface SliderFieldSchema<TKey extends SectionKey = SectionKey>
  extends BaseFieldSchema<TKey> {
  type: "slider";
  min: number;
  max: number;
  step?: number;
}

export interface CustomFieldSchema<TKey extends SectionKey = SectionKey>
  extends BaseFieldSchema<TKey> {
  type: "custom";
  render: () => ReactNode;
}

export type FieldSchema<TKey extends SectionKey = SectionKey> =
  | TextFieldSchema<TKey>
  | ColorFieldSchema<TKey>
  | SelectFieldSchema<TKey>
  | SwitchFieldSchema<TKey>
  | SliderFieldSchema<TKey>
  | CustomFieldSchema<TKey>;


"use client";

import { Fragment } from "react";
import { useSectionConfig, useThemeActions } from "@/store/theme-config/hooks";
import type { FieldSchema } from "@/types/form-schema";
import type { SectionKey, ThemeConfig } from "@/types/theme-config";
import { ColorField } from "./fields/ColorField";
import { ImageField } from "./fields/ImageField";
import { SelectField } from "./fields/SelectField";
import { SliderField } from "./fields/SliderField";
import { SwitchField } from "./fields/SwitchField";
import { TextareaField } from "./fields/TextareaField";
import { TextField } from "./fields/TextField";
import { UrlField } from "./fields/UrlField";

interface DynamicFormProps<K extends SectionKey> {
  section: K;
  fields: FieldSchema<K>[];
}

export function DynamicForm<K extends SectionKey>({
  section,
  fields,
}: DynamicFormProps<K>) {
  const slice = useSectionConfig(section) as unknown as Record<string, unknown>;
  const { updateSection } = useThemeActions();

  const handleChange = (
    field: FieldSchema<K>,
    nextValue: unknown
  ) => {
    const patch = {
      [field.name]: nextValue,
    } as Partial<ThemeConfig[K]>;
    const coalesceKey = field.coalesce
      ? `${section}.${field.name}`
      : undefined;
    updateSection(section, patch, coalesceKey);
  };

  return (
    <div className="space-y-4">
      {fields.map((field) => {
        if (field.type === "custom") {
          return (
            <Fragment key={`${section}.${field.name}`}>
              {field.render()}
            </Fragment>
          );
        }

        const id = `${section}-${field.name}`;
        const rawValue = slice[field.name];
        const error = field.validate?.(rawValue);

        switch (field.type) {
          case "text":
            return (
              <TextField
                key={id}
                id={id}
                label={field.label}
                value={typeof rawValue === "string" ? rawValue : ""}
                placeholder={field.placeholder}
                helperText={field.helperText}
                maxLength={field.maxLength}
                error={error}
                onChange={(val) => handleChange(field, val)}
              />
            );
          case "textarea":
            return (
              <TextareaField
                key={id}
                id={id}
                label={field.label}
                value={typeof rawValue === "string" ? rawValue : ""}
                placeholder={field.placeholder}
                helperText={field.helperText}
                rows={field.rows}
                maxLength={field.maxLength}
                error={error}
                onChange={(val) => handleChange(field, val)}
              />
            );
          case "url":
            return (
              <UrlField
                key={id}
                id={id}
                label={field.label}
                value={typeof rawValue === "string" ? rawValue : ""}
                placeholder={field.placeholder}
                helperText={field.helperText}
                error={error}
                onChange={(val) => handleChange(field, val)}
              />
            );
          case "image":
            return (
              <ImageField
                key={id}
                id={id}
                label={field.label}
                value={typeof rawValue === "string" ? rawValue : ""}
                placeholder={field.placeholder}
                helperText={field.helperText}
                error={error}
                onChange={(val) => handleChange(field, val)}
              />
            );
          case "color":
            return (
              <ColorField
                key={id}
                id={id}
                label={field.label}
                value={typeof rawValue === "string" ? rawValue : "#18181b"}
                presets={field.presets}
                helperText={field.helperText}
                error={error}
                onChange={(val) => handleChange(field, val)}
              />
            );
          case "select":
            return (
              <SelectField
                key={id}
                id={id}
                label={field.label}
                value={typeof rawValue === "string" ? rawValue : ""}
                options={field.options}
                helperText={field.helperText}
                error={error}
                onChange={(val) => handleChange(field, val)}
              />
            );
          case "switch":
            return (
              <SwitchField
                key={id}
                id={id}
                label={field.label}
                checked={Boolean(rawValue)}
                helperText={field.helperText}
                onChange={(val) => handleChange(field, val)}
              />
            );
          case "slider":
            return (
              <SliderField
                key={id}
                id={id}
                label={field.label}
                value={typeof rawValue === "number" ? rawValue : field.min}
                min={field.min}
                max={field.max}
                step={field.step}
                helperText={field.helperText}
                onChange={(val) => handleChange(field, val)}
              />
            );
        }
      })}
    </div>
  );
}


"use client";

import { SectionCard } from "@/components/common/SectionCard";
import { DynamicForm } from "@/components/form/DynamicForm";
import { PresetPicker } from "@/components/form/fields/PresetPicker";
import { useSectionConfig, useThemeActions } from "@/store/theme-config/hooks";
import {
  GENERAL_COLOR_FIELDS,
  GENERAL_IDENTITY_FIELDS,
  GENERAL_STYLE_FIELDS,
} from "../schemas/general.schema";

export function GeneralTab() {
  const general = useSectionConfig("general");
  const { applyPreset } = useThemeActions();

  return (
    <div className="space-y-4">
      <SectionCard
        title="Theme Presets"
        description="Apply a curated aesthetic in one click."
      >
        <PresetPicker
          currentGeneral={general}
          onSelect={(preset) => applyPreset(preset.general, preset.name)}
        />
      </SectionCard>

      <SectionCard
        title="Brand Identity"
        description="Configure store name and storefront typography."
      >
        <DynamicForm section="general" fields={GENERAL_IDENTITY_FIELDS} />
      </SectionCard>

      <SectionCard
        title="Color Scheme & Palette"
        description="Independent storefront light/dark mode with auto-contrast."
      >
        <DynamicForm section="general" fields={GENERAL_COLOR_FIELDS} />
      </SectionCard>

      <SectionCard
        title="Scale & Surface Shape"
        description="Tune type sizing, card radii, and button appearance."
      >
        <DynamicForm section="general" fields={GENERAL_STYLE_FIELDS} />
      </SectionCard>
    </div>
  );
}

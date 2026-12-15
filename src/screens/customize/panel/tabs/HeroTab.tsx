"use client";

import { SectionCard } from "@/components/common/SectionCard";
import { DynamicForm } from "@/components/form/DynamicForm";
import { useSectionConfig } from "@/store/theme-config/hooks";
import { HERO_CONTENT_FIELDS, HERO_VISIBILITY_FIELDS } from "../schemas/hero.schema";

export function HeroTab() {
  const hero = useSectionConfig("hero");

  return (
    <div className="space-y-4">
      <SectionCard
        title="Visibility"
        description="Toggle the hero banner on or off in the storefront."
      >
        <DynamicForm section="hero" fields={HERO_VISIBILITY_FIELDS} />
      </SectionCard>

      {hero.enabled ? (
        <SectionCard
          title="Hero Content"
          description="Customize banner copy, background visual, and CTA button."
        >
          <DynamicForm section="hero" fields={HERO_CONTENT_FIELDS} />
        </SectionCard>
      ) : null}
    </div>
  );
}


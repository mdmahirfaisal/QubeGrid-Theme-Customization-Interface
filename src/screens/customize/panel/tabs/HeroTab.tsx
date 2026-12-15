"use client";

import { SectionCard } from "@/components/common/SectionCard";
import { DynamicForm } from "@/components/form/DynamicForm";
import { TextField } from "@/components/form/fields/TextField";
import { useSectionConfig, useThemeActions } from "@/store/theme-config/hooks";
import { HERO_CONTENT_FIELDS, HERO_VISIBILITY_FIELDS } from "../schemas/hero.schema";

export function HeroTab() {
  const hero = useSectionConfig("hero");
  const { updateSection } = useThemeActions();

  const visibilityFields =
    hero.mode === "carousel"
      ? HERO_VISIBILITY_FIELDS
      : HERO_VISIBILITY_FIELDS.slice(0, 2);

  const secondSlide = hero.extraSlides[0];

  const updateSecondSlideHeading = (heading: string) => {
    if (!secondSlide) return;
    const nextSlides = hero.extraSlides.map((slide, idx) =>
      idx === 0 ? { ...slide, heading } : slide
    );
    updateSection("hero", { extraSlides: nextSlides }, "hero.extraSlide0.heading");
  };

  return (
    <div className="space-y-4">
      <SectionCard
        title="Hero Settings"
        description="Toggle visibility or switch between Single banner and Carousel."
      >
        <DynamicForm section="hero" fields={visibilityFields} />
      </SectionCard>

      {hero.enabled ? (
        <SectionCard
          title={hero.mode === "carousel" ? "Primary Slide (Slide 1)" : "Hero Content"}
          description="Customize banner copy, background visual, and CTA button."
        >
          <DynamicForm section="hero" fields={HERO_CONTENT_FIELDS} />
        </SectionCard>
      ) : null}

      {hero.enabled && hero.mode === "carousel" && secondSlide ? (
        <SectionCard
          title="Carousel Slide 2"
          description="Secondary banner shown in carousel rotation."
        >
          <TextField
            id="hero-slide-2-heading"
            label="Slide 2 heading"
            value={secondSlide.heading}
            maxLength={120}
            onChange={updateSecondSlideHeading}
          />
        </SectionCard>
      ) : null}
    </div>
  );
}

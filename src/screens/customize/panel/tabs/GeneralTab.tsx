"use client";

import { SectionCard } from "@/components/common/SectionCard";
import { DynamicForm } from "@/components/form/DynamicForm";
import {
  GENERAL_COLOR_FIELDS,
  GENERAL_IDENTITY_FIELDS,
} from "../schemas/general.schema";

export function GeneralTab() {
  return (
    <div className="space-y-4">
      <SectionCard
        title="Brand Identity"
        description="Configure store name and storefront typography."
      >
        <DynamicForm section="general" fields={GENERAL_IDENTITY_FIELDS} />
      </SectionCard>

      <SectionCard
        title="Theme Palette"
        description="Storefront colors update dynamically with automatic text contrast."
      >
        <DynamicForm section="general" fields={GENERAL_COLOR_FIELDS} />
      </SectionCard>
    </div>
  );
}


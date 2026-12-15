"use client";

import { SectionCard } from "@/components/common/SectionCard";
import { DynamicForm } from "@/components/form/DynamicForm";
import { NavItemsField } from "@/components/form/fields/NavItemsField";
import { useSectionConfig, useThemeActions } from "@/store/theme-config/hooks";
import {
  HEADER_ANNOUNCEMENT_FIELDS,
  HEADER_BRAND_FIELDS,
} from "../schemas/header.schema";

export function HeaderTab() {
  const header = useSectionConfig("header");
  const { updateSection } = useThemeActions();

  const announcementFields = header.showAnnouncementBar
    ? HEADER_ANNOUNCEMENT_FIELDS
    : HEADER_ANNOUNCEMENT_FIELDS.slice(0, 1);

  return (
    <div className="space-y-4">
      <SectionCard
        title="Logo & Branding"
        description="Upload or link a store logo, or use your store name."
      >
        <DynamicForm section="header" fields={HEADER_BRAND_FIELDS} />
      </SectionCard>

      <SectionCard
        title="Announcement Bar"
        description="Top promotional strip pinned above the navigation bar."
      >
        <DynamicForm section="header" fields={announcementFields} />
      </SectionCard>

      <SectionCard
        title="Navigation Menu"
        description="Add, edit, reorder, or remove up to 6 header links."
      >
        <NavItemsField
          items={header.navItems}
          onChange={(navItems, coalesceKey) =>
            updateSection("header", { navItems }, coalesceKey)
          }
        />
      </SectionCard>
    </div>
  );
}


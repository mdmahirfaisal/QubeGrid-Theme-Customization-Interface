"use client";

import { SectionCard } from "@/components/common/SectionCard";
import { DynamicForm } from "@/components/form/DynamicForm";
import { SocialLinksField } from "@/components/form/fields/SocialLinksField";
import { useSectionConfig, useThemeActions } from "@/store/theme-config/hooks";
import { FOOTER_COPY_FIELDS } from "../schemas/footer.schema";

export function FooterTab() {
  const footer = useSectionConfig("footer");
  const { updateSection } = useThemeActions();

  return (
    <div className="space-y-4">
      <SectionCard
        title="Footer Copy"
        description="Brand bio and copyright notice shown at the bottom."
      >
        <DynamicForm section="footer" fields={FOOTER_COPY_FIELDS} />
      </SectionCard>

      <SectionCard
        title="Social Channels"
        description="Toggle social links and set their destination URLs."
      >
        <SocialLinksField
          links={footer.socialLinks}
          onChange={(socialLinks, coalesceKey) =>
            updateSection("footer", { socialLinks }, coalesceKey)
          }
        />
      </SectionCard>
    </div>
  );
}


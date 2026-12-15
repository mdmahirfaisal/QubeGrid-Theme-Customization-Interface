"use client";

import { SectionCard } from "@/components/common/SectionCard";
import { DynamicForm } from "@/components/form/DynamicForm";
import { ProductPicker } from "@/components/form/fields/ProductPicker";
import { useSectionConfig, useThemeActions } from "@/store/theme-config/hooks";
import {
  buildFeaturedDisplayFields,
  FEATURED_VISIBILITY_FIELDS,
} from "../schemas/featured-products.schema";

export function FeaturedProductsTab() {
  const settings = useSectionConfig("featuredProducts");
  const { updateSection } = useThemeActions();

  const displayFields = buildFeaturedDisplayFields(
    settings.displayCount,
    settings.selectedProductIds.length
  );

  return (
    <div className="space-y-4">
      <SectionCard
        title="Visibility"
        description="Show or hide the featured products section."
      >
        <DynamicForm
          section="featuredProducts"
          fields={FEATURED_VISIBILITY_FIELDS}
        />
      </SectionCard>

      {settings.enabled ? (
        <>
          <SectionCard
            title="Display Settings"
            description="Control section title and visible item count."
          >
            <DynamicForm section="featuredProducts" fields={displayFields} />
          </SectionCard>

          <SectionCard
            title="Select Products"
            description="Pick products from the catalog in display order."
          >
            <ProductPicker
              selectedIds={settings.selectedProductIds}
              onChange={(selectedProductIds) =>
                updateSection("featuredProducts", { selectedProductIds })
              }
            />
          </SectionCard>
        </>
      ) : null}
    </div>
  );
}


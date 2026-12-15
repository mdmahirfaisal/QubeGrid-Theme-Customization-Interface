"use client";

import { SectionCard } from "@/components/common/SectionCard";
import { SwitchField } from "@/components/form/fields/SwitchField";
import { TextField } from "@/components/form/fields/TextField";
import { useThemeActions, useThemeConfig } from "@/store/theme-config/hooks";

export function SectionExtrasEditor() {
  const config = useThemeConfig();
  const { updateSection } = useThemeActions();

  return (
    <SectionCard
      title="Extended Section Controls"
      description="Toggle and customize boutique homepage sections."
    >
      <div className="space-y-4">
        <SwitchField
          id="extra-usp-enabled"
          label="Trust / USP Bar"
          checked={config.uspBar.enabled}
          helperText="Shipping, return policy, and craft guarantees."
          onChange={(enabled) => updateSection("uspBar", { enabled })}
        />

        <div className="space-y-2 border-t border-border pt-3">
          <SwitchField
            id="extra-collections-enabled"
            label="Collections Grid"
            checked={config.collections.enabled}
            onChange={(enabled) => updateSection("collections", { enabled })}
          />
          {config.collections.enabled ? (
            <TextField
              id="extra-collections-heading"
              label="Collections heading"
              value={config.collections.heading}
              maxLength={80}
              onChange={(heading) =>
                updateSection("collections", { heading }, "collections.heading")
              }
            />
          ) : null}
        </div>

        <div className="space-y-2 border-t border-border pt-3">
          <SwitchField
            id="extra-promo-enabled"
            label="Studio Metrics & Promo"
            checked={config.promoStats.enabled}
            onChange={(enabled) => updateSection("promoStats", { enabled })}
          />
          {config.promoStats.enabled ? (
            <TextField
              id="extra-promo-heading"
              label="Promo headline"
              value={config.promoStats.heading}
              maxLength={120}
              onChange={(heading) =>
                updateSection("promoStats", { heading }, "promoStats.heading")
              }
            />
          ) : null}
        </div>

        <div className="space-y-2 border-t border-border pt-3">
          <SwitchField
            id="extra-testimonials-enabled"
            label="Customer Testimonials"
            checked={config.testimonials.enabled}
            onChange={(enabled) => updateSection("testimonials", { enabled })}
          />
          {config.testimonials.enabled ? (
            <TextField
              id="extra-testimonials-heading"
              label="Testimonials heading"
              value={config.testimonials.heading}
              maxLength={80}
              onChange={(heading) =>
                updateSection(
                  "testimonials",
                  { heading },
                  "testimonials.heading"
                )
              }
            />
          ) : null}
        </div>

        <div className="space-y-2 border-t border-border pt-3">
          <SwitchField
            id="extra-newsletter-enabled"
            label="Newsletter Signup"
            checked={config.newsletter.enabled}
            onChange={(enabled) => updateSection("newsletter", { enabled })}
          />
          {config.newsletter.enabled ? (
            <TextField
              id="extra-newsletter-heading"
              label="Newsletter heading"
              value={config.newsletter.heading}
              maxLength={100}
              onChange={(heading) =>
                updateSection("newsletter", { heading }, "newsletter.heading")
              }
            />
          ) : null}
        </div>
      </div>
    </SectionCard>
  );
}


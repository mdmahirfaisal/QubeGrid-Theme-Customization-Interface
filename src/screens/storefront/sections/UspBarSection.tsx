"use client";

import { Award, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { memo } from "react";
import type { UspBarSettings } from "@/types/theme-config";

const USP_ICONS = [Truck, RotateCcw, Award, ShieldCheck];

interface UspBarSectionProps {
  settings: UspBarSettings;
}

export const UspBarSection = memo(function UspBarSection({
  settings,
}: UspBarSectionProps) {
  if (!settings.enabled || settings.items.length === 0) return null;

  return (
    <section
      id="guarantees"
      aria-label="Store guarantees"
      className="border-y border-sf-border bg-sf-surface"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-6 @sm:grid-cols-2 @xl:grid-cols-4 @lg:px-8">
        {settings.items.map((item, idx) => {
          const Icon = USP_ICONS[idx % USP_ICONS.length];
          return (
            <div key={item.id} className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--sf-radius)] bg-sf-surface-alt text-sf-secondary">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[calc(0.8125rem*var(--sf-scale))] font-semibold text-sf-fg">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[calc(0.75rem*var(--sf-scale))] text-sf-muted-fg">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
});


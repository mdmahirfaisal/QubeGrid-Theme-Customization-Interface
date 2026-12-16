"use client";

import NumberFlow from "@number-flow/react";
import { memo } from "react";
import type { PromoStatsSettings } from "@/types/theme-config";

interface PromoStatsSectionProps {
  settings: PromoStatsSettings;
}

export const PromoStatsSection = memo(function PromoStatsSection({
  settings,
}: PromoStatsSectionProps) {
  if (!settings.enabled) return null;

  return (
    <section
      id="craft"
      aria-label="Studio metrics"
      className="border-y border-sf-border bg-sf-surface py-12 @lg:py-14"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 @lg:grid-cols-12 @lg:px-8">
        <div className="@lg:col-span-6">
          {settings.badge.trim() ? (
            <span className="inline-flex items-center rounded-full bg-sf-secondary px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sf-secondary-fg">
              {settings.badge}
            </span>
          ) : null}
          <h2 className="mt-3 text-[calc(1.375rem*var(--sf-scale))] font-bold leading-snug tracking-tight text-sf-fg @lg:text-[calc(1.75rem*var(--sf-scale))]">
            {settings.heading}
          </h2>
          {settings.subheading.trim() ? (
            <p className="mt-2.5 text-[calc(0.875rem*var(--sf-scale))] leading-relaxed text-sf-muted-fg">
              {settings.subheading}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-4 @sm:grid-cols-3 @lg:col-span-6">
          {settings.stats.map((stat) => (
            <div
              key={stat.id}
              className="rounded-[var(--sf-radius)] border border-sf-border bg-sf-bg p-4 text-center @lg:text-left"
            >
              <p className="text-[calc(1.625rem*var(--sf-scale))] font-bold tracking-tight text-sf-fg">
                <NumberFlow value={stat.value} />
                <span className="text-sf-secondary">{stat.suffix}</span>
              </p>
              <p className="mt-1 text-[calc(0.75rem*var(--sf-scale))] text-sf-muted-fg">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});


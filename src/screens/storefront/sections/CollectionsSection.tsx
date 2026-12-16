"use client";

import { ArrowUpRight } from "lucide-react";
import { memo } from "react";
import type { CollectionsSettings } from "@/types/theme-config";
import { PreviewLink } from "../components/PreviewLink";

interface CollectionsSectionProps {
  settings: CollectionsSettings;
}

export const CollectionsSection = memo(function CollectionsSection({
  settings,
}: CollectionsSectionProps) {
  if (!settings.enabled || settings.items.length === 0) return null;

  return (
    <section
      id="collections"
      aria-label="Curated collections"
      className="bg-sf-surface py-12 @lg:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 @lg:px-8">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <span className="inline-block h-1 w-8 rounded-full bg-sf-secondary" />
            <h2 className="mt-2 text-[calc(1.375rem*var(--sf-scale))] font-bold tracking-tight text-sf-fg @lg:text-[calc(1.625rem*var(--sf-scale))]">
              {settings.heading.trim() || "Curated Collections"}
            </h2>
          </div>
          <PreviewLink
            href="#featured"
            className="text-xs font-medium text-sf-secondary hover:underline"
          >
            View all objects
          </PreviewLink>
        </div>

        <div className="grid grid-cols-1 gap-4 @md:grid-cols-2 @3xl:grid-cols-4">
          {settings.items.map((col) => (
            <PreviewLink
              key={col.id}
              href={col.href}
              className="group relative flex aspect-[4/3] overflow-hidden rounded-[var(--sf-radius)] border border-sf-border bg-sf-surface-alt"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={col.imageUrl}
                alt={col.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white">
                <div>
                  <p className="text-[calc(0.95rem*var(--sf-scale))] font-semibold leading-tight">
                    {col.title}
                  </p>
                  <p className="mt-0.5 text-[calc(0.75rem*var(--sf-scale))] text-neutral-200">
                    {col.subtitle}
                  </p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </PreviewLink>
          ))}
        </div>
      </div>
    </section>
  );
});


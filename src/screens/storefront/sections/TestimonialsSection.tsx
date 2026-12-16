"use client";

import { Quote, Star } from "lucide-react";
import { memo } from "react";
import type { TestimonialsSettings } from "@/types/theme-config";

interface TestimonialsSectionProps {
  settings: TestimonialsSettings;
}

export const TestimonialsSection = memo(function TestimonialsSection({
  settings,
}: TestimonialsSectionProps) {
  if (!settings.enabled || settings.items.length === 0) return null;

  return (
    <section
      id="reviews"
      aria-label="Customer testimonials"
      className="bg-sf-bg py-12 @lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 @lg:px-8">
        <div className="mb-7">
          <span className="inline-block h-1 w-8 rounded-full bg-sf-secondary" />
          <h2 className="mt-2 text-[calc(1.375rem*var(--sf-scale))] font-bold tracking-tight text-sf-fg @lg:text-[calc(1.625rem*var(--sf-scale))]">
            {settings.heading.trim() || "What Customers Say"}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 @lg:grid-cols-3">
          {settings.items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-[var(--sf-radius)] border border-sf-border bg-sf-surface p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: Math.round(item.rating) }).map(
                      (_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-amber-400"
                          aria-hidden="true"
                        />
                      )
                    )}
                  </div>
                  <Quote
                    className="h-4 w-4 text-sf-muted-fg/50"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-[calc(0.875rem*var(--sf-scale))] leading-relaxed text-sf-fg">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 border-t border-sf-border pt-3">
                <p className="text-[calc(0.8125rem*var(--sf-scale))] font-semibold text-sf-fg">
                  {item.author}
                </p>
                <p className="text-[calc(0.75rem*var(--sf-scale))] text-sf-muted-fg">
                  {item.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});


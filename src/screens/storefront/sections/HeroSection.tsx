"use client";

import { ArrowRight } from "lucide-react";
import { memo, useState } from "react";
import type { HeroSettings } from "@/types/theme-config";
import { PreviewLink } from "../components/PreviewLink";

interface HeroSectionProps {
  hero: HeroSettings;
}

export const HeroSection = memo(function HeroSection({
  hero,
}: HeroSectionProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  if (!hero.enabled) return null;

  const trimmedBg = hero.backgroundImageUrl.trim();
  const showBgImage = Boolean(trimmedBg) && failedUrl !== trimmedBg;

  return (
    <section className="relative flex h-[380px] w-full items-center overflow-hidden bg-neutral-900 @lg:h-[480px]">
      {showBgImage ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={trimmedBg}
          alt={hero.heading || "Storefront hero background"}
          onError={() => setFailedUrl(trimmedBg)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/55 to-neutral-950/35 @lg:bg-gradient-to-r @lg:from-neutral-950/85 @lg:via-neutral-950/60 @lg:to-neutral-950/20"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 text-center @lg:px-8 @lg:text-left">
        <div className="mx-auto max-w-xl @lg:mx-0">
          <h1 className="text-2xl font-bold tracking-tight text-white @md:text-3xl @lg:text-5xl @lg:leading-[1.1]">
            {hero.heading.trim() || "Crafted for modern living"}
          </h1>
          {hero.subheading.trim() ? (
            <p className="mt-3 text-sm leading-relaxed text-neutral-200 @lg:mt-4 @lg:text-base">
              {hero.subheading}
            </p>
          ) : null}

          {hero.buttonText.trim() ? (
            <div className="mt-6 flex justify-center @lg:justify-start">
              <PreviewLink
                href={hero.buttonUrl}
                className="inline-flex items-center gap-2 rounded-full bg-sf-secondary px-6 py-3 text-sm font-semibold text-sf-secondary-fg shadow-sm transition-transform hover:scale-[1.02] hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{hero.buttonText}</span>
                <ArrowRight className="h-4 w-4" />
              </PreviewLink>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
});


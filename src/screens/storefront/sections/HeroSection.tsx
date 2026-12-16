"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import type { ButtonStyle, HeroSettings, HeroSlide } from "@/types/theme-config";
import { PreviewLink } from "../components/PreviewLink";
import { getSecondaryCtaClasses } from "../theme-tokens";

interface HeroSectionProps {
  hero: HeroSettings;
  buttonStyle?: ButtonStyle;
}

function HeroSlideView({
  slide,
  buttonStyle,
}: {
  slide: HeroSlide;
  buttonStyle: ButtonStyle;
}) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const trimmedBg = slide.backgroundImageUrl.trim();
  const showBgImage = Boolean(trimmedBg) && failedUrl !== trimmedBg;

  return (
    <div className="relative flex h-[380px] w-full shrink-0 items-center overflow-hidden bg-neutral-900 @lg:h-[480px]">
      {showBgImage ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={trimmedBg}
          alt={slide.heading || "Storefront hero background"}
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
          <h1 className="text-[calc(1.625rem*var(--sf-scale))] font-bold leading-[1.12] tracking-tight text-white @md:text-[calc(2rem*var(--sf-scale))] @lg:text-[calc(2.85rem*var(--sf-scale))]">
            {slide.heading.trim() || "Crafted for modern living"}
          </h1>
          {slide.subheading.trim() ? (
            <p className="mt-3 text-[calc(0.9rem*var(--sf-scale))] leading-relaxed text-neutral-200 @lg:mt-4 @lg:text-[calc(1rem*var(--sf-scale))]">
              {slide.subheading}
            </p>
          ) : null}

          {slide.buttonText.trim() ? (
            <div className="mt-6 flex justify-center @lg:justify-start">
              <PreviewLink
                href={slide.buttonUrl}
                className={cn(
                  "inline-flex items-center gap-2 px-6 py-3 text-[calc(0.875rem*var(--sf-scale))] font-semibold shadow-sm transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                  getSecondaryCtaClasses(buttonStyle)
                )}
              >
                <span>{slide.buttonText}</span>
                <ArrowRight className="h-4 w-4" />
              </PreviewLink>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export const HeroSection = memo(function HeroSection({
  hero,
  buttonStyle = "pill",
}: HeroSectionProps) {
  const slides = useMemo<HeroSlide[]>(() => {
    const primary: HeroSlide = {
      id: "primary-slide",
      heading: hero.heading,
      subheading: hero.subheading,
      backgroundImageUrl: hero.backgroundImageUrl,
      buttonText: hero.buttonText,
      buttonUrl: hero.buttonUrl,
    };
    return hero.mode === "carousel"
      ? [primary, ...hero.extraSlides]
      : [primary];
  }, [hero]);

  const isCarousel = hero.mode === "carousel" && slides.length > 1;
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!isCarousel || !hero.autoplay || paused || !emblaApi) return;
    const id = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 5500);
    return () => window.clearInterval(id);
  }, [isCarousel, hero.autoplay, paused, emblaApi]);

  if (!hero.enabled) return null;

  return (
    <section
      id="new-arrivals"
      aria-label="Hero showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full overflow-hidden"
    >
      {isCarousel ? (
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {slides.map((slide) => (
              <HeroSlideView
                key={slide.id}
                slide={slide}
                buttonStyle={buttonStyle}
              />
            ))}
          </div>
        </div>
      ) : (
        <HeroSlideView slide={slides[0]} buttonStyle={buttonStyle} />
      )}

      {isCarousel ? (
        <>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => emblaApi?.scrollPrev()}
            className="absolute left-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-neutral-950/45 text-white backdrop-blur-xs transition hover:bg-neutral-950/75 @md:inline-flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => emblaApi?.scrollNext()}
            className="absolute right-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-neutral-950/45 text-white backdrop-blur-xs transition hover:bg-neutral-950/75 @md:inline-flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={selectedIndex === idx ? "true" : undefined}
                onClick={() => emblaApi?.scrollTo(idx)}
                className={cn(
                  "h-2 rounded-full transition-all",
                  selectedIndex === idx
                    ? "w-6 bg-white"
                    : "w-2 bg-white/45 hover:bg-white/75"
                )}
              />
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
});

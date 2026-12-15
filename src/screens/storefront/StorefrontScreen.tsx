"use client";

import type { CSSProperties } from "react";
import { normalizeHex, readableTextOn } from "@/lib/color";
import { useThemeConfig } from "@/store/theme-config/hooks";
import { AnnouncementBar } from "./sections/AnnouncementBar";
import { FeaturedProducts } from "./sections/FeaturedProducts";
import { HeroSection } from "./sections/HeroSection";
import { StoreFooter } from "./sections/StoreFooter";
import { StoreHeader } from "./sections/StoreHeader";

export function StorefrontScreen() {
  const config = useThemeConfig();
  const primary = normalizeHex(config.general.primaryColor, "#18181b");
  const secondary = normalizeHex(config.general.secondaryColor, "#4f46e5");

  const themeStyle: CSSProperties = {
    "--sf-primary": primary,
    "--sf-secondary": secondary,
    "--sf-primary-fg": readableTextOn(primary),
    "--sf-secondary-fg": readableTextOn(secondary),
    fontFamily: `var(--font-${config.general.font}), sans-serif`,
  } as CSSProperties;

  return (
    <div
      style={themeStyle}
      className="@container flex min-h-full flex-col bg-white text-neutral-900"
    >
      <AnnouncementBar
        visible={config.header.showAnnouncementBar}
        text={config.header.announcementText}
      />
      <StoreHeader
        header={config.header}
        storeName={config.general.storeName}
      />

      <main className="flex-1">
        {config.sectionOrder.map((sectionId) => {
          if (sectionId === "hero") {
            return <HeroSection key="hero" hero={config.hero} />;
          }
          if (sectionId === "featuredProducts") {
            return (
              <FeaturedProducts
                key="featuredProducts"
                settings={config.featuredProducts}
              />
            );
          }
          return null;
        })}
      </main>

      <StoreFooter
        footer={config.footer}
        navItems={config.header.navItems}
        storeName={config.general.storeName}
      />
    </div>
  );
}


"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";
import { useThemeConfig } from "@/store/theme-config/hooks";
import type { Product } from "@/types/product";
import { AnnouncementBar } from "./sections/AnnouncementBar";
import { FeaturedProducts } from "./sections/FeaturedProducts";
import { HeroSection } from "./sections/HeroSection";
import { StoreFooter } from "./sections/StoreFooter";
import { StoreHeader } from "./sections/StoreHeader";
import { buildStorefrontStyle } from "./theme-tokens";

export function StorefrontScreen() {
  const config = useThemeConfig();
  const [cartCount, setCartCount] = useState(2);

  const handleAddToCart = useCallback((product: Product) => {
    setCartCount((prev) => prev + 1);
    toast.success(`Added "${product.name}" to preview bag.`);
  }, []);

  const themeStyle = buildStorefrontStyle(config.general);

  return (
    <div
      data-testid="storefront-root"
      data-sf-color-mode={config.general.colorMode}
      style={themeStyle}
      className="@container flex min-h-full flex-col bg-sf-bg text-sf-fg transition-colors duration-200"
    >
      <AnnouncementBar
        visible={config.header.showAnnouncementBar}
        text={config.header.announcementText}
      />
      <StoreHeader
        header={config.header}
        storeName={config.general.storeName}
        cartCount={cartCount}
      />

      <main className="flex-1">
        {config.sectionOrder.map((sectionId) => {
          if (sectionId === "hero") {
            return (
              <HeroSection
                key="hero"
                hero={config.hero}
                buttonStyle={config.general.buttonStyle}
              />
            );
          }
          if (sectionId === "featuredProducts") {
            return (
              <FeaturedProducts
                key="featuredProducts"
                settings={config.featuredProducts}
                buttonStyle={config.general.buttonStyle}
                onAddToCart={handleAddToCart}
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

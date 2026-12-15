"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";
import { useThemeConfig } from "@/store/theme-config/hooks";
import type { Product } from "@/types/product";
import { AnnouncementBar } from "./sections/AnnouncementBar";
import { CollectionsSection } from "./sections/CollectionsSection";
import { FeaturedProducts } from "./sections/FeaturedProducts";
import { HeroSection } from "./sections/HeroSection";
import { NewsletterSection } from "./sections/NewsletterSection";
import { PromoStatsSection } from "./sections/PromoStatsSection";
import { StoreFooter } from "./sections/StoreFooter";
import { StoreHeader } from "./sections/StoreHeader";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { UspBarSection } from "./sections/UspBarSection";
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
          switch (sectionId) {
            case "hero":
              return (
                <HeroSection
                  key="hero"
                  hero={config.hero}
                  buttonStyle={config.general.buttonStyle}
                />
              );
            case "uspBar":
              return <UspBarSection key="uspBar" settings={config.uspBar} />;
            case "collections":
              return (
                <CollectionsSection
                  key="collections"
                  settings={config.collections}
                />
              );
            case "featuredProducts":
              return (
                <FeaturedProducts
                  key="featuredProducts"
                  settings={config.featuredProducts}
                  buttonStyle={config.general.buttonStyle}
                  onAddToCart={handleAddToCart}
                />
              );
            case "promoStats":
              return (
                <PromoStatsSection
                  key="promoStats"
                  settings={config.promoStats}
                />
              );
            case "testimonials":
              return (
                <TestimonialsSection
                  key="testimonials"
                  settings={config.testimonials}
                />
              );
            case "newsletter":
              return (
                <NewsletterSection
                  key="newsletter"
                  settings={config.newsletter}
                  buttonStyle={config.general.buttonStyle}
                />
              );
            default:
              return null;
          }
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

"use client";

import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";
import { MOCK_PRODUCTS } from "@/data/products";
import { useThemeConfig } from "@/store/theme-config/hooks";
import type { Product } from "@/types/product";
import type { CartItem } from "./components/CartPopover";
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

const INITIAL_CART: CartItem[] = [
  { product: MOCK_PRODUCTS[0], quantity: 1 },
  { product: MOCK_PRODUCTS[2], quantity: 1 },
];

export function StorefrontScreen() {
  const config = useThemeConfig();
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = useCallback((product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    toast.success(`Added "${product.name}" to preview bag.`);
  }, []);

  const handleUpdateQty = useCallback((productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveCartItem = useCallback((productId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => item.product.id !== productId)
    );
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const themeStyle = useMemo(
    () => buildStorefrontStyle(config.general),
    [config.general]
  );

  return (
    <div
      id="top"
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
        buttonStyle={config.general.buttonStyle}
        themeStyle={themeStyle}
        cartItems={cartItems}
        cartCount={cartCount}
        onAddToCart={handleAddToCart}
        onUpdateQty={handleUpdateQty}
        onRemoveCartItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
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

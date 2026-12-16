"use client";

import NumberFlow from "@number-flow/react";
import { PackageOpen } from "lucide-react";
import { memo, useMemo } from "react";
import { selectVisibleFeaturedProducts } from "@/store/theme-config/selectors";
import type { Product } from "@/types/product";
import type {
  ButtonStyle,
  FeaturedProductsSettings,
} from "@/types/theme-config";
import { ProductCard } from "../components/ProductCard";

interface FeaturedProductsProps {
  settings: FeaturedProductsSettings;
  buttonStyle: ButtonStyle;
  onAddToCart?: (product: Product) => void;
}

export const FeaturedProducts = memo(function FeaturedProducts({
  settings,
  buttonStyle,
  onAddToCart,
}: FeaturedProductsProps) {
  const products = useMemo(
    () => selectVisibleFeaturedProducts(settings),
    [settings]
  );

  if (!settings.enabled) return null;

  return (
    <section
      id="featured"
      aria-label="Featured products"
      className="bg-sf-bg py-12 @lg:py-16"
    >
      <div className="mx-auto w-full max-w-6xl px-4 @lg:px-8">
        <div className="mb-7 flex flex-col gap-2 @md:flex-row @md:items-end @md:justify-between">
          <div>
            <span className="inline-block h-1 w-8 rounded-full bg-sf-secondary" />
            <h2 className="mt-2 text-[calc(1.375rem*var(--sf-scale))] font-bold tracking-tight text-sf-fg @lg:text-[calc(1.625rem*var(--sf-scale))]">
              {settings.heading.trim() || "Featured Products"}
            </h2>
          </div>
          <p className="text-[calc(0.75rem*var(--sf-scale))] text-sf-muted-fg">
            Showing <NumberFlow value={products.length} />{" "}
            {products.length === 1 ? "curated item" : "curated items"}
          </p>
        </div>

        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[var(--sf-radius)] border border-dashed border-sf-border bg-sf-surface px-6 py-12 text-center">
            <PackageOpen className="h-8 w-8 text-sf-muted-fg" />
            <p className="mt-3 text-sm font-medium text-sf-fg">
              No products selected
            </p>
            <p className="mt-1 text-xs text-sf-muted-fg">
              Choose products in the Featured Products tab to display them here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 @md:grid-cols-2 @xl:grid-cols-3 @3xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                buttonStyle={buttonStyle}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
});

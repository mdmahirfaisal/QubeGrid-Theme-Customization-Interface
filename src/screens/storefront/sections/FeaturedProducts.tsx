"use client";

import { PackageOpen } from "lucide-react";
import { memo, useMemo } from "react";
import { selectVisibleFeaturedProducts } from "@/store/theme-config/selectors";
import type { FeaturedProductsSettings } from "@/types/theme-config";
import { ProductCard } from "../components/ProductCard";

interface FeaturedProductsProps {
  settings: FeaturedProductsSettings;
}

export const FeaturedProducts = memo(function FeaturedProducts({
  settings,
}: FeaturedProductsProps) {
  const products = useMemo(
    () => selectVisibleFeaturedProducts(settings),
    [settings]
  );

  if (!settings.enabled) return null;

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 @lg:px-8 @lg:py-16">
      <div className="mb-7 flex flex-col gap-2 @md:flex-row @md:items-end @md:justify-between">
        <div>
          <span className="inline-block h-1 w-8 rounded-full bg-sf-secondary" />
          <h2 className="mt-2 text-xl font-bold tracking-tight text-neutral-900 @lg:text-2xl">
            {settings.heading.trim() || "Featured Products"}
          </h2>
        </div>
        <p className="text-xs text-neutral-500">
          Showing {products.length}{" "}
          {products.length === 1 ? "curated item" : "curated items"}
        </p>
      </div>

      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-neutral-50 px-6 py-12 text-center">
          <PackageOpen className="h-8 w-8 text-neutral-400" />
          <p className="mt-3 text-sm font-medium text-neutral-800">
            No products selected
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            Choose products in the Featured Products tab to display them here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 @md:grid-cols-2 @xl:grid-cols-3 @3xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
});


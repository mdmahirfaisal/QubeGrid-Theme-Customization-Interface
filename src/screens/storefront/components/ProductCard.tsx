"use client";

import { ShoppingBag, Star } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [failed, setFailed] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-square w-full overflow-hidden bg-neutral-100">
        {!failed ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={product.image}
            alt={product.name}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-neutral-400">
            No image
          </div>
        )}
        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-medium text-neutral-700 backdrop-blur-xs">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
            <span className="inline-flex items-center gap-1">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              {product.rating.toFixed(1)}
            </span>
            <span className="font-semibold text-neutral-900">
              ${product.price.toFixed(2)}
            </span>
          </div>
          <h3 className="mt-1.5 line-clamp-2 text-sm font-medium leading-snug text-neutral-900">
            {product.name}
          </h3>
        </div>

        <button
          type="button"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-sf-primary px-3 py-2 text-xs font-medium text-sf-primary-fg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sf-secondary focus-visible:ring-offset-1"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Add to cart
        </button>
      </div>
    </article>
  );
}


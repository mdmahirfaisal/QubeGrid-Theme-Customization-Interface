"use client";

import { ShoppingBag, Star } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";
import type { ButtonStyle } from "@/types/theme-config";
import { getPrimaryButtonClasses } from "../theme-tokens";

interface ProductCardProps {
  product: Product;
  buttonStyle: ButtonStyle;
  onAddToCart?: (product: Product) => void;
}

export function ProductCard({
  product,
  buttonStyle,
  onAddToCart,
}: ProductCardProps) {
  const [failed, setFailed] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-[var(--sf-radius)] border border-sf-border bg-sf-bg transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-square w-full overflow-hidden bg-sf-surface-alt">
        {!failed ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={product.image}
            alt={product.name}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-sf-muted-fg">
            No image
          </div>
        )}
        <span className="absolute left-3 top-3 z-10 rounded-full border border-sf-border/60 bg-sf-bg/92 px-2.5 py-0.5 text-[10px] font-medium text-sf-fg shadow-xs backdrop-blur-xs">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-sf-muted-fg">
            <span className="inline-flex items-center gap-1">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              {product.rating.toFixed(1)}
            </span>
            <span className="font-semibold text-sf-fg">
              ${product.price.toFixed(2)}
            </span>
          </div>
          <h3 className="mt-1.5 line-clamp-2 text-[calc(0.875rem*var(--sf-scale))] font-medium leading-snug text-sf-fg">
            {product.name}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => onAddToCart?.(product)}
          className={cn(
            "inline-flex w-full items-center justify-center gap-1.5 px-3 py-2 text-[calc(0.75rem*var(--sf-scale))] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sf-secondary focus-visible:ring-offset-1",
            getPrimaryButtonClasses(buttonStyle)
          )}
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Add to cart
        </button>
      </div>
    </article>
  );
}

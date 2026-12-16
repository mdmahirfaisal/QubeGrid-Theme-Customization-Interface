"use client";

import { Plus, Search } from "lucide-react";
import { useMemo, useState, type CSSProperties } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { MOCK_PRODUCTS } from "@/data/products";
import type { Product } from "@/types/product";

interface SearchPopoverProps {
  themeStyle: CSSProperties;
  onAddToCart: (product: Product) => void;
}

export function SearchPopover({ themeStyle, onAddToCart }: SearchPopoverProps) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? MOCK_PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        )
      : MOCK_PRODUCTS.slice(0, 4);
    return list.slice(0, 5);
  }, [query]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Search store"
          data-testid="storefront-search-button"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-sf-muted-fg transition-colors hover:bg-sf-surface-alt hover:text-sf-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sf-secondary"
        >
          <Search className="h-4 w-4" />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        style={themeStyle}
        data-testid="storefront-search-popover"
        className="w-72 border-sf-border bg-sf-bg p-3 text-sf-fg shadow-xl"
      >
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-sf-muted-fg" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search storefront catalog..."
            aria-label="Search storefront catalog"
            className="h-8 w-full rounded-md border border-sf-border bg-sf-surface pl-8 pr-2.5 text-xs text-sf-fg placeholder:text-sf-muted-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sf-secondary"
          />
        </div>

        <div className="mt-2.5 space-y-1.5">
          {results.length === 0 ? (
            <p className="py-4 text-center text-xs text-sf-muted-fg">
              No matching objects found.
            </p>
          ) : (
            results.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-2.5 rounded-md p-1.5 hover:bg-sf-surface-alt"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-8 w-8 shrink-0 rounded object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium">{product.name}</p>
                  <p className="text-[10px] text-sf-muted-fg">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Quick add ${product.name}`}
                  onClick={() => onAddToCart(product)}
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sf-primary text-sf-primary-fg hover:opacity-90"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}


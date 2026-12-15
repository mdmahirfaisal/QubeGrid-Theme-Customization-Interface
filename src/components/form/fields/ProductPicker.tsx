"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { MOCK_PRODUCTS } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductPickerProps {
  selectedIds: string[];
  onChange: (selectedIds: string[]) => void;
}

export function ProductPicker({ selectedIds, onChange }: ProductPickerProps) {
  const [query, setQuery] = useState("");
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_PRODUCTS;
    return MOCK_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [query]);

  const toggleProduct = (id: string) => {
    if (selectedSet.has(id)) {
      onChange(selectedIds.filter((item) => item !== id));
    } else {
      onChange([...selectedIds, id]);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products or categories..."
            aria-label="Search mock products"
            className="h-8 pl-8 text-xs"
          />
        </div>
        <Badge variant="secondary" className="shrink-0 font-normal">
          {selectedIds.length} selected
        </Badge>
      </div>

      <div className="max-h-64 space-y-1.5 overflow-y-auto pr-1">
        {filteredProducts.length === 0 ? (
          <p className="py-6 text-center text-xs text-muted-foreground">
            No products match &ldquo;{query}&rdquo;.
          </p>
        ) : (
          filteredProducts.map((product) => {
            const checked = selectedSet.has(product.id);
            return (
              <label
                key={product.id}
                className={cn(
                  "flex cursor-pointer items-center gap-2.5 rounded-md border p-2 transition-colors",
                  checked
                    ? "border-indigo-500/50 bg-indigo-500/5"
                    : "border-border hover:bg-muted/50"
                )}
              >
                <Checkbox
                  checked={checked}
                  onCheckedChange={() => toggleProduct(product.id)}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-9 w-9 shrink-0 rounded object-cover bg-muted"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium">{product.name}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {product.category} · ${product.price.toFixed(2)}
                  </p>
                </div>
              </label>
            );
          })
        )}
      </div>
    </div>
  );
}


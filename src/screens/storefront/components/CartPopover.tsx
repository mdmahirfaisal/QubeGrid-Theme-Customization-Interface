"use client";

import NumberFlow from "@number-flow/react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import type { CSSProperties } from "react";
import { toast } from "sonner";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";
import type { ButtonStyle } from "@/types/theme-config";
import { getPrimaryButtonClasses } from "../theme-tokens";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartPopoverProps {
  items: CartItem[];
  totalCount: number;
  buttonStyle: ButtonStyle;
  themeStyle: CSSProperties;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
}

export function CartPopover({
  items,
  totalCount,
  buttonStyle,
  themeStyle,
  onUpdateQty,
  onRemove,
  onClear,
}: CartPopoverProps) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Shopping bag"
          data-testid="storefront-cart-button"
          className="relative inline-flex h-8 w-8 items-center justify-center rounded-md text-sf-muted-fg transition-colors hover:bg-sf-surface-alt hover:text-sf-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sf-secondary"
        >
          <ShoppingBag className="h-4 w-4" />
          <span
            data-testid="storefront-cart-count"
            data-cart-count={totalCount}
            className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-sf-secondary px-1 text-[10px] font-semibold text-sf-secondary-fg"
          >
            <NumberFlow value={totalCount} />
          </span>
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        style={themeStyle}
        data-testid="storefront-cart-popover"
        className="w-80 border-sf-border bg-sf-bg p-0 text-sf-fg shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-sf-border px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold">Your Bag</span>
            <span className="rounded-full bg-sf-surface-alt px-2 py-0.5 text-[11px] font-medium text-sf-muted-fg">
              {totalCount}
            </span>
          </div>
          {items.length > 0 ? (
            <button
              type="button"
              onClick={onClear}
              className="text-xs text-sf-muted-fg hover:text-sf-fg"
            >
              Clear bag
            </button>
          ) : null}
        </div>

        {items.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <ShoppingBag className="mx-auto h-7 w-7 text-sf-muted-fg/60" />
            <p className="mt-2 text-xs font-medium">Your bag is empty</p>
            <p className="mt-1 text-[11px] text-sf-muted-fg">
              Click Add to cart on any product to preview items here.
            </p>
          </div>
        ) : (
          <>
            <div className="max-h-64 divide-y divide-sf-border overflow-y-auto px-4">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center gap-3 py-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-12 w-12 shrink-0 rounded-md object-cover bg-sf-surface-alt"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium">{product.name}</p>
                    <p className="text-[11px] text-sf-muted-fg">
                      ${product.price.toFixed(2)}
                    </p>
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={`Decrease ${product.name} quantity`}
                        onClick={() => onUpdateQty(product.id, -1)}
                        className="inline-flex h-5 w-5 items-center justify-center rounded border border-sf-border hover:bg-sf-surface-alt"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-4 text-center text-xs font-medium">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${product.name} quantity`}
                        onClick={() => onUpdateQty(product.id, 1)}
                        className="inline-flex h-5 w-5 items-center justify-center rounded border border-sf-border hover:bg-sf-surface-alt"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${product.name}`}
                    onClick={() => onRemove(product.id)}
                    className="rounded p-1 text-sf-muted-fg hover:bg-sf-surface-alt hover:text-sf-fg"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t border-sf-border bg-sf-surface px-4 py-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-sf-muted-fg">Subtotal</span>
                <span className="text-sm font-semibold">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  toast.success(
                    `Preview Checkout: ${totalCount} items ($${subtotal.toFixed(2)})`
                  )
                }
                className={cn(
                  "w-full px-4 py-2 text-xs font-semibold transition-all",
                  getPrimaryButtonClasses(buttonStyle)
                )}
              >
                Preview Checkout
              </button>
            </div>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}


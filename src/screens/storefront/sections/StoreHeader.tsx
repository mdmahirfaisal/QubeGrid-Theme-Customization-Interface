"use client";

import { memo, type CSSProperties } from "react";
import type { Product } from "@/types/product";
import type { ButtonStyle, HeaderSettings } from "@/types/theme-config";
import { AccountPopover } from "../components/AccountPopover";
import { CartPopover, type CartItem } from "../components/CartPopover";
import { MobileNav } from "../components/MobileNav";
import { PreviewLink } from "../components/PreviewLink";
import { SearchPopover } from "../components/SearchPopover";
import { StoreLogo } from "../components/StoreLogo";

interface StoreHeaderProps {
  header: HeaderSettings;
  storeName: string;
  buttonStyle: ButtonStyle;
  themeStyle: CSSProperties;
  cartItems: CartItem[];
  cartCount: number;
  onAddToCart: (product: Product) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveCartItem: (productId: string) => void;
  onClearCart: () => void;
}

export const StoreHeader = memo(function StoreHeader({
  header,
  storeName,
  buttonStyle,
  themeStyle,
  cartItems,
  cartCount,
  onAddToCart,
  onUpdateQty,
  onRemoveCartItem,
  onClearCart,
}: StoreHeaderProps) {
  return (
    <header className="relative z-40 border-b border-sf-border bg-sf-bg/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 @lg:px-8">
        <PreviewLink
          href="#top"
          className="min-w-0 shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sf-secondary"
        >
          <StoreLogo logoUrl={header.logoUrl} storeName={storeName} />
        </PreviewLink>

        <nav
          aria-label="Storefront navigation"
          className="hidden items-center gap-6 @lg:flex"
        >
          {header.navItems.map((item) => (
            <PreviewLink
              key={item.id}
              href={item.href}
              className="rounded-xs text-[calc(0.875rem*var(--sf-scale))] font-medium text-sf-muted-fg transition-colors hover:text-sf-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sf-secondary"
            >
              {item.label || "Link"}
            </PreviewLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <SearchPopover themeStyle={themeStyle} onAddToCart={onAddToCart} />
          <AccountPopover themeStyle={themeStyle} storeName={storeName} />
          <CartPopover
            items={cartItems}
            totalCount={cartCount}
            buttonStyle={buttonStyle}
            themeStyle={themeStyle}
            onUpdateQty={onUpdateQty}
            onRemove={onRemoveCartItem}
            onClear={onClearCart}
          />
          <MobileNav navItems={header.navItems} />
        </div>
      </div>
    </header>
  );
});

"use client";

import NumberFlow from "@number-flow/react";
import { Search, ShoppingBag, User } from "lucide-react";
import { memo } from "react";
import type { HeaderSettings } from "@/types/theme-config";
import { MobileNav } from "../components/MobileNav";
import { PreviewLink } from "../components/PreviewLink";
import { StoreLogo } from "../components/StoreLogo";

interface StoreHeaderProps {
  header: HeaderSettings;
  storeName: string;
  cartCount: number;
}

export const StoreHeader = memo(function StoreHeader({
  header,
  storeName,
  cartCount,
}: StoreHeaderProps) {
  return (
    <header className="relative border-b border-sf-border bg-sf-bg/95 backdrop-blur-xs">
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
          <button
            type="button"
            aria-label="Search store"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-sf-muted-fg hover:bg-sf-surface-alt hover:text-sf-fg"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Customer account"
            className="hidden h-8 w-8 items-center justify-center rounded-md text-sf-muted-fg hover:bg-sf-surface-alt hover:text-sf-fg @md:inline-flex"
          >
            <User className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Shopping bag"
            data-testid="storefront-cart-button"
            className="relative inline-flex h-8 w-8 items-center justify-center rounded-md text-sf-muted-fg hover:bg-sf-surface-alt hover:text-sf-fg"
          >
            <ShoppingBag className="h-4 w-4" />
            <span
              data-testid="storefront-cart-count"
              data-cart-count={cartCount}
              className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-sf-secondary px-1 text-[10px] font-semibold text-sf-secondary-fg"
            >
              <NumberFlow value={cartCount} />
            </span>
          </button>
          <MobileNav navItems={header.navItems} />
        </div>
      </div>
    </header>
  );
});

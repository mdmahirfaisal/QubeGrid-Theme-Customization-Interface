"use client";

import { Search, ShoppingBag, User } from "lucide-react";
import { memo } from "react";
import type { HeaderSettings } from "@/types/theme-config";
import { MobileNav } from "../components/MobileNav";
import { PreviewLink } from "../components/PreviewLink";
import { StoreLogo } from "../components/StoreLogo";

interface StoreHeaderProps {
  header: HeaderSettings;
  storeName: string;
}

export const StoreHeader = memo(function StoreHeader({
  header,
  storeName,
}: StoreHeaderProps) {
  return (
    <header className="relative border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 @lg:px-8">
        <PreviewLink
          href="#top"
          className="min-w-0 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sf-secondary rounded-md"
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
              className="text-sm font-medium text-neutral-600 transition-colors hover:text-sf-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sf-secondary rounded-xs"
            >
              {item.label || "Link"}
            </PreviewLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Search store"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Customer account"
            className="hidden h-8 w-8 items-center justify-center rounded-md text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 @md:inline-flex"
          >
            <User className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Shopping bag"
            className="relative inline-flex h-8 w-8 items-center justify-center rounded-md text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-sf-secondary text-[10px] font-semibold text-sf-secondary-fg">
              2
            </span>
          </button>
          <MobileNav navItems={header.navItems} />
        </div>
      </div>
    </header>
  );
});


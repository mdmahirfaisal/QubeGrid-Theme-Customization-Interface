"use client";

import { Heart, Package, User } from "lucide-react";
import type { CSSProperties } from "react";
import { toast } from "sonner";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface AccountPopoverProps {
  themeStyle: CSSProperties;
  storeName: string;
}

export function AccountPopover({ themeStyle, storeName }: AccountPopoverProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Customer account"
          data-testid="storefront-account-button"
          className="hidden h-8 w-8 items-center justify-center rounded-md text-sf-muted-fg transition-colors hover:bg-sf-surface-alt hover:text-sf-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sf-secondary @md:inline-flex"
        >
          <User className="h-4 w-4" />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        style={themeStyle}
        data-testid="storefront-account-popover"
        className="w-60 border-sf-border bg-sf-bg p-3 text-sf-fg shadow-xl"
      >
        <div className="border-b border-sf-border pb-2.5">
          <p className="text-xs font-semibold">Guest Member</p>
          <p className="text-[11px] text-sf-muted-fg">
            {storeName || "Storefront"} Preview Account
          </p>
        </div>

        <div className="mt-2 space-y-1">
          <button
            type="button"
            onClick={() => toast.info("Preview: 2 active demo orders")}
            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs hover:bg-sf-surface-alt"
          >
            <Package className="h-3.5 w-3.5 text-sf-muted-fg" />
            <span>Orders (Demo)</span>
          </button>
          <button
            type="button"
            onClick={() => toast.info("Preview: Saved wishlist items")}
            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs hover:bg-sf-surface-alt"
          >
            <Heart className="h-3.5 w-3.5 text-sf-muted-fg" />
            <span>Saved Wishlist</span>
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}


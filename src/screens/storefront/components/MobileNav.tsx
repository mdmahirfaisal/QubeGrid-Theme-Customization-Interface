"use client";

import { ChevronRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { NavItem } from "@/types/theme-config";
import { PreviewLink } from "./PreviewLink";

interface MobileNavProps {
  navItems: NavItem[];
}

export function MobileNav({ navItems }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  if (navItems.length === 0) return null;

  return (
    <div className="@lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-sf-border bg-sf-bg text-sf-fg hover:bg-sf-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sf-secondary"
      >
        {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.nav
            aria-label="Mobile storefront navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-full z-50 border-b border-sf-border bg-sf-bg px-4 py-3 shadow-xl"
          >
            <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-sf-muted-fg">
              Menu
            </p>
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <PreviewLink
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-md px-2.5 py-2.5 text-sm font-medium text-sf-fg transition-colors hover:bg-sf-surface-alt"
                  >
                    <span>{item.label || "Link"}</span>
                    <ChevronRight className="h-4 w-4 text-sf-muted-fg" />
                  </PreviewLink>
                </li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { memo } from "react";
import type { FooterSettings, NavItem } from "@/types/theme-config";
import { PreviewLink } from "../components/PreviewLink";
import { SocialIcon } from "../components/SocialIcon";

interface StoreFooterProps {
  footer: FooterSettings;
  navItems: NavItem[];
  storeName: string;
}

export const StoreFooter = memo(function StoreFooter({
  footer,
  navItems,
  storeName,
}: StoreFooterProps) {
  const enabledSocials = footer.socialLinks.filter((link) => link.enabled);

  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 text-neutral-700">
      <div className="mx-auto max-w-6xl px-4 py-10 @lg:px-8 @lg:py-12">
        <div className="grid grid-cols-1 gap-8 @md:grid-cols-3">
          <div className="@md:col-span-1">
            <p className="text-base font-bold tracking-tight text-neutral-900">
              {storeName.trim() || "Storefront"}
            </p>
            {footer.description.trim() ? (
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                {footer.description}
              </p>
            ) : null}
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
              Navigation
            </h3>
            {navItems.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <PreviewLink
                      href={item.href}
                      className="text-sm text-neutral-600 transition-colors hover:text-sf-secondary"
                    >
                      {item.label || "Link"}
                    </PreviewLink>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-xs text-neutral-400">
                No navigation links configured
              </p>
            )}
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
              Follow Us
            </h3>
            {enabledSocials.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {enabledSocials.map((social) => (
                  <PreviewLink
                    key={social.platform}
                    href={social.url}
                    aria-label={social.platform}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-colors hover:border-sf-primary hover:bg-sf-primary hover:text-sf-primary-fg"
                  >
                    <SocialIcon platform={social.platform} />
                  </PreviewLink>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-xs text-neutral-400">
                No active social channels
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-neutral-200 pt-6 text-center text-xs text-neutral-500 @md:text-left">
          {footer.copyrightText.trim() ||
            `© ${new Date().getFullYear()} ${storeName || "Storefront"}.`}
        </div>
      </div>
    </footer>
  );
});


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
    <footer
      id="footer"
      className="border-t border-sf-border bg-sf-surface text-sf-muted-fg"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 @lg:px-8 @lg:py-12">
        <div className="grid grid-cols-1 gap-8 @md:grid-cols-3">
          <div className="@md:col-span-1">
            <p className="text-[calc(1rem*var(--sf-scale))] font-bold tracking-tight text-sf-fg">
              {storeName.trim() || "Storefront"}
            </p>
            {footer.description.trim() ? (
              <p className="mt-2.5 text-[calc(0.875rem*var(--sf-scale))] leading-relaxed text-sf-muted-fg">
                {footer.description}
              </p>
            ) : null}
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-sf-fg">
              Navigation
            </h3>
            {navItems.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <PreviewLink
                      href={item.href}
                      className="text-[calc(0.875rem*var(--sf-scale))] text-sf-muted-fg transition-colors hover:text-sf-secondary"
                    >
                      {item.label || "Link"}
                    </PreviewLink>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-xs text-sf-muted-fg/75">
                No navigation links configured
              </p>
            )}
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-sf-fg">
              Follow Us
            </h3>
            {enabledSocials.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {enabledSocials.map((social) => (
                  <PreviewLink
                    key={social.platform}
                    href={social.url}
                    aria-label={social.platform}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-sf-border bg-sf-bg text-sf-fg transition-colors hover:border-sf-primary hover:bg-sf-primary hover:text-sf-primary-fg"
                  >
                    <SocialIcon platform={social.platform} />
                  </PreviewLink>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-xs text-sf-muted-fg/75">
                No active social channels
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-sf-border pt-6 text-center text-xs text-sf-muted-fg @md:text-left">
          {footer.copyrightText.trim() ||
            `© ${new Date().getFullYear()} ${storeName || "Storefront"}.`}
        </div>
      </div>
    </footer>
  );
});

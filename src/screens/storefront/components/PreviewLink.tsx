"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { toast } from "sonner";
import { safeHref } from "@/lib/safe-url";

interface PreviewLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

/**
 * Inert anchor for storefront live preview: blocks navigation away from /customize,
 * smoothly scrolls #anchor links inside the preview root, and sanitizes unsafe schemes.
 */
export function PreviewLink({
  href,
  onClick,
  title,
  children,
  ...rest
}: PreviewLinkProps) {
  const sanitized = safeHref(href);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onClick?.(event);

    if (sanitized.startsWith("#")) {
      const root = event.currentTarget.closest(
        '[data-testid="storefront-root"]'
      );
      if (sanitized.length > 1 && root) {
        const targetId = sanitized.slice(1);
        const target = Array.from(root.querySelectorAll<HTMLElement>("[id]")).find(
          (el) => el.id === targetId
        );
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      if (sanitized === "#top" && root instanceof HTMLElement) {
        root.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    toast.info(`Preview link target: ${sanitized}`);
  };

  return (
    <a
      {...rest}
      href={sanitized}
      title={title ?? (href.trim() ? `Preview link: ${href}` : undefined)}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}

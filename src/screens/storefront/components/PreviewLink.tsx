"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { safeHref } from "@/lib/safe-url";

interface PreviewLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

/**
 * Inert anchor for storefront live preview: blocks navigation away from /customize
 * and sanitizes unsafe URL schemes while keeping real link semantics and tooltips.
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


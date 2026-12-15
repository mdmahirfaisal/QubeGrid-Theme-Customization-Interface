"use client";

import { useState } from "react";

interface StoreLogoProps {
  logoUrl: string;
  storeName: string;
}

export function StoreLogo({ logoUrl, storeName }: StoreLogoProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const trimmed = logoUrl.trim();
  const canShowImage = Boolean(trimmed) && failedUrl !== trimmed;
  const fallbackLabel = storeName.trim() || "Storefront";

  if (canShowImage) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={trimmed}
        alt={`${fallbackLabel} logo`}
        onError={() => setFailedUrl(trimmed)}
        className="h-8 w-auto max-w-[160px] object-contain"
      />
    );
  }

  return (
    <span className="inline-flex items-center gap-2 text-[calc(1rem*var(--sf-scale))] font-bold tracking-tight text-sf-fg">
      <span
        aria-hidden="true"
        className="inline-block h-2.5 w-2.5 rounded-xs bg-sf-secondary"
      />
      <span className="truncate">{fallbackLabel}</span>
    </span>
  );
}

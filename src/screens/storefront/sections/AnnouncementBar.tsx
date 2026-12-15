"use client";

import { memo } from "react";

interface AnnouncementBarProps {
  visible: boolean;
  text: string;
}

export const AnnouncementBar = memo(function AnnouncementBar({
  visible,
  text,
}: AnnouncementBarProps) {
  if (!visible) return null;

  return (
    <div className="bg-sf-primary px-4 py-2 text-center text-xs font-medium text-sf-primary-fg">
      <p className="mx-auto max-w-4xl truncate">
        {text.trim() || "Free shipping on orders over $75"}
      </p>
    </div>
  );
});


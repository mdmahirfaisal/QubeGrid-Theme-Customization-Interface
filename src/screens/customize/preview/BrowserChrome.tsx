"use client";

import { Lock } from "lucide-react";
import { useSectionConfig } from "@/store/theme-config/hooks";

export function BrowserChrome() {
  const { storeName } = useSectionConfig("general");
  const slug =
    storeName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "my-store";

  return (
    <div className="flex h-9 shrink-0 items-center gap-3 border-b border-neutral-200 bg-neutral-100 px-3.5">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
      </div>
      <div className="mx-auto flex h-6 w-full max-w-md items-center justify-center gap-1.5 rounded-md border border-neutral-200 bg-white px-3 text-[11px] text-neutral-500">
        <Lock className="h-3 w-3 shrink-0 text-neutral-400" />
        <span className="truncate">https://{slug}.qubegrid.shop</span>
      </div>
      <div className="w-10 shrink-0" aria-hidden="true" />
    </div>
  );
}


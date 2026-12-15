"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { DeviceMode } from "@/types/theme-config";
import { BrowserChrome } from "./BrowserChrome";

interface DeviceFrameProps {
  device: DeviceMode;
  children: ReactNode;
}

export function DeviceFrame({ device, children }: DeviceFrameProps) {
  const isMobile = device === "mobile";

  return (
    <motion.div
      initial={false}
      animate={{ width: isMobile ? 390 : "100%" }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "mx-auto flex max-w-full flex-col overflow-hidden bg-white text-neutral-900 transition-shadow",
        isMobile
          ? "rounded-[34px] border-[8px] border-neutral-900 shadow-2xl"
          : "rounded-xl border border-border shadow-sm"
      )}
    >
      {isMobile ? (
        <div
          aria-hidden="true"
          className="flex h-6 shrink-0 items-center justify-center bg-neutral-900"
        >
          <div className="h-3 w-20 rounded-full bg-neutral-800" />
        </div>
      ) : (
        <BrowserChrome />
      )}

      <div
        className={cn(
          "relative w-full overflow-x-hidden bg-transparent",
          isMobile && "max-h-[calc(100vh-11rem)] overflow-y-auto"
        )}
      >
        {children}
      </div>
    </motion.div>
  );
}


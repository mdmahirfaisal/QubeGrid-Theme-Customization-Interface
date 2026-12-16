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
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 30,
        mass: 0.9,
      }}
      className={cn(
        "mx-auto flex max-w-full flex-col overflow-hidden bg-transparent will-change-[width] transition-shadow duration-300",
        isMobile
          ? "rounded-[24px] border-[5px] border-neutral-900 shadow-2xl sm:rounded-[34px] sm:border-[8px]"
          : "rounded-xl border border-border shadow-sm"
      )}
    >
      {isMobile ? (
        <div
          aria-hidden="true"
          className="flex h-5 shrink-0 items-center justify-center bg-neutral-900 sm:h-6"
        >
          <div className="h-2.5 w-16 rounded-full bg-neutral-800 sm:h-3 sm:w-20" />
        </div>
      ) : (
        <BrowserChrome />
      )}

      <div
        className={cn(
          "relative w-full overflow-x-hidden bg-transparent",
          isMobile && "max-h-[calc(100dvh-13rem)] overflow-y-auto"
        )}
      >
        {children}
      </div>
    </motion.div>
  );
}

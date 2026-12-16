"use client";

import { Blocks } from "lucide-react";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { Badge } from "@/components/ui/badge";
import { useSectionConfig } from "@/store/theme-config/hooks";
import type { DeviceMode } from "@/types/theme-config";
import type { MobilePaneView } from "../hooks/usePreviewDevice";
import { DeviceToggle } from "./DeviceToggle";
import { MobileViewSwitcher } from "./MobileViewSwitcher";

interface TopBarProps {
  device: DeviceMode;
  onDeviceChange: (device: DeviceMode) => void;
  mobileView: MobilePaneView;
  onMobileViewChange: (view: MobilePaneView) => void;
  historySlot?: ReactNode;
  actionsSlot?: ReactNode;
}

export function TopBar({
  device,
  onDeviceChange,
  mobileView,
  onMobileViewChange,
  historySlot,
  actionsSlot,
}: TopBarProps) {
  const { storeName } = useSectionConfig("general");

  return (
    <header className="flex shrink-0 flex-wrap items-center justify-between gap-x-2 border-b border-border bg-background/95 backdrop-blur-xs lg:h-14 lg:flex-nowrap lg:px-4">
      <div className="flex h-12 min-w-0 items-center gap-2 pl-3 lg:h-auto lg:pl-0">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-indigo-600 text-white">
          <Blocks className="h-4 w-4" />
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <span className="text-sm font-semibold tracking-tight">QubeGrid</span>
          <Badge
            variant="secondary"
            className="hidden max-w-[140px] truncate font-normal md:inline-flex"
          >
            {storeName || "Untitled Store"}
          </Badge>
        </div>
      </div>

      {/* Row 2 on < lg, centered in Row 1 on >= lg (single DeviceToggle in DOM) */}
      <div className="order-last flex w-full items-center justify-between gap-2 border-t border-border/60 bg-muted/25 px-3 py-1.5 lg:order-none lg:w-auto lg:border-t-0 lg:bg-transparent lg:p-0">
        <MobileViewSwitcher view={mobileView} onChange={onMobileViewChange} />
        <DeviceToggle device={device} onChange={onDeviceChange} />
      </div>

      <div className="flex h-12 shrink-0 items-center gap-1 pr-3 sm:gap-2 lg:h-auto lg:pr-0">
        {historySlot}
        {actionsSlot}
        <ThemeToggle />
      </div>
    </header>
  );
}

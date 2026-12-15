"use client";

import type { ReactNode } from "react";
import { Blocks } from "lucide-react";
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
    <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border bg-background/95 px-3 backdrop-blur-xs sm:px-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-indigo-600 text-white">
          <Blocks className="h-4 w-4" />
        </div>
        <div className="flex items-center gap-2 truncate">
          <span className="text-sm font-semibold tracking-tight">QubeGrid</span>
          <Badge
            variant="secondary"
            className="hidden max-w-[150px] truncate font-normal sm:inline-flex"
          >
            {storeName || "Untitled Store"}
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <MobileViewSwitcher view={mobileView} onChange={onMobileViewChange} />
        <DeviceToggle device={device} onChange={onDeviceChange} />
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        {historySlot}
        {actionsSlot}
        <ThemeToggle />
      </div>
    </header>
  );
}


"use client";

import { useState } from "react";
import type { DeviceMode } from "@/types/theme-config";

export type MobilePaneView = "edit" | "preview";

export function usePreviewDevice() {
  const [device, setDevice] = useState<DeviceMode>("desktop");
  const [mobileView, setMobileView] = useState<MobilePaneView>("edit");

  return {
    device,
    setDevice,
    mobileView,
    setMobileView,
  };
}


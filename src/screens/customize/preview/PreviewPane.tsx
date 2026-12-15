"use client";

import type { ReactNode } from "react";
import type { DeviceMode } from "@/types/theme-config";
import { DeviceFrame } from "./DeviceFrame";
import { PreviewToolbar } from "./PreviewToolbar";

interface PreviewPaneProps {
  device: DeviceMode;
  children: ReactNode;
}

export function PreviewPane({ device, children }: PreviewPaneProps) {
  return (
    <main className="preview-canvas-bg flex min-h-0 flex-1 flex-col bg-muted/40">
      <PreviewToolbar device={device} />
      <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
        <DeviceFrame device={device}>{children}</DeviceFrame>
      </div>
    </main>
  );
}


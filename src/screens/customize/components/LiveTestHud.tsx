"use client";

import { CheckCircle2, Loader2, Square, X, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { LiveTestStep } from "../hooks/liveTestSteps";

interface LiveTestHudProps {
  visible: boolean;
  running: boolean;
  delayMs: number;
  steps: LiveTestStep[];
  onStop: () => void;
  onClose: () => void;
}

export function LiveTestHud({
  visible,
  running,
  delayMs,
  steps,
  onStop,
  onClose,
}: LiveTestHudProps) {
  if (!visible) return null;

  const activeList = steps.filter(
    (s) => s.status !== "pending" || steps.length > 1
  );
  const passedCount = activeList.filter((s) => s.status === "passed").length;
  const failedCount = activeList.filter((s) => s.status === "failed").length;
  const completedCount = passedCount + failedCount;
  const targetSteps =
    activeList.some((s) => s.status !== "pending") &&
    activeList.filter((s) => s.status !== "pending").length === 1 &&
    !running
      ? activeList.filter((s) => s.status !== "pending")
      : activeList;
  const progress = Math.round((completedCount / targetSteps.length) * 100);

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="live-test-hud"
      className="fixed inset-x-3 bottom-3 z-50 flex max-h-[55dvh] flex-col overflow-hidden rounded-xl border border-border bg-background/95 shadow-2xl backdrop-blur-md sm:inset-x-auto sm:right-4 sm:bottom-4 sm:w-[390px]"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold">Live UI Test Runner</span>
          <Badge variant="secondary" className="text-[10px]">
            {passedCount}/{targetSteps.length} passed
          </Badge>
          <span className="font-mono text-[10px] text-muted-foreground">
            {delayMs}ms
          </span>
        </div>

        <div className="flex items-center gap-1">
          {running ? (
            <Button
              type="button"
              size="sm"
              variant="destructive"
              onClick={onStop}
              className="h-7 gap-1 px-2 text-[11px]"
            >
              <Square className="h-3 w-3" />
              Stop
            </Button>
          ) : (
            <Button
              type="button"
              size="icon"
              variant="ghost"
              aria-label="Close test HUD"
              onClick={onClose}
              className="h-7 w-7"
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>

      <div className="h-1 w-full bg-muted">
        <div
          className={cn(
            "h-full transition-all duration-300",
            failedCount > 0 ? "bg-destructive" : "bg-emerald-500"
          )}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="min-h-0 flex-1 space-y-1 overflow-y-auto p-2.5">
        {targetSteps.map((step) => (
          <div
            key={step.id}
            className={cn(
              "flex items-start gap-2 rounded-md px-2 py-1.5 text-xs",
              step.status === "running" && "bg-indigo-500/10"
            )}
          >
            {step.status === "passed" ? (
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
            ) : step.status === "failed" ? (
              <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-destructive" />
            ) : step.status === "running" ? (
              <Loader2 className="mt-0.5 h-3.5 w-3.5 shrink-0 animate-spin text-indigo-500" />
            ) : (
              <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full border border-muted-foreground/40" />
            )}

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-medium">{step.label}</span>
                {typeof step.durationMs === "number" ? (
                  <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                    {step.durationMs}ms
                  </span>
                ) : null}
              </div>
              {step.detail ? (
                <p className="truncate text-[10px] text-muted-foreground">
                  {step.detail}
                </p>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

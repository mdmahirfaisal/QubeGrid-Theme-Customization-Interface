"use client";

import {
  CheckCircle2,
  FlaskConical,
  Gauge,
  Play,
  Terminal,
  XCircle,
} from "lucide-react";
import { SectionCard } from "@/components/common/SectionCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { SPEED_PRESETS, type LiveTestStep } from "../../hooks/liveTestSteps";

interface AutoTestTabProps {
  steps: LiveTestStep[];
  running: boolean;
  delayMs: number;
  onDelayChange: (delayMs: number) => void;
  onRunAllClick: () => void;
  onRunSingle: (id: string) => void;
}

export function AutoTestTab({
  steps,
  running,
  delayMs,
  onDelayChange,
  onRunAllClick,
  onRunSingle,
}: AutoTestTabProps) {
  const passedCount = steps.filter((s) => s.status === "passed").length;

  return (
    <div className="space-y-4">
      <SectionCard
        title="Cypress-Style Live Test Runner"
        description="Click buttons, switches, popups & nav links visibly in real time."
        action={
          <Badge variant="secondary" className="font-mono text-[10px]">
            {passedCount}/{steps.length} passed
          </Badge>
        }
      >
        <Button
          type="button"
          disabled={running}
          onClick={onRunAllClick}
          className="h-9 w-full gap-2 bg-indigo-600 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          <Play className="h-3.5 w-3.5" />
          {running
            ? "Running Automated Suite..."
            : `Run All ${steps.length} UI Tests`}
        </Button>
      </SectionCard>

      <SectionCard
        title="Playback Speed & Delay"
        description="Adjust delay per step while watching tests run."
        action={
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
            <Gauge className="h-3 w-3" />
            {delayMs}ms
          </span>
        }
      >
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {SPEED_PRESETS.map((preset) => {
              const active = delayMs === preset.delayMs;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onDelayChange(preset.delayMs)}
                  className={cn(
                    "rounded-md border px-2 py-1 text-[11px] font-medium transition-colors",
                    active
                      ? "border-indigo-600 bg-indigo-600 text-white"
                      : "border-border bg-muted/40 text-foreground/80 hover:bg-muted"
                  )}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <Slider
            aria-label="Test step delay"
            min={200}
            max={2400}
            step={100}
            value={[delayMs]}
            onValueChange={(vals) => {
              if (typeof vals[0] === "number") onDelayChange(vals[0]);
            }}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Individual Test Scenarios"
        description="Run any single test independently or inspect results."
      >
        <ul className="space-y-1.5">
          {steps.map((step) => (
            <li
              key={step.id}
              className="flex items-center justify-between gap-2 rounded-md border border-border/80 px-2.5 py-1.5 text-xs"
            >
              <span className="flex min-w-0 items-center gap-2">
                {step.status === "passed" ? (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                ) : step.status === "failed" ? (
                  <XCircle className="h-3.5 w-3.5 shrink-0 text-destructive" />
                ) : (
                  <FlaskConical className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                )}
                <span className="truncate">{step.label}</span>
              </span>

              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={running}
                aria-label={`Run ${step.label}`}
                onClick={() => onRunSingle(step.id)}
                className="h-6 shrink-0 gap-1 px-2 text-[10px]"
              >
                <Play className="h-2.5 w-2.5" />
                Run
              </Button>
            </li>
          ))}
        </ul>
      </SectionCard>

      <SectionCard
        title="Local Playwright Browser View"
        description="Watch full Chromium E2E tests in headed mode locally."
      >
        <div className="flex items-center gap-2 rounded-md bg-muted p-2.5 font-mono text-[11px] text-foreground">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          <span className="truncate">npm run test:e2e:headed</span>
        </div>
      </SectionCard>
    </div>
  );
}

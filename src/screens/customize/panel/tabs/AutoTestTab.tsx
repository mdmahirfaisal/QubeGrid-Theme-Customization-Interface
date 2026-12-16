"use client";

import { CheckCircle2, FlaskConical, Play, Terminal } from "lucide-react";
import { SectionCard } from "@/components/common/SectionCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { LiveTestStep } from "../../hooks/liveTestSteps";

interface AutoTestTabProps {
  steps: LiveTestStep[];
  running: boolean;
  onRunClick: () => void;
}

export function AutoTestTab({
  steps,
  running,
  onRunClick,
}: AutoTestTabProps) {
  const passedCount = steps.filter((s) => s.status === "passed").length;

  return (
    <div className="space-y-4">
      <SectionCard
        title="Interactive UI Verification"
        description="Automated walkthrough for reviewers and HR evaluators."
        action={
          <Badge variant="secondary" className="font-mono text-[10px]">
            {passedCount}/{steps.length} passed
          </Badge>
        }
      >
        <p className="text-xs leading-relaxed text-muted-foreground">
          Click below to visually trigger every customization tab, CSS token,
          dark mode, Hero carousel, product picker, mobile reflow, and undo/redo
          assertion directly inside the browser.
        </p>

        <Button
          type="button"
          disabled={running}
          onClick={onRunClick}
          className="h-9 w-full gap-2 bg-indigo-600 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          <Play className="h-3.5 w-3.5" />
          {running ? "Running Automated Suite..." : "Run Live UI Tests"}
        </Button>
      </SectionCard>

      <SectionCard
        title="Covered Component Scenarios"
        description="14 real-DOM assertions across all panels & preview modes."
      >
        <ul className="space-y-1.5">
          {steps.map((step) => (
            <li
              key={step.id}
              className="flex items-center justify-between gap-2 rounded-md border border-border/70 px-2.5 py-1.5 text-xs"
            >
              <span className="flex items-center gap-2 truncate">
                <FlaskConical className="h-3 w-3 shrink-0 text-muted-foreground" />
                <span className="truncate">{step.label}</span>
              </span>
              {step.status === "passed" ? (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
              ) : (
                <span className="text-[10px] uppercase text-muted-foreground">
                  {step.status}
                </span>
              )}
            </li>
          ))}
        </ul>
      </SectionCard>

      <SectionCard
        title="Local Playwright Headed Mode"
        description="Run full Chromium browser E2E locally from terminal."
      >
        <div className="flex items-center gap-2 rounded-md bg-muted p-2.5 font-mono text-[11px] text-foreground">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          <span className="truncate">npm run test:e2e:headed</span>
        </div>
      </SectionCard>
    </div>
  );
}


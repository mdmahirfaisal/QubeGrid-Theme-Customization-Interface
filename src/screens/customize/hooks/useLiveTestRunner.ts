"use client";

import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ThemeConfigDispatchContext } from "@/store/theme-config/ThemeConfigProvider";
import type { CustomizerTabId, DeviceMode, ThemeConfig } from "@/types/theme-config";
import { sleep } from "./domTestHelpers";
import { SCENARIOS_PART_1 } from "./liveTestScenariosPart1";
import { SCENARIOS_PART_2 } from "./liveTestScenariosPart2";
import { INITIAL_LIVE_TEST_STEPS, type LiveTestStep } from "./liveTestSteps";
import type { MobilePaneView } from "./usePreviewDevice";

interface UseLiveTestRunnerProps {
  setActiveTab: (tab: CustomizerTabId) => void;
  setDevice: (device: DeviceMode) => void;
  setMobileView: (view: MobilePaneView) => void;
}

const ALL_SCENARIOS = { ...SCENARIOS_PART_1, ...SCENARIOS_PART_2 };

export function useLiveTestRunner({
  setActiveTab,
  setDevice,
  setMobileView,
}: UseLiveTestRunnerProps) {
  const ctx = useContext(ThemeConfigDispatchContext);
  const [delayMs, setDelayMs] = useState(900);
  const [steps, setSteps] = useState<LiveTestStep[]>(() =>
    INITIAL_LIVE_TEST_STEPS.map((s) => ({ ...s, status: "pending" }))
  );
  const [running, setRunning] = useState(false);
  const [hudVisible, setHudVisible] = useState(false);

  const abortRef = useRef(false);
  const delayRef = useRef(delayMs);
  const snapshotRef = useRef<ThemeConfig | null>(null);

  useEffect(() => {
    delayRef.current = delayMs;
  }, [delayMs]);

  const updateStep = useCallback((id: string, patch: Partial<LiveTestStep>) => {
    setSteps((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }, []);

  const restoreSnapshot = useCallback(() => {
    if (!ctx || !snapshotRef.current) return;
    const saved = snapshotRef.current;
    ctx.dispatch({ type: "HYDRATE", draft: saved, saved });
    setDevice("desktop");
    setMobileView("edit");
  }, [ctx, setDevice, setMobileView]);

  const stop = useCallback(() => {
    abortRef.current = true;
    setRunning(false);
    restoreSnapshot();
    toast.info("Test stopped and original theme restored.");
  }, [restoreSnapshot]);

  const executeSteps = useCallback(
    async (targetIds: string[], restoreOnFinish: boolean) => {
      if (!ctx || running) return;
      abortRef.current = false;
      snapshotRef.current = ctx.getPresent();
      setHudVisible(true);
      setRunning(true);
      setDevice("desktop");

      setSteps((prev) =>
        prev.map((s) =>
          targetIds.includes(s.id)
            ? { ...s, status: "pending", detail: undefined, durationMs: undefined }
            : s
        )
      );

      const scenarioCtx = {
        getDelay: () => delayRef.current,
        setDevice,
        reorderHeroSecond: () =>
          ctx.dispatch({
            type: "REORDER_SECTIONS",
            order: [
              "uspBar",
              "hero",
              "collections",
              "featuredProducts",
              "promoStats",
              "testimonials",
              "newsletter",
            ],
          }),
      };

      let passed = 0;
      for (const id of targetIds) {
        if (abortRef.current) break;
        const meta = INITIAL_LIVE_TEST_STEPS.find((s) => s.id === id);
        const fn = ALL_SCENARIOS[id];
        if (!meta || !fn) continue;

        setActiveTab(meta.tab);
        updateStep(id, { status: "running", detail: "Interacting with UI..." });
        // Wait for AnimatePresence mode="wait" tab exit + enter (150ms + 150ms)
        await sleep(Math.max(380, Math.round(delayRef.current * 0.45)));

        const t0 = performance.now();
        try {
          const detail = await fn(scenarioCtx);
          passed += 1;
          updateStep(id, {
            status: "passed",
            detail,
            durationMs: Math.round(performance.now() - t0),
          });
        } catch (err) {
          updateStep(id, {
            status: "failed",
            detail: err instanceof Error ? err.message : "Test assertion failed",
            durationMs: Math.round(performance.now() - t0),
          });
        }
      }

      if (!abortRef.current) {
        if (restoreOnFinish) {
          await sleep(Math.max(250, Math.round(delayRef.current * 0.5)));
          restoreSnapshot();
          setActiveTab("tests");
        }
        setRunning(false);
        toast.success(
          targetIds.length === 1
            ? `Test "${INITIAL_LIVE_TEST_STEPS.find((s) => s.id === targetIds[0])?.label}" finished.`
            : `Live suite finished: ${passed}/${targetIds.length} passed!`
        );
      }
    },
    [ctx, restoreSnapshot, running, setActiveTab, setDevice, updateStep]
  );

  const startAll = useCallback(
    () => executeSteps(INITIAL_LIVE_TEST_STEPS.map((s) => s.id), true),
    [executeSteps]
  );

  const runSingle = useCallback(
    (id: string) => executeSteps([id], true),
    [executeSteps]
  );

  return {
    delayMs,
    setDelayMs,
    steps,
    running,
    hudVisible,
    setHudVisible,
    startAll,
    runSingle,
    stop,
  };
}

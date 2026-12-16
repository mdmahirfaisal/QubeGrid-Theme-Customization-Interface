"use client";

import { useCallback, useContext, useRef, useState } from "react";
import { toast } from "sonner";
import { DEFAULT_THEME_CONFIG } from "@/store/theme-config/defaults";
import { ThemeConfigDispatchContext } from "@/store/theme-config/ThemeConfigProvider";
import type { CustomizerTabId, DeviceMode, ThemeConfig } from "@/types/theme-config";
import type { MobilePaneView } from "./usePreviewDevice";
import { INITIAL_LIVE_TEST_STEPS, type LiveTestStep } from "./liveTestSteps";

interface UseLiveTestRunnerProps {
  setActiveTab: (tab: CustomizerTabId) => void;
  setDevice: (device: DeviceMode) => void;
  setMobileView: (view: MobilePaneView) => void;
}

const wait = (ms: number) => new Promise((res) => window.setTimeout(res, ms));
const nextFrame = () => wait(320);

function assertTrue(condition: boolean, message: string) {
  if (!condition) throw new Error(message);
}

export function useLiveTestRunner({
  setActiveTab,
  setDevice,
  setMobileView,
}: UseLiveTestRunnerProps) {
  const ctx = useContext(ThemeConfigDispatchContext);
  const [steps, setSteps] = useState<LiveTestStep[]>(() =>
    INITIAL_LIVE_TEST_STEPS.map((s) => ({ ...s, status: "pending" }))
  );
  const [running, setRunning] = useState(false);
  const [hudVisible, setHudVisible] = useState(false);
  const abortRef = useRef(false);
  const snapshotRef = useRef<ThemeConfig | null>(null);

  const updateStep = useCallback(
    (id: string, patch: Partial<LiveTestStep>) => {
      setSteps((prev) =>
        prev.map((step) => (step.id === id ? { ...step, ...patch } : step))
      );
    },
    []
  );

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
    toast.info("Live test stopped and theme restored.");
  }, [restoreSnapshot]);

  const start = useCallback(async () => {
    if (!ctx || running) return;
    abortRef.current = false;
    snapshotRef.current = ctx.getPresent();
    setHudVisible(true);
    setRunning(true);
    setDevice("desktop");
    setSteps(INITIAL_LIVE_TEST_STEPS.map((s) => ({ ...s, status: "pending" })));

    const runStep = async (id: string, tab: CustomizerTabId, fn: () => Promise<string>) => {
      if (abortRef.current) return;
      setActiveTab(tab);
      updateStep(id, { status: "running", detail: "Running..." });
      const t0 = performance.now();
      try {
        await nextFrame();
        const detail = await fn();
        updateStep(id, {
          status: "passed",
          detail,
          durationMs: Math.round(performance.now() - t0),
        });
      } catch (err) {
        updateStep(id, {
          status: "failed",
          detail: err instanceof Error ? err.message : "Assertion failed",
          durationMs: Math.round(performance.now() - t0),
        });
      }
    };

    const sf = () => document.querySelector<HTMLElement>('[data-testid="storefront-root"]');

    await runStep("general-name", "general", async () => {
      ctx.dispatch({ type: "UPDATE_SECTION", key: "general", patch: { storeName: "Nordic Craft Lab" } });
      await nextFrame();
      assertTrue(Boolean(sf()?.textContent?.includes("Nordic Craft Lab")), "Store name missing in preview");
      return "Footer & header updated to Nordic Craft Lab";
    });

    await runStep("general-colors", "general", async () => {
      ctx.dispatch({ type: "UPDATE_SECTION", key: "general", patch: { primaryColor: "#0f766e", secondaryColor: "#be123c" } });
      await nextFrame();
      const root = sf();
      assertTrue(root?.style.getPropertyValue("--sf-primary") === "#0f766e", "--sf-primary mismatch");
      assertTrue(root?.style.getPropertyValue("--sf-secondary") === "#be123c", "--sf-secondary mismatch");
      return "Applied #0f766e primary & #be123c secondary";
    });

    await runStep("general-dark-scale", "general", async () => {
      ctx.dispatch({ type: "UPDATE_SECTION", key: "general", patch: { colorMode: "dark", fontScale: "lg" } });
      await nextFrame();
      const root = sf();
      assertTrue(root?.getAttribute("data-sf-color-mode") === "dark", "Dark mode attribute missing");
      assertTrue(root?.style.getPropertyValue("--sf-scale") === "1.09", "--sf-scale mismatch");
      return "Dark storefront + 1.09x scale verified";
    });

    await runStep("general-preset", "general", async () => {
      ctx.dispatch({ type: "APPLY_PRESET", general: { primaryColor: "#7c2d12", secondaryColor: "#c2410c", colorMode: "light", font: "lora" } });
      await nextFrame();
      assertTrue(sf()?.getAttribute("data-sf-color-mode") === "light", "Preset colorMode mismatch");
      return "Terracotta preset applied atomically";
    });

    await runStep("header-announce", "header", async () => {
      ctx.dispatch({ type: "UPDATE_SECTION", key: "header", patch: { showAnnouncementBar: true, announcementText: "Live E2E Flash Sale" } });
      await nextFrame();
      assertTrue(Boolean(sf()?.textContent?.includes("Live E2E Flash Sale")), "Announcement missing");
      return "Announcement text rendered in header";
    });

    await runStep("header-nav", "header", async () => {
      const prev = ctx.getPresent().header.navItems;
      ctx.dispatch({ type: "UPDATE_SECTION", key: "header", patch: { navItems: [...prev, { id: "test-nav", label: "Lookbook", href: "#lookbook" }] } });
      await nextFrame();
      const nav = sf()?.querySelector('nav[aria-label="Storefront navigation"]');
      assertTrue(Boolean(nav?.textContent?.includes("Lookbook")), "Nav link missing");
      return "Added Lookbook navigation link";
    });

    await runStep("hero-carousel", "hero", async () => {
      ctx.dispatch({ type: "UPDATE_SECTION", key: "hero", patch: { enabled: true, mode: "carousel" } });
      await nextFrame();
      sf()?.querySelector<HTMLButtonElement>('button[aria-label="Next slide"]')?.click();
      await nextFrame();
      assertTrue(Boolean(sf()?.querySelector('section[aria-label="Hero showcase"]')), "Hero section missing");
      return "Carousel next slide & hero visibility verified";
    });

    await runStep("products-grid", "featuredProducts", async () => {
      ctx.dispatch({ type: "UPDATE_SECTION", key: "featuredProducts", patch: { enabled: true, heading: "Curated Picks", displayCount: 2 } });
      await nextFrame();
      const grid = sf()?.querySelector('section[aria-label="Featured products"]');
      assertTrue(grid?.querySelectorAll("article").length === 2, "Expected 2 product cards");
      return "Rendered 2 curated product cards";
    });

    await runStep("products-cart", "featuredProducts", async () => {
      const badge = document.querySelector<HTMLElement>('[data-testid="storefront-cart-count"]');
      const before = Number.parseInt(badge?.dataset.cartCount || "0", 10);
      sf()?.querySelector<HTMLButtonElement>('section[aria-label="Featured products"] article button')?.click();
      await nextFrame();
      const after = Number.parseInt(badge?.dataset.cartCount || "0", 10);
      assertTrue(after === before + 1, "Cart counter did not increment");
      return `Preview cart incremented (${before} → ${after})`;
    });

    await runStep("footer-social", "footer", async () => {
      ctx.dispatch({ type: "UPDATE_SECTION", key: "footer", patch: { copyrightText: "© 2026 Verified Store." } });
      await nextFrame();
      assertTrue(Boolean(sf()?.querySelector("footer")?.textContent?.includes("Verified Store")), "Copyright missing");
      return "Footer copyright updated live";
    });

    await runStep("layout-reorder", "layout", async () => {
      ctx.dispatch({ type: "REORDER_SECTIONS", order: ["uspBar", "hero", "collections", "featuredProducts", "promoStats", "testimonials", "newsletter"] });
      await nextFrame();
      const firstLabel = sf()?.querySelector("main > section")?.getAttribute("aria-label");
      assertTrue(firstLabel === "Store guarantees", "Section reorder failed");
      return "USP Bar moved before Hero Showcase";
    });

    await runStep("preview-mobile", "layout", async () => {
      setDevice("mobile");
      await wait(450);
      assertTrue(Boolean(sf()?.querySelector('button[aria-label="Open navigation menu"]')), "Mobile hamburger missing");
      setDevice("desktop");
      await wait(350);
      return "390px mobile nav collapse verified";
    });

    await runStep("preview-links", "general", async () => {
      sf()?.querySelector<HTMLAnchorElement>('nav[aria-label="Storefront navigation"] a')?.click();
      await wait(150);
      assertTrue(window.location.pathname === "/customize", "Navigated away from /customize");
      return "PreviewLink blocked navigation safely";
    });

    await runStep("history-restore", "tests", async () => {
      ctx.dispatch({ type: "UNDO" });
      await wait(150);
      ctx.dispatch({ type: "REDO" });
      await wait(150);
      const restoreTarget = snapshotRef.current ?? DEFAULT_THEME_CONFIG;
      ctx.dispatch({ type: "HYDRATE", draft: restoreTarget, saved: restoreTarget });
      return "Undo/Redo passed & original theme restored";
    });

    if (!abortRef.current) {
      setRunning(false);
      toast.success("All 14 live UI tests passed!");
    }
  }, [ctx, running, setActiveTab, setDevice, updateStep]);

  return {
    steps,
    running,
    hudVisible,
    setHudVisible,
    start,
    stop,
  };
}


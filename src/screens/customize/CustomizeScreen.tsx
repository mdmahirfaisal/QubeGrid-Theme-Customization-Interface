"use client";

import { MotionConfig } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { StorefrontScreen } from "@/screens/storefront/StorefrontScreen";
import {
  useHistoryControls,
  useHydrated,
  useIsDirty,
  useThemeActions,
} from "@/store/theme-config/hooks";
import type { CustomizerTabId } from "@/types/theme-config";
import { CustomizeSkeleton } from "./components/CustomizeSkeleton";
import { DiscardChangesDialog } from "./components/DiscardChangesDialog";
import { LiveTestHud } from "./components/LiveTestHud";
import { ResetDefaultsDialog } from "./components/ResetDefaultsDialog";
import { SaveDiscardBar } from "./components/SaveDiscardBar";
import { TestConfirmDialog } from "./components/TestConfirmDialog";
import { TopBar } from "./components/TopBar";
import { UndoRedoControls } from "./components/UndoRedoControls";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
import { useLiveTestRunner } from "./hooks/useLiveTestRunner";
import { usePreviewDevice } from "./hooks/usePreviewDevice";
import { useUnsavedChangesGuard } from "./hooks/useUnsavedChangesGuard";
import { CustomizerPanel } from "./panel/CustomizerPanel";
import { AutoTestTab } from "./panel/tabs/AutoTestTab";
import { FeaturedProductsTab } from "./panel/tabs/FeaturedProductsTab";
import { FooterTab } from "./panel/tabs/FooterTab";
import { GeneralTab } from "./panel/tabs/GeneralTab";
import { HeaderTab } from "./panel/tabs/HeaderTab";
import { HeroTab } from "./panel/tabs/HeroTab";
import { LayoutTab } from "./panel/tabs/LayoutTab";
import { PreviewPane } from "./preview/PreviewPane";

export function CustomizeScreen() {
  const hydrated = useHydrated();
  const isDirty = useIsDirty();
  const { undo, redo } = useHistoryControls();
  const { saveConfig, discardChanges, resetDefaults } = useThemeActions();
  const { device, setDevice, mobileView, setMobileView } = usePreviewDevice();

  const [activeTab, setActiveTab] = useState<CustomizerTabId>("general");
  const [discardOpen, setDiscardOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [testConfirmOpen, setTestConfirmOpen] = useState(false);

  const liveRunner = useLiveTestRunner({
    setActiveTab,
    setDevice,
    setMobileView,
  });

  useKeyboardShortcuts({ onUndo: undo, onRedo: redo, onSave: saveConfig });
  useUnsavedChangesGuard(isDirty);

  if (!hydrated) {
    return <CustomizeSkeleton />;
  }

  const renderTab = (tab: CustomizerTabId) => {
    switch (tab) {
      case "tests":
        return (
          <AutoTestTab
            steps={liveRunner.steps}
            running={liveRunner.running}
            delayMs={liveRunner.delayMs}
            onDelayChange={liveRunner.setDelayMs}
            onRunAllClick={() => setTestConfirmOpen(true)}
            onRunSingle={liveRunner.runSingle}
          />
        );
      case "general":
        return <GeneralTab />;
      case "header":
        return <HeaderTab />;
      case "hero":
        return <HeroTab />;
      case "featuredProducts":
        return <FeaturedProductsTab />;
      case "footer":
        return <FooterTab />;
      case "layout":
        return <LayoutTab />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex h-dvh flex-col overflow-hidden bg-background">
        <TopBar
          device={device}
          onDeviceChange={setDevice}
          mobileView={mobileView}
          onMobileViewChange={setMobileView}
          historySlot={<UndoRedoControls />}
          actionsSlot={
            <SaveDiscardBar
              isDirty={isDirty}
              onSave={saveConfig}
              onDiscardClick={() => setDiscardOpen(true)}
            />
          }
        />

        <div className="flex min-h-0 flex-1">
          <div
            className={cn(
              "min-h-0 w-full lg:flex lg:w-auto",
              mobileView === "edit" ? "flex" : "hidden"
            )}
          >
            <CustomizerPanel
              activeTab={activeTab}
              onTabChange={setActiveTab}
              showLayoutTab
              onResetClick={() => setResetOpen(true)}
              renderTabContent={renderTab}
            />
          </div>

          <div
            className={cn(
              "min-h-0 flex-1 lg:flex",
              mobileView === "preview" ? "flex" : "hidden"
            )}
          >
            <PreviewPane device={device}>
              <StorefrontScreen />
            </PreviewPane>
          </div>
        </div>

        <LiveTestHud
          visible={liveRunner.hudVisible}
          running={liveRunner.running}
          delayMs={liveRunner.delayMs}
          steps={liveRunner.steps}
          activeRunIds={liveRunner.activeRunIds}
          onStop={liveRunner.stop}
          onClose={() => liveRunner.setHudVisible(false)}
        />

        <DiscardChangesDialog
          open={discardOpen}
          onOpenChange={setDiscardOpen}
          onConfirm={() => {
            discardChanges();
            setDiscardOpen(false);
          }}
        />
        <ResetDefaultsDialog
          open={resetOpen}
          onOpenChange={setResetOpen}
          onConfirm={() => {
            resetDefaults();
            setResetOpen(false);
          }}
        />
        <TestConfirmDialog
          open={testConfirmOpen}
          onOpenChange={setTestConfirmOpen}
          onConfirm={() => {
            setTestConfirmOpen(false);
            void liveRunner.startAll();
          }}
        />
      </div>
    </MotionConfig>
  );
}

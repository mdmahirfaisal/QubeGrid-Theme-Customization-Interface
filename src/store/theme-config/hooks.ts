"use client";

import { useCallback, useContext } from "react";
import { toast } from "sonner";
import type {
  GeneralSettings,
  SectionId,
  SectionKey,
  ThemeConfig,
} from "@/types/theme-config";
import {
  clearDraftConfig,
  writeSavedConfig,
} from "./persistence";
import { selectIsDirty } from "./selectors";
import {
  ThemeConfigDispatchContext,
  ThemeConfigStateContext,
} from "./ThemeConfigProvider";

function useThemeState() {
  const ctx = useContext(ThemeConfigStateContext);
  if (!ctx) {
    throw new Error("useThemeConfig must be used inside ThemeConfigProvider.");
  }
  return ctx;
}

function useThemeDispatch() {
  const ctx = useContext(ThemeConfigDispatchContext);
  if (!ctx) {
    throw new Error("useThemeActions must be used inside ThemeConfigProvider.");
  }
  return ctx;
}

export function useThemeConfig(): ThemeConfig {
  return useThemeState().present;
}

export function useSectionConfig<K extends SectionKey>(key: K): ThemeConfig[K] {
  return useThemeState().present[key];
}

export function useHydrated(): boolean {
  return useThemeState().hydrated;
}

export function useIsDirty(): boolean {
  return selectIsDirty(useThemeState());
}

export function useHistoryControls() {
  const state = useThemeState();
  const { dispatch } = useThemeDispatch();

  const undo = useCallback(() => dispatch({ type: "UNDO" }), [dispatch]);
  const redo = useCallback(() => dispatch({ type: "REDO" }), [dispatch]);

  return {
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    undo,
    redo,
  };
}

export function useThemeActions() {
  const { dispatch, getPresent } = useThemeDispatch();

  const updateSection = useCallback(
    <K extends SectionKey>(
      key: K,
      patch: Partial<ThemeConfig[K]>,
      coalesceKey?: string
    ) => {
      dispatch({ type: "UPDATE_SECTION", key, patch, coalesceKey });
    },
    [dispatch]
  );

  const applyPreset = useCallback(
    (general: Partial<GeneralSettings>, label?: string) => {
      dispatch({ type: "APPLY_PRESET", general });
      if (label) {
        toast.success(`Applied "${label}" theme preset.`);
      }
    },
    [dispatch]
  );

  const reorderSections = useCallback(
    (order: SectionId[]) => {
      dispatch({ type: "REORDER_SECTIONS", order });
    },
    [dispatch]
  );

  const saveConfig = useCallback(() => {
    const res = writeSavedConfig(getPresent());
    if (!res.ok) {
      toast.error(res.error ?? "Failed to save theme.");
      return false;
    }
    dispatch({ type: "SAVE" });
    toast.success("Theme changes saved.");
    return true;
  }, [dispatch, getPresent]);

  const discardChanges = useCallback(() => {
    clearDraftConfig();
    dispatch({ type: "DISCARD" });
    toast.info("Reverted to last saved theme.");
  }, [dispatch]);

  const resetDefaults = useCallback(() => {
    dispatch({ type: "RESET_DEFAULTS" });
    toast.info("Reset to default theme. Save to keep or Undo to revert.");
  }, [dispatch]);

  return {
    updateSection,
    applyPreset,
    reorderSections,
    saveConfig,
    discardChanges,
    resetDefaults,
  };
}

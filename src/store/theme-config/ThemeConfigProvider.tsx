"use client";

import {
  createContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type Dispatch,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { deepEqual } from "@/lib/equal";
import type { ThemeConfig } from "@/types/theme-config";
import type { ThemeAction } from "./actions";
import {
  loadPersistedConfigs,
  writeDraftConfig,
} from "./persistence";
import {
  INITIAL_HISTORY_STATE,
  themeConfigReducer,
  type HistoryState,
} from "./reducer";

export interface ThemeDispatchContextValue {
  dispatch: Dispatch<ThemeAction>;
  getPresent: () => ThemeConfig;
}

export const ThemeConfigStateContext = createContext<HistoryState | null>(null);
export const ThemeConfigDispatchContext =
  createContext<ThemeDispatchContextValue | null>(null);

const DRAFT_DEBOUNCE_MS = 500;

export function ThemeConfigProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    themeConfigReducer,
    INITIAL_HISTORY_STATE
  );
  const quotaToastShownRef = useRef(false);
  const presentRef = useRef(state.present);

  useEffect(() => {
    presentRef.current = state.present;
  }, [state.present]);

  const dispatchValue = useMemo<ThemeDispatchContextValue>(
    () => ({
      dispatch,
      getPresent: () => presentRef.current,
    }),
    []
  );

  // Hydrate draft & saved snapshots on client mount only
  useEffect(() => {
    const { draft, saved } = loadPersistedConfigs();
    dispatch({ type: "HYDRATE", draft, saved });
  }, []);

  // Debounced auto-save for draft snapshot after hydration
  useEffect(() => {
    if (!state.hydrated) return;

    const timer = window.setTimeout(() => {
      if (deepEqual(state.present, state.saved)) return;
      const result = writeDraftConfig(state.present);
      if (!result.ok && !quotaToastShownRef.current) {
        quotaToastShownRef.current = true;
        toast.error(result.error ?? "Failed to auto-save draft.");
      } else if (result.ok) {
        quotaToastShownRef.current = false;
      }
    }, DRAFT_DEBOUNCE_MS);

    return () => window.clearTimeout(timer);
  }, [state.hydrated, state.present, state.saved]);

  return (
    <ThemeConfigStateContext.Provider value={state}>
      <ThemeConfigDispatchContext.Provider value={dispatchValue}>
        {children}
      </ThemeConfigDispatchContext.Provider>
    </ThemeConfigStateContext.Provider>
  );
}

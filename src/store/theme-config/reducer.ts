import { deepEqual } from "@/lib/equal";
import type { ThemeConfig } from "@/types/theme-config";
import type { ThemeAction } from "./actions";
import { DEFAULT_THEME_CONFIG } from "./defaults";

export const MAX_HISTORY = 50;
export const COALESCE_WINDOW_MS = 600;

export interface HistoryState {
  past: ThemeConfig[];
  present: ThemeConfig;
  future: ThemeConfig[];
  saved: ThemeConfig;
  lastCoalesceKey?: string;
  lastChangeAt?: number;
  hydrated: boolean;
}

export const INITIAL_HISTORY_STATE: HistoryState = {
  past: [],
  present: DEFAULT_THEME_CONFIG,
  future: [],
  saved: DEFAULT_THEME_CONFIG,
  hydrated: false,
};

function pushHistory(
  past: ThemeConfig[],
  snapshot: ThemeConfig
): ThemeConfig[] {
  const next = [...past, snapshot];
  return next.length > MAX_HISTORY
    ? next.slice(next.length - MAX_HISTORY)
    : next;
}

export function themeConfigReducer(
  state: HistoryState,
  action: ThemeAction
): HistoryState {
  switch (action.type) {
    case "HYDRATE": {
      const present = action.draft ?? action.saved;
      return {
        past: [],
        present,
        future: [],
        saved: action.saved,
        hydrated: true,
      };
    }

    case "UPDATE_SECTION": {
      const currentSlice = state.present[action.key];
      const nextSlice = {
        ...currentSlice,
        ...action.patch,
      } as ThemeConfig[typeof action.key];

      if (deepEqual(currentSlice, nextSlice)) {
        return state;
      }

      // Structural sharing: only replace the updated slice reference
      const nextPresent: ThemeConfig = {
        ...state.present,
        [action.key]: nextSlice,
      };

      const now = action.timestamp ?? Date.now();
      const shouldCoalesce =
        Boolean(action.coalesceKey) &&
        state.lastCoalesceKey === action.coalesceKey &&
        typeof state.lastChangeAt === "number" &&
        now - state.lastChangeAt <= COALESCE_WINDOW_MS &&
        state.past.length > 0;

      return {
        ...state,
        past: shouldCoalesce
          ? state.past
          : pushHistory(state.past, state.present),
        present: nextPresent,
        future: [],
        lastCoalesceKey: action.coalesceKey,
        lastChangeAt: now,
      };
    }

    case "APPLY_PRESET": {
      const nextGeneral = { ...state.present.general, ...action.general };
      if (deepEqual(state.present.general, nextGeneral)) {
        return state;
      }
      return {
        ...state,
        past: pushHistory(state.past, state.present),
        present: {
          ...state.present,
          general: nextGeneral,
        },
        future: [],
        lastCoalesceKey: undefined,
        lastChangeAt: undefined,
      };
    }

    case "REORDER_SECTIONS": {
      if (deepEqual(state.present.sectionOrder, action.order)) {
        return state;
      }
      return {
        ...state,
        past: pushHistory(state.past, state.present),
        present: {
          ...state.present,
          sectionOrder: [...action.order],
        },
        future: [],
        lastCoalesceKey: undefined,
        lastChangeAt: undefined,
      };
    }

    case "UNDO": {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return {
        ...state,
        past: state.past.slice(0, -1),
        present: previous,
        future: [state.present, ...state.future].slice(0, MAX_HISTORY),
        lastCoalesceKey: undefined,
        lastChangeAt: undefined,
      };
    }

    case "REDO": {
      if (state.future.length === 0) return state;
      const [next, ...restFuture] = state.future;
      return {
        ...state,
        past: pushHistory(state.past, state.present),
        present: next,
        future: restFuture,
        lastCoalesceKey: undefined,
        lastChangeAt: undefined,
      };
    }

    case "SAVE": {
      return {
        ...state,
        saved: state.present,
        lastCoalesceKey: undefined,
        lastChangeAt: undefined,
      };
    }

    case "DISCARD": {
      return {
        ...state,
        past: [],
        present: state.saved,
        future: [],
        lastCoalesceKey: undefined,
        lastChangeAt: undefined,
      };
    }

    case "RESET_DEFAULTS": {
      if (deepEqual(state.present, DEFAULT_THEME_CONFIG)) {
        return state;
      }
      return {
        ...state,
        past: pushHistory(state.past, state.present),
        present: DEFAULT_THEME_CONFIG,
        future: [],
        lastCoalesceKey: undefined,
        lastChangeAt: undefined,
      };
    }

    default:
      return state;
  }
}


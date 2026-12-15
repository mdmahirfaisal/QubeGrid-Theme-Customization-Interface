import type {
  GeneralSettings,
  SectionId,
  SectionKey,
  ThemeConfig,
} from "@/types/theme-config";

export type ThemeAction =
  | {
      type: "UPDATE_SECTION";
      key: SectionKey;
      patch: Partial<ThemeConfig[SectionKey]>;
      coalesceKey?: string;
      timestamp?: number;
    }
  | { type: "APPLY_PRESET"; general: Partial<GeneralSettings> }
  | { type: "REORDER_SECTIONS"; order: SectionId[] }
  | { type: "UNDO" }
  | { type: "REDO" }
  | { type: "SAVE" }
  | { type: "DISCARD" }
  | { type: "RESET_DEFAULTS" }
  | { type: "HYDRATE"; draft: ThemeConfig | null; saved: ThemeConfig };


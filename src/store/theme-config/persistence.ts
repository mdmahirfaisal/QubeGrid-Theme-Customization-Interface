import { themeConfigSchema } from "@/lib/validation";
import type { ThemeConfig } from "@/types/theme-config";
import { DEFAULT_THEME_CONFIG } from "./defaults";

export const STORAGE_KEY_SAVED = "qubegrid:theme-config:v1:saved";
export const STORAGE_KEY_DRAFT = "qubegrid:theme-config:v1:draft";

export interface StorageWriteResult {
  ok: boolean;
  error?: string;
}

function parseStoredConfig(raw: string | null): ThemeConfig | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    const result = themeConfigSchema.safeParse(parsed);
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

export function loadPersistedConfigs(): {
  draft: ThemeConfig | null;
  saved: ThemeConfig;
} {
  if (typeof window === "undefined") {
    return { draft: null, saved: DEFAULT_THEME_CONFIG };
  }

  try {
    const savedRaw = window.localStorage.getItem(STORAGE_KEY_SAVED);
    const draftRaw = window.localStorage.getItem(STORAGE_KEY_DRAFT);
    const saved = parseStoredConfig(savedRaw) ?? DEFAULT_THEME_CONFIG;
    const draft = parseStoredConfig(draftRaw);
    return { draft, saved };
  } catch {
    return { draft: null, saved: DEFAULT_THEME_CONFIG };
  }
}

function writeStorageItem(key: string, config: ThemeConfig): StorageWriteResult {
  if (typeof window === "undefined") return { ok: true };
  try {
    window.localStorage.setItem(key, JSON.stringify(config));
    return { ok: true };
  } catch (err) {
    const message =
      err instanceof Error && err.name === "QuotaExceededError"
        ? "Browser storage quota exceeded. Try a smaller image or URL."
        : "Unable to save configuration to browser storage.";
    return { ok: false, error: message };
  }
}

export function writeDraftConfig(config: ThemeConfig): StorageWriteResult {
  return writeStorageItem(STORAGE_KEY_DRAFT, config);
}

export function writeSavedConfig(config: ThemeConfig): StorageWriteResult {
  const savedRes = writeStorageItem(STORAGE_KEY_SAVED, config);
  if (!savedRes.ok) return savedRes;
  return writeStorageItem(STORAGE_KEY_DRAFT, config);
}

export function clearDraftConfig(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY_DRAFT);
  } catch {
    // Ignore storage access errors when clearing draft
  }
}


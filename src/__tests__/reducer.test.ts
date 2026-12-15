import { describe, expect, it } from "vitest";
import { DEFAULT_THEME_CONFIG } from "@/store/theme-config/defaults";
import {
  COALESCE_WINDOW_MS,
  INITIAL_HISTORY_STATE,
  MAX_HISTORY,
  themeConfigReducer,
} from "@/store/theme-config/reducer";
import { selectIsDirty } from "@/store/theme-config/selectors";

describe("themeConfigReducer", () => {
  it("hydrates draft and saved snapshots independently", () => {
    const draft = {
      ...DEFAULT_THEME_CONFIG,
      general: { ...DEFAULT_THEME_CONFIG.general, storeName: "Draft Shop" },
    };

    const hydrated = themeConfigReducer(INITIAL_HISTORY_STATE, {
      type: "HYDRATE",
      draft,
      saved: DEFAULT_THEME_CONFIG,
    });

    expect(hydrated.hydrated).toBe(true);
    expect(hydrated.present.general.storeName).toBe("Draft Shop");
    expect(hydrated.saved.general.storeName).toBe(
      DEFAULT_THEME_CONFIG.general.storeName
    );
    expect(selectIsDirty(hydrated)).toBe(true);

    const discarded = themeConfigReducer(hydrated, { type: "DISCARD" });
    expect(discarded.present.general.storeName).toBe(
      DEFAULT_THEME_CONFIG.general.storeName
    );
    expect(selectIsDirty(discarded)).toBe(false);
  });

  it("coalesces rapid updates sharing coalesceKey within 600ms", () => {
    let state = themeConfigReducer(INITIAL_HISTORY_STATE, {
      type: "HYDRATE",
      draft: null,
      saved: DEFAULT_THEME_CONFIG,
    });

    state = themeConfigReducer(state, {
      type: "UPDATE_SECTION",
      key: "general",
      patch: { storeName: "A" },
      coalesceKey: "general.storeName",
      timestamp: 1000,
    });
    state = themeConfigReducer(state, {
      type: "UPDATE_SECTION",
      key: "general",
      patch: { storeName: "AB" },
      coalesceKey: "general.storeName",
      timestamp: 1000 + COALESCE_WINDOW_MS - 100,
    });

    expect(state.past).toHaveLength(1);
    expect(state.present.general.storeName).toBe("AB");

    // Beyond coalesce window creates a second history entry
    state = themeConfigReducer(state, {
      type: "UPDATE_SECTION",
      key: "general",
      patch: { storeName: "ABC" },
      coalesceKey: "general.storeName",
      timestamp: 1500 + COALESCE_WINDOW_MS + 100,
    });

    expect(state.past).toHaveLength(2);
  });

  it("preserves unchanged section references (structural sharing)", () => {
    const base = themeConfigReducer(INITIAL_HISTORY_STATE, {
      type: "HYDRATE",
      draft: null,
      saved: DEFAULT_THEME_CONFIG,
    });

    const next = themeConfigReducer(base, {
      type: "UPDATE_SECTION",
      key: "hero",
      patch: { heading: "Updated Hero" },
    });

    expect(next.present.hero).not.toBe(base.present.hero);
    expect(next.present.general).toBe(base.present.general);
    expect(next.present.featuredProducts).toBe(base.present.featuredProducts);
    expect(next.present.footer).toBe(base.present.footer);
  });

  it("caps undo history at MAX_HISTORY and supports undo/redo", () => {
    let state = themeConfigReducer(INITIAL_HISTORY_STATE, {
      type: "HYDRATE",
      draft: null,
      saved: DEFAULT_THEME_CONFIG,
    });

    for (let i = 1; i <= MAX_HISTORY + 10; i++) {
      state = themeConfigReducer(state, {
        type: "UPDATE_SECTION",
        key: "general",
        patch: { storeName: `Store ${i}` },
        timestamp: i * 1000,
      });
    }

    expect(state.past).toHaveLength(MAX_HISTORY);

    const undone = themeConfigReducer(state, { type: "UNDO" });
    expect(undone.present.general.storeName).toBe(`Store ${MAX_HISTORY + 9}`);
    expect(undone.future).toHaveLength(1);

    const redone = themeConfigReducer(undone, { type: "REDO" });
    expect(redone.present.general.storeName).toBe(`Store ${MAX_HISTORY + 10}`);
  });

  it("applies preset atomically and keeps reset undoable", () => {
    let state = themeConfigReducer(INITIAL_HISTORY_STATE, {
      type: "HYDRATE",
      draft: null,
      saved: DEFAULT_THEME_CONFIG,
    });

    state = themeConfigReducer(state, {
      type: "APPLY_PRESET",
      general: { colorMode: "dark", primaryColor: "#f4f4f5" },
    });

    expect(state.present.general.colorMode).toBe("dark");
    expect(state.past).toHaveLength(1);

    const reset = themeConfigReducer(state, { type: "RESET_DEFAULTS" });
    expect(reset.present.general.colorMode).toBe("light");
    expect(reset.past).toHaveLength(2);

    const undoReset = themeConfigReducer(reset, { type: "UNDO" });
    expect(undoReset.present.general.colorMode).toBe("dark");
  });
});

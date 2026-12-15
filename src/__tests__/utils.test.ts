import { describe, expect, it } from "vitest";
import { normalizeHex, readableTextOn } from "@/lib/color";
import { deepEqual } from "@/lib/equal";
import { isValidUrlInput, safeHref } from "@/lib/safe-url";
import { themeConfigSchema } from "@/lib/validation";
import { DEFAULT_THEME_CONFIG } from "@/store/theme-config/defaults";
import { selectVisibleFeaturedProducts } from "@/store/theme-config/selectors";

describe("utilities & validation", () => {
  it("deepEqual ignores object key insertion order", () => {
    const a = { first: 1, nested: { x: "a", y: "b" } };
    const b = { nested: { y: "b", x: "a" }, first: 1 };
    expect(deepEqual(a, b)).toBe(true);
    expect(deepEqual(a, { ...b, first: 2 })).toBe(false);
  });

  it("safeHref blocks javascript: and data: schemes", () => {
    expect(safeHref("javascript:alert(1)")).toBe("#");
    expect(safeHref("data:text/html,<script>")).toBe("#");
    expect(safeHref("https://example.com")).toBe("https://example.com");
    expect(safeHref("#featured")).toBe("#featured");
    expect(safeHref("/collections")).toBe("/collections");
    expect(isValidUrlInput("javascript:void(0)")).toBe(false);
  });

  it("readableTextOn preserves accessible foreground contrast", () => {
    expect(readableTextOn("#ffffff")).toBe("#09090b");
    expect(readableTextOn("#18181b")).toBe("#ffffff");
    expect(normalizeHex("#abc")).toBe("#aabbcc");
  });

  it("validates DEFAULT_THEME_CONFIG against themeConfigSchema", () => {
    const parsed = themeConfigSchema.safeParse(DEFAULT_THEME_CONFIG);
    expect(parsed.success).toBe(true);
  });

  it("selectVisibleFeaturedProducts slices selected ids by displayCount", () => {
    const items = selectVisibleFeaturedProducts({
      enabled: true,
      heading: "Featured",
      displayCount: 2,
      selectedProductIds: ["prod-3", "prod-1", "prod-2"],
    });
    expect(items.map((p) => p.id)).toEqual(["prod-3", "prod-1"]);
  });
});


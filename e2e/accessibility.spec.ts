import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { CustomizerPage } from "./pages/CustomizerPage";

test.describe("Accessibility Audit", () => {
  test("has no critical or serious WCAG violations on /customize", async ({
    page,
  }) => {
    const customizer = new CustomizerPage(page);
    await customizer.goto();

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    const highSeverity = results.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );

    expect(highSeverity).toEqual([]);
  });
});


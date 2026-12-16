import { expect, test } from "@playwright/test";
import { CustomizerPage } from "./pages/CustomizerPage";

test.describe("In-Browser Cypress-Style Live UI Test Runner", () => {
  test("supports speed selection, single-test run, and full 16-step live DOM suite with restore", async ({
    page,
  }) => {
    test.setTimeout(60000);
    const customizer = new CustomizerPage(page);
    await customizer.goto();

    // Modify store name first to confirm snapshot restore works
    await page.getByLabel("Store name").fill("My Custom Store");
    await customizer.openTab("Auto Test");

    // Select Very Fast playback speed (250ms)
    await page.getByRole("button", { name: "Very Fast", exact: true }).click();
    await expect(page.getByText("250ms")).toBeVisible();

    // Run a single standalone test first (Cypress-style)
    await page
      .getByRole("button", { name: "Run General: Click Theme Presets" })
      .click();
    const hud = page.getByTestId("live-test-hud");
    await expect(hud).toBeVisible();
    await expect(hud.getByText("1/1 passed")).toBeVisible({ timeout: 10000 });
    await hud.getByRole("button", { name: "Close test HUD" }).click();

    // Run Layout reorder test standalone to verify state-independent reordering
    await page
      .getByRole("button", { name: "Run Layout: Reorder storefront body sections" })
      .click();
    await expect(hud).toBeVisible();
    await expect(hud.getByText("1/1 passed")).toBeVisible({ timeout: 10000 });
    await hud.getByRole("button", { name: "Close test HUD" }).click();

    // Run full 16-test suite via confirmation modal
    await page.getByRole("button", { name: "Run All 16 UI Tests" }).click();
    const dialog = page.getByRole("alertdialog");
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Start Automated Test" }).click();

    await expect(hud).toBeVisible();
    await expect(hud.getByText("16/16 passed")).toBeVisible({ timeout: 35000 });
    await expect(
      hud.getByRole("button", { name: "Close test HUD" })
    ).toBeVisible();

    // Original store name restored after suite finishes
    await customizer.openTab("General");
    await expect(
      page.getByRole("textbox", { name: "Store name" })
    ).toHaveValue("My Custom Store");
  });
});

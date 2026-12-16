import { expect, test } from "@playwright/test";
import { CustomizerPage } from "./pages/CustomizerPage";

test.describe("In-Browser Live UI Test Runner (HR Demo)", () => {
  test("opens confirmation modal from Auto Test tab, executes all 14 live assertions, and restores original theme", async ({
    page,
  }) => {
    const customizer = new CustomizerPage(page);
    await customizer.goto();

    // Modify store name first to confirm snapshot restore works
    await page.getByLabel("Store name").fill("My Custom Store");
    await customizer.openTab("Auto Test");

    await page.getByRole("button", { name: "Run Live UI Tests" }).click();
    const dialog = page.getByRole("alertdialog");
    await expect(dialog).toBeVisible();

    await dialog.getByRole("button", { name: "Start Automated Test" }).click();

    const hud = page.getByTestId("live-test-hud");
    await expect(hud).toBeVisible();
    await expect(hud.getByText("14/14 passed")).toBeVisible({ timeout: 20000 });

    // Original store name restored after suite finishes
    await customizer.openTab("General");
    await expect(page.getByLabel("Store name")).toHaveValue("My Custom Store");
  });
});


import { expect, test } from "@playwright/test";
import { CustomizerPage } from "./pages/CustomizerPage";

test.describe("History, Shortcuts, Persistence & Discard Confirmation", () => {
  test("supports undo/redo, protects native input Ctrl+Z, persists saved config, and discards draft after reload", async ({
    page,
  }) => {
    const customizer = new CustomizerPage(page);
    await customizer.goto();

    const storeInput = page.getByLabel("Store name");
    await storeInput.fill("Saved Boutique");

    // Ctrl+Z inside focused input must NOT undo the entire store state immediately to default
    await storeInput.focus();
    await page.keyboard.press("Control+z");
    await expect(
      customizer.storefrontRoot.locator("footer")
    ).toBeVisible();

    // Blur input & save
    await storeInput.fill("Saved Boutique");
    await customizer.saveChanges();
    await expect(page.getByRole("button", { name: "Saved" })).toBeVisible();

    // Edit draft, wait for debounced draft persistence, reload page
    await storeInput.fill("Unsaved Draft Shop");
    await expect(
      customizer.storefrontRoot.locator("footer").getByText("Unsaved Draft Shop")
    ).toBeVisible();
    await page.waitForTimeout(700);

    await page.reload();
    await expect(customizer.storefrontRoot).toBeVisible();
    await expect(page.getByLabel("Store name")).toHaveValue(
      "Unsaved Draft Shop"
    );

    // Discard restores last saved baseline
    await customizer.clickDiscardAndConfirm();
    await expect(page.getByLabel("Store name")).toHaveValue("Saved Boutique");
    await expect(
      customizer.storefrontRoot.locator("footer").getByText("Saved Boutique")
    ).toBeVisible();

    // Undo / Redo toolbar buttons work after Reset to defaults
    await customizer.clickResetAndConfirm();
    await expect(page.getByLabel("Store name")).toHaveValue("Kanso Studio");

    await customizer.undo();
    await expect(page.getByLabel("Store name")).toHaveValue("Saved Boutique");
    await customizer.redo();
    await expect(page.getByLabel("Store name")).toHaveValue("Kanso Studio");
  });
});


import { expect, test } from "@playwright/test";
import { CustomizerPage } from "./pages/CustomizerPage";

test.describe("Header Tab", () => {
  test("toggles announcement bar, edits copy, and manages navigation links", async ({
    page,
  }) => {
    const customizer = new CustomizerPage(page);
    await customizer.goto();
    await customizer.openTab("Header");

    // Update announcement copy
    const announcementInput = page.getByLabel("Announcement copy");
    await announcementInput.fill("Autumn Drop Now Live");
    await expect(
      customizer.storefrontRoot.getByText("Autumn Drop Now Live")
    ).toBeVisible();

    // Hide announcement bar
    await page.getByLabel("Show announcement bar").click();
    await expect(
      customizer.storefrontRoot.getByText("Autumn Drop Now Live")
    ).toBeHidden();

    // Add a new navigation link
    await page.getByRole("button", { name: /Add menu item/i }).click();
    const newLabel = page.getByLabel("Navigation item 5 label");
    await newLabel.fill("Lookbook");
    await expect(
      customizer.storefrontRoot
        .getByRole("navigation", { name: "Storefront navigation" })
        .getByRole("link", { name: "Lookbook" })
    ).toBeVisible();

    // Remove the added navigation link
    await page.getByRole("button", { name: "Remove Lookbook" }).click();
    await expect(
      customizer.storefrontRoot
        .getByRole("navigation", { name: "Storefront navigation" })
        .getByRole("link", { name: "Lookbook" })
    ).toBeHidden();
  });
});


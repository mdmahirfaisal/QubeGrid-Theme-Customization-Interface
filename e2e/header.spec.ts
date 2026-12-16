import { expect, test } from "@playwright/test";
import { CustomizerPage } from "./pages/CustomizerPage";

test.describe("Header Tab", () => {
  test("updates logo fallback, announcement bar, and adds, reorders, and removes navigation links", async ({
    page,
  }) => {
    const customizer = new CustomizerPage(page);
    await customizer.goto();
    await customizer.openTab("Header");

    // Set Logo URL to a valid local image and verify <img> renders, then clear for fallback
    const logoInput = page.getByLabel("Logo URL");
    await logoInput.fill("/products/ceramic-pourover.jpg");
    await expect(
      customizer.storefrontRoot.locator("header img[alt*='logo']")
    ).toBeVisible();
    await page.getByRole("button", { name: "Clear Logo URL" }).click();
    await expect(
      customizer.storefrontRoot.locator("header").getByText("Kanso Studio")
    ).toBeVisible();

    // Update announcement copy & toggle visibility
    await page.getByLabel("Announcement copy").fill("Autumn Drop Now Live");
    await expect(
      customizer.storefrontRoot.getByText("Autumn Drop Now Live")
    ).toBeVisible();

    await page.getByLabel("Show announcement bar").click();
    await expect(
      customizer.storefrontRoot.getByText("Autumn Drop Now Live")
    ).toBeHidden();

    // Add, reorder up, and remove navigation link
    await page.getByRole("button", { name: /Add menu item/i }).click();
    const newLabel = page.getByLabel("Navigation item 5 label");
    await newLabel.fill("Lookbook");
    await page
      .getByLabel("Navigation item 5 URL")
      .fill("#lookbook");

    const desktopNav = customizer.storefrontRoot.getByRole("navigation", {
      name: "Storefront navigation",
    });
    await expect(desktopNav.getByRole("link", { name: "Lookbook" })).toBeVisible();

    // Move Lookbook up 1 slot
    await page.getByRole("button", { name: "Move link up" }).last().click();
    const fourthLinkText = await desktopNav.locator("a").nth(3).textContent();
    expect(fourthLinkText).toBe("Lookbook");

    // Remove Lookbook
    await page.getByRole("button", { name: "Remove Lookbook" }).click();
    await expect(desktopNav.getByRole("link", { name: "Lookbook" })).toBeHidden();
  });
});

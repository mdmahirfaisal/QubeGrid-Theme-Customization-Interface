import { expect, test } from "@playwright/test";
import { CustomizerPage } from "./pages/CustomizerPage";

test.describe("Featured Products Tab", () => {
  test("updates heading, adjusts slider, filters product picker, increments preview bag, and toggles visibility", async ({
    page,
  }) => {
    const customizer = new CustomizerPage(page);
    await customizer.goto();
    await customizer.openTab("Products");

    // Change heading
    await page.getByLabel("Section heading").fill("Staff Picks");
    const productsRegion = customizer.storefrontRoot.getByRole("region", {
      name: "Featured products",
    });
    await expect(
      productsRegion.getByRole("heading", { name: "Staff Picks" })
    ).toBeVisible();

    // Adjust slider down by 1 -> 3 visible cards
    const sliderThumb = page.getByRole("slider");
    await sliderThumb.focus();
    await page.keyboard.press("ArrowLeft");
    await expect(productsRegion.locator("article")).toHaveCount(3);
    await expect(page.getByText("Showing 3 of 6 selected.")).toBeVisible();

    // Search & toggle product in picker
    await page.getByLabel("Search mock products").fill("Walnut");
    await expect(page.getByText("Walnut Acoustic Phone Dock")).toBeVisible();
    await page.getByText("Walnut Acoustic Phone Dock").click();
    await expect(page.getByText("7 selected", { exact: true })).toBeVisible();

    // Clicking Add to cart increments live NumberFlow cart badge
    const cartBadge = page.getByTestId("storefront-cart-count");
    await expect(cartBadge).toContainText("2");
    await productsRegion
      .getByRole("button", { name: "Add to cart" })
      .first()
      .click();
    await expect(cartBadge).toContainText("3");

    // Disable section removes it from preview
    await page.getByLabel("Enable featured products").click();
    await expect(productsRegion).toBeHidden();
  });
});

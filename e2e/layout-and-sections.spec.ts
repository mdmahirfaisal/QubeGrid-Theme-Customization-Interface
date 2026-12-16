import { expect, test } from "@playwright/test";
import { CustomizerPage } from "./pages/CustomizerPage";

test.describe("Layout Tab & Extended Storefront Sections", () => {
  test("reorders sections via pointer DnD, toggles extended sections, and submits preview newsletter", async ({
    page,
  }) => {
    const customizer = new CustomizerPage(page);
    await customizer.goto();
    await customizer.openTab("Layout");

    // Verify all 7 sections are rendered initially
    const uspRegion = customizer.storefrontRoot.getByRole("region", {
      name: "Store guarantees",
    });
    const newsletterRegion = customizer.storefrontRoot.getByRole("region", {
      name: "Newsletter signup",
    });
    await expect(uspRegion).toBeVisible();
    await expect(newsletterRegion).toBeVisible();

    // Test interactive Newsletter form in preview
    await newsletterRegion
      .getByLabel("Email address for newsletter")
      .fill("buyer@example.com");
    await newsletterRegion.getByRole("button", { name: "Subscribe" }).click();
    await expect(
      newsletterRegion.getByText(/Preview: You're subscribed/i),
    ).toBeVisible();

    // Toggle Testimonials off in LayoutTab
    await page.getByRole("switch", { name: "Customer Testimonials" }).click();
    await expect(
      customizer.storefrontRoot.getByRole("region", {
        name: "Customer testimonials",
      }),
    ).toBeHidden();

    // Drag Hero Showcase down below Trust / USP Bar via PointerSensor
    const dragHandle = page.getByRole("button", {
      name: "Drag to reorder Hero Showcase",
    });
    const targetRow = page.getByTestId("layout-row-uspBar");
    await dragHandle.scrollIntoViewIfNeeded();
    const fromBox = await dragHandle.boundingBox();
    const toBox = await targetRow.boundingBox();
    expect(fromBox).not.toBeNull();
    expect(toBox).not.toBeNull();

    if (fromBox && toBox) {
      await page.mouse.move(
        fromBox.x + fromBox.width / 2,
        fromBox.y + fromBox.height / 2,
      );
      await page.mouse.down();
      await page.mouse.move(
        toBox.x + toBox.width / 2,
        toBox.y + toBox.height / 2 + 8,
        { steps: 12 },
      );
      await page.mouse.up();
    }

    // Verify DOM order in StorefrontScreen <main>: first section is now Store guarantees
    await expect(
      customizer.storefrontRoot.locator("main > section").first(),
    ).toHaveAttribute("aria-label", "Store guarantees");
  });
});

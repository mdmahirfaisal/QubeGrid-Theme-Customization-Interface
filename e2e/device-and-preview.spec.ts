import { expect, test } from "@playwright/test";
import { CustomizerPage } from "./pages/CustomizerPage";

test.describe("Device Preview Modes, Mobile Dashboard Responsiveness & Link Safety", () => {
  test("redirects root to /customize, reflows on Mobile mode, blocks preview navigation, and isolates dark mode", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/customize$/);

    const customizer = new CustomizerPage(page);
    await expect(customizer.storefrontRoot).toBeVisible();

    // Clicking a PreviewLink must never leave /customize
    await customizer.storefrontRoot
      .getByRole("navigation", { name: "Storefront navigation" })
      .getByRole("link", { name: "New Arrivals" })
      .click();
    await expect(page).toHaveURL(/\/customize$/);

    // Switch to Mobile (390px) -> active radio state + hamburger menu becomes visible
    await customizer.switchDevice("Mobile preview");
    await expect(
      page.getByRole("radio", { name: "Mobile preview" })
    ).toHaveAttribute("aria-checked", "true");

    const mobileMenuBtn = customizer.storefrontRoot.getByRole("button", {
      name: "Open navigation menu",
    });
    await expect(mobileMenuBtn).toBeVisible();
    await mobileMenuBtn.click();
    await expect(
      customizer.storefrontRoot.getByRole("button", {
        name: "Close navigation menu",
      })
    ).toBeVisible();

    // Toggling dashboard theme must not alter storefront light mode
    await page
      .getByRole("button", { name: /Switch to (dark|light) mode/i })
      .click();
    await expect(customizer.storefrontRoot).toHaveAttribute(
      "data-sf-color-mode",
      "light"
    );
  });

  test("renders entire dashboard cleanly on 390x844 mobile viewport without horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/customize");
    await expect(page.getByLabel("Store name")).toBeVisible();

    // No horizontal page overflow on Edit view
    const editOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(editOverflow).toBe(false);

    // Switch to Preview view on mobile viewport
    const customizer = new CustomizerPage(page);
    await page.getByRole("radio", { name: "Live preview" }).click();
    await expect(
      page.getByRole("radio", { name: "Live preview" })
    ).toHaveAttribute("aria-checked", "true");
    await expect(customizer.storefrontRoot).toBeVisible();

    const previewOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(previewOverflow).toBe(false);
  });
});

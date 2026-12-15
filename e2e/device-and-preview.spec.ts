import { expect, test } from "@playwright/test";
import { CustomizerPage } from "./pages/CustomizerPage";

test.describe("Device Preview Modes, Link Safety & Theme Isolation", () => {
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

    // Switch to Mobile (390px) -> hamburger menu becomes visible
    await customizer.switchDevice("Mobile preview");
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
    const themeToggle = page.getByRole("button", {
      name: /Switch to (dark|light) mode/i,
    });
    await themeToggle.click();
    await expect(customizer.storefrontRoot).toHaveAttribute(
      "data-sf-color-mode",
      "light"
    );
  });
});


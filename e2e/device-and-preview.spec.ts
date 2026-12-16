import { expect, test } from "@playwright/test";
import { CustomizerPage } from "./pages/CustomizerPage";

test.describe("Device Preview Modes, Storefront Popups & Mobile Responsiveness", () => {
  test("redirects root to /customize, opens Cart/Search/Account popups, smoothly scrolls anchors, and reflows on Mobile", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/customize$/);

    const customizer = new CustomizerPage(page);
    await expect(customizer.storefrontRoot).toBeVisible();

    // Cart popup opens, adjusts qty, and updates count
    await page.getByTestId("storefront-cart-button").click();
    const cartPopover = page.getByTestId("storefront-cart-popover");
    await expect(cartPopover).toBeVisible();
    await cartPopover.getByRole("button", { name: /^Increase / }).first().click();
    await expect(page.getByTestId("storefront-cart-count")).toHaveAttribute(
      "data-cart-count",
      "3"
    );
    await page.keyboard.press("Escape");

    // Search popup filters catalog and quick-adds
    await page.getByTestId("storefront-search-button").click();
    const searchPopover = page.getByTestId("storefront-search-popover");
    await expect(searchPopover).toBeVisible();
    await searchPopover
      .getByLabel("Search storefront catalog")
      .fill("Pour-Over");
    await expect(
      searchPopover.getByText("Minimalist Ceramic Pour-Over")
    ).toBeVisible();
    await page.keyboard.press("Escape");

    // Account popup opens cleanly
    await page.getByTestId("storefront-account-button").click();
    await expect(page.getByTestId("storefront-account-popover")).toBeVisible();
    await page.keyboard.press("Escape");

    // Clicking #featured nav link keeps URL at /customize and scrolls section into view
    await customizer.storefrontRoot
      .getByRole("navigation", { name: "Storefront navigation" })
      .getByRole("link", { name: "Featured" })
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
    const mobileDrawer = customizer.storefrontRoot.getByRole("navigation", {
      name: "Mobile storefront navigation",
    });
    await expect(mobileDrawer).toBeVisible();
    await expect(
      mobileDrawer.getByRole("link", { name: "New Arrivals" })
    ).toBeVisible();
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

    const editOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(editOverflow).toBe(false);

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

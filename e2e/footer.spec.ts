import { expect, test } from "@playwright/test";
import { CustomizerPage } from "./pages/CustomizerPage";

test.describe("Footer Tab", () => {
  test("updates description, copyright, and toggles social media channels", async ({
    page,
  }) => {
    const customizer = new CustomizerPage(page);
    await customizer.goto();
    await customizer.openTab("Footer");

    await page
      .getByLabel("Brand description")
      .fill("Handcrafted homeware shipped worldwide.");
    await page
      .getByLabel("Copyright text")
      .fill("© 2026 QubeGrid Flagship.");

    const footer = customizer.storefrontRoot.locator("footer");
    await expect(
      footer.getByText("Handcrafted homeware shipped worldwide.")
    ).toBeVisible();
    await expect(footer.getByText("© 2026 QubeGrid Flagship.")).toBeVisible();

    // Enable YouTube social link and disable Instagram
    await page.getByLabel("Toggle YouTube").click();
    await expect(footer.getByRole("link", { name: "youtube" })).toBeVisible();

    await page.getByLabel("Toggle Instagram").click();
    await expect(footer.getByRole("link", { name: "instagram" })).toBeHidden();
  });
});


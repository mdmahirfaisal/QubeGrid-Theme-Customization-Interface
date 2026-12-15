import { expect, test } from "@playwright/test";
import { CustomizerPage } from "./pages/CustomizerPage";

test.describe("Hero Tab & Carousel", () => {
  test("edits hero copy, switches carousel slides, and toggles visibility", async ({
    page,
  }) => {
    const customizer = new CustomizerPage(page);
    await customizer.goto();
    await customizer.openTab("Hero");

    // Edit primary slide heading & CTA text
    await page.getByLabel("Heading", { exact: true }).fill("Timeless Studio Objects");
    await page.getByLabel("Button text").fill("Explore Now");

    const heroSection = customizer.storefrontRoot.getByRole("region", {
      name: "Hero showcase",
    });
    await expect(
      heroSection.getByRole("heading", { name: "Timeless Studio Objects" })
    ).toBeVisible();
    await expect(
      heroSection.getByRole("link", { name: "Explore Now" })
    ).toBeVisible();

    // Navigate carousel to slide 2
    await heroSection.getByRole("button", { name: "Next slide" }).click();
    await expect(
      heroSection.getByRole("heading", {
        name: /Warm studio essentials for focused workspaces/i,
      })
    ).toBeVisible();

    // Switch to Single banner mode hides carousel controls
    await page.getByLabel("Hero display mode").click();
    await page.getByRole("option", { name: "Single banner" }).click();
    await expect(
      heroSection.getByRole("button", { name: "Next slide" })
    ).toBeHidden();

    // Disable hero section removes it from preview
    await page.getByLabel("Enable hero section").click();
    await expect(heroSection).toBeHidden();
  });
});


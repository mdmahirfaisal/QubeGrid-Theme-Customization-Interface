import { expect, test } from "@playwright/test";
import { CustomizerPage } from "./pages/CustomizerPage";

test.describe("General Tab & Storefront Theming", () => {
  test("updates store name, palette CSS vars, font scale, color mode, and presets live", async ({
    page,
  }) => {
    const customizer = new CustomizerPage(page);
    await customizer.goto();

    // Store name updates footer & top bar chip
    const storeNameInput = page.getByLabel("Store name");
    await storeNameInput.fill("Atelier Nord");
    await expect(
      customizer.storefrontRoot.locator("footer").getByText("Atelier Nord")
    ).toBeVisible();

    // Primary & secondary colors update scoped CSS variables
    await page.getByRole("textbox", { name: "Primary color" }).fill("#0f766e");
    await page
      .getByRole("textbox", { name: "Secondary accent" })
      .fill("#be123c");

    const primaryVar = await customizer.storefrontRoot.evaluate((el) =>
      el.style.getPropertyValue("--sf-primary")
    );
    const secondaryVar = await customizer.storefrontRoot.evaluate((el) =>
      el.style.getPropertyValue("--sf-secondary")
    );
    expect(primaryVar).toBe("#0f766e");
    expect(secondaryVar).toBe("#be123c");

    // Storefront independent dark mode
    await page.getByLabel("Storefront color mode").click();
    await page.getByRole("option", { name: "Dark storefront" }).click();
    await expect(customizer.storefrontRoot).toHaveAttribute(
      "data-sf-color-mode",
      "dark"
    );

    // Typography scale updates --sf-scale
    await page.getByLabel("Typography scale").click();
    await page.getByRole("option", { name: "Editorial (Large)" }).click();
    const scaleVar = await customizer.storefrontRoot.evaluate((el) =>
      el.style.getPropertyValue("--sf-scale")
    );
    expect(scaleVar).toBe("1.09");

    // Apply 1-click preset
    await page.getByRole("button", { name: /Terracotta/i }).click();
    await expect(customizer.storefrontRoot).toHaveAttribute(
      "data-sf-color-mode",
      "light"
    );
    const presetPrimary = await customizer.storefrontRoot.evaluate((el) =>
      el.style.getPropertyValue("--sf-primary")
    );
    expect(presetPrimary).toBe("#7c2d12");
  });
});


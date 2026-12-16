import { expect, test } from "@playwright/test";
import { CustomizerPage } from "./pages/CustomizerPage";

test.describe("General Tab & Storefront Theming", () => {
  test("updates store name, typography, color popover swatches, dark mode, radius, button style, and presets", async ({
    page,
  }) => {
    const customizer = new CustomizerPage(page);
    await customizer.goto();

    // Verify pointer cursor on interactive buttons & radios
    const desktopRadioCursor = await page
      .getByRole("radio", { name: "Desktop preview" })
      .evaluate((el) => getComputedStyle(el).cursor);
    expect(desktopRadioCursor).toBe("pointer");

    // Store name updates footer
    await page.getByLabel("Store name").fill("Atelier Nord");
    await expect(
      customizer.storefrontRoot.locator("footer").getByText("Atelier Nord")
    ).toBeVisible();

    const saveCursor = await page
      .getByRole("button", { name: "Save", exact: true })
      .evaluate((el) => getComputedStyle(el).cursor);
    expect(saveCursor).toBe("pointer");

    // Font selection updates --font-playfair
    await page.getByLabel("Storefront typography").click();
    await page.getByRole("option", { name: /Playfair Display/i }).click();
    const fontVar = await customizer.storefrontRoot.evaluate(
      (el) => el.style.fontFamily
    );
    expect(fontVar).toContain("--font-playfair");

    // Primary color via popover swatch + secondary color via textbox
    await page.getByRole("button", { name: "Pick Primary color" }).click();
    await page.getByRole("button", { name: "Select preset #0f766e" }).click();
    await page.keyboard.press("Escape");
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

    // Typography scale, corner radius, and button style
    await page.getByLabel("Typography scale").click();
    await page.getByRole("option", { name: "Editorial (Large)" }).click();
    const scaleVar = await customizer.storefrontRoot.evaluate((el) =>
      el.style.getPropertyValue("--sf-scale")
    );
    expect(scaleVar).toBe("1.09");

    await page.getByLabel("Corner radius").click();
    await page.getByRole("option", { name: "Smooth pill" }).click();
    const radiusVar = await customizer.storefrontRoot.evaluate((el) =>
      el.style.getPropertyValue("--sf-radius")
    );
    expect(radiusVar).toBe("1.25rem");

    await page.getByLabel("Button style").click();
    await page.getByRole("option", { name: "Outline border" }).click();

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

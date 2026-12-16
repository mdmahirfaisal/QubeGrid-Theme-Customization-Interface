import { expect, type Locator, type Page } from "@playwright/test";

export type TabLabel =
  | "Auto Test"
  | "General"
  | "Header"
  | "Hero"
  | "Products"
  | "Footer"
  | "Layout";

export class CustomizerPage {
  readonly page: Page;
  readonly storefrontRoot: Locator;

  constructor(page: Page) {
    this.page = page;
    this.storefrontRoot = page.getByTestId("storefront-root");
  }

  async goto() {
    await this.page.goto("/customize");
    await expect(this.storefrontRoot).toBeVisible();
  }

  async openTab(label: TabLabel) {
    await this.page
      .getByRole("navigation", { name: "Theme customization sections" })
      .getByRole("button", { name: label, exact: true })
      .click();
  }

  async switchDevice(mode: "Desktop preview" | "Mobile preview") {
    await this.page.getByRole("radio", { name: mode }).click();
  }

  async saveChanges() {
    await this.page.getByRole("button", { name: "Save", exact: true }).click();
  }

  async clickDiscardAndConfirm() {
    await this.page.getByRole("button", { name: "Discard", exact: true }).click();
    await this.page
      .getByRole("alertdialog")
      .getByRole("button", { name: "Discard changes" })
      .click();
  }

  async clickResetAndConfirm() {
    await this.page
      .getByRole("button", { name: "Reset to defaults" })
      .click();
    await this.page
      .getByRole("alertdialog")
      .getByRole("button", { name: "Reset to defaults" })
      .click();
  }

  async undo() {
    await this.page.getByRole("button", { name: "Undo change" }).click();
  }

  async redo() {
    await this.page.getByRole("button", { name: "Redo change" }).click();
  }
}


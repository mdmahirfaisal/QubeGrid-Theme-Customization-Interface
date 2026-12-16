import {
  assertTrue,
  clickDomElement,
  closeDismissiblePopover,
  getStorefrontRoot,
  selectDropdownOption,
  typeIntoControl,
} from "./domTestHelpers";

export interface ScenarioContext {
  getDelay: () => number;
  setDevice: (mode: "desktop" | "mobile") => void;
}

type ScenarioFn = (ctx: ScenarioContext) => Promise<string>;

export const SCENARIOS_PART_1: Record<string, ScenarioFn> = {
  "general-presets": async ({ getDelay }) => {
    const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("button"));
    const midnightBtn = buttons.find((b) => b.textContent?.includes("Midnight")) ?? null;
    await clickDomElement(midnightBtn, getDelay(), "Midnight preset button not found");
    assertTrue(getStorefrontRoot()?.getAttribute("data-sf-color-mode") === "dark", "Midnight dark mode failed");

    const terracottaBtn = buttons.find((b) => b.textContent?.includes("Terracotta")) ?? null;
    await clickDomElement(terracottaBtn, getDelay(), "Terracotta preset button not found");
    assertTrue(getStorefrontRoot()?.getAttribute("data-sf-color-mode") === "light", "Terracotta light mode failed");
    return "Clicked Midnight & Terracotta preset buttons";
  },

  "general-identity": async ({ getDelay }) => {
    await typeIntoControl("#general-storeName", "Nordic Craft Lab", getDelay());
    assertTrue(Boolean(getStorefrontRoot()?.textContent?.includes("Nordic Craft Lab")), "Store name did not sync");
    await selectDropdownOption("#general-font", /Playfair Display/i, getDelay());
    assertTrue(Boolean(getStorefrontRoot()?.style.fontFamily.includes("playfair")), "Playfair font not applied");
    return "Typed store name & selected Playfair Display";
  },

  "general-colors": async ({ getDelay }) => {
    await clickDomElement('button[aria-label="Pick Primary color"]', getDelay(), "Primary color trigger missing");
    await clickDomElement('button[aria-label="Select preset #0f766e"]', getDelay(), "Color swatch #0f766e missing");
    await closeDismissiblePopover(getDelay());
    await typeIntoControl("#general-secondaryColor", "#be123c", getDelay());
    assertTrue(getStorefrontRoot()?.style.getPropertyValue("--sf-primary") === "#0f766e", "Primary color CSS var mismatch");
    assertTrue(getStorefrontRoot()?.style.getPropertyValue("--sf-secondary") === "#be123c", "Secondary color CSS var mismatch");
    return "Clicked swatch #0f766e & typed #be123c";
  },

  "general-style": async ({ getDelay }) => {
    await selectDropdownOption("#general-colorMode", /Dark storefront/i, getDelay());
    assertTrue(getStorefrontRoot()?.getAttribute("data-sf-color-mode") === "dark", "Storefront dark mode failed");
    await selectDropdownOption("#general-fontScale", /Editorial \(Large\)/i, getDelay());
    assertTrue(getStorefrontRoot()?.style.getPropertyValue("--sf-scale") === "1.09", "Scale 1.09 not applied");
    await selectDropdownOption("#general-borderRadius", /Smooth pill/i, getDelay());
    assertTrue(getStorefrontRoot()?.style.getPropertyValue("--sf-radius") === "1.25rem", "Pill radius not applied");
    await selectDropdownOption("#general-buttonStyle", /Outline border/i, getDelay());
    return "Tested dark mode, scale, pill radius & outline buttons";
  },

  "header-brand": async ({ getDelay }) => {
    await typeIntoControl("#header-logoUrl", "/products/ceramic-pourover.jpg", getDelay());
    assertTrue(Boolean(getStorefrontRoot()?.querySelector('header img[alt*="logo"]')), "Logo image missing");
    await clickDomElement('button[aria-label="Clear Logo URL"]', getDelay(), "Clear Logo URL button missing");
    await typeIntoControl("#header-announcementText", "Live Automation Flash Sale", getDelay());
    assertTrue(Boolean(getStorefrontRoot()?.textContent?.includes("Live Automation Flash Sale")), "Announcement text missing");
    await clickDomElement("#header-showAnnouncementBar", getDelay(), "Announcement switch missing");
    await clickDomElement("#header-showAnnouncementBar", getDelay(), "Announcement switch missing");
    return "Tested logo fallback & announcement toggle";
  },

  "header-nav": async ({ getDelay }) => {
    const addBtn = Array.from(document.querySelectorAll<HTMLButtonElement>("button")).find((b) =>
      b.textContent?.includes("Add menu item")
    ) ?? null;
    await clickDomElement(addBtn, getDelay(), "Add menu item button missing");
    await typeIntoControl('input[aria-label="Navigation item 5 label"]', "Lookbook", getDelay());
    await typeIntoControl('input[aria-label="Navigation item 5 URL"]', "#featured", getDelay());
    const navText = getStorefrontRoot()?.querySelector('nav[aria-label="Storefront navigation"]')?.textContent ?? "";
    assertTrue(navText.includes("Lookbook"), "Added Lookbook link missing");
    const upButtons = document.querySelectorAll<HTMLButtonElement>('button[aria-label="Move link up"]');
    await clickDomElement(upButtons[upButtons.length - 1] ?? null, getDelay(), "Move link up missing");
    await clickDomElement('button[aria-label="Remove Lookbook"]', getDelay(), "Remove Lookbook button missing");
    return "Added, edited URL, moved up & removed Lookbook";
  },

  "hero-carousel": async ({ getDelay }) => {
    await clickDomElement('button[aria-label="Next slide"]', getDelay(), "Carousel Next slide button missing");
    await selectDropdownOption("#hero-mode", /Single banner/i, getDelay());
    assertTrue(!getStorefrontRoot()?.querySelector('button[aria-label="Next slide"]'), "Carousel controls still visible");
    await clickDomElement("#hero-enabled", getDelay(), "Hero enable switch missing");
    assertTrue(!getStorefrontRoot()?.querySelector('section[aria-label="Hero showcase"]'), "Hero did not hide");
    await clickDomElement("#hero-enabled", getDelay(), "Hero enable switch missing");
    await selectDropdownOption("#hero-mode", /Carousel/i, getDelay());
    return "Tested carousel slide, mode switch & visibility";
  },

  "hero-content": async ({ getDelay }) => {
    await typeIntoControl("#hero-heading", "Sculpted Everyday Living", getDelay());
    await typeIntoControl("#hero-subheading", "Curated ceramics, textiles & desk tools.", getDelay());
    await typeIntoControl("#hero-buttonText", "Explore Objects", getDelay());
    await typeIntoControl("#hero-slide-2-heading", "Minimal Studio Workspace", getDelay());
    const heroText = getStorefrontRoot()?.querySelector('section[aria-label="Hero showcase"]')?.textContent ?? "";
    assertTrue(heroText.includes("Sculpted Everyday Living"), "Hero heading did not update");
    assertTrue(heroText.includes("Explore Objects"), "Hero CTA did not update");
    return "Updated Hero Slide 1, CTA & Slide 2 heading";
  },
};

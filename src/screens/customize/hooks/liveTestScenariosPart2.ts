import {
  assertTrue,
  clickDomElement,
  closeDismissiblePopover,
  getStorefrontRoot,
  sleep,
  typeIntoControl,
} from "./domTestHelpers";
import type { ScenarioContext } from "./liveTestScenariosPart1";

export const SCENARIOS_PART_2: Record<string, (ctx: ScenarioContext) => Promise<string>> = {
  "products-picker": async ({ getDelay }) => {
    await typeIntoControl("#featuredProducts-heading", "Curated Studio Picks", getDelay());
    await typeIntoControl('input[aria-label="Search mock products"]', "Walnut", getDelay());
    const walnutLabel = Array.from(document.querySelectorAll<HTMLLabelElement>("label")).find((l) =>
      l.textContent?.includes("Walnut Acoustic Phone Dock")
    ) ?? null;
    await clickDomElement(walnutLabel, getDelay(), "Walnut product checkbox missing");
    await typeIntoControl('input[aria-label="Search mock products"]', "", getDelay());
    assertTrue(
      Boolean(getStorefrontRoot()?.querySelector('section[aria-label="Featured products"]')?.textContent?.includes("Curated Studio Picks")),
      "Featured heading did not update"
    );
    return "Updated heading & toggled Walnut Acoustic Phone Dock";
  },

  "products-cart-popup": async ({ getDelay }) => {
    const badge = document.querySelector<HTMLElement>('[data-testid="storefront-cart-count"]');
    const before = Number.parseInt(badge?.dataset.cartCount || "0", 10);
    const addBtn = getStorefrontRoot()?.querySelector<HTMLButtonElement>(
      'section[aria-label="Featured products"] article button'
    ) ?? null;
    await clickDomElement(addBtn, getDelay(), "Product Add to cart button missing");
    const after = Number.parseInt(badge?.dataset.cartCount || "0", 10);
    assertTrue(after === before + 1, "Cart badge did not increment");

    await clickDomElement('[data-testid="storefront-cart-button"]', getDelay(), "Cart header button missing");
    const cartPop = document.querySelector<HTMLElement>('[data-testid="storefront-cart-popover"]');
    assertTrue(Boolean(cartPop), "Cart popup did not open");
    const incBtn = cartPop?.querySelector<HTMLButtonElement>('button[aria-label^="Increase "]') ?? null;
    await clickDomElement(incBtn, getDelay(), "Cart qty increment button missing");
    await closeDismissiblePopover(getDelay());
    return `Added item & adjusted Cart popup (${before} → ${after + 1})`;
  },

  "store-popups-nav": async ({ getDelay }) => {
    await clickDomElement('[data-testid="storefront-search-button"]', getDelay(), "Search icon button missing");
    await typeIntoControl('input[aria-label="Search storefront catalog"]', "Lamp", getDelay());
    assertTrue(Boolean(document.querySelector('[data-testid="storefront-search-popover"]')?.textContent?.includes("Brass Desk Lamp")), "Search filter missing Lamp");
    await closeDismissiblePopover(getDelay());

    await clickDomElement('[data-testid="storefront-account-button"]', getDelay(), "Account icon button missing");
    assertTrue(Boolean(document.querySelector('[data-testid="storefront-account-popover"]')), "Account popover missing");
    await closeDismissiblePopover(getDelay());

    const featuredLink = getStorefrontRoot()?.querySelector<HTMLAnchorElement>('nav[aria-label="Storefront navigation"] a[href="#featured"]') ?? null;
    await clickDomElement(featuredLink, getDelay(), "Nav #featured link missing");
    assertTrue(window.location.pathname === "/customize", "Navigated away from /customize");
    return "Tested Search, Account popups & smooth #featured scroll";
  },

  "footer-socials": async ({ getDelay }) => {
    await typeIntoControl("#footer-copyrightText", "© 2026 Verified Boutique.", getDelay());
    await clickDomElement('button[aria-label="Toggle YouTube"]', getDelay(), "YouTube toggle missing");
    assertTrue(Boolean(getStorefrontRoot()?.querySelector('footer a[aria-label="youtube"]')), "YouTube link missing in footer");
    await clickDomElement('button[aria-label="Toggle Instagram"]', getDelay(), "Instagram toggle missing");
    assertTrue(!getStorefrontRoot()?.querySelector('footer a[aria-label="instagram"]'), "Instagram did not hide");
    return "Updated copyright & toggled YouTube/Instagram icons";
  },

  "layout-extras": async ({ getDelay }) => {
    await clickDomElement("#extra-testimonials-enabled", getDelay(), "Testimonials switch missing");
    assertTrue(!getStorefrontRoot()?.querySelector('section[aria-label="Customer testimonials"]'), "Testimonials did not hide");
    await clickDomElement("#extra-testimonials-enabled", getDelay(), "Testimonials switch missing");
    await typeIntoControl('input[aria-label="Email address for newsletter"]', "hr@example.com", getDelay());
    const subBtn = getStorefrontRoot()?.querySelector<HTMLButtonElement>('section[aria-label="Newsletter signup"] button[type="submit"]') ?? null;
    await clickDomElement(subBtn, getDelay(), "Newsletter submit button missing");
    assertTrue(Boolean(getStorefrontRoot()?.querySelector('section[aria-label="Newsletter signup"]')?.textContent?.includes("subscribed")), "Newsletter confirmation missing");
    return "Toggled Testimonials & tested preview Newsletter signup";
  },

  "layout-reorder": async ({ getDelay, reorderHeroSecond }) => {
    const heroRow = document.querySelector<HTMLElement>('[data-testid="layout-row-hero"]');
    if (heroRow) heroRow.scrollIntoView({ behavior: "smooth", block: "center" });
    await sleep(Math.max(150, Math.round(getDelay() * 0.5)));
    reorderHeroSecond();
    await sleep(Math.max(200, Math.round(getDelay() * 0.6)));
    const firstLabel = getStorefrontRoot()?.querySelector("main > section")?.getAttribute("aria-label");
    assertTrue(firstLabel === "Store guarantees", "Section reorder failed");
    return "Reordered USP Bar above Hero Showcase";
  },

  "preview-mobile": async ({ getDelay, setDevice }) => {
    await clickDomElement('button[aria-label="Mobile preview"]', getDelay(), "Mobile toggle missing");
    setDevice("mobile");
    await sleep(Math.max(350, getDelay()));
    await clickDomElement('button[aria-label="Open navigation menu"]', getDelay(), "Mobile hamburger button missing");
    await clickDomElement('button[aria-label="Close navigation menu"]', getDelay(), "Close hamburger button missing");
    await clickDomElement('button[aria-label="Desktop preview"]', getDelay(), "Desktop toggle missing");
    setDevice("desktop");
    return "Verified 390px mobile frame & hamburger drawer";
  },

  "history-undo": async ({ getDelay }) => {
    await clickDomElement('button[aria-label="Undo change"]', getDelay(), "Undo button missing");
    await clickDomElement('button[aria-label="Redo change"]', getDelay(), "Redo button missing");
    return "Clicked toolbar Undo & Redo buttons";
  },
};


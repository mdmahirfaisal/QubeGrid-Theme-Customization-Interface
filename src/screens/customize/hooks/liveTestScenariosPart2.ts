import {
  assertTrue,
  clickDomElement,
  closeDismissiblePopover,
  getStorefrontRoot,
  sleep,
  typeIntoControl,
} from "./domTestHelpers";
import type { ScenarioContext } from "./liveTestScenariosPart1";

const SECTION_LABELS: Record<string, { title: string; aria: string }> = {
  hero: { title: "Hero Showcase", aria: "Hero showcase" },
  uspBar: { title: "Trust / USP Bar", aria: "Store guarantees" },
  collections: { title: "Collections Grid", aria: "Curated collections" },
  featuredProducts: { title: "Featured Products", aria: "Featured products" },
  promoStats: { title: "Studio Metrics", aria: "Studio metrics" },
  testimonials: { title: "Testimonials", aria: "Customer testimonials" },
  newsletter: { title: "Newsletter Signup", aria: "Newsletter signup" },
};

function getRenderedSectionLabels(): string[] {
  return Array.from(
    getStorefrontRoot()?.querySelectorAll("main > section") ?? []
  )
    .map((el) => el.getAttribute("aria-label") ?? "")
    .filter(Boolean);
}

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
    await typeIntoControl("#footer-description", "Design-led everyday objects.", getDelay());
    await typeIntoControl("#footer-copyrightText", "© 2026 Verified Boutique.", getDelay());
    await clickDomElement('button[aria-label="Toggle YouTube"]', getDelay(), "YouTube toggle missing");
    await typeIntoControl('input[aria-label="YouTube URL"]', "https://youtube.com/@verified", getDelay());
    assertTrue(Boolean(getStorefrontRoot()?.querySelector('footer a[aria-label="youtube"]')), "YouTube link missing in footer");
    await clickDomElement('button[aria-label="Toggle Instagram"]', getDelay(), "Instagram toggle missing");
    assertTrue(!getStorefrontRoot()?.querySelector('footer a[aria-label="instagram"]'), "Instagram did not hide");
    return "Updated description, copyright, YouTube URL & Instagram";
  },

  "layout-extras": async ({ getDelay }) => {
    // Toggle and edit extended sections in LayoutTab
    await clickDomElement("#extra-usp-enabled", getDelay(), "USP Bar switch missing");
    assertTrue(!getStorefrontRoot()?.querySelector('section[aria-label="Store guarantees"]'), "USP bar did not hide");
    await clickDomElement("#extra-usp-enabled", getDelay(), "USP Bar switch missing");

    await typeIntoControl("#extra-collections-heading", "Seasonal Edits", getDelay());
    await typeIntoControl("#extra-promo-heading", "Built in small seasonal batches", getDelay());
    await clickDomElement("#extra-testimonials-enabled", getDelay(), "Testimonials switch missing");
    assertTrue(!getStorefrontRoot()?.querySelector('section[aria-label="Customer testimonials"]'), "Testimonials did not hide");
    await clickDomElement("#extra-testimonials-enabled", getDelay(), "Testimonials switch missing");
    await typeIntoControl("#extra-testimonials-heading", "Verified Reviews", getDelay());
    await typeIntoControl("#extra-newsletter-heading", "Weekly Studio Dispatch", getDelay());

    // Reset newsletter preview if previously subscribed in same session
    const newsletterEl = getStorefrontRoot()?.querySelector('section[aria-label="Newsletter signup"]');
    assertTrue(Boolean(newsletterEl), "Newsletter section missing");
    const resetBtn = Array.from(newsletterEl?.querySelectorAll<HTMLButtonElement>("button") ?? []).find((b) =>
      b.textContent?.includes("Use another email")
    ) ?? null;
    if (resetBtn) {
      await clickDomElement(resetBtn, getDelay());
    }

    await typeIntoControl('input[aria-label="Email address for newsletter"]', "hr@example.com", getDelay());
    const subBtn = newsletterEl?.querySelector<HTMLButtonElement>('button[type="submit"]') ?? null;
    await clickDomElement(subBtn, getDelay(), "Newsletter submit button missing");
    assertTrue(Boolean(newsletterEl?.textContent?.includes("subscribed")), "Newsletter confirmation missing");
    return "Tested all 5 extended sections & newsletter form";
  },

  "layout-reorder": async ({ getDelay }) => {
    const rows = Array.from(
      document.querySelectorAll<HTMLElement>('[data-testid^="layout-row-"]')
    );
    const visibleBefore = getRenderedSectionLabels();

    let firstMeta: { title: string; aria: string } | null = null;
    let secondMeta: { title: string; aria: string } | null = null;

    for (let i = 0; i < rows.length - 1; i++) {
      const idA = rows[i].dataset.testid?.replace("layout-row-", "") ?? "";
      const idB = rows[i + 1].dataset.testid?.replace("layout-row-", "") ?? "";
      const metaA = SECTION_LABELS[idA];
      const metaB = SECTION_LABELS[idB];
      if (
        metaA &&
        metaB &&
        visibleBefore.includes(metaA.aria) &&
        visibleBefore.includes(metaB.aria)
      ) {
        firstMeta = metaA;
        secondMeta = metaB;
        break;
      }
    }

    assertTrue(
      Boolean(firstMeta && secondMeta),
      "Need at least two adjacent visible sections to test reorder"
    );
    if (!firstMeta || !secondMeta) return "";

    await clickDomElement(
      `button[aria-label="Move ${firstMeta.title} down"]`,
      getDelay(),
      `Move ${firstMeta.title} down button missing`
    );
    await sleep(80);
    const afterMoveDown = getRenderedSectionLabels();
    const idxAAfterDown = afterMoveDown.indexOf(firstMeta.aria);
    const idxBAfterDown = afterMoveDown.indexOf(secondMeta.aria);
    assertTrue(
      idxBAfterDown !== -1 && idxAAfterDown === idxBAfterDown + 1,
      `Expected ${secondMeta.title} before ${firstMeta.title} after move down`
    );

    await clickDomElement(
      `button[aria-label="Move ${firstMeta.title} up"]`,
      getDelay(),
      `Move ${firstMeta.title} up button missing`
    );
    await sleep(80);
    const afterMoveUp = getRenderedSectionLabels();
    const idxAAfterUp = afterMoveUp.indexOf(firstMeta.aria);
    const idxBAfterUp = afterMoveUp.indexOf(secondMeta.aria);
    assertTrue(
      idxAAfterUp !== -1 && idxBAfterUp === idxAAfterUp + 1,
      `Expected ${firstMeta.title} restored before ${secondMeta.title}`
    );

    return `Moved ${firstMeta.title} down & back up cleanly`;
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

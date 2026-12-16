export const sleep = (ms: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, ms));

export function assertTrue(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

export function getStorefrontRoot(): HTMLElement | null {
  return document.querySelector<HTMLElement>('[data-testid="storefront-root"]');
}

export async function highlightElement(
  el: HTMLElement,
  durationMs: number
): Promise<void> {
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  const prevOutline = el.style.outline;
  const prevOffset = el.style.outlineOffset;
  el.style.outline = "2px solid #4f46e5";
  el.style.outlineOffset = "2px";
  await sleep(Math.max(120, Math.round(durationMs * 0.45)));
  el.style.outline = prevOutline;
  el.style.outlineOffset = prevOffset;
}

export async function clickDomElement(
  selectorOrEl: string | HTMLElement | null,
  delayMs: number,
  notFoundMsg = "Target button not found"
): Promise<void> {
  const el =
    typeof selectorOrEl === "string"
      ? document.querySelector<HTMLElement>(selectorOrEl)
      : selectorOrEl;
  assertTrue(Boolean(el), notFoundMsg);
  if (!el) return;
  await highlightElement(el, delayMs);
  el.click();
  await sleep(Math.max(120, Math.round(delayMs * 0.55)));
}

export async function typeIntoControl(
  selector: string,
  value: string,
  delayMs: number
): Promise<void> {
  const el = document.querySelector<HTMLInputElement | HTMLTextAreaElement>(
    selector
  );
  assertTrue(Boolean(el), `Input not found: ${selector}`);
  if (!el) return;
  await highlightElement(el, delayMs);
  el.focus();

  const proto =
    el instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype
      : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
  setter?.call(el, value);
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
  await sleep(Math.max(120, Math.round(delayMs * 0.55)));
}

export async function selectDropdownOption(
  triggerSelector: string,
  optionText: RegExp,
  delayMs: number
): Promise<void> {
  await clickDomElement(
    triggerSelector,
    delayMs,
    `Select trigger not found: ${triggerSelector}`
  );
  await sleep(100);
  const options = Array.from(
    document.querySelectorAll<HTMLElement>('[role="option"]')
  );
  const target = options.find((opt) =>
    optionText.test(opt.textContent?.trim() ?? "")
  );
  assertTrue(Boolean(target), `Option matching ${optionText} not found`);
  if (target) {
    await clickDomElement(target, delayMs);
  }
}

export async function closeDismissiblePopover(delayMs: number): Promise<void> {
  document.dispatchEvent(
    new KeyboardEvent("keydown", { key: "Escape", bubbles: true })
  );
  await sleep(Math.max(100, Math.round(delayMs * 0.35)));
}


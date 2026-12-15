const SAFE_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"]);

/**
 * Sanitizes href values rendered inside the live preview so unsafe schemes
 * such as `javascript:` or `data:` are blocked and fall back to `#`.
 */
export function safeHref(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return "#";

  if (trimmed.startsWith("/") || trimmed.startsWith("#")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    return SAFE_PROTOCOLS.has(parsed.protocol) ? trimmed : "#";
  } catch {
    return "#";
  }
}

/**
 * Checks if a user-entered URL or relative anchor/path is valid for inline hints.
 */
export function isValidUrlInput(rawUrl: string, allowEmpty = true): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return allowEmpty;
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) return true;
  if (trimmed.startsWith("data:image/")) return true;

  try {
    const parsed = new URL(trimmed);
    return SAFE_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}


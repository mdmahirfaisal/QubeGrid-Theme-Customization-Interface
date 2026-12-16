"use client";

import { CheckCircle2, Mail } from "lucide-react";
import { memo, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import type { ButtonStyle, NewsletterSettings } from "@/types/theme-config";
import { getPrimaryButtonClasses } from "../theme-tokens";

interface NewsletterSectionProps {
  settings: NewsletterSettings;
  buttonStyle: ButtonStyle;
}

export const NewsletterSection = memo(function NewsletterSection({
  settings,
  buttonStyle,
}: NewsletterSectionProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  if (!settings.enabled) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section
      id="journal"
      aria-label="Newsletter signup"
      className="border-t border-sf-border bg-sf-surface-alt py-12 @lg:py-14"
    >
      <div className="mx-auto max-w-2xl px-4 text-center @lg:px-8">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-sf-bg text-sf-secondary shadow-xs">
          <Mail className="h-4 w-4" aria-hidden="true" />
        </div>
        <h2 className="text-[calc(1.35rem*var(--sf-scale))] font-bold tracking-tight text-sf-fg">
          {settings.heading.trim() || "Join the seasonal journal"}
        </h2>
        {settings.subheading.trim() ? (
          <p className="mt-2 text-[calc(0.875rem*var(--sf-scale))] text-sf-muted-fg">
            {settings.subheading}
          </p>
        ) : null}

        {subscribed ? (
          <div className="mt-6 flex flex-col items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-sf-border bg-sf-bg px-4 py-2 text-xs font-medium text-sf-fg">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Preview: You&apos;re subscribed to studio dispatches.</span>
            </div>
            <button
              type="button"
              onClick={() => setSubscribed(false)}
              className="text-[11px] text-sf-muted-fg underline hover:text-sf-fg"
            >
              Use another email
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-6 flex max-w-md flex-col gap-2.5 @sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-label="Email address for newsletter"
              className="h-10 flex-1 rounded-[var(--sf-radius)] border border-sf-border bg-sf-bg px-3.5 text-sm text-sf-fg placeholder:text-sf-muted-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sf-secondary"
            />
            <button
              type="submit"
              className={cn(
                "h-10 shrink-0 px-5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sf-secondary",
                getPrimaryButtonClasses(buttonStyle)
              )}
            >
              {settings.buttonText.trim() || "Subscribe"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
});

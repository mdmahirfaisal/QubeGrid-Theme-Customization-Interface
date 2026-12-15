"use client";

import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { SOCIAL_PLATFORMS } from "@/data/social-platforms";
import { validateUrlHint } from "@/lib/validation";
import { SocialIcon } from "@/screens/storefront/components/SocialIcon";
import type { SocialLink, SocialPlatform } from "@/types/theme-config";

interface SocialLinksFieldProps {
  links: SocialLink[];
  onChange: (links: SocialLink[], coalesceKey?: string) => void;
}

export function SocialLinksField({ links, onChange }: SocialLinksFieldProps) {
  const linkMap = new Map(links.map((item) => [item.platform, item]));

  const updatePlatform = (
    platform: SocialPlatform,
    patch: Partial<SocialLink>,
    coalesceKey?: string
  ) => {
    const exists = linkMap.has(platform);
    const next = exists
      ? links.map((item) =>
          item.platform === platform ? { ...item, ...patch } : item
        )
      : [...links, { platform, url: "", enabled: false, ...patch }];
    onChange(next, coalesceKey);
  };

  return (
    <div className="space-y-2.5">
      {SOCIAL_PLATFORMS.map((meta) => {
        const current = linkMap.get(meta.platform) ?? {
          platform: meta.platform,
          url: "",
          enabled: false,
        };
        const urlError = current.enabled
          ? validateUrlHint(current.url)
          : undefined;

        return (
          <div
            key={meta.platform}
            className="space-y-2 rounded-md border border-border bg-muted/20 p-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-medium">
                <SocialIcon platform={meta.platform} className="h-3.5 w-3.5" />
                <span>{meta.label}</span>
              </div>
              <Switch
                checked={current.enabled}
                aria-label={`Toggle ${meta.label}`}
                onCheckedChange={(enabled) =>
                  updatePlatform(meta.platform, { enabled })
                }
              />
            </div>

            {current.enabled ? (
              <div className="space-y-1">
                <Input
                  value={current.url}
                  placeholder={meta.placeholder}
                  aria-label={`${meta.label} URL`}
                  aria-invalid={Boolean(urlError)}
                  onChange={(e) =>
                    updatePlatform(
                      meta.platform,
                      { url: e.target.value },
                      `footer.social.${meta.platform}`
                    )
                  }
                  className="h-8 font-mono text-[11px]"
                />
                {urlError ? (
                  <p className="text-[11px] text-destructive">{urlError}</p>
                ) : null}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}


import type { SocialPlatform } from "@/types/theme-config";

export interface SocialPlatformMeta {
  platform: SocialPlatform;
  label: string;
  placeholder: string;
}

export const SOCIAL_PLATFORMS: SocialPlatformMeta[] = [
  {
    platform: "instagram",
    label: "Instagram",
    placeholder: "https://instagram.com/yourstore",
  },
  {
    platform: "facebook",
    label: "Facebook",
    placeholder: "https://facebook.com/yourstore",
  },
  {
    platform: "x",
    label: "X (Twitter)",
    placeholder: "https://x.com/yourstore",
  },
  {
    platform: "youtube",
    label: "YouTube",
    placeholder: "https://youtube.com/@yourstore",
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    placeholder: "https://linkedin.com/company/yourstore",
  },
  {
    platform: "tiktok",
    label: "TikTok",
    placeholder: "https://tiktok.com/@yourstore",
  },
];


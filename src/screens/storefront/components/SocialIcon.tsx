import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import type { SocialPlatform } from "@/types/theme-config";

interface SocialIconProps {
  platform: SocialPlatform;
  className?: string;
}

export function SocialIcon({
  platform,
  className = "h-4 w-4",
}: SocialIconProps) {
  switch (platform) {
    case "instagram":
      return <FaInstagram className={className} aria-hidden="true" />;
    case "facebook":
      return <FaFacebookF className={className} aria-hidden="true" />;
    case "x":
      return <FaXTwitter className={className} aria-hidden="true" />;
    case "youtube":
      return <FaYoutube className={className} aria-hidden="true" />;
    case "linkedin":
      return <FaLinkedinIn className={className} aria-hidden="true" />;
    case "tiktok":
      return <FaTiktok className={className} aria-hidden="true" />;
  }
}


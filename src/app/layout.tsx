import type { Metadata } from "next";
import {
  DM_Sans,
  Geist,
  Geist_Mono,
  Inter,
  Lora,
  Playfair_Display,
  Poppins,
  Space_Grotesk,
} from "next/font/google";
import { ThemeProvider } from "@/components/common/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeConfigProvider } from "@/store/theme-config/ThemeConfigProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QubeGrid — Storefront Theme Customizer",
  description:
    "Interactive e-commerce theme customization dashboard with instant live storefront preview.",
};

const FONT_VARIABLES = [
  geistSans.variable,
  geistMono.variable,
  inter.variable,
  poppins.variable,
  playfair.variable,
  dmSans.variable,
  spaceGrotesk.variable,
  lora.variable,
].join(" ");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${FONT_VARIABLES} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider delayDuration={250}>
            <ThemeConfigProvider>
              {children}
              <Toaster position="bottom-right" richColors />
            </ThemeConfigProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

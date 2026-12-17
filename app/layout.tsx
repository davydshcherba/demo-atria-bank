import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter_Tight } from "next/font/google";
import { DemoLinkToast } from "@/components/motion/DemoLinkToast";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { RevealObserver } from "@/components/motion/RevealObserver";
import "./globals.css";

const sans = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atria: your money, working every second",
  description:
    "Atria is a fictional savings app: save, spend and send from one account you control, earning from open markets. Portfolio demo, not a real product.",
  applicationName: "Atria",
  openGraph: {
    title: "Atria: your money, working every second",
    description: "A fictional savings app. Portfolio demo, not a real product.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} data-motion="on">
      <body>
        <MotionProvider>
          <a href="#content" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]">
            Skip to content
          </a>
          {children}
          <RevealObserver />
          <DemoLinkToast />
        </MotionProvider>
      </body>
    </html>
  );
}

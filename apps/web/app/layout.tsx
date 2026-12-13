import { DesignSystemProvider } from "@repo/design-system";
import { cn } from "@repo/design-system/lib/utils";
import type { Metadata } from "next";
import { fonts } from "@/lib/fonts";
import "./globals.css";

const siteUrl = "https://micaway.akashpanchal.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "MicAway — Automatically Mute Your Mac Microphone with AirPods",
  description:
    "MicAway is a free, open-source Mac menu bar app. Turn away to mute your microphone on calls with AirPods head tracking. Face your screen to resume.",
  alternates: {
    canonical: "/",
    types: { "text/markdown": "/product.md", "text/plain": "/llms.txt" },
  },
  openGraph: {
    url: siteUrl,
    siteName: "MicAway",
    type: "website",
  },
  icons: {
    icon: "/brand/micaway-app-icon.png",
    apple: "/brand/micaway-app-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      className={cn(fonts, "scroll-smooth")}
      lang="en"
      suppressHydrationWarning
    >
      <body
        className="min-h-dvh bg-background text-foreground"
        suppressHydrationWarning
      >
        <DesignSystemProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
        >
          {children}
        </DesignSystemProvider>
      </body>
    </html>
  );
}

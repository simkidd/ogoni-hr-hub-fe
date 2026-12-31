import type { Metadata, Viewport } from "next";
import NextTopLoader from "nextjs-toploader";
import { OfflineSupport } from "@/components/layout/offline-support";
import { Toaster } from "@/components/ui/toaster";
import { fontClasses } from "@/lib/fonts";
import { QueryProvider } from "@/providers/query-provider";
import "./globals.css";

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#145c3a",
};

export const metadata: Metadata = {
  title: { default: "OGONI HR HUB", template: "%s | OGONI HR HUB" },
  description: "Connecting People, Skills, Businesses and Opportunities.",
  // The name under the icon on an iPhone.
  appleWebApp: { title: "OGONI HR HUB" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontClasses}>
      <body>
        <NextTopLoader
          color="var(--color-gold)"
          shadow={false}
          showSpinner={false}
        />
        <QueryProvider>{children}</QueryProvider>
        <Toaster />
        <OfflineSupport />
      </body>
    </html>
  );
}

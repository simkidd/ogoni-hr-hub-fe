import type { Metadata } from "next";
import NextTopLoader from "nextjs-toploader";
import { OfflineSupport } from "@/components/layout/offline-support";
import { Toaster } from "@/components/ui/toaster";
import { fontClasses } from "@/lib/fonts";
import { QueryProvider } from "@/providers/query-provider";
import "./globals.css";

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
      <head>
        {/* Only the signed-in screens that are not redesigned yet use these fonts. */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600&family=Space+Mono:wght@400;700&display=swap"
        />
      </head>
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

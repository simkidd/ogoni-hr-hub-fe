import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "@/components/ui/toaster";
import { QueryProvider } from "@/providers/query-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});
const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: { default: "OGONI HR HUB", template: "%s | OGONI HR HUB" },
  description: "Connecting People, Skills, Businesses and Opportunities.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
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
      </body>
    </html>
  );
}

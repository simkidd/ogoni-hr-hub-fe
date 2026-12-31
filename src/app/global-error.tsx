"use client";
import { PageError } from "@/components/ui/page-error";
import { fontClasses } from "@/lib/fonts";
import "./globals.css";

/** The last resort: the root layout itself failed, so this replaces the whole document. */
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en" className={fontClasses}>
      <body>
        <title>This page could not load | OGONI HR HUB</title>
        <main className="mx-auto grid min-h-dvh max-w-xl content-center gap-10 px-5 py-12">
          <p className="font-display text-lg font-bold tracking-[-0.03em] text-forest">
            OGONI HR HUB
          </p>
          <PageError onRetry={retry} />
        </main>
      </body>
    </html>
  );
}

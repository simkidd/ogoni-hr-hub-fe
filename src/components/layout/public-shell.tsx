import { container } from "@/components/site/section";
import { Logo } from "./logo";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-white focus:p-3">Skip to content</a>
      <header className="sticky top-0 z-20 border-b border-rule bg-white">
        <div className={`${container} flex min-h-20 items-center justify-between gap-6`}>
          <Logo />
          <SiteNav />
        </div>
      </header>
      <main id="content" className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

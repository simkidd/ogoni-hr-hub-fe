import { Header } from "./header";
import { SectionTabs } from "./section-tabs";

/** For dashboards that have not been redesigned yet: a few sections, shown as tabs. */
export function AppShell({ area, children }: { area: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <SectionTabs area={area} />
      <main className="page dashboard">{children}</main>
    </>
  );
}

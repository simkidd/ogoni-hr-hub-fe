import { Suspense } from "react";
import { SessionGuard } from "@/components/auth/session-guard";
import { DiasporaShell } from "@/components/layout/diaspora-shell";
import { ListSkeleton } from "@/components/ui/skeleton";

export default function DiasporaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionGuard>
      <DiasporaShell>
        {/* The lists read their filters from the address, which is only known in the browser. */}
        <Suspense fallback={<ListSkeleton />}>{children}</Suspense>
      </DiasporaShell>
    </SessionGuard>
  );
}

import { Suspense } from "react";
import { SessionGuard } from "@/components/auth/session-guard";
import { EmployerShell } from "@/components/layout/employer-shell";
import { ListSkeleton } from "@/components/ui/skeleton";

export default function EmployerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionGuard>
      <EmployerShell>
        {/* The lists read their filters from the address, which is only known in the browser. */}
        <Suspense fallback={<ListSkeleton />}>{children}</Suspense>
      </EmployerShell>
    </SessionGuard>
  );
}

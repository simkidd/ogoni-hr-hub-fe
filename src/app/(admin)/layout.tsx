import { SessionGuard } from "@/components/auth/session-guard";
import { AdminShell } from "@/components/layout/admin-shell";
import { TableSkeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionGuard>
      <AdminShell>
        {/* The lists read their filters from the address, which is only known in the browser. */}
        <Suspense fallback={<TableSkeleton />}>{children}</Suspense>
      </AdminShell>
    </SessionGuard>
  );
}

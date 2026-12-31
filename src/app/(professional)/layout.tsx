import { Suspense } from "react";
import { SessionGuard } from "@/components/auth/session-guard";
import { ProfessionalShell } from "@/components/layout/professional-shell";
import { ListSkeleton } from "@/components/ui/skeleton";

export default function ProfessionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionGuard>
      <ProfessionalShell>
        {/* The lists read their filters from the address, which is only known in the browser. */}
        <Suspense fallback={<ListSkeleton />}>{children}</Suspense>
      </ProfessionalShell>
    </SessionGuard>
  );
}

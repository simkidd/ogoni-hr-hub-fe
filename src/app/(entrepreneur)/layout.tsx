import { Suspense } from "react";
import { SessionGuard } from "@/components/auth/session-guard";
import { EntrepreneurShell } from "@/components/layout/entrepreneur-shell";
import { ListSkeleton } from "@/components/ui/skeleton";

export default function EntrepreneurLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionGuard>
      <EntrepreneurShell>
        {/* The lists read their filters from the address, which is only known in the browser. */}
        <Suspense fallback={<ListSkeleton />}>{children}</Suspense>
      </EntrepreneurShell>
    </SessionGuard>
  );
}

import { Suspense } from "react";
import { SessionGuard } from "@/components/auth/session-guard";
import { ArtisanShell } from "@/components/layout/artisan-shell";
import { ListSkeleton } from "@/components/ui/skeleton";

export default function ArtisanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionGuard>
      <ArtisanShell>
        {/* The lists read their filters from the address, which is only known in the browser. */}
        <Suspense fallback={<ListSkeleton />}>{children}</Suspense>
      </ArtisanShell>
    </SessionGuard>
  );
}

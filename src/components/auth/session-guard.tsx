"use client";
import { usePathname } from "next/navigation";
import { PageLoading } from "@/components/ui/page-loading";
import { ErrorState } from "@/components/ui/states";
import { useCurrentUser } from "@/hooks/queries/use-current-user";

/** Loads the signed-in user before showing a page. proxy.ts has already checked that they may open it. */
export function SessionGuard({ children }: { children: React.ReactNode }) {
  const { data: user, error, refetch } = useCurrentUser();
  const path = usePathname();

  if (user) return children;
  if (user === undefined && !error) return <PageLoading />;
  return (
    <main className="page">
      {error ? (
        <ErrorState message={error.message} onRetry={() => void refetch()} />
      ) : (
        <div className="grid justify-items-start gap-3 border border-rule bg-white p-6">
          <h1 className="font-display text-2xl font-bold">
            Your session has ended
          </h1>
          {/* A full page load, so proxy.ts picks the right login and brings them back here. */}
          <a
            href={path}
            className="font-semibold text-forest underline underline-offset-4"
          >
            Log in again
          </a>
        </div>
      )}
    </main>
  );
}

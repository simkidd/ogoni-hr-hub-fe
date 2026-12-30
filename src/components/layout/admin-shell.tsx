"use client";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { staffLabels } from "@/lib/roles";
import { Sidebar } from "./sidebar";

/** One dashboard for all staff: a side menu with the sections their roles can open, and the rest of the screen for data. */
export function AdminShell({ children }: { children: React.ReactNode }) {
  const { data: user } = useCurrentUser();
  const roles = user?.roles ?? [];
  return (
    <div className="lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <Sidebar roles={roles} />
      <div className="min-w-0">
        <header className="flex min-h-14 items-center justify-between border-b border-rule bg-white px-3.5 text-sm min-[801px]:px-6 lg:min-h-16">
          <span className="text-muted">{roles.map((role) => staffLabels[role]).filter(Boolean).join(", ")}</span>
          <SignOutButton />
        </header>
        <main className="page">{children}</main>
      </div>
    </div>
  );
}

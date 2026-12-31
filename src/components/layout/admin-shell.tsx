"use client";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { useWaitingWork } from "@/hooks/queries/use-reports";
import { staffLabels } from "@/lib/roles";
import { Sidebar } from "./sidebar";
import { staffMenu } from "./staff-menu";

/** One dashboard for all staff: a side menu with the sections their roles can open, and the rest of the screen for data. */
export function AdminShell({ children }: { children: React.ReactNode }) {
  const { data: user } = useCurrentUser();
  const { data: waiting } = useWaitingWork();
  const roles = user?.roles ?? [];
  return (
    <div className="dashboard lg:grid lg:grid-cols-[auto_minmax(0,1fr)]">
      <Sidebar
        groups={staffMenu(roles, waiting)}
        name={user?.fullName ?? ""}
        caption={roles
          .map((role) => staffLabels[role])
          .filter(Boolean)
          .join(", ")}
      />
      <main className="page w-full content-start">{children}</main>
    </div>
  );
}

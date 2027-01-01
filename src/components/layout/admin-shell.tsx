"use client";
import { usePathname } from "next/navigation";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { useWaitingWork } from "@/hooks/queries/use-reports";
import { homeForRoles, staffLabels } from "@/lib/roles";
import { InstallBanner } from "./install-button";
import { Sidebar } from "./sidebar";
import { staffMenu } from "./staff-menu";
import { TooltipProvider } from "@/components/ui/tooltip";

/** One dashboard for all staff: a side menu with the sections their roles can open, and the rest of the screen for data. */
export function AdminShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const { data: user } = useCurrentUser();
  const { data: waiting } = useWaitingWork();
  const roles = user?.roles ?? [];
  return (
    <TooltipProvider>
      <div className="dashboard lg:grid lg:grid-cols-[auto_minmax(0,1fr)]">
        <Sidebar
          groups={staffMenu(roles, waiting)}
          name={user?.fullName ?? ""}
          caption={roles
            .map((role) => staffLabels[role])
            .filter(Boolean)
            .join(", ")}
        />
        <main className="page w-full content-start max-lg:has-[~aside]:!pb-32">
          {children}
        </main>
        {path === homeForRoles(roles) && (
          <InstallBanner
            text="Quick access to waiting work"
            className="bottom-[max(0.75rem,env(safe-area-inset-bottom))]"
          />
        )}
      </div>
    </TooltipProvider>
  );
}

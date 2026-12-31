"use client";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { AppShell } from "./app-shell";
import { ArtisanShell } from "./artisan-shell";
import { EntrepreneurShell } from "./entrepreneur-shell";

/** For pages shared by several roles: shows the menu that belongs to the signed-in user. */
export function ApplicantShell({ children }: { children: React.ReactNode }) {
  const { data: user } = useCurrentUser();
  const roles = user?.roles ?? [];
  if (roles.includes("ENTREPRENEUR"))
    return <EntrepreneurShell>{children}</EntrepreneurShell>;
  if (roles.includes("ARTISAN")) return <ArtisanShell>{children}</ArtisanShell>;
  return <AppShell area="pro">{children}</AppShell>;
}

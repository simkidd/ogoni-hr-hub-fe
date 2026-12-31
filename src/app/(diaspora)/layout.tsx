import { SessionGuard } from "@/components/auth/session-guard";
import { AppShell } from "@/components/layout/app-shell";

export default function DiasporaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionGuard>
      <AppShell area="dia">{children}</AppShell>
    </SessionGuard>
  );
}

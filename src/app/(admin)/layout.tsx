import { SessionGuard } from "@/components/auth/session-guard";
import { AdminShell } from "@/components/layout/admin-shell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <SessionGuard><AdminShell>{children}</AdminShell></SessionGuard>;
}

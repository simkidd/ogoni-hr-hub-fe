import Link from "next/link";
import { SessionGuard } from "@/components/auth/session-guard";
import { FocusShell } from "@/components/layout/focus-shell";

export default function FundingApplicationLayout({ children }: { children: React.ReactNode }) {
  const exit = <Link href="/dashboard/entrepreneur" className="font-semibold text-forest underline underline-offset-4">Exit to dashboard</Link>;
  return <SessionGuard><FocusShell label="Funding application" actions={exit}>{children}</FocusShell></SessionGuard>;
}

import { SessionGuard } from "@/components/auth/session-guard";
import { MemberShell } from "@/components/layout/member-shell";

export default function EntrepreneurLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionGuard>
      <MemberShell kind="ENTREPRENEUR">{children}</MemberShell>
    </SessionGuard>
  );
}

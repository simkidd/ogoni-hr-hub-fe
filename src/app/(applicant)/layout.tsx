import { SessionGuard } from "@/components/auth/session-guard";
import { ApplicantShell } from "@/components/layout/applicant-shell";

export default function ApplicantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionGuard>
      <ApplicantShell>{children}</ApplicantShell>
    </SessionGuard>
  );
}

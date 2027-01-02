import { SessionGuard } from "@/components/auth/session-guard";

export default function FundingApplicationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SessionGuard>{children}</SessionGuard>;
}

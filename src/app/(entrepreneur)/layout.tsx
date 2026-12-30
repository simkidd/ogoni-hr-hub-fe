import { SessionGuard } from '@/components/auth/session-guard';
import { AppShell } from '@/components/layout/app-shell';

export default function EntrepreneurLayout({ children }: { children: React.ReactNode }) {
  return <SessionGuard><AppShell area="ent">{children}</AppShell></SessionGuard>;
}

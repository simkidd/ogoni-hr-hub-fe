import { SessionGuard } from '@/components/auth/session-guard';
import { AppShell } from '@/components/layout/app-shell';

export default function EmployerLayout({ children }: { children: React.ReactNode }) {
  return <SessionGuard><AppShell area="emp">{children}</AppShell></SessionGuard>;
}

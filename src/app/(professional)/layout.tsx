import { SessionGuard } from '@/components/auth/session-guard';
import { AppShell } from '@/components/layout/app-shell';

export default function ProfessionalLayout({ children }: { children: React.ReactNode }) {
  return <SessionGuard><AppShell area="pro">{children}</AppShell></SessionGuard>;
}

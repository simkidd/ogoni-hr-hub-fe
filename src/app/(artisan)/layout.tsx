import { SessionGuard } from '@/components/auth/session-guard';
import { AppShell } from '@/components/layout/app-shell';

export default function ArtisanLayout({ children }: { children: React.ReactNode }) {
  return <SessionGuard><AppShell area="art">{children}</AppShell></SessionGuard>;
}

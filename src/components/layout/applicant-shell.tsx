'use client';
import { useCurrentUser } from '@/hooks/queries/use-current-user';
import { AppShell } from './app-shell';

/** For pages shared by several roles: shows the sidebar that belongs to the signed-in user. */
export function ApplicantShell({ children }: { children: React.ReactNode }) {
  const { data: user } = useCurrentUser();
  const roles = user?.roles ?? [];
  const area = roles.includes('ENTREPRENEUR') ? 'ent' : roles.includes('PROFESSIONAL') ? 'pro' : roles.includes('ARTISAN') ? 'art' : 'ent';
  return <AppShell area={area}>{children}</AppShell>;
}

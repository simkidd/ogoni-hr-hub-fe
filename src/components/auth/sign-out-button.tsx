'use client';
import { toast } from 'sonner';
import { useLogout } from '@/hooks/mutations/use-auth';
import { useCurrentUser } from '@/hooks/queries/use-current-user';
import { loginFor } from '@/lib/roles';

export function SignOutButton() {
  const { data: user } = useCurrentUser();
  const signOut = useLogout();
  // A full page load clears every cached record from memory.
  const leave = () => {
    toast.success('You are signed out.');
    window.location.assign(loginFor(user?.roles ?? []));
  };
  return (
    <span className="flex items-center gap-2 text-sm">
      <button type="button" className="font-semibold underline underline-offset-4" disabled={signOut.isPending} onClick={() => signOut.mutate(undefined, { onSuccess: leave })}>{signOut.isPending ? 'Signing out…' : 'Sign out'}</button>
    </span>
  );
}

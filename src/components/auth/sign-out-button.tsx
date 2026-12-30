'use client';
import { Spinner } from '@/components/ui/spinner';
import { useLogout } from '@/hooks/mutations/use-auth';
import { useCurrentUser } from '@/hooks/queries/use-current-user';
import { loginFor } from '@/lib/roles';

export function SignOutButton() {
  const { data: user } = useCurrentUser();
  const signOut = useLogout();
  // A full page load clears every cached record from memory.
  const leave = () => window.location.assign(loginFor(user?.roles ?? []));
  return (
    <span className="flex items-center gap-2 text-sm">
      {signOut.isError && <span role="alert" className="text-red-700">Could not sign out. Try again.</span>}
      <button type="button" className="inline-flex items-center gap-2 font-semibold underline underline-offset-4" disabled={signOut.isPending} onClick={() => signOut.mutate(undefined, { onSuccess: leave })}>{signOut.isPending && <Spinner />}{signOut.isPending ? 'Signing out…' : 'Sign out'}</button>
    </span>
  );
}

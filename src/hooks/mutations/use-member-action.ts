import { useMutation, useQueryClient } from "@tanstack/react-query";
import { currentUserQuery } from "@/hooks/queries/use-current-user";

/** Runs an action that needs an account from a public page. Guests go to the login first, then come back. */
export function useMemberAction<T>(action: () => Promise<T>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (await queryClient.fetchQuery(currentUserQuery)) return action();
      window.location.assign(
        `/login?next=${encodeURIComponent(window.location.pathname)}`,
      );
      return new Promise<T>(() => {}); // stay busy until the login page opens
    },
  });
}

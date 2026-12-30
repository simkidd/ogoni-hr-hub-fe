import { queryOptions, useQuery } from "@tanstack/react-query";
import { ApiError } from "@/lib/api-error";
import { refreshSession } from "@/lib/session";
import type { CurrentUser } from "@/interfaces/auth.interface";
import { authApi } from "@/lib/api/auth.api";
import { useAuthStore } from "@/stores/auth.store";

/** `data` is null when nobody is signed in. An error means the server could not be asked. */
export const currentUserQuery = queryOptions({
  queryKey: ["current-user"],
  queryFn: async (): Promise<CurrentUser | null> => {
    // After a page reload the token is gone but the refresh cookie may still be valid.
    if (!useAuthStore.getState().accessToken && !(await refreshSession()))
      return null;
    try {
      return await authApi.me();
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return null;
      throw e;
    }
  },
});

export const useCurrentUser = () => useQuery(currentUserQuery);

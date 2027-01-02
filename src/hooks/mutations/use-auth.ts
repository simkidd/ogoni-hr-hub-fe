import { useMutation, useQueryClient } from "@tanstack/react-query";
import { currentUserQuery } from "@/hooks/queries/use-current-user";
import { authApi } from "@/lib/api/auth.api";
import { useAuthStore } from "@/stores/auth.store";

/** `staff` uses the separate staff login. */
export const useLogin = (staff: boolean) =>
  useMutation({ mutationFn: staff ? authApi.staffLogin : authApi.login });

export function useRegister() {
  const setToken = useAuthStore((s) => s.setAccessToken);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authApi.register,
    onSuccess: ({ accessToken }) => {
      setToken(accessToken);
      queryClient.removeQueries({ queryKey: currentUserQuery.queryKey });
    },
  });
}

export const useForgotPassword = () =>
  useMutation({ mutationFn: authApi.forgotPassword });

/** Also signs this browser out, like every other one. */
export function useResetPassword() {
  const setToken = useAuthStore((s) => s.setAccessToken);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authApi.resetPassword,
    onSuccess: () => {
      setToken(null);
      queryClient.clear();
    },
  });
}

export const useLogout = () => useMutation({ mutationFn: authApi.logout });

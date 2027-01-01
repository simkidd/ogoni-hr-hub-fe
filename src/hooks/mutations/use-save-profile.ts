import { useMutation, useQueryClient } from "@tanstack/react-query";
import { profileQuery } from "@/hooks/queries/use-profile";
import { profileApi } from "@/lib/api/profile.api";
import type { MyProfile } from "@/interfaces/profile.interface";

/** Every save returns the whole profile, so the screens need no second request. */
function useSave<T>(mutationFn: (input: T) => Promise<MyProfile>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: (saved) => {
      queryClient.setQueryData(profileQuery.queryKey, saved);
    },
  });
}

export const useSavePersonal = () => useSave(profileApi.savePersonal);
export const useSaveWork = () => useSave(profileApi.saveWork);
export const useSaveDiaspora = () => useSave(profileApi.saveDiaspora);

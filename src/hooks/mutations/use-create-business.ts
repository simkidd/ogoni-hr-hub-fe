import { useMutation, useQueryClient } from "@tanstack/react-query";
import { businessApi } from "@/lib/api/business.api";

export function useCreateBusiness() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: businessApi.create,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["businesses"] }),
  });
}

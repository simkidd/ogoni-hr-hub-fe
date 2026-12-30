import { useMutation, useQueryClient } from "@tanstack/react-query";
import { verificationApi } from "@/lib/api/verification.api";

export function useReviewVerification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: verificationApi.review,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["verifications"] }),
  });
}

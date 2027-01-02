import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { fundingApi } from "@/lib/api/funding.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

const applications = "funding-applications";

export const useStartApplication = () =>
  useRefreshingMutation(fundingApi.start, applications);
export const useSaveDraft = () =>
  useRefreshingMutation(fundingApi.saveDraft, applications);

/** Shows its own message, because the form is gone by then. */
export const useSendApplication = () =>
  useRefreshingMutation(async (id: string) => {
    await fundingApi.send(id);
    toast.success("Application sent. You can follow it here.");
  }, applications);

/** Reloads only the lists, because the draft itself no longer exists. */
export function useDeleteDraft() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await fundingApi.deleteDraft(id);
      toast.success("Draft deleted.");
    },
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: [applications, "mine"] }),
        queryClient.invalidateQueries({ queryKey: ["documents"] }),
      ]),
  });
}

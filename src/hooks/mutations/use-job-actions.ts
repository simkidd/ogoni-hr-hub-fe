import { toast } from "sonner";
import { jobApi } from "@/lib/api/job.api";
import { publicActionsApi } from "@/lib/api/public-actions.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

export const useApplyForJob = () => useRefreshingMutation(jobApi.apply, "jobs");
export const useWithdrawJob = () =>
  useRefreshingMutation(jobApi.withdraw, "jobs");
export const useSaveJob = () =>
  useRefreshingMutation(async (jobId: string) => {
    await publicActionsApi.save({ jobId });
    toast.success("Job saved.");
  }, "saved-items");

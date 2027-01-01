import { toast } from "sonner";
import { companyApi } from "@/lib/api/company.api";
import { jobApi } from "@/lib/api/job.api";
import type { CompanyInput } from "@/interfaces/company.interface";
import { publicActionsApi } from "@/lib/api/public-actions.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

/** Open jobs decide who fits, so the matching people load again too. */
export const usePostJob = () =>
  useRefreshingMutation(jobApi.save, "hiring", "talent");
export const useAnswerApplicant = () =>
  useRefreshingMutation(jobApi.decide, "hiring");
/** The message is here because adding a company replaces the page that holds the form. */
export const useSaveCompany = (isNew: boolean) =>
  useRefreshingMutation(
    async (input: CompanyInput) => {
      await companyApi.save(input);
      toast.success(
        isNew ? "Company added. You can post jobs now." : "Company saved.",
      );
    },
    "company",
    "hiring",
  );
export const useSavePerson = () =>
  useRefreshingMutation(async (personId: string) => {
    await publicActionsApi.save({ personId });
    toast.success("Person saved.");
  }, "saved-items");

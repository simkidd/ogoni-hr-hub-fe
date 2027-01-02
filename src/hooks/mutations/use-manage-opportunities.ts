import { scholarshipApi } from "@/lib/api/scholarship.api";
import { trainingApi } from "@/lib/api/training.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

export const useSaveTraining = () =>
  useRefreshingMutation(trainingApi.save, "training", "activity");
export const useDecideTraining = () =>
  useRefreshingMutation(
    trainingApi.decide,
    "training",
    "waiting-work",
    "activity",
  );
export const useSaveScholarship = () =>
  useRefreshingMutation(scholarshipApi.save, "scholarships", "activity");
export const useDecideScholarship = () =>
  useRefreshingMutation(
    scholarshipApi.decide,
    "scholarships",
    "waiting-work",
    "activity",
  );

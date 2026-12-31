import { fundingApi } from "@/lib/api/funding.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

export const useDecideFunding = () =>
  useRefreshingMutation(
    fundingApi.decide,
    "funding-applications",
    "waiting-work",
    "report-summary",
    "activity",
  );

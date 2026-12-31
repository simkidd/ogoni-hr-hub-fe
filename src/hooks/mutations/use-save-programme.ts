import { fundingApi } from "@/lib/api/funding.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

export const useSaveProgramme = () =>
  useRefreshingMutation(
    fundingApi.saveProgramme,
    "funding-programmes",
    "activity",
  );

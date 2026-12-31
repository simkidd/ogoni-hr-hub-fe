import { summitApi } from "@/lib/api/summit.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

const lists = ["summit", "waiting-work", "activity"];

export const useClassifyRecord = () =>
  useRefreshingMutation(summitApi.classify, "summit");
export const useResolveDuplicate = () =>
  useRefreshingMutation(summitApi.resolve, ...lists);
export const useImportSummit = () =>
  useRefreshingMutation(summitApi.import, ...lists);

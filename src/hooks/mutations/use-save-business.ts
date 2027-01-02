import { businessApi } from "@/lib/api/business.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

export const useCreateBusiness = () =>
  useRefreshingMutation(businessApi.create, "businesses");
export const useUpdateBusiness = () =>
  useRefreshingMutation(
    businessApi.update,
    "businesses",
    "funding-applications",
  );

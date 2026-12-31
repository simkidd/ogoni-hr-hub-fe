import { directoryApi } from "@/lib/api/directory.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

const counts = ["waiting-work", "report-summary", "activity"];

export const useRegisterPerson = () =>
  useRefreshingMutation(
    directoryApi.registerPerson,
    "people",
    "centres",
    "verifications",
    ...counts,
  );

export const useRegisterBusiness = () =>
  useRefreshingMutation(
    directoryApi.registerBusiness,
    "businesses",
    "verifications",
    ...counts,
  );

export const useSetAccountStatus = () =>
  useRefreshingMutation(
    directoryApi.setAccountStatus,
    "people",
    "records",
    "accounts",
    "activity",
  );

import { centreApi } from "@/lib/api/centre.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

const lists = ["centres", "accounts", "activity"];

export const useCreateCentre = () =>
  useRefreshingMutation(centreApi.create, ...lists);
export const useUpdateCentre = () =>
  useRefreshingMutation(centreApi.update, ...lists);
export const useAddOfficer = () =>
  useRefreshingMutation(centreApi.addOfficer, ...lists);
export const useRemoveOfficer = () =>
  useRefreshingMutation(centreApi.removeOfficer, ...lists);

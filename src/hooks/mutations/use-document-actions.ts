import { documentApi } from "@/lib/api/document.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

export const useUploadDocument = () =>
  useRefreshingMutation(
    documentApi.upload,
    "documents",
    "funding-applications",
  );
export const useRemoveDocument = () =>
  useRefreshingMutation(
    documentApi.remove,
    "documents",
    "funding-applications",
  );

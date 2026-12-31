import { documentApi } from "@/lib/api/document.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

export const useUploadDocument = () =>
  useRefreshingMutation(documentApi.upload, "documents");
export const useRemoveDocument = () =>
  useRefreshingMutation(documentApi.remove, "documents");

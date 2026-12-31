import { useQuery } from "@tanstack/react-query";
import { documentApi } from "@/lib/api/document.api";

export const useMyDocuments = () =>
  useQuery({ queryKey: ["documents"], queryFn: documentApi.mine });

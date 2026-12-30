import { useQuery } from "@tanstack/react-query";
import { fundingApi } from "@/lib/api/funding.api";

export const useMyApplications = () =>
  useQuery({
    queryKey: ["funding-applications", "mine"],
    queryFn: fundingApi.myApplications,
  });

export const useOpenProgrammes = () =>
  useQuery({
    queryKey: ["funding-programmes", "open"],
    queryFn: fundingApi.openProgrammes,
  });

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fundingApi } from "@/lib/api/funding.api";
import type { ApplicationFilter } from "@/interfaces/funding.interface";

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

/** For staff: every programme, drafts too. */
export const useManagedProgrammes = () =>
  useQuery({
    queryKey: ["funding-programmes", "managed"],
    queryFn: fundingApi.managedProgrammes,
  });

/** For reviewers: every application that has been sent. */
export const useFundingApplications = (filter: ApplicationFilter) =>
  useQuery({
    queryKey: ["funding-applications", "all", filter],
    queryFn: () => fundingApi.applications(filter),
    placeholderData: keepPreviousData,
  });

export const useFundingApplication = (id: string) =>
  useQuery({
    queryKey: ["funding-applications", "one", id],
    queryFn: () => fundingApi.application(id),
  });

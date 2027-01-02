import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fundingApi } from "@/lib/api/funding.api";
import type { ApplicationFilter } from "@/interfaces/funding.interface";

export const useMyApplications = () =>
  useQuery({
    queryKey: ["funding-applications", "mine"],
    queryFn: fundingApi.myApplications,
  });

/** One of this person's own applications, a draft too. */
export const useMyApplication = (id: string) =>
  useQuery({
    queryKey: ["funding-applications", "one", id],
    queryFn: () => fundingApi.myApplication(id),
  });

/** Waits until `id` is known. */
export const useProgramme = (id?: string) =>
  useQuery({
    queryKey: ["funding-programmes", "one", id],
    queryFn: () => fundingApi.programme(id!),
    enabled: !!id,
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

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { jobApi } from "@/lib/api/job.api";
import type { JobFilter } from "@/interfaces/job.interface";

export const useOpenJobs = (filter: JobFilter, enabled = true) =>
  useQuery({
    queryKey: ["jobs", "open", filter],
    queryFn: () => jobApi.open(filter),
    placeholderData: keepPreviousData,
    enabled,
  });

export const useMatchingJobs = (
  filter: { page: number; limit: number },
  enabled = true,
) =>
  useQuery({
    queryKey: ["jobs", "matches", filter],
    queryFn: () => jobApi.matches(filter),
    placeholderData: keepPreviousData,
    enabled,
  });

/** Nothing loads until there is an id. */
export const useJob = (id: string | null) =>
  useQuery({
    queryKey: ["jobs", "one", id],
    queryFn: () => jobApi.one(id!),
    enabled: !!id,
  });

export const useJobFilterOptions = () =>
  useQuery({ queryKey: ["jobs", "options"], queryFn: jobApi.filterOptions });

export const useMyJobApplications = () =>
  useQuery({
    queryKey: ["jobs", "applications"],
    queryFn: jobApi.myApplications,
    staleTime: 0, // people also apply on the public pages
  });

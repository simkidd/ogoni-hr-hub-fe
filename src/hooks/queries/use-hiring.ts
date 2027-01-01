import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { jobApi } from "@/lib/api/job.api";
import type { ApplicantFilter } from "@/interfaces/job.interface";

/** People apply at any time, so both load again on every visit. */
export const useMyJobs = () =>
  useQuery({
    queryKey: ["hiring", "jobs"],
    queryFn: jobApi.mine,
    staleTime: 0,
  });

export const useApplicants = (filter: ApplicantFilter) =>
  useQuery({
    queryKey: ["hiring", "applicants", filter],
    queryFn: () => jobApi.applicants(filter),
    placeholderData: keepPreviousData,
    staleTime: 0,
  });

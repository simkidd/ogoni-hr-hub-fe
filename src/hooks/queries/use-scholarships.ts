import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { ApplicantFilter } from "@/interfaces/opportunity.interface";
import { scholarshipApi } from "@/lib/api/scholarship.api";

export const useOpenScholarships = () =>
  useQuery({
    queryKey: ["scholarships", "open"],
    queryFn: scholarshipApi.open,
  });

export const useMyScholarships = () =>
  useQuery({
    queryKey: ["scholarships", "mine"],
    queryFn: scholarshipApi.myApplications,
  });

/** For staff: every one, drafts too. */
export const useManagedScholarships = () =>
  useQuery({
    queryKey: ["scholarships", "managed"],
    queryFn: scholarshipApi.managed,
  });

export const useScholarshipApplicants = (id: string, filter: ApplicantFilter) =>
  useQuery({
    queryKey: ["scholarships", "applicants", id, filter],
    queryFn: () => scholarshipApi.applicants(id, filter),
    placeholderData: keepPreviousData,
  });

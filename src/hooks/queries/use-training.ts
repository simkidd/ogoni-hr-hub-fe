import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { ApplicantFilter } from "@/interfaces/opportunity.interface";
import { trainingApi } from "@/lib/api/training.api";

export const useOpenTraining = () =>
  useQuery({ queryKey: ["training", "open"], queryFn: trainingApi.open });

export const useMyTraining = () =>
  useQuery({
    queryKey: ["training", "mine"],
    queryFn: trainingApi.myApplications,
  });

/** For staff: every one, drafts too. */
export const useManagedTraining = () =>
  useQuery({ queryKey: ["training", "managed"], queryFn: trainingApi.managed });

export const useTrainingApplicants = (id: string, filter: ApplicantFilter) =>
  useQuery({
    queryKey: ["training", "applicants", id, filter],
    queryFn: () => trainingApi.applicants(id, filter),
    placeholderData: keepPreviousData,
  });

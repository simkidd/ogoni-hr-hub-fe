import { useQuery } from "@tanstack/react-query";
import { trainingApi } from "@/lib/api/training.api";

export const useOpenTraining = () =>
  useQuery({ queryKey: ["training", "open"], queryFn: trainingApi.open });

export const useMyTraining = () =>
  useQuery({
    queryKey: ["training", "mine"],
    queryFn: trainingApi.myApplications,
  });

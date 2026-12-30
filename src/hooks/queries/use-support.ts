import { useQuery } from "@tanstack/react-query";
import { trainingApi } from "@/lib/api/training.api";

/** Open courses, and how many mentors are taking requests. */
export const useSupport = () =>
  useQuery({ queryKey: ["support"], queryFn: trainingApi.support });

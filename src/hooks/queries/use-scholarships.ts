import { useQuery } from "@tanstack/react-query";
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

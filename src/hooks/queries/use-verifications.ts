import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { verificationApi } from "@/lib/api/verification.api";

export const useVerifications = (page: number) =>
  useQuery({
    queryKey: ["verifications", page],
    queryFn: () => verificationApi.queue(page),
    placeholderData: keepPreviousData,
  });

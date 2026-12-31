import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { verificationApi } from "@/lib/api/verification.api";
import type { QueueFilter } from "@/interfaces/verification.interface";

export const useVerifications = (filter: QueueFilter) =>
  useQuery({
    queryKey: ["verifications", filter],
    queryFn: () => verificationApi.queue(filter),
    placeholderData: keepPreviousData,
  });

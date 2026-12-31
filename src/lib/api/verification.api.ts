import { api } from "@/lib/api-client";
import type {
  QueueFilter,
  ReviewInput,
  VerificationItem,
} from "@/interfaces/verification.interface";

export const verificationApi = {
  queue: (filter: QueueFilter) =>
    api.page<VerificationItem>("/verifications", filter),
  review: ({ id, ...input }: ReviewInput) =>
    api.post(`/verifications/${id}/review`, input),
};

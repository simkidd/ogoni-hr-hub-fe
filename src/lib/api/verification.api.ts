import { api } from "@/lib/api-client";
import type {
  ReviewInput,
  ReviewOutcome,
  VerificationItem,
} from "@/interfaces/verification.interface";

export const outcomes = {
  VERIFIED: "Approve",
  CHANGES_REQUESTED: "Ask for changes",
  REJECTED: "Reject",
} satisfies Record<ReviewOutcome, string>;

export const verificationApi = {
  queue: (page: number) =>
    api.page<VerificationItem>("/verifications", { page }),
  review: ({ id, ...input }: ReviewInput) =>
    api.post(`/verifications/${id}/review`, input),
};

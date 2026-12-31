import type { SentStatus } from "@/interfaces/funding.interface";

/** In the order an application goes through them. */
export const sentStatuses: SentStatus[] = [
  "SUBMITTED",
  "UNDER_REVIEW",
  "SHORTLISTED",
  "APPROVED",
  "REJECTED",
];

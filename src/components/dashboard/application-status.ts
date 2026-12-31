import type {
  FundingApplication,
  FundingStatus,
} from "@/interfaces/funding.interface";
import type { Tone } from "./parts";

export const applicationStatuses: Record<
  FundingStatus,
  [label: string, tone: Tone]
> = {
  DRAFT: ["Draft", "now"],
  SUBMITTED: ["Submitted", "plain"],
  UNDER_REVIEW: ["Under review", "now"],
  SHORTLISTED: ["Shortlisted", "good"],
  APPROVED: ["Approved", "done"],
  REJECTED: ["Not approved", "bad"],
};

/** Sent, and nobody has decided yet. */
export const inProgress = ({ status }: FundingApplication) =>
  status === "SUBMITTED" ||
  status === "UNDER_REVIEW" ||
  status === "SHORTLISTED";

export const sentAt = ({ history }: FundingApplication) =>
  history.find((h) => h.status === "SUBMITTED")?.at;

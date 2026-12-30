import type { DocumentType } from "@/interfaces/document.interface";

export interface FundingProgramme {
  id: string;
  name: string;
  sponsor: string;
  type: "GRANT" | "LOAN";
  maxAmount: number;
  supports: string;
  eligibility: string;
  requiredDocuments: DocumentType[];
  status: "OPEN" | "PAUSED" | "CLOSED";
  /** Null when applications are accepted all year. */
  closesAt: string | null;
}

export type FundingStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "SHORTLISTED"
  | "APPROVED"
  | "REJECTED";

export interface FundingApplication {
  id: string;
  reference: string;
  amountRequested: number | null;
  purpose: string | null;
  status: FundingStatus;
  programme: Pick<
    FundingProgramme,
    "id" | "name" | "sponsor" | "maxAmount" | "requiredDocuments"
  >;
  business: { id: string; name: string };
  /** Oldest first. The last entry matches `status`. */
  history: { status: FundingStatus; note: string | null; at: string }[];
}

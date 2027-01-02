import type { DocumentType } from "@/interfaces/document.interface";
import type { Contact, RecordDocument } from "@/interfaces/record.interface";
import type { Verification } from "@/interfaces/verification.interface";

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

/** What staff see. The public never sees a draft. */
export interface ManagedProgramme extends Omit<FundingProgramme, "status"> {
  status: FundingProgramme["status"] | "DRAFT";
  applications: number;
}

/** Without an id it is a new programme. */
export type ProgrammeInput = Omit<ManagedProgramme, "id" | "applications"> & {
  id?: string;
};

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

/** Reviewers never see drafts. */
export type SentStatus = Exclude<FundingStatus, "DRAFT">;

/** An application in the reviewers' list. */
export interface SentApplication extends FundingApplication {
  status: SentStatus;
  submittedAt: string | null;
}

/** One application with everything in it. */
export interface ApplicationRecord extends FundingApplication {
  submittedAt: string | null;
  applicant: Contact;
  business: FundingApplication["business"] & {
    category: string;
    description: string | null;
    yearsOperating: number | null;
    employeeCount: number | null;
    mainChallenge: string | null;
    verificationStatus: Verification;
  };
  documents: RecordDocument[];
}

/** The same for reviewers, who never see drafts. */
export interface ApplicationDetails extends ApplicationRecord {
  status: SentStatus;
}

/** Only what is sent changes. */
export interface DraftInput {
  id: string;
  businessId?: string;
  amountRequested?: number | null;
  purpose?: string | null;
}

/** An empty status means all of them. */
export interface ApplicationFilter {
  status: SentStatus | "";
  programmeId: string;
  /** Part of the name of the business or the applicant. */
  q: string;
  page: number;
  /** Rows on one page. The API takes 50 at most. */
  limit: number;
}

export interface DecisionInput {
  id: string;
  status: SentStatus;
  note: string | null;
}

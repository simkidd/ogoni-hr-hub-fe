import type { FundingStatus } from "@/interfaces/funding.interface";
import type { VerificationItem } from "@/interfaces/verification.interface";
import type { Period } from "@/lib/period";
import type { Role } from "@/lib/roles";

export interface PublicTotals {
  people: number;
  verified: number;
  businesses: number;
  openJobs: number;
}

/** Counts of what staff still have to do. A part is null when the signed-in person does not do that work. */
export interface WaitingWork {
  verifications: Record<VerificationItem["type"], number> | null;
  applications: Record<Exclude<FundingStatus, "DRAFT">, number> | null;
  possibleDuplicates: number | null;
  /** People who applied and have no decision yet. */
  training: number | null;
  scholarships: number | null;
  /** New messages to the hub. */
  messages: number | null;
}

/** Empty means all time, or all areas. */
export interface ReportFilter extends Period {
  lga: string;
}

export interface AuditFilter extends Period {
  action: string;
  actorId: string;
  page: number;
  /** Rows on one page. The API takes 50 at most. */
  limit: number;
}

export interface ReportSummary extends PublicTotals {
  /** Waiting now, whatever the period. Employers have no area, so they are null when one is chosen. */
  checks: { person: number; business: number; employer: number | null };
  applications: NonNullable<WaitingWork["applications"]>;
  /** Whole naira. */
  fundingApproved: number;
  applicationsApproved: number;
  byRole: { role: Role; count: number }[];
  byLga: { lga: string; count: number }[];
  /** Oldest first, twelve months at most. `month` is "2026-12". */
  registrationsByMonth: { month: string; count: number }[];
}

export interface Activity {
  id: string;
  /** For example "person.verified". */
  action: string;
  createdAt: string;
  actor: { id: string; fullName: string } | null;
}

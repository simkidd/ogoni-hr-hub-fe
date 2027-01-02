import type { Place } from "@/interfaces/location.interface";

export type Verification =
  "VERIFIED" | "PENDING" | "CHANGES_REQUESTED" | "REJECTED";

/** One record waiting for an officer. */
export interface VerificationItem extends Place {
  id: string;
  /** The person, business or employer being checked. */
  subjectId: string;
  type: "person" | "business" | "employer";
  name: string;
  kind: string | null;
  since: string;
  /** False when this officer registered the record, or owns it. */
  canReview: boolean;
}

/** Empty means all of them. Employers have no area. */
export interface QueueFilter {
  type: VerificationItem["type"] | "";
  q?: string;
  lga?: string;
  page: number;
  /** Rows on one page. The API takes 50 at most. */
  limit: number;
}

export type ReviewOutcome = Exclude<Verification, "PENDING">;

export interface ReviewInput {
  id: string;
  status: ReviewOutcome;
  note: string;
}

/** The latest decision about the signed-in person's own record. */
export interface LastReview {
  status: Verification;
  note: string | null;
  reviewedAt: string;
}

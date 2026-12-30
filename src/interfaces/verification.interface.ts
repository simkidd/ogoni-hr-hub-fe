import type { Place } from "@/interfaces/location.interface";

export type Verification =
  "VERIFIED" | "PENDING" | "CHANGES_REQUESTED" | "REJECTED";

/** One record waiting for an officer. */
export interface VerificationItem extends Place {
  id: string;
  type: "person" | "business" | "employer";
  name: string;
  kind: string | null;
  since: string;
  /** False when this officer registered the record, or owns it. */
  canReview: boolean;
}

export type ReviewOutcome = Exclude<Verification, "PENDING">;

export interface ReviewInput {
  id: string;
  status: ReviewOutcome;
  note: string;
}

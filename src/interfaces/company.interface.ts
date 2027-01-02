import type {
  LastReview,
  Verification,
} from "@/interfaces/verification.interface";

/** The employer the signed-in person posts jobs for. */
export interface Company {
  id: string;
  name: string;
  industry: string;
  location: string;
  description: string | null;
  verification: Verification;
  lastReview: LastReview | null;
  createdAt: string;
}

export type CompanyInput = Pick<
  Company,
  "name" | "industry" | "location" | "description"
>;

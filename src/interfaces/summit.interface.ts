import type { Place } from "@/interfaces/location.interface";

export type SummitCategory =
  | "ARTISAN"
  | "PROFESSIONAL"
  | "ENTREPRENEUR"
  | "BUSINESS_OWNER"
  | "STUDENT"
  | "JOB_SEEKER"
  | "OTHER";

export type SummitStatus =
  | "NEW"
  | "INCOMPLETE"
  | "POSSIBLE_DUPLICATE"
  | "MERGED"
  | "INVITED"
  | "ACTIVATED";

export interface SummitRecord extends Place {
  id: string;
  fullName: string;
  phone: string | null;
  email: string | null;
  occupation: string | null;
  category: SummitCategory;
  status: SummitStatus;
  createdAt: string;
  /** The earlier row this one may repeat. */
  duplicateOf: {
    id: string;
    fullName: string;
    phone: string | null;
    occupation: string | null;
  } | null;
  /** The account this row may belong to. */
  matchedPerson:
    ({ id: string; fullName: string; phone: string } & Place) | null;
}

export interface SummitSummary {
  total: number;
  byStatus: Partial<Record<SummitStatus, number>>;
}

/** An empty filter means all of them. */
export interface SummitFilter {
  q: string;
  status: SummitStatus | "";
  category: SummitCategory | "";
  lga: string;
  page: number;
  /** Rows on one page. The API takes 50 at most. */
  limit: number;
}

export interface SummitRow {
  /** The line in the file. The same line of the same file is never added twice. */
  rowNumber: number;
  fullName: string;
  phone?: string;
  email?: string;
  lga?: string;
  community?: string;
  occupation?: string;
  category?: SummitCategory;
}

export interface ImportResult {
  imported: number;
  alreadyImported: number;
  possibleDuplicates: number;
  incomplete: number;
}

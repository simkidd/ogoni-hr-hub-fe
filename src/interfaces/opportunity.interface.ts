import type { ManagedProgramme } from "@/interfaces/funding.interface";
import type { Contact } from "@/interfaces/record.interface";
import type { Scholarship } from "@/interfaces/scholarship.interface";
import type {
  Training,
  TrainingApplication,
} from "@/interfaces/training.interface";

/** Staff never see people who withdrew. */
export type ApplicantStatus = Exclude<
  TrainingApplication["status"],
  "WITHDRAWN"
>;

/** What staff see of a course or a scholarship, on top of what members see. */
export interface Managed {
  id: string;
  status: ManagedProgramme["status"];
  closesAt: string | null;
  applicants: Record<ApplicantStatus, number>;
}
export type ManagedTraining = Training & Managed;
export type ManagedScholarship = Scholarship & Managed;

type Input<Item> = Omit<Item, "id" | "applicants"> & { id?: string };
/** Without an id it is a new one. */
export type TrainingInput = Input<ManagedTraining>;
export type ScholarshipInput = Input<ManagedScholarship>;

/** Someone who applied for a course or a scholarship. */
export interface Applicant {
  id: string;
  status: ApplicantStatus;
  statement: string | null;
  submittedAt: string;
  user: Contact & { id: string };
}

/** An empty status means all of them. */
export interface ApplicantFilter {
  status: ApplicantStatus | "";
  page: number;
  /** Rows on one page. The API takes 50 at most. */
  limit: number;
}

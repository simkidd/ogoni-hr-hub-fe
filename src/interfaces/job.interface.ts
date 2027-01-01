import type { Place } from "@/interfaces/location.interface";
import type { Availability } from "@/interfaces/talent.interface";
import type { Verification } from "@/interfaces/verification.interface";

export type JobType = "FULL_TIME" | "PART_TIME" | "CONTRACT" | "APPRENTICESHIP";

export interface Job {
  id: string;
  employer: { id: string; name: string; verification: Verification };
  title: string;
  category: string;
  type: JobType;
  location: string;
  payMin: number | null;
  payMax: number | null;
  payPeriod: "MONTH" | "DAY" | "PROJECT" | null;
  skills: string[];
  description: string;
  requirements: string | null;
  openings: number;
  status: "DRAFT" | "OPEN" | "CLOSED";
  postedAt: string | null;
  closesAt: string | null;
}

export interface JobApplication {
  id: string;
  status:
    | "SUBMITTED"
    | "SHORTLISTED"
    | "INTERVIEW"
    | "HIRED"
    | "REJECTED"
    | "WITHDRAWN";
  submittedAt: string;
  job: Job;
}

/** Empty means all of them. */
export interface JobFilter {
  q: string;
  category: string;
  location: string;
  type: JobType | "";
  page: number;
  /** Rows on one page. The API takes 50 at most. */
  limit: number;
}

export interface JobFilterOptions {
  categories: { name: string; count: number }[];
  locations: string[];
}

/** What an employer can answer, and "SUBMITTED" for not answered yet. */
export type ApplicantStatus = Exclude<JobApplication["status"], "WITHDRAWN">;

/** A job of the signed-in employer, with how many people applied. */
export interface MyJob extends Job {
  applications: number;
  applicationsByStatus: Record<ApplicantStatus, number>;
}

/** With an `id` it changes that job and leaves out what stays the same. */
export type JobInput = { id?: string } & Partial<
  Omit<Job, "id" | "employer" | "postedAt">
>;

export interface Applicant {
  id: string;
  status: ApplicantStatus;
  coverNote: string | null;
  submittedAt: string;
  job: Pick<Job, "id" | "title">;
  person: Place & {
    id: string;
    fullName: string;
    phone: string;
    email: string;
    verification: Verification;
    skills: string[];
    /** Missing when the person has not filled in any work details. */
    occupation?: string;
    yearsExperience?: number | null;
    education?: string | null;
    certification?: string | null;
    workHistory?: string | null;
    bio?: string | null;
    employmentPreference?: JobType | null;
    availability?: Availability;
  };
}

/** An empty `jobId` means every job. */
export interface ApplicantFilter {
  q: string;
  jobId: string;
  status: ApplicantStatus;
  page: number;
  limit: number;
}

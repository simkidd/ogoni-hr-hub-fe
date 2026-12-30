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

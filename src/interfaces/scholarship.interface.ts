import type { TrainingApplication } from "@/interfaces/training.interface";

export interface Scholarship {
  id: string;
  name: string;
  sponsor: string;
  description: string;
  eligibility: string;
  /** Whole naira. */
  amount: number | null;
  closesAt: string | null;
}

export interface ScholarshipApplication {
  id: string;
  status: TrainingApplication["status"];
  submittedAt: string;
  scholarship: Scholarship;
}

import type { Job } from "@/interfaces/job.interface";

/** A saved job or a saved person: one of the two is null. */
export interface SavedItem {
  id: string;
  createdAt: string;
  job:
    | (Pick<Job, "id" | "title" | "location" | "status" | "closesAt"> & {
        employer: string;
      })
    | null;
  person: { id: string; name: string; occupation: string | null } | null;
}

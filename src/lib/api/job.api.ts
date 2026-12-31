import { api } from "@/lib/api-client";
import type {
  Job,
  JobApplication,
  JobFilter,
  JobFilterOptions,
} from "@/interfaces/job.interface";

export const jobApi = {
  open: ({ category, location, type, ...rest }: JobFilter) =>
    api.page<Job>("/jobs", {
      ...rest,
      category: category || undefined,
      location: location || undefined,
      type: type || undefined,
    }),
  /** Open jobs that ask for this person's skills, best match first. Leaves out jobs they applied for. */
  matches: (filter: { page: number; limit: number }) =>
    api.page<Job>("/jobs/matches", filter),
  filterOptions: () => api.get<JobFilterOptions>("/jobs/filters"),
  myApplications: () => api.get<JobApplication[]>("/jobs/applications/mine"),
  apply: ({ id, coverNote }: { id: string; coverNote: string }) =>
    api.post(`/jobs/${id}/applications`, { coverNote }),
  withdraw: (applicationId: string) =>
    api.post(`/jobs/applications/${applicationId}/withdraw`),
};

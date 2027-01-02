import { api } from "@/lib/api-client";
import type {
  Applicant,
  ApplicantFilter,
  ApplicantStatus,
  Job,
  JobApplication,
  JobFilter,
  JobFilterOptions,
  JobInput,
  MyJob,
} from "@/interfaces/job.interface";

export const jobApi = {
  open: ({ category, location, type, ...rest }: JobFilter) =>
    api.page<Job>("/jobs", {
      ...rest,
      category: category || undefined,
      location: location || undefined,
      type: type || undefined,
    }),
  one: (id: string) => api.get<Job>(`/jobs/${id}`),
  /** Open jobs that ask for this person's skills, best match first. Leaves out jobs they applied for. */
  matches: (filter: { page: number; limit: number }) =>
    api.page<Job>("/jobs/matches", filter),
  filterOptions: () => api.get<JobFilterOptions>("/jobs/filters"),
  myApplications: () => api.get<JobApplication[]>("/jobs/applications/mine"),
  apply: ({ id, coverNote }: { id: string; coverNote: string }) =>
    api.post(`/jobs/${id}/applications`, { coverNote }),
  withdraw: (applicationId: string) =>
    api.post(`/jobs/applications/${applicationId}/withdraw`),

  // For employers.
  mine: () => api.get<MyJob[]>("/jobs/mine"),
  save: ({ id, ...input }: JobInput) =>
    id ? api.patch<Job>(`/jobs/${id}`, input) : api.post<Job>("/jobs", input),
  /** Longest waiting first. */
  applicants: ({ jobId, ...rest }: ApplicantFilter) =>
    api.page<Applicant>("/jobs/applicants", {
      ...rest,
      jobId: jobId || undefined,
    }),
  decide: ({ id, status }: { id: string; status: ApplicantStatus }) =>
    api.post(`/jobs/applications/${id}/decision`, { status }),
};

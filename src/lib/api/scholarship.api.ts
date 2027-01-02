import { api } from "@/lib/api-client";
import type {
  Applicant,
  ApplicantFilter,
  ApplicantStatus,
  ManagedScholarship,
  ScholarshipInput,
} from "@/interfaces/opportunity.interface";
import type {
  Scholarship,
  ScholarshipApplication,
} from "@/interfaces/scholarship.interface";

export const scholarshipApi = {
  open: async () =>
    (await api.page<Scholarship>("/scholarships", { limit: 50 })).items,
  myApplications: () =>
    api.get<ScholarshipApplication[]>("/scholarships/applications/mine"),
  apply: ({ id, statement }: { id: string; statement: string }) =>
    api.post(`/scholarships/${id}/applications`, { statement }),
  withdraw: (applicationId: string) =>
    api.post(`/scholarships/applications/${applicationId}/withdraw`),

  // For staff.
  managed: () => api.get<ManagedScholarship[]>("/scholarships/manage"),
  save: ({ id, ...input }: ScholarshipInput) =>
    id
      ? api.put(`/scholarships/${id}`, input)
      : api.post("/scholarships", input),
  /** Oldest first. */
  applicants: (id: string, { status, ...rest }: ApplicantFilter) =>
    api.page<Applicant>(`/scholarships/${id}/applications`, {
      ...rest,
      status: status || undefined,
    }),
  decide: ({ id, status }: { id: string; status: ApplicantStatus }) =>
    api.post(`/scholarships/applications/${id}/decision`, { status }),
};

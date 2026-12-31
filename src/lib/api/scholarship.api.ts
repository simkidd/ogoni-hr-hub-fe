import { api } from "@/lib/api-client";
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
};

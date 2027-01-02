import { api } from "@/lib/api-client";
import type {
  Applicant,
  ApplicantFilter,
  ApplicantStatus,
  ManagedTraining,
  TrainingInput,
} from "@/interfaces/opportunity.interface";
import type {
  Training,
  TrainingApplication,
} from "@/interfaces/training.interface";

export const trainingApi = {
  open: async () =>
    (await api.page<Training>("/training", { limit: 50 })).items,
  myApplications: () =>
    api.get<TrainingApplication[]>("/training/applications/mine"),
  apply: ({ id, statement }: { id: string; statement: string }) =>
    api.post(`/training/${id}/applications`, { statement }),
  withdraw: (applicationId: string) =>
    api.post(`/training/applications/${applicationId}/withdraw`),

  // For staff.
  managed: () => api.get<ManagedTraining[]>("/training/manage"),
  save: ({ id, ...input }: TrainingInput) =>
    id ? api.put(`/training/${id}`, input) : api.post("/training", input),
  /** Oldest first. */
  applicants: (id: string, { status, ...rest }: ApplicantFilter) =>
    api.page<Applicant>(`/training/${id}/applications`, {
      ...rest,
      status: status || undefined,
    }),
  decide: ({ id, status }: { id: string; status: ApplicantStatus }) =>
    api.post(`/training/applications/${id}/decision`, { status }),
};

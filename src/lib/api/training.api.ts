import { api } from "@/lib/api-client";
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
};
